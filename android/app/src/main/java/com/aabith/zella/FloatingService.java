package com.aabith.zella;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ServiceInfo;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Color;
import android.graphics.PixelFormat;
import android.graphics.drawable.GradientDrawable;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.provider.Settings;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;

import java.io.InputStream;
import java.util.Calendar;
import java.util.Locale;

/** Floating NEELU avatar over home screen / other apps. Created by Aabith.
 *
 *  v1.2.0 behaviour (user-specified):
 *  - Gentle bobbing + pulse animation while floating (skipped on Low
 *    graphics for low-RAM phones; slower on Medium).
 *  - Expression bubble: short text next to the avatar (care need / mood),
 *    set by the web UI via AndroidBridge.setFloatingState(text, mood).
 *  - Tap toggles speak -> mute -> speak: first tap speaks what she needs
 *    (Malayalam female TTS when available, bubble text always shown),
 *    second tap mutes, next tap unmutes and speaks again. Tap does NOT
 *    just redirect into the app.
 *  - Long-press = controls menu (Open / Talk / Screen assist / Music /
 *    Mute / Hide / Close).
 *  - Drag moves her; on release she snaps to the nearest screen edge.
 *  - Single instance: one service, one bubble window; repeated SHOW
 *    intents re-show the same bubble, never a duplicate.
 *
 *  Kept from v1.1.0: every start goes through onStartCommand ->
 *  ensureBubble() (create / re-attach / un-hide), START_STICKY, specialUse
 *  FGS type, Hide is temporary, only Close turns the Settings toggle off. */
public class FloatingService extends Service {
    static final String ACTION_SHOW = "com.aabith.zella.FLOAT_SHOW";
    static final String ACTION_HIDE = "com.aabith.zella.FLOAT_HIDE";
    static final String ACTION_CLOSE = "com.aabith.zella.FLOAT_CLOSE";
    static final String ACTION_STATE = "com.aabith.zella.FLOAT_STATE";
    static final String ACTION_SPEAK = "com.aabith.zella.FLOAT_SPEAK";
    static final String EXTRA_TEXT = "text";
    static final String EXTRA_MOOD = "mood";

    /** Live state for the JS bridge (floatingRunning()). */
    static volatile boolean running = false;
    static volatile boolean bubbleVisible = false;

    private static final int NOTIF_ID = 7;
    private WindowManager wm;
    private FrameLayout bubbleWrap;   // overlay window (avatar + bob room)
    private ImageView bubble;
    private TextView exprBubble;
    private LinearLayout menu;
    private WindowManager.LayoutParams params;
    private WindowManager.LayoutParams exprParams;
    private boolean attached = false;
    private boolean exprAttached = false;
    private final Handler handler = new Handler(Looper.getMainLooper());

    private TextToSpeech tts;
    private boolean ttsReady = false;
    private boolean spokeLastTap = false;   // tap toggle: speak -> mute -> speak
    private long animStart = 0;
    private boolean animating = false;

    @Override public IBinder onBind(Intent i) { return null; }

    @Override public void onCreate() {
        super.onCreate();
        wm = (WindowManager) getSystemService(WINDOW_SERVICE);
        tts = new TextToSpeech(this, status -> {
            ttsReady = status == TextToSpeech.SUCCESS;
            if (ttsReady) pickMalayalamFemaleVoice();
        });
    }

    /** Malayalam voice, female variant when the engine offers one. */
    private void pickMalayalamFemaleVoice() {
        try {
            int r = tts.setLanguage(Locale.forLanguageTag("ml-IN"));
            if (r == TextToSpeech.LANG_MISSING_DATA
                    || r == TextToSpeech.LANG_NOT_SUPPORTED) {
                tts.setLanguage(Locale.forLanguageTag("en-IN"));
                return;
            }
            if (Build.VERSION.SDK_INT >= 21 && tts.getVoices() != null) {
                for (Voice v : tts.getVoices()) {
                    String name = v.getName() != null
                            ? v.getName().toLowerCase(Locale.ROOT) : "";
                    if (v.getLocale() != null
                            && "ml".equals(v.getLocale().getLanguage())
                            && (name.contains("female") || name.contains("-f-")
                                    || name.endsWith("-f"))) {
                        tts.setVoice(v);
                        break;
                    }
                }
            }
            tts.setPitch(1.1f);
            tts.setSpeechRate(0.95f);
        } catch (Exception ignored) { }
    }

