package com.aabith.zella;

import android.app.Activity;
import android.app.NotificationManager;
import android.content.Intent;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.speech.tts.TextToSpeech;
import android.view.Gravity;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

/** Wake-up screen: speaks a greeting in the selected language,
 *  Snooze 5 min / I'm up. Created by Aabith. */
public class WakeActivity extends Activity {
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private boolean finished = false;
    private int greetCount = 0;
    private final Handler handler = new Handler(Looper.getMainLooper());
    private Vibrator vibrator;

    private String lang() {
        String l = ZellaPrefs.get(this).getString(ZellaPrefs.WAKE_LANG, "manglish");
        return l != null ? l : "manglish";
    }

    private String greetingText() {
        switch (lang()) {
            case "en": return "Good morning! Wake up, it's time to start your day. Neelu is here with you.";
            case "hi": return "सुप्रभात! उठ जाओ, तुम्हारा दिन शुरू करने का समय हो गया है। नीलू तुम्हारे साथ है।";
            case "ta": return "காலை வணக்கம்! எழுந்திரு, உன் நாளைத் தொடங்க நேரம் வந்துவிட்டது. ஸெல்லா உன்னுடன் இருக்கிறாள்.";
            case "ml":
            case "manglish":
            default:
                // Malayalam script so the ml-IN voice pronounces it correctly
                // even when the UI language is Manglish.
                return "സുപ്രഭാതം! എഴുന്നേൽക്ക്, നിന്റെ ദിവസം തുടങ്ങാൻ സമയമായി. നീലു നിന്റെ കൂടെയുണ്ട്.";
        }
    }

    private Locale greetingLocale() {
        switch (lang()) {
            case "en": return Locale.forLanguageTag("en-IN");
            case "hi": return Locale.forLanguageTag("hi-IN");
            case "ta": return Locale.forLanguageTag("ta-IN");
            default: return Locale.forLanguageTag("ml-IN");
        }
    }

    @Override protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        if (Build.VERSION.SDK_INT >= 27) {
            setShowWhenLocked(true);
            setTurnScreenOn(true);
        }
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON
                | WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED
                | WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setGravity(Gravity.CENTER);
        root.setPadding(dp(28), dp(28), dp(28), dp(28));
        root.setBackgroundColor(Color.parseColor("#140A12"));

        TextView title = new TextView(this);
        title.setText("NEELU");
        title.setTextColor(Color.parseColor("#FF7A9E"));
        title.setTextSize(34);
        title.setGravity(Gravity.CENTER);
        root.addView(title);

        TextView clock = new TextView(this);
        clock.setText(new SimpleDateFormat("h:mm a", Locale.getDefault())
                .format(new Date()));
        clock.setTextColor(Color.WHITE);
        clock.setTextSize(52);
        clock.setGravity(Gravity.CENTER);
        root.addView(clock);

        TextView msg = new TextView(this);
        msg.setText(greetingText());
        msg.setTextColor(Color.parseColor("#E8E8E8"));
        msg.setTextSize(18);
        msg.setGravity(Gravity.CENTER);
        msg.setPadding(0, dp(16), 0, dp(28));
        root.addView(msg);

        Button snooze = new Button(this);
        snooze.setText("Snooze 5 min");
        snooze.setAllCaps(false);
        snooze.setTextSize(18);
        snooze.setOnClickListener(v -> {
            AlarmScheduler.snooze(this, 5);
            done(false);
        });
        root.addView(snooze);

        Button up = new Button(this);
        up.setText("I'm up");
        up.setAllCaps(false);
        up.setTextSize(18);
        up.setOnClickListener(v -> done(true));
        LinearLayout.LayoutParams upLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT);
        upLp.topMargin = dp(14);
        root.addView(up, upLp);

        setContentView(root);

        vibrator = (Vibrator) getSystemService(VIBRATOR_SERVICE);
        if (vibrator != null) {
            long[] pattern = {0, 500, 300, 500, 300, 500};
            try {
                if (Build.VERSION.SDK_INT >= 26) {
                    vibrator.vibrate(VibrationEffect.createWaveform(pattern, -1));
                } else {
                    vibrator.vibrate(pattern, -1);
                }
            } catch (Exception ignored) { }
        }

        tts = new TextToSpeech(this, status -> {
            ttsReady = status == TextToSpeech.SUCCESS;
            if (ttsReady) speakGreeting();
        });
    }

    private void speakGreeting() {
        if (finished || !ttsReady || greetCount >= 5) return;
        greetCount++;
        int r = tts.setLanguage(greetingLocale());
        if (r == TextToSpeech.LANG_MISSING_DATA
                || r == TextToSpeech.LANG_NOT_SUPPORTED) {
            // Fall back to the device default voice rather than silence.
            tts.setLanguage(Locale.getDefault());
        }
        tts.speak(greetingText(), TextToSpeech.QUEUE_FLUSH, null, "zella_wake");
        handler.postDelayed(this::speakGreeting, 20_000);
    }

    private void done(boolean openApp) {
        finished = true;
        handler.removeCallbacksAndMessages(null);
        if (tts != null) { tts.stop(); }
        if (vibrator != null) vibrator.cancel();
        NotificationManager nm =
                (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        if (nm != null) nm.cancel(WakeAlarmReceiver.NOTIF_ID);
        if (openApp) {
            Intent i = new Intent(this, MainActivity.class);
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK
                    | Intent.FLAG_ACTIVITY_SINGLE_TOP);
            try { startActivity(i); } catch (Exception ignored) { }
        }
        finish();
    }

    private int dp(int v) {
        return (int) (v * getResources().getDisplayMetrics().density);
    }

    @Override protected void onDestroy() {
        finished = true;
        handler.removeCallbacksAndMessages(null);
        if (tts != null) { tts.stop(); tts.shutdown(); }
        if (vibrator != null) vibrator.cancel();
        super.onDestroy();
    }
}
