package com.aabith.zella;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.view.ViewGroup;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Locale;

/** ZELLA offline Android shell. Created by Aabith.
 *  Wraps the bundled web UI in a WebView; native bridges provide the
 *  speech synthesis / recognition that Android WebView lacks. */
public class MainActivity extends Activity {
    private WebView web;
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private SpeechRecognizer recognizer;
    private ValueCallback<Uri[]> fileCallback;
    private static final int REQ_PERMS = 41;
    private static final int REQ_FILE = 42;

    @Override protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        FrameLayout root = new FrameLayout(this);
        web = new WebView(this);
        root.addView(web, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        setContentView(root);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setSupportZoom(false);

        web.addJavascriptInterface(new Bridge(), "AndroidBridge");

        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
                Uri u = req.getUrl();
                String url = u.toString();
                if (url.startsWith("file:///android_asset/")) return false;
                if (url.startsWith("http://") || url.startsWith("https://")
                        || url.startsWith("intent:") || url.startsWith("mailto:")) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW, u)); }
                    catch (Exception ignored) { }
                    return true;
                }
                return false;
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override public void onPermissionRequest(final PermissionRequest req) {
                runOnUiThread(() -> {
                    requestRuntimePerms();
                    req.grant(req.getResources());
                });
            }
            @Override public boolean onShowFileChooser(WebView v,
                    ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = cb;
                Intent i = params.createIntent();
                try { startActivityForResult(i, REQ_FILE); return true; }
                catch (Exception e) { fileCallback = null; return false; }
            }
        });

        tts = new TextToSpeech(this, status -> {
            ttsReady = status == TextToSpeech.SUCCESS;
            if (ttsReady) {
                tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                    @Override public void onStart(String id) { }
                    @Override public void onDone(String id) { jsCallback(id, true); }
                    @Override public void onError(String id) { jsCallback(id, false); }
                });
            }
        });

        requestRuntimePerms();
        web.loadUrl("file:///android_asset/index.html");
    }

    private void requestRuntimePerms() {
        ArrayList<String> need = new ArrayList<>();
        String[] perms = { Manifest.permission.CAMERA, Manifest.permission.RECORD_AUDIO,
                Manifest.permission.POST_NOTIFICATIONS };
        for (String p : perms) {
            if (p.equals(Manifest.permission.POST_NOTIFICATIONS)
                    && Build.VERSION.SDK_INT < 33) continue;
            if (checkSelfPermission(p) != PackageManager.PERMISSION_GRANTED) need.add(p);
        }
        if (!need.isEmpty())
            requestPermissions(need.toArray(new String[0]), REQ_PERMS);
    }

    private void jsCallback(String id, boolean ok) {
        runOnUiThread(() -> web.evaluateJavascript(
                "window.__zellaTtsDone && window.__zellaTtsDone("
                        + JSONObject.quote(id) + "," + ok + ")", null));
    }

    public class Bridge {
        @JavascriptInterface public boolean isAndroid() { return true; }

        @JavascriptInterface public void openWebsite() {
            runOnUiThread(() -> {
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW,
                            Uri.parse("https://its-me-aabith.github.io/neelu-malayali-ai-friend/")));
                } catch (Exception ignored) { }
            });
        }

        /** Returns false immediately if TTS/language unavailable. */
        @JavascriptInterface public boolean speak(String text, String langTag,
                                                   double pitch, double rate, String id) {
            if (!ttsReady || text == null || text.isEmpty()) return false;
            Locale loc = Locale.forLanguageTag(langTag == null ? "ml-IN" : langTag);
            int r = tts.setLanguage(loc);
            if (r == TextToSpeech.LANG_MISSING_DATA
                    || r == TextToSpeech.LANG_NOT_SUPPORTED) return false;
            tts.setPitch((float) pitch);
            tts.setSpeechRate((float) rate);
            return tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, id)
                    == TextToSpeech.SUCCESS;
        }

        @JavascriptInterface public void stopSpeak() {
            if (ttsReady) tts.stop();
        }

        @JavascriptInterface public boolean recognitionAvailable() {
            return SpeechRecognizer.isRecognitionAvailable(MainActivity.this);
        }

        @JavascriptInterface public void startRecognition(final String langTag) {
            runOnUiThread(() -> {
                if (!SpeechRecognizer.isRecognitionAvailable(MainActivity.this)) {
                    recogEvent("error", null);
                    return;
                }
                if (recognizer != null) { recognizer.destroy(); recognizer = null; }
                recognizer = SpeechRecognizer.createSpeechRecognizer(MainActivity.this);
                recognizer.setRecognitionListener(new RecognitionListener() {
                    @Override public void onResults(Bundle b) {
                        ArrayList<String> m = b.getStringArrayList(
                                SpeechRecognizer.RESULTS_RECOGNITION);
                        recogEvent("result", m);
                    }
                    @Override public void onPartialResults(Bundle b) {
                        ArrayList<String> m = b.getStringArrayList(
                                SpeechRecognizer.RESULTS_RECOGNITION);
                        recogEvent("partial", m);
                    }
                    @Override public void onError(int e) { recogEvent("error", null); }
                    @Override public void onEndOfSpeech() { recogEvent("end", null); }
                    @Override public void onReadyForSpeech(Bundle b) { }
                    @Override public void onBeginningOfSpeech() { }
                    @Override public void onRmsChanged(float v) { }
                    @Override public void onBufferReceived(byte[] b) { }
                    @Override public void onEvent(int t, Bundle b) { }
                });
                Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
                i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL,
                        RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
                i.putExtra(RecognizerIntent.EXTRA_LANGUAGE,
                        langTag == null ? "ml-IN" : langTag);
                i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
                i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5);
                try { recognizer.startListening(i); }
                catch (Exception e) { recogEvent("error", null); }
            });
        }

        @JavascriptInterface public void stopRecognition() {
            runOnUiThread(() -> { if (recognizer != null) recognizer.stopListening(); });
        }

        /* ---- floating avatar overlay ---- */
        @JavascriptInterface public boolean overlayGranted() {
            return Settings.canDrawOverlays(MainActivity.this);
        }
        @JavascriptInterface public void requestOverlay() {
            runOnUiThread(() -> {
                try {
                    Intent i = new Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
                            Uri.parse("package:" + getPackageName()));
                    startActivity(i);
                } catch (Exception ignored) { }
            });
        }
        @JavascriptInterface public boolean startFloating() {
            if (!Settings.canDrawOverlays(MainActivity.this)) return false;
            Intent i = new Intent(MainActivity.this, FloatingService.class);
            if (Build.VERSION.SDK_INT >= 26) startForegroundService(i);
            else startService(i);
            getSharedPreferences("zella", MODE_PRIVATE).edit()
                    .putBoolean("floating", true).apply();
            return true;
        }
        @JavascriptInterface public void stopFloating() {
            stopService(new Intent(MainActivity.this, FloatingService.class));
            getSharedPreferences("zella", MODE_PRIVATE).edit()
                    .putBoolean("floating", false).apply();
        }
        @JavascriptInterface public boolean floatingOn() {
            return getSharedPreferences("zella", MODE_PRIVATE)
                    .getBoolean("floating", false);
        }
    }

    @Override protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        String screen = intent != null ? intent.getStringExtra("screen") : null;
        if (screen != null && web != null) {
            web.evaluateJavascript(
                    "window.show && show(" + JSONObject.quote(screen) + ")", null);
        }
    }

    private void recogEvent(String type, ArrayList<String> matches) {
        JSONArray arr = new JSONArray();
        if (matches != null) for (String m : matches) arr.put(m);
        final String js = "window.__zellaRecog && window.__zellaRecog("
                + JSONObject.quote(type) + "," + arr.toString() + ")";
        runOnUiThread(() -> web.evaluateJavascript(js, null));
    }

    @Override protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req == REQ_FILE && fileCallback != null) {
            Uri[] out = null;
            if (res == RESULT_OK && data != null && data.getData() != null)
                out = new Uri[]{ data.getData() };
            fileCallback.onReceiveValue(out);
            fileCallback = null;
        }
    }

    @Override public void onBackPressed() {
        if (web != null && web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    @Override protected void onDestroy() {
        if (tts != null) { tts.stop(); tts.shutdown(); }
        if (recognizer != null) recognizer.destroy();
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