    @Override public int onStartCommand(Intent intent, int flags, int startId) {
        String action = intent != null ? intent.getAction() : null;
        if (ACTION_CLOSE.equals(action)) {
            ZellaPrefs.get(this).edit().putBoolean(ZellaPrefs.FLOATING, false).apply();
            stopSelf();
            return START_NOT_STICKY;
        }
        // Must call startForeground promptly after startForegroundService(),
        // on every start, before doing anything that could throw.
        try {
            if (Build.VERSION.SDK_INT >= 34) {
                startForeground(NOTIF_ID, buildNotification(),
                        ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);
            } else if (Build.VERSION.SDK_INT >= 29) {
                startForeground(NOTIF_ID, buildNotification(), 0);
            } else {
                startForeground(NOTIF_ID, buildNotification());
            }
        } catch (Exception e) {
            stopSelf();
            return START_NOT_STICKY;
        }
        if (!Settings.canDrawOverlays(this)) {
            // Permission revoked: stop, but keep the toggle pref so granting
            // permission and returning to the app brings the bubble back.
            stopSelf();
            return START_NOT_STICKY;
        }
        running = true;
        if (ACTION_HIDE.equals(action)) {
            hideBubble();
        } else {
            ensureBubble();
            if (ACTION_STATE.equals(action) && intent != null) {
                String text = intent.getStringExtra(EXTRA_TEXT);
                if (text != null && !text.trim().isEmpty()) showExpr(text.trim());
            } else if (ACTION_SPEAK.equals(action) && intent != null) {
                String text = intent.getStringExtra(EXTRA_TEXT);
                if (text != null && !text.trim().isEmpty()) speakNeed(text.trim());
            }
        }
        return START_STICKY;
    }

    /** Create / re-attach / un-hide the bubble. Safe to call repeatedly;
     *  never adds a second window. */
    private void ensureBubble() {
        try {
            if (bubbleWrap == null) createBubble();
            if (!attached) {
                wm.addView(bubbleWrap, params);
                attached = true;
            }
            bubbleWrap.setVisibility(View.VISIBLE);
            bubbleWrap.setAlpha(isMuted() ? 0.45f : 1f);
            bubbleVisible = true;
            startAnimation();
        } catch (Exception e) {
            // Window token / permission race: drop state so the next
            // ACTION_SHOW (minimize or toggle) retries from scratch.
            attached = false;
            bubbleVisible = false;
        }
    }

    private void hideBubble() {
        hideMenu();
        hideExpr();
        stopAnimation();
        if (bubbleWrap != null) bubbleWrap.setVisibility(View.GONE);
        bubbleVisible = false;
    }

    private boolean isMuted() {
        return ZellaPrefs.get(this).getBoolean(ZellaPrefs.MUTED, false);
    }

    private String graphics() {
        String g = ZellaPrefs.get(this).getString(ZellaPrefs.GRAPHICS, "medium");
        return g != null ? g : "medium";
    }

    // ---------------- gentle bobbing / pulse ----------------

