"use strict";
/* ZELLA web mode (v1.3.3) — Created by Aabith.
   Loaded before app.js in docs/app/ only (never in the Android APK).
   - window.ZELLA_WEB routes Android-only features to an honest popup
     with the Android download instead of dead/fake behaviour.
   - First use asks permission before connecting a Gemini API key.
     The key uses the same localStorage entry as the main site demo
     ("zella_gemini_key"), so it carries over on the same domain, and
     is sent only to Google Gemini (app.js geminiDirect132).
   - Keyboard-inset tracking for the fixed chat composer
     (shared v1.3.3 chat layout in app.js/style.css + web.css). */
window.ZELLA_WEB = true;
/* Same APK URL as the main site (docs/script.js APK_URL). */
window.ZELLA_APK_URL =
  "https://github.com/its-me-aabith/zella-malayali-ai-friend/releases/download/v1.0.4/ZELLA.apk";

(function () {
  var APK_URL = window.ZELLA_APK_URL;
  var KEY_LS = "zella_gemini_key"; /* same entry as docs/script.js SITE_KEY_LS */
  var KEY_CHOICE_LS = "zella_web_key_choice"; /* "allowed" | "declined" */

  /* ---------- web-only strings: English / Manglish / Malayalam ---------- */
  var WEB_I18N = {
    en: {
      limitTitle: "Download the Android version for more features",
      download: "Download Android App",
      close: "Close",
      feature: {
        overlay: "Floating Zella over other apps works only in the Android app. In the browser she floats inside this page only.",
        fingerprint: "Fingerprint / PIN unlock works only in the Android app. On web, login is with your name.",
        nativeWake: "Wake alarm while the app is closed works only in the Android app. On web, keep this tab open.",
        wake: "Wake-up is set. On web it rings only while this tab stays open — for a closed-app alarm, use the Android app.",
        appControls: "Opening and closing phone apps works only in the Android app.",
        careAlerts: "Care alerts and reminders in the background work only in the Android app. On web they show while this tab is open.",
      },
      appOpenWeb: "I cannot open the {name} app from the browser. That works in the Android app — download it for app controls.",
      appCloseWeb: "I cannot close the {name} app from the browser. That works in the Android app.",
      settingsTitle: "Zella Android App",
      settingsText: "More features — floating over other apps, fingerprint unlock, wake alarm and background care alerts — are in the Android version.",
      backSite: "Back to website",
      keyTitle: "Connect online chat?",
      keyBody: "Zella works offline without any key. With your own free Gemini API key she can also reply online. The key stays only in this browser and is sent only to Google Gemini. Allow connecting?",
      keyAllow: "Allow",
      keyDecline: "Not now — offline",
      keyOfflineNote: "Okay, offline mode only. You can add a key later in Settings.",
      keyDone: "Done",
    },
    manglish: {
      limitTitle: "More features-inu Android version download cheyyu",
      download: "Android App Download Cheyyu",
      close: "Close",
      feature: {
        overlay: "Mattu apps-inte mukalil floating Zella Android app-il mathrame pattullu. Browser-il ee page-inte ullil mathram float cheyyum.",
        fingerprint: "Fingerprint / PIN unlock Android app-il mathrame pattullu. Web-il peru vechu login cheyyam.",
        nativeWake: "App closed aayalum wake alarm Android app-il mathrame pattullu. Web-il ee tab open aayirikkanam.",
        wake: "Wake-up set aayi. Web-il ee tab open aayirikkumbol mathrame ring cheyyullu — app closed aayalum alarm venamenkil Android app use cheyyu.",
        appControls: "Phone apps open/close cheyyunnathu Android app-il mathrame pattullu.",
        careAlerts: "Background care alerts-um reminders-um Android app-il mathrame pattullu. Web-il ee tab open aayirikkumbol kaanikkum.",
      },
      appOpenWeb: "Browser-il ninnu {name} app open cheyyan enikku pattilla. Athu Android app-il work aakum — app controls-inu athu download cheyyu.",
      appCloseWeb: "Browser-il ninnu {name} app close cheyyan enikku pattilla. Athu Android app-il work aakum.",
      settingsTitle: "Zella Android App",
      settingsText: "Kooduthal features — mattu apps-inte mukalil floating, fingerprint unlock, wake alarm, background care alerts — Android version-il undu.",
      backSite: "Website-ilekku thirichu",
      keyTitle: "Online chat connect cheyyatte?",
      keyBody: "Key illathe Zella offline work cheyyum. Ninte swantham free Gemini API key undenkil online-um reply tharam. Key ee browser-il mathram, Google Gemini-kku mathram pokum. Connect cheyyan allow cheyyamo?",
      keyAllow: "Allow",
      keyDecline: "Ippo venda — offline",
      keyOfflineNote: "Sheri, offline mode mathram. Pinneedu Settings-il key add cheyyam.",
      keyDone: "Done",
    },
    ml: {
      limitTitle: "കൂടുതൽ ഫീച്ചറുകൾക്ക് Android പതിപ്പ് ഡൗൺലോഡ് ചെയ്യൂ",
      download: "Android ആപ്പ് ഡൗൺലോഡ് ചെയ്യൂ",
      close: "അടയ്ക്കൂ",
      feature: {
        overlay: "മറ്റ് ആപ്പുകൾക്ക് മുകളിൽ ഫ്ലോട്ടിംഗ് Zella Android ആപ്പിൽ മാത്രമേ കഴിയൂ. ബ്രൗസറിൽ ഈ പേജിനുള്ളിൽ മാത്രം ഫ്ലോട്ട് ചെയ്യും.",
        fingerprint: "വിരലടയാളം / PIN അൺലോക്ക് Android ആപ്പിൽ മാത്രമേ കഴിയൂ. വെബിൽ പേര് വെച്ച് ലോഗിൻ ചെയ്യാം.",
        nativeWake: "ആപ്പ് അടച്ചാലും വേക്ക് അലാറം Android ആപ്പിൽ മാത്രമേ കഴിയൂ. വെബിൽ ഈ ടാബ് തുറന്നിരിക്കണം.",
        wake: "ഉണർത്തൽ സെറ്റ് ചെയ്തു. വെബിൽ ഈ ടാബ് തുറന്നിരിക്കുമ്പോൾ മാത്രമേ മുഴങ്ങൂ — ആപ്പ് അടച്ചാലും അലാറത്തിന് Android ആപ്പ് ഉപയോഗിക്കൂ.",
        appControls: "ഫോൺ ആപ്പുകൾ തുറക്കുന്നതും അടയ്ക്കുന്നതും Android ആപ്പിൽ മാത്രമേ കഴിയൂ.",
        careAlerts: "പശ്ചാത്തല പരിചരണ അലേർട്ടുകളും ഓർമ്മപ്പെടുത്തലുകളും Android ആപ്പിൽ മാത്രമേ കഴിയൂ. വെബിൽ ഈ ടാബ് തുറന്നിരിക്കുമ്പോൾ കാണിക്കും.",
      },
      appOpenWeb: "ബ്രൗസറിൽ നിന്ന് {name} ആപ്പ് തുറക്കാൻ എനിക്ക് കഴിയില്ല. അത് Android ആപ്പിൽ പ്രവർത്തിക്കും — ആപ്പ് നിയന്ത്രണങ്ങൾക്ക് അത് ഡൗൺലോഡ് ചെയ്യൂ.",
      appCloseWeb: "ബ്രൗസറിൽ നിന്ന് {name} ആപ്പ് അടയ്ക്കാൻ എനിക്ക് കഴിയില്ല. അത് Android ആപ്പിൽ പ്രവർത്തിക്കും.",
      settingsTitle: "Zella Android ആപ്പ്",
      settingsText: "കൂടുതൽ ഫീച്ചറുകൾ — മറ്റ് ആപ്പുകൾക്ക് മുകളിൽ ഫ്ലോട്ടിംഗ്, വിരലടയാള അൺലോക്ക്, വേക്ക് അലാറം, പശ്ചാത്തല പരിചരണ അലേർട്ടുകൾ — Android പതിപ്പിലുണ്ട്.",
      backSite: "വെബ്സൈറ്റിലേക്ക് മടങ്ങൂ",
      keyTitle: "ഓൺലൈൻ ചാറ്റ് കണക്ട് ചെയ്യട്ടെ?",
      keyBody: "കീ ഇല്ലാതെ Zella ഓഫ്‌ലൈൻ പ്രവർത്തിക്കും. നിങ്ങളുടെ സ്വന്തം സൗജന്യ Gemini API കീ ഉണ്ടെങ്കിൽ ഓൺലൈനിലും മറുപടി തരാം. കീ ഈ ബ്രൗസറിൽ മാത്രം, Google Gemini-ക്ക് മാത്രം പോകും. കണക്ട് ചെയ്യാൻ അനുവദിക്കാമോ?",
      keyAllow: "അനുവദിക്കൂ",
      keyDecline: "ഇപ്പോൾ വേണ്ട — ഓഫ്‌ലൈൻ",
      keyOfflineNote: "ശരി, ഓഫ്‌ലൈൻ മോഡ് മാത്രം. പിന്നീട് ക്രമീകരണങ്ങളിൽ കീ ചേർക്കാം.",
      keyDone: "കഴിഞ്ഞു",
    },
  };
  function webLang() {
    try {
      var l = typeof lang === "function" ? lang() : "";
      return WEB_I18N[l] ? l : "manglish";
    } catch (e) { return "manglish"; }
  }
  function webT(key, vars) {
    var s = (WEB_I18N[webLang()] || WEB_I18N.manglish)[key] || key;
    if (vars) for (var k in vars) s = s.split("{" + k + "}").join(vars[k]);
    return s;
  }
  window.zellaWebText = webT;

  /* ---------- carry the main-site language into a fresh web app ---------- */
  try {
    if (!localStorage.getItem("zella2_state")) {
      var siteLang = localStorage.getItem("zella-site-lang");
      var mapped = { en: "en", mg: "manglish", ml: "ml" }[siteLang];
      if (mapped)
        localStorage.setItem("zella2_state", JSON.stringify({ settings: { lang: mapped } }));
    }
  } catch (e) {}

  /* ---------- avatar: data URI from avatar.js, no binary file ---------- */
  try {
    if (window.ZELLA_AVATAR)
      document.querySelectorAll('img[src="zella-avatar.jpg"]').forEach(function (i) {
        i.src = window.ZELLA_AVATAR;
      });
  } catch (e) {}

  /* ---------- /api/* has no server on GitHub Pages: answer offline ----------
     Same approach as the Android shell, so the local brain / own-key
     Gemini path in app.js is used and nothing fakes a server reply. */
  var realFetch = window.fetch ? window.fetch.bind(window) : null;
  if (realFetch) {
    window.fetch = function (url, opts) {
      var u = String(url || "");
      if (u.indexOf("/api/status") !== -1)
        return Promise.resolve(new Response(JSON.stringify({
          gemini_configured: false, model: "", web: true,
          languages: ["en", "manglish", "ml"],
        }), { status: 200, headers: { "Content-Type": "application/json" } }));
      if (u.indexOf("/api/gemini/test") !== -1)
        return Promise.resolve(new Response(JSON.stringify({
          ok: false, error: "No key saved. Offline mode only.",
        }), { status: 200, headers: { "Content-Type": "application/json" } }));
      if (u.indexOf("/api/") !== -1)
        return Promise.reject(new Error("offline-web")); /* app.js falls back offline */
      return realFetch(url, opts);
    };
  }

  /* ---------- Android-only feature popup (once per feature per session) ---------- */
  var shownThisSession = {};
  var popupEl = null, popupTimer = null;
  function buildPopup() {
    popupEl = document.createElement("div");
    popupEl.id = "webLimitPopup";
    popupEl.className = "hidden";
    popupEl.setAttribute("role", "status");
    popupEl.setAttribute("aria-live", "polite");
    popupEl.innerHTML =
      '<p class="web-limit-title"></p><p class="web-limit-text muted small"></p>' +
      '<div class="row"><a class="btn primary web-limit-download" href="' + APK_URL + '"></a>' +
      '<button class="btn soft web-limit-close" type="button"></button></div>';
    document.body.appendChild(popupEl);
    popupEl.querySelector(".web-limit-close").onclick = hidePopup;
    popupEl.addEventListener("mouseenter", function () { clearTimeout(popupTimer); });
    popupEl.addEventListener("mouseleave", function () { armPopupTimer(3000); });
    popupEl.addEventListener("focusin", function () { clearTimeout(popupTimer); });
    popupEl.addEventListener("focusout", function () { armPopupTimer(3000); });
  }
  function armPopupTimer(ms) {
    clearTimeout(popupTimer);
    popupTimer = setTimeout(hidePopup, ms || 5500); /* auto-vanish ~5-6s */
  }
  function hidePopup() {
    clearTimeout(popupTimer);
    if (popupEl) popupEl.classList.add("hidden");
  }
  window.zellaWebLimit = function (feature) {
    feature = feature || "appControls";
    if (shownThisSession[feature]) return false; /* never nag twice per session */
    shownThisSession[feature] = true;
    if (!popupEl) buildPopup();
    var dict = WEB_I18N[webLang()];
    popupEl.querySelector(".web-limit-title").textContent = dict.limitTitle;
    popupEl.querySelector(".web-limit-text").textContent =
      dict.feature[feature] || dict.feature.appControls;
    popupEl.querySelector(".web-limit-download").textContent = dict.download;
    popupEl.querySelector(".web-limit-close").textContent = dict.close;
    popupEl.classList.remove("hidden");
    armPopupTimer(5500);
    return true;
  };

  /* ---------- first-use Gemini key permission flow ---------- */
  function savedKey() {
    try { return (localStorage.getItem(KEY_LS) || "").trim(); } catch (e) { return ""; }
  }
  function keyChoice() {
    try { return localStorage.getItem(KEY_CHOICE_LS) || ""; } catch (e) { return ""; }
  }
  function setKeyChoice(v) {
    try { localStorage.setItem(KEY_CHOICE_LS, v); } catch (e) {}
  }
  var keyModalEl = null;
  function closeKeyModal() { if (keyModalEl) keyModalEl.classList.add("hidden"); }
  function appT(key) {
    try { return typeof t === "function" ? t(key) : key; } catch (e) { return key; }
  }
  function renderKeyState() {
    if (!keyModalEl) return;
    var st = keyModalEl.querySelector("#webKeyState");
    if (st) st.textContent = savedKey() ? appT("apiKeySaved") : appT("apiKeyNotSaved");
  }
  function showKeyForm() {
    var body = keyModalEl.querySelector(".web-key-body");
    body.innerHTML =
      '<label><span></span><input id="webKeyInput" type="password" autocomplete="off" ' +
      'autocapitalize="off" spellcheck="false"></label>' +
      '<p class="muted small" id="webKeyState"></p>' +
      '<div class="row">' +
      '<button class="btn primary" type="button" id="webKeySave"></button>' +
      '<button class="btn soft" type="button" id="webKeyShow"></button>' +
      '<button class="btn soft" type="button" id="webKeyClear"></button></div>' +
      '<div class="row" style="margin-top:.5rem">' +
      '<button class="btn soft" type="button" id="webKeyTest"></button>' +
      '<button class="btn soft" type="button" id="webKeyDone"></button></div>' +
      '<p class="muted small web-key-help"></p><p class="muted small" id="webKeyOut"></p>';
    body.querySelector("label span").textContent = appT("apiKey");
    var inp = body.querySelector("#webKeyInput");
    inp.placeholder = appT("apiKeyPh");
    body.querySelector(".web-key-help").textContent = appT("apiKeyHelp");
    var saveBtn = body.querySelector("#webKeySave");
    var showBtn = body.querySelector("#webKeyShow");
    var clearBtn = body.querySelector("#webKeyClear");
    var testBtn = body.querySelector("#webKeyTest");
    var doneBtn = body.querySelector("#webKeyDone");
    var out = body.querySelector("#webKeyOut");
    saveBtn.textContent = appT("apiKeySave");
    showBtn.textContent = appT("apiKeyShow");
    clearBtn.textContent = appT("apiKeyClear");
    testBtn.textContent = appT("testConn");
    doneBtn.textContent = webT("keyDone");
    renderKeyState();

    function saveEntered() {
      var v = inp.value.trim();
      if (!v) return false;
      /* delegate to the Settings key UI: same localStorage entry,
         same status/toast handling as the app */
      var settingsInp = document.querySelector("#apiKeyInput");
      var settingsSave = document.querySelector("#apiKeySaveBtn");
      if (settingsInp && settingsSave) {
        settingsInp.value = v;
        settingsSave.click();
      } else {
        try { localStorage.setItem(KEY_LS, v); } catch (e) {}
      }
      inp.value = ""; inp.type = "password";
      showBtn.textContent = appT("apiKeyShow");
      renderKeyState();
      return true;
    }
    saveBtn.onclick = function () {
      if (!saveEntered()) { out.textContent = appT("apiKeyEmpty"); return; }
      out.textContent = appT("apiKeySaved");
    };
    showBtn.onclick = function () {
      var show = inp.type === "password";
      inp.type = show ? "text" : "password";
      showBtn.textContent = appT(show ? "apiKeyHide" : "apiKeyShow");
    };
    clearBtn.onclick = function () {
      var settingsClear = document.querySelector("#apiKeyClearBtn");
      if (settingsClear) settingsClear.click();
      else { try { localStorage.removeItem(KEY_LS); } catch (e) {} }
      inp.value = "";
      out.textContent = appT("apiKeyRemoved");
      renderKeyState();
    };
    testBtn.onclick = async function () {
      if (inp.value.trim()) saveEntered();
      if (!savedKey()) { out.textContent = appT("apiKeyNotSaved"); renderKeyState(); return; }
      out.textContent = appT("apiKeyTesting");
      try {
        var g = await geminiDirect132("Hai ennu mathram parayu", []);
        if (g.reply) {
          setGeminiStatus("connected", g.model || "");
          out.textContent = appT("apiKeyOk") + " Reply: " + g.reply;
        } else {
          geminiErrorToast132(g.error);
          out.textContent = appT(g.error === "quota" ? "apiKeyQuota"
            : g.error === "net" ? "apiKeyNet" : "apiKeyBad");
        }
      } catch (e) { out.textContent = appT("apiKeyNet"); }
      renderKeyState();
    };
    doneBtn.onclick = closeKeyModal;
    setTimeout(function () { inp.focus(); }, 60);
  }
  function showKeyPermission() {
    if (!keyModalEl) {
      keyModalEl = document.createElement("div");
      keyModalEl.id = "webKeyModal";
      keyModalEl.className = "hidden";
      keyModalEl.setAttribute("role", "dialog");
      keyModalEl.setAttribute("aria-modal", "true");
      keyModalEl.innerHTML =
        '<div class="modal-card card web-key-card"><h3 class="web-key-title"></h3>' +
        '<div class="web-key-body"></div></div>';
      document.body.appendChild(keyModalEl);
    }
    keyModalEl.querySelector(".web-key-title").textContent = webT("keyTitle");
    var body = keyModalEl.querySelector(".web-key-body");
    body.innerHTML =
      '<p class="muted web-key-text"></p><div class="row">' +
      '<button class="btn primary" type="button" id="webKeyAllow"></button>' +
      '<button class="btn soft" type="button" id="webKeyDecline"></button></div>';
    body.querySelector(".web-key-text").textContent = webT("keyBody");
    var allowBtn = body.querySelector("#webKeyAllow");
    var declineBtn = body.querySelector("#webKeyDecline");
    allowBtn.textContent = webT("keyAllow");
    declineBtn.textContent = webT("keyDecline");
    allowBtn.onclick = function () { setKeyChoice("allowed"); showKeyForm(); };
    declineBtn.onclick = function () {
      setKeyChoice("declined");
      closeKeyModal();
      try { if (typeof toast === "function") toast(webT("keyOfflineNote")); } catch (e) {}
    };
    keyModalEl.classList.remove("hidden");
  }
  function maybeAskKeyPermission() {
    if (savedKey() || keyChoice()) return; /* carried-over key or already asked */
    var tries = 0;
    var iv = setInterval(function () {
      tries++;
      var loggedIn = false;
      try { loggedIn = !!(typeof S !== "undefined" && S.loggedIn); } catch (e) {}
      var tutorial = document.querySelector("#tutorial");
      var tutorialOpen = tutorial && !tutorial.classList.contains("hidden");
      if (loggedIn && !tutorialOpen) {
        clearInterval(iv);
        if (!savedKey() && !keyChoice()) showKeyPermission();
      } else if (tries > 600) clearInterval(iv); /* ~10 min, then stop watching */
    }, 1000);
  }

  /* ---------- settings: Android download always available ---------- */
  function renderDownloadCard() {
    var card = document.querySelector("#webDownloadCard");
    if (!card) return;
    card.querySelector(".web-dl-title").textContent = webT("settingsTitle");
    card.querySelector(".web-dl-text").textContent = webT("settingsText");
    card.querySelector(".web-dl-btn").textContent = webT("download");
    card.querySelector(".web-dl-back").textContent = webT("backSite");
  }
  function buildDownloadCard() {
    var profile = document.querySelector("#screen-profile");
    if (!profile || document.querySelector("#webDownloadCard")) return;
    var card = document.createElement("div");
    card.className = "card";
    card.id = "webDownloadCard";
    card.innerHTML =
      '<b class="web-dl-title"></b><p class="muted small web-dl-text"></p>' +
      '<div class="row"><a class="btn primary web-dl-btn" href="' + APK_URL + '"></a>' +
      '<a class="btn soft web-dl-back" href="../"></a></div>';
    profile.appendChild(card);
    renderDownloadCard();
  }

  /* ---------- chat keyboard safety ----------
     Fixed composer, independent #messages scroll and the down-arrow
     (#scrollBottomBtn, shown only when scrolled up) are the shared
     v1.3.3 implementation in app.js/style.css. Web adds the
     visual-viewport keyboard inset for browsers where 100dvh does
     not shrink with the on-screen keyboard (web.css uses --web-kb). */
  function initKeyboardInset() {
    if (!window.visualViewport) return;
    var vv = window.visualViewport;
    var onVv = function () {
      var inset = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      document.documentElement.style.setProperty("--web-kb", Math.round(inset) + "px");
      document.body.classList.toggle("web-kb-open", inset > 80);
    };
    vv.addEventListener("resize", onVv);
    vv.addEventListener("scroll", onVv);
    onVv();
  }

  /* ---------- init after app.js ---------- */
  function initWeb() {
    buildDownloadCard();
    initKeyboardInset();
    maybeAskKeyPermission();
    /* background care alerts: enabling proactive messages on web */
    document.addEventListener("change", function (e) {
      if (e.target && e.target.id === "liveProactive120" && e.target.checked)
        window.zellaWebLimit("careAlerts");
      if (e.target && e.target.id === "langSelect") {
        renderDownloadCard();
        /* keep the main site language in step with the app */
        try {
          var back = { en: "en", manglish: "mg", ml: "ml" }[e.target.value];
          if (back) localStorage.setItem("zella-site-lang", back);
        } catch (err) {}
      }
    });
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", initWeb);
  else initWeb();

  window.ZELLA_WEB_TEST = {
    shownThisSession: shownThisSession,
    webT: webT,
    maybeAskKeyPermission: maybeAskKeyPermission,
  };
})();
