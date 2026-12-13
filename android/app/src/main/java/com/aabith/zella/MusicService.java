package com.aabith.zella;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.media.AudioAttributes;
import android.media.MediaPlayer;
import android.net.Uri;
import android.os.Build;
import android.os.IBinder;

import org.json.JSONObject;

/** Background playback for the user's own phone music library (v1.2.0).
 *  Started only from the JS bridge / floating menu when the user picks a
 *  song; keeps playing when NEELU is minimized, with notification +
 *  floating-avatar controls. No streaming, no upload. Created by Aabith. */
public class MusicService extends Service {
    static final String ACTION_PLAY = "com.aabith.zella.MUSIC_PLAY";
    static final String ACTION_PAUSE = "com.aabith.zella.MUSIC_PAUSE";
    static final String ACTION_RESUME = "com.aabith.zella.MUSIC_RESUME";
    static final String ACTION_STOP = "com.aabith.zella.MUSIC_STOP";
    static final String EXTRA_URI = "uri";
    static final String EXTRA_TITLE = "title";

    private static final int NOTIF_ID = 11;

    static volatile boolean playing = false;
    static volatile String currentTitle = "";
    static volatile String currentUri = "";
    private static volatile MusicService instance;

    private MediaPlayer player;

    @Override public IBinder onBind(Intent i) { return null; }

    @Override public void onCreate() {
        super.onCreate();
        instance = this;
    }

    @Override public int onStartCommand(Intent intent, int flags, int startId) {
        String action = intent != null ? intent.getAction() : null;
        try {
            if (Build.VERSION.SDK_INT >= 34) {
                startForeground(NOTIF_ID, buildNotification(),
                        ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
            } else if (Build.VERSION.SDK_INT >= 29) {
                startForeground(NOTIF_ID, buildNotification(), 0);
            } else {
                startForeground(NOTIF_ID, buildNotification());
            }
        } catch (Exception e) {
            stopSelf();
            return START_NOT_STICKY;
        }
        if (ACTION_PLAY.equals(action)) {
            String uri = intent.getStringExtra(EXTRA_URI);
            String title = intent.getStringExtra(EXTRA_TITLE);
            play(uri, title);
        } else if (ACTION_PAUSE.equals(action)) {
            pauseInternal();
            refreshNotification();
        } else if (ACTION_RESUME.equals(action)) {
            resumeInternal();
            refreshNotification();
        } else if (ACTION_STOP.equals(action)) {
            stopInternal();
            stopSelf();
            return START_NOT_STICKY;
        }
        return START_STICKY;
    }

    private void play(String uri, String title) {
        if (uri == null || uri.isEmpty()) return;
        stopInternal();
        try {
            player = new MediaPlayer();
            player.setAudioAttributes(new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_MEDIA)
                    .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                    .build());
            player.setDataSource(this, Uri.parse(uri));
            player.setOnPreparedListener(mp -> {
                mp.start();
                playing = true;
                refreshNotification();
            });
            player.setOnCompletionListener(mp -> {
                playing = false;
                refreshNotification();
            });
            player.setOnErrorListener((mp, what, extra) -> {
                playing = false;
                refreshNotification();
                return true;
            });
            currentUri = uri;
            currentTitle = title != null ? title : "";
            player.prepareAsync();
            refreshNotification();
        } catch (Exception e) {
            playing = false;
            currentUri = "";
            currentTitle = "";
        }
    }

    private void pauseInternal() {
        try {
            if (player != null && player.isPlaying()) player.pause();
        } catch (Exception ignored) { }
        playing = false;
    }

    private void resumeInternal() {
        try {
            if (player != null) { player.start(); playing = true; }
        } catch (Exception ignored) { }
    }

    private void stopInternal() {
        try {
            if (player != null) { player.stop(); player.release(); }
        } catch (Exception ignored) { }
        player = null;
        playing = false;
    }

    /** Toggle from the floating menu. Returns true if now playing. */
    static boolean toggle(android.content.Context ctx) {
        MusicService s = instance;
        if (s != null && s.player != null) {
            if (playing) s.pauseInternal(); else s.resumeInternal();
            s.refreshNotification();
            return playing;
        }
        return false;
    }

    static String stateJson() {
        JSONObject o = new JSONObject();
        try {
            MusicService s = instance;
            o.put("playing", playing);
            o.put("title", currentTitle);
            o.put("uri", currentUri);
            int pos = 0, dur = 0;
            if (s != null && s.player != null) {
                try { pos = s.player.getCurrentPosition(); } catch (Exception ignored) { }
                try { dur = s.player.getDuration(); } catch (Exception ignored) { }
            }
            o.put("positionMs", Math.max(0, pos));
            o.put("durationMs", Math.max(0, dur));
        } catch (Exception ignored) { }
        return o.toString();
    }

    private void refreshNotification() {
        NotificationManager nm =
                (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        if (nm != null) {
            try { nm.notify(NOTIF_ID, buildNotification()); }
            catch (Exception ignored) { }
        }
    }

    private Notification buildNotification() {
        String ch = "zella_music";
        NotificationManager nm =
                (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 26 && nm != null) {
            nm.createNotificationChannel(new NotificationChannel(
                    ch, "NEELU music", NotificationManager.IMPORTANCE_LOW));
        }
        Intent open = new Intent(this, MainActivity.class);
        open.addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent openPi = PendingIntent.getActivity(this, 0, open,
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26
                ? new Notification.Builder(this, ch)
                : new Notification.Builder(this);
        String title = currentTitle.isEmpty() ? "NEELU music" : currentTitle;
        return b.setContentTitle(title)
                .setContentText(playing ? "Playing — tap to open NEELU"
                        : "Paused — tap to open NEELU")
                .setSmallIcon(android.R.drawable.ic_media_play)
                .setContentIntent(openPi)
                .setOngoing(playing)
                .addAction(0, playing ? "Pause" : "Play",
                        servicePi(playing ? ACTION_PAUSE : ACTION_RESUME, 1))
                .addAction(0, "Stop", servicePi(ACTION_STOP, 2))
                .build();
    }

    private PendingIntent servicePi(String action, int req) {
        Intent i = new Intent(this, MusicService.class).setAction(action);
        return PendingIntent.getService(this, req, i,
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    @Override public void onDestroy() {
        stopInternal();
        currentTitle = "";
        currentUri = "";
        if (instance == this) instance = null;
        super.onDestroy();
    }
}