    private final Runnable animTick = new Runnable() {
        @Override public void run() {
            if (!animating || bubble == null || !bubbleVisible) return;
            long t = System.currentTimeMillis() - animStart;
            double phase = t / 900.0;                     // ~1.8s full bob
            float bob = (float) Math.sin(phase * Math.PI) * dp(4);
            float pulse = 1f + (float) Math.sin(phase * Math.PI * 2) * 0.03f;
            // Singing-style bounce while music plays.
            if (false) { /* V1: music library coming later */
                bob = (float) Math.abs(Math.sin(t / 280.0 * Math.PI)) * dp(5);
                pulse = 1f + (float) Math.abs(Math.sin(t / 280.0 * Math.PI)) * 0.05f;
            }
            bubble.setTranslationY(-bob);
            bubble.setScaleX(pulse);
            bubble.setScaleY(pulse);
            handler.postDelayed(this, "high".equals(graphics()) ? 33 : 66);
        }
    };

    private void startAnimation() {
        if ("low".equals(graphics())) { stopAnimation(); return; }
        if (animating) return;
        animating = true;
        animStart = System.currentTimeMillis();
        handler.post(animTick);
    }

    private void stopAnimation() {
        animating = false;
        handler.removeCallbacks(animTick);
        if (bubble != null) {
            bubble.setTranslationY(0);
            bubble.setScaleX(1f);
            bubble.setScaleY(1f);
        }
    }

    // ---------------- expression bubble ----------------

    private void showExpr(String text) {
        try {
            if (exprBubble == null) {
                exprBubble = new TextView(this);
                exprBubble.setTextColor(Color.WHITE);
                exprBubble.setTextSize(13);
                exprBubble.setMaxWidth(dp(190));
                exprBubble.setPadding(dp(10), dp(7), dp(10), dp(7));
                GradientDrawable bg = new GradientDrawable();
                bg.setColor(Color.parseColor("#F21E1E1E"));
                bg.setCornerRadius(dp(14));
                bg.setStroke(dp(1), Color.parseColor("#FF7A9E"));
                exprBubble.setBackground(bg);
                exprParams = new WindowManager.LayoutParams(
                        WindowManager.LayoutParams.WRAP_CONTENT,
                        WindowManager.LayoutParams.WRAP_CONTENT,
                        WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
                        WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE
                                | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN,
                        PixelFormat.TRANSLUCENT);
                exprParams.gravity = Gravity.TOP | Gravity.START;
            }
            exprBubble.setText(text);
            positionExpr();
            if (!exprAttached) {
                wm.addView(exprBubble, exprParams);
                exprAttached = true;
            } else {
                wm.updateViewLayout(exprBubble, exprParams);
            }
            exprBubble.setVisibility(View.VISIBLE);
            handler.removeCallbacks(hideExprRunnable);
            handler.postDelayed(hideExprRunnable, 7000);
        } catch (Exception ignored) { }
    }

    private final Runnable hideExprRunnable = this::hideExpr;

    private void positionExpr() {
        if (exprParams == null || params == null) return;
        int screenW = getResources().getDisplayMetrics().widthPixels;
        boolean leftSide = params.x < screenW / 2;
        exprParams.x = leftSide ? params.x + dp(70)
                : Math.max(0, params.x - dp(200));
        exprParams.y = Math.max(0, params.y - dp(6));
    }

    private void hideExpr() {
        if (exprBubble != null) exprBubble.setVisibility(View.GONE);
    }

    // ---------------- tap: speak -> mute -> speak ----------------

    private String needText() {
        SharedPreferences p = ZellaPrefs.get(this);
        String text = p.getString(ZellaPrefs.FLOAT_TEXT, "");
        if (text != null && !text.trim().isEmpty()) return text.trim();
        String name = p.getString(ZellaPrefs.USER_NAME, "");
        String who = (name != null && !name.trim().isEmpty())
                ? name.trim() : "Aabith";
        int hour = Calendar.getInstance().get(Calendar.HOUR_OF_DAY);
        if (hour >= 23 || hour < 5) {
            return "ഉറങ്ങിയില്ലേ " + who + "? കുറച്ച് വിശ്രമിക്കൂ, ഞാൻ ഇവിടെ ഉണ്ട്.";
        } else if (hour < 11) {
            return "സുപ്രഭാതം " + who + "! ഇന്ന് എങ്ങനെ ഉണ്ട്?";
        } else if (hour < 17) {
            return "ഹായ് " + who + "! വെള്ളം കുടിച്ചോ? ഞാൻ ഇവിടെ ഉണ്ട്.";
        } else {
            return "സായാഹ്നം " + who + "! ഇന്ന് എങ്ങനെ പോയി?";
        }
    }

