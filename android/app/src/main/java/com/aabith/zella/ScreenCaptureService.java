package com.aabith.zella;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.graphics.Bitmap;
import android.graphics.PixelFormat;
import android.hardware.display.DisplayManager;
import android.hardware.display.VirtualDisplay;
import android.media.Image;
import android.media.ImageReader;
import android.media.projection.MediaProjection;
import android.media.projection.MediaProjectionManager;
import android.os.Build;
import android.os.Handler;
import android.os.HandlerThread;
import android.os.IBinder;
import android.util.DisplayMetrics;
import android.view.WindowManager;

import java.io.File;
import java.io.FileOutputStream;
import java.nio.ByteBuffer;

/** Screen-share assist: ONE frame per explicit user consent.
 *  Started only with a fresh MediaProjection consent result from
 *  MainActivity; captures a single frame, saves it as JPEG in private
 *  app storage, stops the projection and itself. No continuous capture,
 *  no upload. Offline description is honest basic info (time + image for
 *  the user to look at / share) — no fake AI vision. Created by Aabith. */
public class ScreenCaptureService extends Service {
    static final String EXTRA_RESULT_CODE = "result_code";
    static final String EXTRA_RESULT_DATA = "result_data";
    static final String CAPTURE_FILE = "screen_capture.jpg";
    private static final int NOTIF_ID = 9;

    private MediaProjection projection;
    private VirtualDisplay display;
    private ImageReader reader;
    private HandlerThread thread;
    private volatile boolean captured = false;
    private volatile long startedAt = 0;

    @Override public IBinder onBind(Intent i) { return null; }

    @Override public int onStartCommand(Intent intent, int flags, int startId) {
        // Android 14: the mediaProjection FGS must be running BEFORE
        // getMediaProjection() is called.
        try {
            if (Build.VERSION.SDK_INT >= 29) {
                startForeground(NOTIF_ID, buildNotification("Preparing screen capture…"),
                        ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PROJECTION);
            } else {
                startForeground(NOTIF_ID, buildNotification("Preparing screen capture…"));
            }
        } catch (Exception e) {
            fail("foreground_service_blocked");
            return START_NOT_STICKY;
        }

        int code = intent != null ? intent.getIntExtra(EXTRA_RESULT_CODE, 0) : 0;
        Intent data = intent != null
                ? intent.getParcelableExtra(EXTRA_RESULT_DATA) : null;
        if (data == null) {
            fail("no_consent");
            return START_NOT_STICKY;
        }

        try {
            MediaProjectionManager mpm = (MediaProjectionManager)
                    getSystemService(Context.MEDIA_PROJECTION_SERVICE);
            projection = mpm.getMediaProjection(code, data);
            if (projection == null) {
                fail("projection_unavailable");
                return START_NOT_STICKY;
            }
            // Required on Android 14+ before createVirtualDisplay.
            projection.registerCallback(new MediaProjection.Callback() {
                @Override public void onStop() { cleanup(); }
            }, null);

            DisplayMetrics dm = new DisplayMetrics();
            WindowManager wm = (WindowManager) getSystemService(WINDOW_SERVICE);
            if (Build.VERSION.SDK_INT >= 30) {
                android.graphics.Rect b = wm.getCurrentWindowMetrics().getBounds();
                dm.widthPixels = b.width();
                dm.heightPixels = b.height();
                dm.densityDpi = getResources().getDisplayMetrics().densityDpi;
            } else {
                wm.getDefaultDisplay().getRealMetrics(dm);
            }
            int w = Math.max(1, dm.widthPixels);
            int h = Math.max(1, dm.heightPixels);

            thread = new HandlerThread("zella-capture");
            thread.start();
            Handler handler = new Handler(thread.getLooper());

            startedAt = System.currentTimeMillis();
            reader = ImageReader.newInstance(w, h, PixelFormat.RGBA_8888, 2);
            reader.setOnImageAvailableListener(r -> {
                if (captured) return;
                Image image = null;
                try {
                    image = r.acquireLatestImage();
                    if (image == null) return;
                    captured = true;
                    saveFrame(image, w, h);
                } catch (Exception e) {
                    if (!captured) { captured = true; fail("capture_failed"); }
                } finally {
                    if (image != null) image.close();
                }
            }, handler);

            // Delay the virtual display ~800ms so MainActivity has finished
            // minimizing and the first frame is the screen behind NEELU,
            // not NEELU herself (v1.2.0 fix; discarding early frames would
            // hang on a static screen that sends no later frame).
            handler.postDelayed(() -> {
                if (captured || projection == null) return;
                try {
                    display = projection.createVirtualDisplay(
                            "zella-screen-assist", w, h, dm.densityDpi,
                            DisplayManager.VIRTUAL_DISPLAY_FLAG_AUTO_MIRROR,
                            reader.getSurface(), null, handler);
                } catch (Exception e) {
                    if (!captured) { captured = true; fail("capture_failed"); }
                }
            }, 800);

            // Safety net: never leave a projection running.
            handler.postDelayed(() -> {
                if (!captured) { captured = true; fail("capture_timeout"); }
            }, 8_000);
        } catch (Exception e) {
            fail("capture_failed");
        }
        return START_NOT_STICKY;
    }

