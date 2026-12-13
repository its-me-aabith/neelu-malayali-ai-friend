package com.aabith.zella;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.os.PowerManager;

/** Fires at wake time: full-screen notification + wake screen.
 *  Re-arms tomorrow's alarm first so a missed/dismissed wake never
 *  silently cancels the daily alarm. Created by Aabith. */
public class WakeAlarmReceiver extends BroadcastReceiver {
    static final String CHANNEL = "zella_wake";
    static final int NOTIF_ID = 11;

    @Override public void onReceive(Context c, Intent intent) {
        boolean snooze = intent != null && intent.getBooleanExtra("snooze", false);
        if (!snooze) {
            // Daily alarm: arm the next day before doing anything else.
            AlarmScheduler.rescheduleFromPrefs(c);
        }

        PowerManager pm = (PowerManager) c.getSystemService(Context.POWER_SERVICE);
        PowerManager.WakeLock wl = null;
        if (pm != null) {
            wl = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "zella:wake");
            wl.acquire(60_000L);
        }

        Intent wake = new Intent(c, WakeActivity.class);
        wake.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK
                | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent fullPi = PendingIntent.getActivity(c, 80, wake,
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);

        NotificationManager nm =
                (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) {
            if (Build.VERSION.SDK_INT >= 26) {
                NotificationChannel ch = new NotificationChannel(
                        CHANNEL, "NEELU wake-up alarm",
                        NotificationManager.IMPORTANCE_HIGH);
                ch.setDescription("Wake-up greeting from Neelu");
                nm.createNotificationChannel(ch);
            }
            Notification.Builder b = Build.VERSION.SDK_INT >= 26
                    ? new Notification.Builder(c, CHANNEL)
                    : new Notification.Builder(c);
            Notification n = b
                    .setContentTitle("NEELU")
                    .setContentText("Wake up! Neelu is calling you.")
                    .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
                    .setCategory(Notification.CATEGORY_ALARM)
                    .setVisibility(Notification.VISIBILITY_PUBLIC)
                    .setFullScreenIntent(fullPi, true)
                    .setContentIntent(fullPi)
                    .setOngoing(true)
                    .build();
            try { nm.notify(NOTIF_ID, n); } catch (Exception ignored) { }
        }

        // Best-effort direct launch (exact-alarm receivers are exempt from
        // most background-activity-launch blocks); the full-screen intent
        // above is the guaranteed path when this is blocked.
        try { c.startActivity(wake); } catch (Exception ignored) { }

        if (wl != null && wl.isHeld()) {
            // WakeActivity holds its own screen-on flags; release ours
            // shortly after handoff via a delayed release is unnecessary —
            // the 60s timeout caps it. Release now to save battery.
            try { wl.release(); } catch (Exception ignored) { }
        }
    }
}