    private void onTap() {
        if (isMuted()) {
            // Muted -> unmute and speak.
            ZellaPrefs.get(this).edit().putBoolean(ZellaPrefs.MUTED, false).apply();
            if (bubbleWrap != null) bubbleWrap.setAlpha(1f);
            spokeLastTap = true;
            speakNeed(needText());
        } else if (spokeLastTap) {
            // Spoke last tap -> this tap mutes.
            ZellaPrefs.get(this).edit().putBoolean(ZellaPrefs.MUTED, true).apply();
            if (ttsReady && tts != null) tts.stop();
            if (bubbleWrap != null) bubbleWrap.setAlpha(0.45f);
            spokeLastTap = false;
            showExpr("ശരി, ഞാൻ മിണ്ടാതിരിക്കാം. വീണ്ടും തൊട്ടാൽ സംസാരിക്കാം.");
        } else {
            spokeLastTap = true;
            speakNeed(needText());
        }
    }

    private void speakNeed(String text) {
        showExpr(text);
        if (isMuted()) return;
        if (ttsReady && tts != null) {
            try {
                tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "zella-float");
            } catch (Exception ignored) { }
        }
        // No TTS voice on this phone: the expression bubble still shows
        // what she needs, so the tap is never a silent redirect.
    }

    // ---------------- bubble window ----------------

    private void createBubble() {
        bubbleWrap = new FrameLayout(this);
        bubble = new ImageView(this);
        try (InputStream in = getAssets().open("static/zella-avatar.jpg")) {
            Bitmap bmp = BitmapFactory.decodeStream(in);
            if (bmp != null) {
                int s = Math.min(bmp.getWidth(), bmp.getHeight());
                Bitmap sq = Bitmap.createBitmap(bmp, (bmp.getWidth() - s) / 2,
                        (bmp.getHeight() - s) / 2, s, s);
                // Downscale: a 64dp bubble never needs the full photo
                // (low-RAM friendly).
                int px = dp(128);
                if (sq.getWidth() > px) {
                    Bitmap small = Bitmap.createScaledBitmap(sq, px, px, true);
                    if (small != sq) sq.recycle();
                    sq = small;
                }
                bubble.setImageBitmap(sq);
            }
        } catch (Exception ignored) { }
        bubble.setScaleType(ImageView.ScaleType.CENTER_CROP);
        GradientDrawable ring = new GradientDrawable();
        ring.setShape(GradientDrawable.OVAL);
        ring.setStroke(dp(3), Color.parseColor("#FF7A9E"));
        ring.setColor(Color.parseColor("#1E1E1E"));
        bubble.setBackground(ring);
        bubble.setClipToOutline(true);
        bubble.setContentDescription(
                "NEELU floating avatar. Tap to hear her, tap again to mute, long-press for controls.");
        int size = dp(64);
        FrameLayout.LayoutParams blp = new FrameLayout.LayoutParams(size, size);
        blp.gravity = Gravity.CENTER;
        bubbleWrap.addView(bubble, blp);

        SharedPreferences p = ZellaPrefs.get(this);
        int win = dp(76);   // extra room so bobbing/pulse is not clipped
        params = new WindowManager.LayoutParams(win, win,
                WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
                WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE
                        | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN,
                PixelFormat.TRANSLUCENT);
        params.gravity = Gravity.TOP | Gravity.START;
        params.x = p.getInt(ZellaPrefs.BUBBLE_X, dp(8));
        params.y = p.getInt(ZellaPrefs.BUBBLE_Y, dp(220));
        clampToScreen();

        bubbleWrap.setOnTouchListener(new View.OnTouchListener() {
            private int startX, startY;
            private float touchX, touchY;
            private boolean moved;
            private boolean longPressed;
            private final Runnable longPress = () -> {
                longPressed = true;
                bubbleWrap.performHapticFeedback(
                        android.view.HapticFeedbackConstants.LONG_PRESS);
                showMenu();
            };

            @Override public boolean onTouch(View v, MotionEvent e) {
                switch (e.getActionMasked()) {
                    case MotionEvent.ACTION_DOWN:
                        startX = params.x; startY = params.y;
                        touchX = e.getRawX(); touchY = e.getRawY();
                        moved = false; longPressed = false;
                        handler.postDelayed(longPress, 500);
                        return true;
                    case MotionEvent.ACTION_MOVE:
                        int dx = (int) (e.getRawX() - touchX);
                        int dy = (int) (e.getRawY() - touchY);
                        if (Math.abs(dx) > dp(8) || Math.abs(dy) > dp(8)) {
                            moved = true;
                            handler.removeCallbacks(longPress);
                            hideExpr();
                        }
                        if (moved) {
                            params.x = startX + dx;
                            params.y = startY + dy;
                            clampToScreen();
                            try { wm.updateViewLayout(bubbleWrap, params); }
                            catch (Exception ignored) { }
                        }
                        return true;
                    case MotionEvent.ACTION_UP:
                    case MotionEvent.ACTION_CANCEL:
                        handler.removeCallbacks(longPress);
                        if (moved) {
                            snapToEdge();
                        } else if (!longPressed
                                && e.getActionMasked() == MotionEvent.ACTION_UP) {
                            onTap();
                        }
                        return true;
                }
                return false;
            }
        });
    }

    private void clampToScreen() {
        int screenW = getResources().getDisplayMetrics().widthPixels;
        int screenH = getResources().getDisplayMetrics().heightPixels;
        params.x = Math.max(0, Math.min(params.x, screenW - dp(76)));
        params.y = Math.max(0, Math.min(params.y, screenH - dp(110)));
    }

    /** After a drag, glide to the nearest left/right edge and remember it. */
    private void snapToEdge() {
        int screenW = getResources().getDisplayMetrics().widthPixels;
        int targetX = (params.x + dp(38) < screenW / 2) ? 0 : screenW - dp(76);
        clampToScreen();
        final int fromX = params.x;
        final long start = System.currentTimeMillis();
        handler.post(new Runnable() {
            @Override public void run() {
                float f = Math.min(1f,
                        (System.currentTimeMillis() - start) / 180f);
                params.x = fromX + (int) ((targetX - fromX) * f);
                try { wm.updateViewLayout(bubbleWrap, params); }
                catch (Exception ignored) { }
                if (f < 1f) handler.postDelayed(this, 16);
                else savePosition();
            }
        });
    }

    private void savePosition() {
        ZellaPrefs.get(this).edit()
                .putInt(ZellaPrefs.BUBBLE_X, params.x)
                .putInt(ZellaPrefs.BUBBLE_Y, params.y)
                .apply();
    }

    private int dp(int v) {
        return (int) (v * getResources().getDisplayMetrics().density);
    }

    private void openApp(String screen, String action) {
        hideMenu();
        Intent i = new Intent(this, MainActivity.class);
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK
                | Intent.FLAG_ACTIVITY_SINGLE_TOP
                | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        if (screen != null) i.putExtra("screen", screen);
        if (action != null) i.putExtra("action", action);
        try { startActivity(i); } catch (Exception ignored) { }
    }

    private void showMenu() {
        hideMenu();
        menu = new LinearLayout(this);
        menu.setOrientation(LinearLayout.VERTICAL);
        menu.setPadding(dp(12), dp(12), dp(12), dp(12));
        GradientDrawable bg = new GradientDrawable();
        bg.setColor(Color.parseColor("#F21E1E1E"));
        bg.setCornerRadius(dp(16));
        bg.setStroke(dp(1), Color.parseColor("#FF7A9E"));
        menu.setBackground(bg);

        TextView title = new TextView(this);
        title.setText("NEELU");
        title.setTextColor(Color.WHITE);
        title.setTextSize(16);
        menu.addView(title);

        addBtn("Open NEELU", v -> openApp(null, null));
        addBtn("Talk", v -> openApp("voice", null));
        addBtn(isMuted() ? "Unmute" : "Mute", v -> {
            boolean m = !isMuted();
            ZellaPrefs.get(this).edit().putBoolean(ZellaPrefs.MUTED, m).apply();
            if (m && ttsReady && tts != null) tts.stop();
            spokeLastTap = false;
            if (bubbleWrap != null) bubbleWrap.setAlpha(m ? 0.45f : 1f);
            hideMenu();
        });
        addBtn("Hide (till next minimize)", v -> hideBubble());
        addBtn("Close floating", v -> {
            ZellaPrefs.get(this).edit()
                    .putBoolean(ZellaPrefs.FLOATING, false).apply();
            stopSelf();
        });

        WindowManager.LayoutParams mp = new WindowManager.LayoutParams(
                dp(220), WindowManager.LayoutParams.WRAP_CONTENT,
                WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
                WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE,
                PixelFormat.TRANSLUCENT);
        mp.gravity = Gravity.TOP | Gravity.START;
        int screenW = getResources().getDisplayMetrics().widthPixels;
        int screenH = getResources().getDisplayMetrics().heightPixels;
        mp.x = Math.max(0, Math.min(params.x, screenW - dp(228)));
        mp.y = Math.max(0, Math.min(params.y + dp(80), screenH - dp(340)));
        try { wm.addView(menu, mp); } catch (Exception ignored) { menu = null; }
    }

    private void addBtn(String label, View.OnClickListener l) {
        Button b = new Button(this);
        b.setText(label);
        b.setAllCaps(false);
        b.setOnClickListener(l);
        menu.addView(b);
    }

    private void hideMenu() {
        if (menu != null && wm != null) {
            try { wm.removeView(menu); } catch (Exception ignored) { }
            menu = null;
        }
    }

    private Notification buildNotification() {
        String ch = "zella_floating";
        NotificationManager nm =
                (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 26 && nm != null) {
            nm.createNotificationChannel(new NotificationChannel(
                    ch, "NEELU floating avatar", NotificationManager.IMPORTANCE_LOW));
        }
        Intent open = new Intent(this, MainActivity.class);
        open.addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent openPi = PendingIntent.getActivity(this, 0, open,
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        PendingIntent hidePi = servicePi(ACTION_HIDE, 1);
        PendingIntent closePi = servicePi(ACTION_CLOSE, 2);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26
                ? new Notification.Builder(this, ch)
                : new Notification.Builder(this);
        return b.setContentTitle("NEELU floating avatar")
                .setContentText("Tap her to hear what she needs, tap again to mute. Long-press for controls.")
                .setSmallIcon(android.R.drawable.ic_dialog_info)
                .setContentIntent(openPi)
                .setOngoing(true)
                .addAction(0, "Hide", hidePi)
                .addAction(0, "Close", closePi)
                .build();
    }

    private PendingIntent servicePi(String action, int req) {
        Intent i = new Intent(this, FloatingService.class).setAction(action);
        return PendingIntent.getService(this, req, i,
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    @Override public void onDestroy() {
        running = false;
        bubbleVisible = false;
        stopAnimation();
        handler.removeCallbacksAndMessages(null);
        hideMenu();
        if (exprBubble != null && wm != null && exprAttached) {
            try { wm.removeView(exprBubble); } catch (Exception ignored) { }
        }
        exprAttached = false;
        if (bubbleWrap != null && wm != null && attached) {
            try { wm.removeView(bubbleWrap); } catch (Exception ignored) { }
        }
        attached = false;
        if (tts != null) { tts.stop(); tts.shutdown(); tts = null; }
        super.onDestroy();
    }
}