    private void saveFrame(Image image, int w, int h) {
        try {
            Image.Plane plane = image.getPlanes()[0];
            ByteBuffer buf = plane.getBuffer();
            int pixelStride = plane.getPixelStride();
            int rowStride = plane.getRowStride();
            int rowPadding = rowStride - pixelStride * w;
            Bitmap bmp = Bitmap.createBitmap(
                    w + rowPadding / pixelStride, h, Bitmap.Config.ARGB_8888);
            bmp.copyPixelsFromBuffer(buf);
            Bitmap cropped = Bitmap.createBitmap(bmp, 0, 0, w, h);
            if (cropped != bmp) bmp.recycle();
            // Downscale for a light JPEG the JS side can show as data URL.
            int maxW = 1080;
            if (cropped.getWidth() > maxW) {
                int nh = (int) ((long) cropped.getHeight() * maxW / cropped.getWidth());
                Bitmap scaled = Bitmap.createScaledBitmap(cropped, maxW, nh, true);
                cropped.recycle();
                cropped = scaled;
            }
            File out = new File(getFilesDir(), CAPTURE_FILE);
            try (FileOutputStream fos = new FileOutputStream(out)) {
                cropped.compress(Bitmap.CompressFormat.JPEG, 75, fos);
            }
            cropped.recycle();
            long now = System.currentTimeMillis();
            ZellaPrefs.get(this).edit()
                    .putLong(ZellaPrefs.LAST_CAPTURE_TIME, now).apply();
            notifyDone();
            MainActivity.onScreenCaptured(now);
        } catch (Exception e) {
            fail("save_failed");
            return;
        }
        cleanup();
        stopSelf();
    }

    private void fail(String reason) {
        MainActivity.onScreenCaptureFailed(reason);
        cleanup();
        stopSelf();
    }

    private synchronized void cleanup() {
        try { if (display != null) display.release(); } catch (Exception ignored) { }
        display = null;
        try { if (reader != null) reader.close(); } catch (Exception ignored) { }
        reader = null;
        try { if (projection != null) projection.stop(); } catch (Exception ignored) { }
        projection = null;
        if (thread != null) { thread.quitSafely(); thread = null; }
    }

    private void notifyDone() {
        NotificationManager nm =
                (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        if (nm == null) return;
        Intent open = new Intent(this, MainActivity.class);
        open.addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP);
        open.putExtra("action", "screen_captured");
        PendingIntent pi = PendingIntent.getActivity(this, 3, open,
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26
                ? new Notification.Builder(this, channel(nm))
                : new Notification.Builder(this);
        Notification n = b.setContentTitle("NEELU screen assist")
                .setContentText("Screen captured. Tap to see it in NEELU.")
                .setSmallIcon(android.R.drawable.ic_menu_camera)
                .setContentIntent(pi)
                .setAutoCancel(true)
                .build();
        try { nm.notify(NOTIF_ID + 1, n); } catch (Exception ignored) { }
    }

    private Notification buildNotification(String text) {
        NotificationManager nm =
                (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26 && nm != null
                ? new Notification.Builder(this, channel(nm))
                : new Notification.Builder(this);
        return b.setContentTitle("NEELU screen assist")
                .setContentText(text)
                .setSmallIcon(android.R.drawable.ic_menu_camera)
                .setOngoing(true)
                .build();
    }

    private String channel(NotificationManager nm) {
        String ch = "zella_screen_assist";
        if (Build.VERSION.SDK_INT >= 26) {
            nm.createNotificationChannel(new NotificationChannel(
                    ch, "NEELU screen assist", NotificationManager.IMPORTANCE_LOW));
        }
        return ch;
    }

    @Override public void onDestroy() {
        cleanup();
        super.onDestroy();
    }
}
