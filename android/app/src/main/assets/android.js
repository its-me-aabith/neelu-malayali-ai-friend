/* NEELU Android offline shell glue — Created by Aabith.
   Loaded before app.js inside the APK only.
   - /api/* has no server in the APK: answer offline so the local brain replies.
   - Android WebView has no speechSynthesis / SpeechRecognition: bridge to native.
   - Adds a clear "Switch to Website Mode" action for online features. */
(function () {
  "use strict";
  window.ZELLA_ANDROID = true;
  var WEBSITE = "https://www.instagram.com/its.me_aabith_"; /* TODO v1.5.0: set Vercel website URL after deploy */

  /* ---------- /api/* offline shim ---------- */
  var realFetch = window.fetch ? window.fetch.bind(window) : null;
  window.fetch = function (url, opts) {
    var u = String(url || "");
    if (u.indexOf("/api/status") !== -1) {
      return Promise.resolve(new Response(JSON.stringify({
        gemini_configured: false, model: "", android_offline: true,
        languages: ["en", "manglish", "ml", "hi", "ta"]
      }), { status: 200, headers: { "Content-Type": "application/json" } }));
    }
    if (u.indexOf("/api/gemini/test") !== -1) {
      return Promise.resolve(new Response(JSON.stringify({
        ok: false,
        error: "APK offline mode aanu. Online Gemini-kku Website Mode-il poku (swantham free key vechu)."
      }), { status: 200, headers: { "Content-Type": "application/json" } }));
    }
    if (u.indexOf("/api/") !== -1) {
      /* reject so app.js falls back to the local offline brain */
      return Promise.reject(new Error("offline-android"));
    }
    if (!realFetch) return Promise.reject(new Error("no-fetch"));
    return realFetch(url, opts);
  };

  /* ---------- native TTS shim ---------- */
  var ttsSeq = 0, ttsPending = {};
  window.__zellaTtsDone = function (id, ok) {
    var u = ttsPending[id];
    if (!u) return;
    delete ttsPending[id];
    var fn = ok ? u.onend : u.onerror;
    if (fn) try { fn(); } catch (e) {}
  };
  function Utterance(text) {
    this.text = text || ""; this.lang = "ml-IN"; this.voice = null;
    this.pitch = 1; this.rate = 1; this.onend = null; this.onerror = null;
  }
  window.SpeechSynthesisUtterance = Utterance;
  var VOICES = [
    { name: "Android Malayalam", lang: "ml-IN" },
    { name: "Android English (India)", lang: "en-IN" },
    { name: "Android Hindi", lang: "hi-IN" },
    { name: "Android Tamil", lang: "ta-IN" }
  ];
  window.speechSynthesis = {
    onvoiceschanged: null,
    getVoices: function () { return VOICES.slice(); },
    speak: function (u) {
      var id = "u" + (++ttsSeq);
      ttsPending[id] = u;
      var ok = false;
      try {
        ok = window.AndroidBridge && AndroidBridge.speak(
          u.text, u.lang || "ml-IN", u.pitch || 1, u.rate || 1, id);
      } catch (e) { ok = false; }
      if (!ok) {
        delete ttsPending[id];
        setTimeout(function () { if (u.onerror) try { u.onerror(); } catch (e) {} }, 30);
      }
    },
    cancel: function () {
      try { window.AndroidBridge && AndroidBridge.stopSpeak(); } catch (e) {}
      var p = ttsPending; ttsPending = {};
      Object.keys(p).forEach(function (k) {
        if (p[k].onerror) try { p[k].onerror(); } catch (e) {}
      });
    },
    pause: function () {}, resume: function () {},
    speaking: false, pending: false, paused: false
  };

  /* ---------- native speech-recognition shim ---------- */
  var activeRecog = null;
  window.__zellaRecog = function (type, matches) {
    var r = activeRecog;
    if (!r) return;
    if ((type === "result" || type === "partial") && matches && matches.length) {
      var isFinal = type === "result";
      var res = [{ transcript: matches[0], confidence: 1 }];
      res.isFinal = isFinal;
      var ev = { results: [res], resultIndex: 0 };
      if (r.onresult) try { r.onresult(ev); } catch (e) {}
      if (isFinal) finishRecog(r);
    } else if (type === "error") {
      if (r.onerror) try { r.onerror({ error: "recognition" }); } catch (e) {}
      finishRecog(r);
    } else if (type === "end") {
      /* final result normally follows; give it a moment */
      setTimeout(function () { if (activeRecog === r) finishRecog(r); }, 1200);
    }
  };
  function finishRecog(r) {
    if (activeRecog === r) activeRecog = null;
    if (r.onend) try { r.onend(); } catch (e) {}
  }
  function AndroidRecognition() {
    this.lang = "ml-IN"; this.interimResults = false; this.maxAlternatives = 1;
    this.onresult = null; this.onerror = null; this.onend = null;
  }
  AndroidRecognition.prototype.start = function () {
    activeRecog = this;
    var ok = false;
    try {
      ok = window.AndroidBridge && AndroidBridge.recognitionAvailable();
      if (ok) AndroidBridge.startRecognition(this.lang || "ml-IN");
    } catch (e) { ok = false; }
    if (!ok) {
      var r = this;
      setTimeout(function () {
        if (r.onerror) try { r.onerror({ error: "not-available" }); } catch (e) {}
        finishRecog(r);
      }, 30);
    }
  };
  AndroidRecognition.prototype.stop = function () {
    try { window.AndroidBridge && AndroidBridge.stopRecognition(); } catch (e) {}
  };
  AndroidRecognition.prototype.abort = AndroidRecognition.prototype.stop;
  window.SpeechRecognition = AndroidRecognition;
  window.webkitSpeechRecognition = AndroidRecognition;

  /* ---------- Switch to Website Mode ---------- */
  var TXT = {
    en: { btn: "Switch to Website Mode",
          note: "This app works fully offline. For online Gemini features, switch to Website Mode and use your own free Gemini key there." },
    manglish: { btn: "Website Mode-ilekku poku",
          note: "Ee app full offline work cheyyum. Online Gemini feature-inu Website Mode-il poku, swantham free Gemini key vechu use cheyyam." },
    ml: { btn: "വെബ്സൈറ്റ് മോഡിലേക്ക് പോകൂ",
          note: "ഈ ആപ്പ് പൂർണ്ണമായും ഓഫ്‌ലൈൻ ആയി പ്രവർത്തിക്കും. ഓൺലൈൻ Gemini ഫീച്ചറുകൾക്ക് വെബ്സൈറ്റ് മോഡിലേക്ക് പോകൂ, സ്വന്തം ഫ്രീ Gemini കീ ഉപയോഗിക്കാം." },
    hi: { btn: "वेबसाइट मोड पर जाएँ",
          note: "यह ऐप पूरी तरह ऑफ़लाइन चलता है। ऑनलाइन Gemini फ़ीचर के लिए वेबसाइट मोड पर जाएँ, अपनी मुफ़्त Gemini कुंजी से उपयोग करें।" },
    ta: { btn: "இணையதள பயன்முறைக்கு செல்",
          note: "இந்த ஆப் முழுமையாக ஆஃப்லைனில் இயங்கும். ஆன்லைன் Gemini அம்சங்களுக்கு இணையதள பயன்முறைக்கு செல்லவும், உங்கள் இலவச Gemini விசையுடன் பயன்படுத்தலாம்." }
  };
  function curLang() {
    try {
      var st = JSON.parse(localStorage.getItem("zella2_state") || "{}");
      var l = (st.settings && st.settings.lang) || localStorage.getItem("zella_lang");
      if (l && TXT[l]) return l;
    } catch (e) {}
    return "manglish";
  }
  function openWebsite() {
    try {
      if (window.AndroidBridge && AndroidBridge.openWebsite) { AndroidBridge.openWebsite(); return; }
    } catch (e) {}
    window.open(WEBSITE, "_blank");
  }
  window.zellaOpenWebsite = openWebsite;

  function banner(id) {
    var t = TXT[curLang()];
    var wrap = document.createElement("div");
    wrap.className = "card";
    wrap.id = id;
    wrap.style.cssText = "margin:12px 0;text-align:center";
    var p = document.createElement("p");
    p.className = "muted small";
    p.textContent = t.note;
    var b = document.createElement("button");
    b.className = "btn primary";
    b.type = "button";
    b.textContent = t.btn;
    b.onclick = openWebsite;
    wrap.appendChild(p);
    wrap.appendChild(b);
    return wrap;
  }
  function inject() {
    var home = document.getElementById("screen-home");
    if (home && !document.getElementById("websiteModeHome")) {
      var grid = home.querySelector(".mode-grid");
      var bn = banner("websiteModeHome");
      if (grid && grid.nextSibling) home.insertBefore(bn, grid.nextSibling);
      else home.appendChild(bn);
    }
    var chat = document.getElementById("screen-chat");
    if (chat && !document.getElementById("websiteModeChat")) {
      var head = chat.querySelector(".chat-head");
      var bn2 = banner("websiteModeChat");
      bn2.style.margin = "8px 0";
      if (head && head.nextSibling) chat.insertBefore(bn2, head.nextSibling);
      else chat.appendChild(bn2);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", inject);
  else inject();
  /* language can change in Settings: refresh banner text periodically */
  setInterval(function () {
    ["websiteModeHome", "websiteModeChat"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var t = TXT[curLang()];
      var p = el.querySelector("p"), b = el.querySelector("button");
      if (p && p.textContent !== t.note) p.textContent = t.note;
      if (b && b.textContent !== t.btn) b.textContent = t.btn;
    });
  }, 1500);
})();

/* ---------- Feedback + 5-star rating + Floating avatar (Settings) ---------- */
(function () {
  "use strict";
  var T = {
    en: { fb: "Feedback & Rating", rate: "Rate NEELU", ph: "Your feedback / suggestion...",
      send: "Copy Feedback", saved: "Copied and saved on this phone. Paste it to @its.me_aabith_ on Instagram. Thank you!",
      note: "Copy copies your feedback — paste it to @its.me_aabith_ on Instagram. Your rating is also saved on this phone.",
      float: "Floating Avatar (Android)",
      floatNote: "Neelu floats over your home screen and other apps. Android will ask for 'Display over other apps' permission. Tap avatar = she speaks what she needs, tap again = mute, long-press = controls (open, talk, screen assist, music).",
      floatOn: "Turn On Floating Avatar", floatOff: "Turn Off Floating Avatar",
      floatPerm: "Permission needed: allow 'Display over other apps' for NEELU, then come back and turn it on.",
      prompt: "Enjoying NEELU? Give a rating in Settings.", later: "Later" },
    manglish: { fb: "Feedback & Rating", rate: "NEELU-vinu rating kodukku", ph: "Ninte feedback / suggestion...",
      send: "Feedback Copy Cheyyu", saved: "Copy cheythu, phone-ilum save cheythu. Instagram-il @its.me_aabith_-inu paste cheyyam. Thank you!",
      note: "Copy cheythaal feedback copy aakum — Instagram-il @its.me_aabith_-inu paste cheyyam. Rating phone-ilum save aavum.",
      float: "Floating Avatar (Android)",
      floatNote: "Neelu home screen-ilum mattu apps-inte mukalilum float cheyyum. Android 'Display over other apps' permission chodikkum. Avatar tap = avalkku enthu venam ennu parayum, veendum tap = mute, long-press = controls (open, talk, screen assist, music).",
      floatOn: "Floating Avatar On Aakku", floatOff: "Floating Avatar Off Aakku",
      floatPerm: "Permission venam: NEELU-vinu 'Display over other apps' allow cheythu thirichu vannu on aakku.",
      prompt: "NEELU ishtamaano? Settings-il rating kodukku.", later: "Pinne" },
    ml: { fb: "ഫീഡ്ബാക്കും റേറ്റിംഗും", rate: "നീലുവിന് റേറ്റിംഗ് നൽകൂ", ph: "നിങ്ങളുടെ ഫീഡ്ബാക്ക് / നിർദ്ദേശം...",
      send: "ഫീഡ്ബാക്ക് അയയ്ക്കൂ", saved: "ഫോണിൽ സേവ് ചെയ്തു. നന്ദി!",
      note: "Copy അമർത്തിയാൽ അഭിപ്രായം പകർത്തും — Instagram-ൽ @its.me_aabith_-ന് പേസ്റ്റ് ചെയ്യാം. റേറ്റിംഗ് ഫോണിലും സേവ് ആകും.",
      float: "ഫ്ലോട്ടിംഗ് അവതാർ (Android)",
      floatNote: "Neelu ഹോം സ്ക്രീനിലും മറ്റ് ആപ്പുകൾക്ക് മുകളിലും ഫ്ലോട്ട് ചെയ്യും. Android 'Display over other apps' അനുമതി ചോദിക്കും. അവതാർ ടാപ്പ് = അവൾക്ക് എന്ത് വേണമെന്ന് പറയും, വീണ്ടും ടാപ്പ് = മ്യൂട്ട്, ലോംഗ്-പ്രസ് = നിയന്ത്രണങ്ങൾ (open, talk, screen assist, music).",
      floatOn: "ഫ്ലോട്ടിംഗ് അവതാർ ഓൺ ആക്കൂ", floatOff: "ഫ്ലോട്ടിംഗ് അവതാർ ഓഫ് ആക്കൂ",
      floatPerm: "അനുമതി വേണം: നീലുവിന് 'Display over other apps' അനുവദിച്ച് തിരികെ വന്ന് ഓൺ ആക്കൂ.",
      prompt: "NEELU ഇഷ്ടമാണോ? Settings-ൽ റേറ്റിംഗ് നൽകൂ.", later: "പിന്നെ" },
    hi: { fb: "फ़ीडबैक और रेटिंग", rate: "NEELU को रेटिंग दें", ph: "आपका फ़ीडबैक / सुझाव...",
      send: "फ़ीडबैक भेजें", saved: "फ़ोन पर सेव हो गया। धन्यवाद!",
      note: "Copy से प्रतिक्रिया कॉपी होगी — Instagram पर @its.me_aabith_ को पेस्ट करें। रेटिंग फ़ोन पर भी सेव होगी।",
      float: "फ़्लोटिंग अवतार (Android)",
      floatNote: "Neelu होम स्क्रीन और अन्य ऐप्स के ऊपर फ़्लोट करेगी। Android 'Display over other apps' अनुमति मांगेगा। अवतार टैप = वह बताएगी उसे क्या चाहिए, फिर टैप = म्यूट, लॉन्ग-प्रेस = नियंत्रण (open, talk, screen assist, music)।",
      floatOn: "फ़्लोटिंग अवतार चालू करें", floatOff: "फ़्लोटिंग अवतार बंद करें",
      floatPerm: "अनुमति चाहिए: NEELU के लिए 'Display over other apps' अनुमति देकर वापस आकर चालू करें।",
      prompt: "NEELU पसंद है? Settings में रेटिंग दें।", later: "बाद में" },
    ta: { fb: "கருத்து மற்றும் மதிப்பீடு", rate: "நீலுவுக்கு மதிப்பீடு கொடுங்கள்", ph: "உங்கள் கருத்து / பரிந்துரை...",
      send: "கருத்தை அனுப்பு", saved: "தொலைபேசியில் சேமிக்கப்பட்டது. நன்றி!",
      note: "Copy அழுத்தினால் கருத்து நகலாகும் — Instagram-இல் @its.me_aabith_-க்கு ஒட்டவும். மதிப்பீடு தொலைபேசியிலும் சேமிக்கப்படும்.",
      float: "மிதக்கும் அவதார் (Android)",
      floatNote: "Neelu முகப்புத் திரையிலும் மற்ற ஆப்ஸின் மேலும் மிதக்கும். Android 'Display over other apps' அனுமதி கேட்கும். அவதார் தட்டு = அவளுக்கு என்ன வேண்டும் என்று சொல்வாள், மீண்டும் தட்டு = மியூட், நீண்ட அழுத்தம் = கட்டுப்பாடுகள் (open, talk, screen assist, music).",
      floatOn: "மிதக்கும் அவதாரை இயக்கு", floatOff: "மிதக்கும் அவதாரை நிறுத்து",
      floatPerm: "அனுமதி தேவை: நீலுவுக்கு 'Display over other apps' அனுமதித்து திரும்பி வந்து இயக்கவும்.",
      prompt: "NEELU பிடித்திருக்கிறதா? Settings-இல் மதிப்பீடு கொடுங்கள்.", later: "பிறகு" }
  };
  function lang() {
    try {
      var st = JSON.parse(localStorage.getItem("zella2_state") || "{}");
      var l = (st.settings && st.settings.lang) || localStorage.getItem("zella_lang");
      if (l && T[l]) return l;
    } catch (e) {}
    return "manglish";
  }
  var rating = 0;
  try { rating = parseInt(localStorage.getItem("zella_rating") || "0", 10) || 0; } catch (e) {}

  function card(id) {
    var d = document.createElement("div");
    d.className = "card"; d.id = id;
    return d;
  }
  function inject() {
    var prof = document.getElementById("screen-profile");
    if (!prof) return;
    var t = T[lang()];

    if (!document.getElementById("androidFloatCard")) {
      var fc = card("androidFloatCard");
      var fh = document.createElement("h3"); fh.textContent = t.float; fh.dataset.role = "floatTitle";
      var fp = document.createElement("p"); fp.className = "muted small"; fp.textContent = t.floatNote; fp.dataset.role = "floatNote";
      var fb = document.createElement("button"); fb.className = "btn primary"; fb.type = "button"; fb.dataset.role = "floatBtn";
      var fmsg = document.createElement("p"); fmsg.className = "muted small"; fmsg.dataset.role = "floatMsg";
      function syncFloat() {
        var on = false;
        try { on = !!(window.AndroidBridge && AndroidBridge.floatingOn()); } catch (e) {}
        fb.textContent = on ? T[lang()].floatOff : T[lang()].floatOn;
        fb.dataset.on = on ? "1" : "";
      }
      fb.onclick = function () {
        try {
          if (fb.dataset.on) { AndroidBridge.stopFloating(); }
          else if (!AndroidBridge.overlayGranted()) {
            fmsg.textContent = T[lang()].floatPerm;
            AndroidBridge.requestOverlay();
            return;
          } else { AndroidBridge.startFloating(); }
        } catch (e) {}
        setTimeout(syncFloat, 300);
      };
      fc.appendChild(fh); fc.appendChild(fp); fc.appendChild(fb); fc.appendChild(fmsg);
      prof.appendChild(fc);
      syncFloat();
      setInterval(syncFloat, 2000);
    }

    if (!document.getElementById("androidFeedbackCard")) {
      var c = card("androidFeedbackCard");
      var h = document.createElement("h3"); h.textContent = t.fb; h.dataset.role = "fbTitle";
      var rp = document.createElement("p"); rp.className = "muted small"; rp.textContent = t.rate; rp.dataset.role = "rateLabel";
      var stars = document.createElement("div");
      stars.style.cssText = "font-size:34px;letter-spacing:6px;cursor:pointer;user-select:none";
      var starEls = [];
      function paint() {
        starEls.forEach(function (s, i) {
          s.textContent = i < rating ? "★" : "☆";
          s.style.color = i < rating ? "#FF7A9E" : "#888";
        });
      }
      for (var i = 1; i <= 5; i++) {
        (function (n) {
          var s = document.createElement("span");
          s.setAttribute("role", "button");
          s.setAttribute("aria-label", n + " star");
          s.onclick = function () {
            rating = n;
            try { localStorage.setItem("zella_rating", String(n)); } catch (e) {}
            paint();
          };
          starEls.push(s); stars.appendChild(s);
        })(i);
      }
      paint();
      var ta = document.createElement("textarea");
      ta.rows = 3; ta.placeholder = t.ph; ta.dataset.role = "fbText";
      ta.style.cssText = "width:100%;box-sizing:border-box;margin:8px 0";
      var note = document.createElement("p"); note.className = "muted small"; note.textContent = t.note; note.dataset.role = "fbNote";
      var send = document.createElement("button");
      send.className = "btn primary"; send.type = "button"; send.textContent = t.send; send.dataset.role = "fbSend";
      var msg = document.createElement("p"); msg.className = "muted small"; msg.dataset.role = "fbMsg";
      send.onclick = function () {
        var text = (ta.value || "").trim();
        try {
          localStorage.setItem("zella_rating", String(rating));
          localStorage.setItem("zella_feedback", text);
        } catch (e) {}
        msg.textContent = T[lang()].saved;
        var title = "NEELU Android feedback" + (rating ? " - " + rating + "/5 stars" : "");
        var body = "Rating: " + (rating ? rating + "/5" : "not given") +
          "\n\nFeedback:\n" + (text || "(no text)") +
          "\n\nSent from NEELU Android app v" + ((window.AndroidBridge && AndroidBridge.appVersion && AndroidBridge.appVersion()) || "1.5.0") + " (offline APK). Created by Aabith.";
        var full = title + "\n\n" + body;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(full).catch(function () {});
        } else {
          var ta2 = document.createElement("textarea");
          ta2.value = full; document.body.appendChild(ta2); ta2.select();
          try { document.execCommand("copy"); } catch (e) {}
          ta2.remove();
        }
      };
      c.appendChild(h); c.appendChild(rp); c.appendChild(stars);
      c.appendChild(ta); c.appendChild(note); c.appendChild(send); c.appendChild(msg);
      prof.appendChild(c);
    }

    /* gentle rating prompt after some opens, once, dismissible */
    try {
      var opens = parseInt(localStorage.getItem("zella_opens") || "0", 10) + 1;
      localStorage.setItem("zella_opens", String(opens));
      var dismissed = localStorage.getItem("zella_rate_prompt_done");
      if (opens >= 5 && !rating && !dismissed &&
          !document.getElementById("ratePrompt")) {
        var home = document.getElementById("screen-home");
        if (home) {
          var pc = card("ratePrompt");
          pc.style.textAlign = "center";
          var pp = document.createElement("p"); pp.textContent = t.prompt;
          var go = document.createElement("button");
          go.className = "btn primary"; go.type = "button"; go.textContent = "★ " + t.rate;
          go.onclick = function () {
            try { localStorage.setItem("zella_rate_prompt_done", "1"); } catch (e) {}
            pc.remove();
            if (window.show) show("profile");
            var fc2 = document.getElementById("androidFeedbackCard");
            if (fc2) fc2.scrollIntoView({ behavior: "smooth" });
          };
          var later = document.createElement("button");
          later.className = "btn soft"; later.type = "button"; later.textContent = t.later;
          later.onclick = function () {
            try { localStorage.setItem("zella_rate_prompt_done", "1"); } catch (e) {}
            pc.remove();
          };
          pc.appendChild(pp); pc.appendChild(go); pc.appendChild(later);
          home.appendChild(pc);
        }
      }
    } catch (e) {}
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", inject);
  else inject();

  /* refresh texts when language changes */
  setInterval(function () {
    var t = T[lang()];
    var map = { floatTitle: t.float, floatNote: t.floatNote, fbTitle: t.fb,
      rateLabel: t.rate, fbNote: t.note, fbSend: t.send };
    Object.keys(map).forEach(function (role) {
      var el = document.querySelector('[data-role="' + role + '"]');
      if (el && el.textContent !== map[role]) el.textContent = map[role];
    });
    var ta = document.querySelector('[data-role="fbText"]');
    if (ta && ta.placeholder !== t.ph) ta.placeholder = t.ph;
  }, 1500);
})();

/* ---------- v1.2.0 native bridges (window.ZellaNative) ----------
   Thin JSON-parsing wrapper over AndroidBridge so the web UI can call
   battery / health / calendar / music / screen-time / emergency /
   floating-state without touching the raw bridge. Every call is safe
   when the bridge or permission is missing: it returns an honest
   {available:false,...} / status object instead of throwing. */
(function () {
  "use strict";
  function bridge() { return window.AndroidBridge || null; }
  function callJson(name, args, fallback) {
    var b = bridge();
    if (!b || typeof b[name] !== "function") return fallback;
    try {
      var raw = b[name].apply(b, args || []);
      return typeof raw === "string" ? JSON.parse(raw) : raw;
    } catch (e) { return fallback; }
  }
  function callStr(name, args, fallback) {
    var b = bridge();
    if (!b || typeof b[name] !== "function") return fallback;
    try { return b[name].apply(b, args || []); } catch (e) { return fallback; }
  }
  window.ZellaNative = {
    available: function () { return !!bridge(); },
    appVersion: function () { return callStr("appVersion", [], ""); },
    /* battery: {level,charging,status,temperatureC,voltageMv,health} */
    battery: function () { return callJson("batteryInfo", [], { level: -1 }); },
    /* health: {available,healthConnectInstalled,canRead,steps:null,
       sleepMinutes:null,heartRateBpm:null,reason} — honest, no fake data */
    healthStatus: function () {
      return callJson("healthConnectStatus", [],
        { available: false, canRead: false, reason: "not-android" });
    },
    healthData: function () {
      return callJson("healthConnectData", [],
        { available: false, canRead: false, reason: "not-android" });
    },
    requestHealthConnect: function () {
      return callStr("requestHealthConnect", [], "unavailable");
    },
    /* calendar: request -> "granted"|"requested"|"denied"
       (async result: window.onCalendarPermission(granted));
       events(days) -> {permission, events:[{title,begin,end,location,allDay}]} */
    requestCalendar: function () {
      return callStr("requestCalendarPermission", [], "denied");
    },
    calendarEvents: function (days) {
      return callJson("calendarEvents", [days || 7],
        { permission: "denied", events: [] });
    },
    /* music: request -> "granted"|"requested"|"denied"
       (async result: window.onMusicPermission(granted));
       library(limit) -> {permission, songs:[{id,title,artist,album,durationMs,uri}]} */
    requestMusic: function () {
      return callStr("requestMusicPermission", [], "denied");
    },
    musicLibrary: function (limit) {
      return callJson("musicLibrary", [limit || 200],
        { permission: "denied", songs: [] });
    },
    musicPlay: function (uri, title) {
      return callStr("musicPlay", [uri || "", title || ""], "error");
    },
    musicPause: function () { callStr("musicPause", [], null); },
    musicResume: function () { callStr("musicResume", [], null); },
    musicStop: function () { callStr("musicStop", [], null); },
    musicState: function () {
      return callJson("musicState", [], { playing: false, title: "" });
    },
    /* screen time: {permissionGranted, todayMs, apps:[{package,label,ms}]} */
    screenTime: function () {
      return callJson("screenTimeInfo", [],
        { permissionGranted: false, todayMs: 0, apps: [] });
    },
    requestScreenTime: function () {
      return callStr("requestScreenTimePermission", [], "error");
    },
    /* emergency: opens dialer pre-filled; user taps Call */
    emergencyCall: function (number) {
      return callStr("emergencyCall", [number || ""], "error");
    },
    /* floating avatar: set expression-bubble/need text + mood,
       make her speak now, graphics level, user name */
    setFloatingState: function (text, mood) {
      return callStr("setFloatingState", [text || "", mood || ""], false);
    },
    floatingSpeak: function (text) {
      return callStr("floatingSpeak", [text || ""], false);
    },
    setGraphics: function (level) { callStr("setGraphics", [level || "medium"], null); },
    graphicsLevel: function () { return callStr("graphicsLevel", [], "medium"); },
    setUserName: function (name) { callStr("setUserName", [name || ""], null); }
  };
})();
