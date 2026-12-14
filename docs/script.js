"use strict";
/* NEELU website — dark pink-purple glow, category tabs, 3 languages
   (en English, mg Manglish, ml Malayalam). Choice saved in
   localStorage "zella-site-lang". First Version only: 28 live V1
   features in 7 category tabs + 1 Coming Soon tab. */
/* === UPDATE AFTER APK BUILD: version + size strings live HERE === */
const APK_VERSION = "v1.3.5";
const APK_SIZE = "1.9 MB";
/* Existing download mechanism kept: direct GitHub Release asset. */
const APK_URL = "https://github.com/its-me-aabith/neelu-malayali-ai-friend/releases/download/v1.0.4/ZELLA.apk";
const I18N = {
 "en": {
  "nav_features": "Features",
  "nav_demo": "Demo",
  "use_zella": "Use Neelu",
  "use_zella_note": "Full Neelu in your browser — chat, care, levels, Brain memory and voice. No install needed; more features are in the Android app.",
  "nav_creator": "Creator",
  "nav_suggestions": "Suggestions",
  "nav_install": "Install",
  "hero_eyebrow": "● Online · Malayali AI Friend",
  "hero_title": "Hi, I'm <span class=\"grad\">Neelu</span>",
  "hero_tagline": "Your live Malayali friend, with memory.<br><span>She remembers you, talks in Malayalam, checks on you gently, and levels up when you care for her.</span>",
  "hero_created": "Created by <strong>Aabith</strong>",
  "hero_chat_btn": "Chat with Neelu",
  "hero_install_btn": "Install from GitHub",
  "android_badge": "Android App — Now Available (Offline APK)",
  "apk_btn": "Download Android App (APK) {version}",
  "apk_note": "Offline APK {version} ({size}) — First Version, Core Friend. No internet or key needed for offline mode. For online Gemini chat, add your own free key.",
  "apk_steps": "Install steps: uninstall the old app first, then download ZELLA.apk, open it, allow install from your browser ('Install unknown apps') if Android asks, then tap Install. Updates are manual — download the new APK here.",
  "apk_done": "Download started. Check your downloads, then open ZELLA.apk to install.",
  "stay_connected": "Stay connected for more updates",
  "follow_creator": "Follow Creator @its.me_aabith_",
  "safe_line": "Safe & Family Friendly — 18+ content restricted",
  "stat_features": "V1 Features",
  "stat_levels": "Levels",
  "stat_games": "Mini Games",
  "stat_langs": "Languages",
  "features_eyebrow": "// 28 V1 Features · 8 Categories",
  "features_title": "What's Inside",
  "features_intro": "Every category has its own tab — tap a tab to see only that category. First Version shows only what is live now.",
  "about_eyebrow": "// About Neelu",
  "about_title": "Not a chatbot.<br>A friend.",
  "about_p1": "Neelu is a Malayali AI <strong>live friend</strong> with <strong>memory</strong>. You log in with your name, she remembers what you teach her, and she knows her creator is always <strong>Aabith</strong>.",
  "about_p2": "She talks first when you go quiet, tells you when she needs care, and gently checks on you late at night — never over-disturbing.",
  "about_li1": "Login with your name — Neelu uses it everywhere",
  "about_li2": "Creator is always Aabith",
  "about_li3": "28 live V1 features across 7 categories, plus a Coming Soon tab",
  "about_li4": "Your chat and memory stay on your device",
  "modes_title": "Two Modes",
  "creator_eyebrow": "// Who Created",
  "creator_title": "Created by Aabith",
  "creator_p": "Visual creator and video editor behind cinema edits, typography and posters. He built Neelu so a Malayali could have an AI friend who speaks his language, remembers him, and grows with him — offline as a care game, online as a smart assistant.",
  "github_repo": "GitHub Repo",
  "whats_new_title": "What's new in {version}",
  "whats_new_text": "Chat overlap fixed, floating avatar bubble follows her, keyboard hides the tab bar, Gemini key errors are now specific, Word Chain / Movie Guess / Number Puzzle are playable, password-encrypted backup, and the web app can be added to your home screen. First Version Core Friend — Created by Aabith.",
  "tutorial_title": "Install Neelu from GitHub (Web Version)",
  "voice_cmd_title": "Commands to try — voice or text",
  "voice_cmd_note": "Say it or type it — app controls work both ways. Tap the mic, speak in Manglish or Malayalam, check the text, then send.",
  "xp_title": "How to gain XP",
  "games_title": "Basic mini games",
  "routine_title": "Daily routine ≈ 85 XP",
  "routine_li1": "Care actions through the day — up to 30 XP",
  "routine_li2": "Win each mini game 3 times — up to 45 XP",
  "routine_li3": "Daily missions — 12 XP",
  "routine_li4": "Chat 10 unique messages — 10 XP",
  "routine_note": "At that pace: Lv.2 in about 2 days, Lv.4 Max Neelu in about a week of real care.",
  "farming_title": "No farming, only friendship",
  "farming_li1": "Care actions have cooldowns — spam earns nothing",
  "farming_li2": "Daily caps per category, reset at midnight IST",
  "farming_li3": "Repeated chat messages give no XP",
  "farming_li4": "Hints are vague mood clues, never direct answers",
  "demo_eyebrow": "// Try It",
  "demo_title": "Chat Demo",
  "demo_intro": "Chat with Neelu in your selected language. Offline demo replies by default — add your own free Gemini API key below for real online replies, here and in the app.",
  "demo_sub": "demo · offline replies",
  "demo_send": "Send",
  "demo_placeholder": "Message Neelu...",
  "key_label": "Gemini API Key (online chat)",
  "key_ph": "Paste your key here",
  "key_save": "Save Key", "key_clear": "Remove Key", "key_show": "Show", "key_hide": "Hide",
  "key_test": "Test Connection",
  "key_saved": "Key saved in this browser only. Online replies on.",
  "key_not_saved": "No key saved — offline demo replies only.",
  "key_help": "Free key: aistudio.google.com/apikey — sign in, Create API key, copy and paste here. The key stays only in your browser and is sent only to Google Gemini. The same key works in the app (Settings).",
  "key_empty": "Paste a key first.", "key_removed": "Key removed.",
  "key_testing": "Testing key...", "key_ok": "Gemini connected with your key.",
  "key_bad": "Key did not work (invalid or blocked). Offline reply given.",
  "key_quota": "Gemini quota/rate limit reached. Offline reply given.",
  "key_net": "No internet for Gemini. Offline reply given.",
  "key_invalid": "ആ API കീ അസാധുവാണ്. aistudio.google.com/apikey-ൽ നിന്ന് മുഴുവൻ കീ വീണ്ടും പകർത്തൂ. ഓഫ്‌ലൈൻ മറുപടി നൽകി.",
  "key_not_enabled": "ആ കീ/പ്രോജക്റ്റിന് Gemini API പ്രവർത്തനക്ഷമമാക്കിയിട്ടില്ല, അല്ലെങ്കിൽ കീ നിയന്ത്രിതമാണ്. Generative Language API പ്രവർത്തനക്ഷമമാക്കി വീണ്ടും ശ്രമിക്കൂ. ഓഫ്‌ലൈൻ മറുപടി നൽകി.",
  "key_model": "ആ കീക്ക് Gemini മോഡൽ കണ്ടെത്തിയില്ല. Test Connection ശ്രമിക്കൂ. ഓഫ്‌ലൈൻ മറുപടി നൽകി.",
  "key_invalid": "That API key is invalid. Copy the full key again from aistudio.google.com/apikey. Offline reply given.",
  "key_not_enabled": "Gemini API is not enabled for that key/project, or the key is restricted. Enable the Generative Language API, then try again. Offline reply given.",
  "key_model": "Gemini model not found for that key. Try Test Connection. Offline reply given.",
  "footer_quote": "\"Neelu is not just an app,<br><em>she is a friend.</em>\"",
  "footer_line": "NEELU {version} — Malayali AI Friend · Created by Aabith",
  "license_line": "License: personal, non-commercial use only. No renaming, republishing, or selling. Created by Aabith — credit must remain.",
  "sugg_eyebrow": "// Suggestions & Comments",
  "sugg_title": "Suggest Something for Neelu",
  "sugg_intro": "Got an idea, a comment, or something to fix? Write it here — submitting opens GitHub with your suggestion pre-filled as an <strong>issue</strong> on Neelu's repo. You need a <strong>free GitHub account</strong> to post it, and once posted, <strong>everyone can read it</strong> and join the discussion. This website itself stores nothing.",
  "sugg_name_label": "Your name (optional)",
  "sugg_name_placeholder": "Your name...",
  "sugg_text_label": "Your suggestion",
  "sugg_text_placeholder": "What should Neelu get next? What did you like, or what went wrong?...",
  "sugg_submit": "Post Suggestion on GitHub",
  "sugg_see_all": "See All Suggestions",
  "sugg_error": "Please write your suggestion first — the box can't be empty.",
  "sugg_warning": "Public warning: suggestions are posted publicly on GitHub where everyone can read them. Never share your phone number, password, API key, or other private details here. Maximum 1000 characters.",
  "sugg_too_long": "Your suggestion is too long — please keep it under 1000 characters.",
  "unlocks": "Unlocks:",
  "game_xp": "<strong>XP:</strong> 15 / 10 / 5 for your first 3 wins each day.",
  "marquee": [
   "LIVE FRIEND",
   "BRAIN OF NEELU",
   "CARE & LEVEL",
   "MALAYALAM VOICE",
   "FLOATING AVATAR",
   "APP CONTROLS",
   "28 V1 FEATURES",
   "CREATED BY AABITH"
  ],
  "modes": [
   [
    "Online Mode",
    "Gemini chat with your own key, voice and app controls."
   ],
   [
    "Offline Mode",
    "Care for Neelu, earn XP, level her up. No internet."
   ]
  ],
  "steps": [
   [
    "Open the GitHub repo",
    "github.com/its-me-aabith/neelu-malayali-ai-friend"
   ],
   [
    "Download Neelu",
    "Code → Download ZIP and extract, or git clone the repo."
   ],
   [
    "Install requirements",
    "In the folder terminal: <code>pip install -r requirements.txt</code>"
   ],
   [
    "Add your Gemini key",
    "Copy .env.example to .env and add <code>GEMINI_API_KEY</code>. Optional — offline works without it. Never share your key."
   ],
   [
    "Run the app",
    "<code>python app.py</code>"
   ],
   [
    "Open in browser",
    "Go to <code>127.0.0.1:5000</code> — Chrome is best for the mic."
   ],
   [
    "Login",
    "Log in with your name. Creator is always Aabith. Set a fingerprint/PIN lock if you like."
   ],
   [
    "Choose a mode",
    "Offline to care and level up, Online to chat and talk."
   ]
  ],
  "commands": [
   "YouTube thurakku",
   "Joke parayu",
   "Katha parayu",
   "Padikku ente favourite colour pink aanu",
   "Ente favourite colour entha?",
   "Reminder set cheyyu",
   "Ravile 10:30-nu ezhunelppikku",
   "Enikku bore adikkunnu",
   "Good night"
  ],
  "levels": [
   [
    "New",
    "Classic skin + chat, care & basic games"
   ],
   [
    "Friend",
    "Pink Bow skin + Brain of Neelu, reactions"
   ],
   [
    "Smart",
    "Star skin + live speech & care alerts"
   ],
   [
    "Max Neelu",
    "Golden Crown skin + full live friend"
   ]
  ],
  "xp_head": [
   "Action",
   "XP",
   "Rule"
  ],
  "xp_rows": [
   [
    "Care: food / sleep / bath / play",
    "+4 XP each",
    "Cooldown applies"
   ],
   [
    "Care: water / talk",
    "+2 XP each",
    "Care cap 30 XP/day"
   ],
   [
    "Main care missions (7)",
    "+15 XP each",
    "One-time, claim when done"
   ],
   [
    "Daily missions (4)",
    "+3 XP each",
    "Reset midnight IST"
   ],
   [
    "Chat messages",
    "+1 XP each",
    "Unique messages, cap 10/day"
   ],
   [
    "Mini game wins",
    "15 / 10 / 5 XP",
    "3 XP wins per game per day"
   ]
  ],
  "games": [
   [
    "Memory",
    "Flip cards and match the pairs. Remember where each card hides."
   ],
   [
    "Guess the Number",
    "Neelu picks a number. Guess, and she tells you higher or lower."
   ],
   [
    "Reaction Test",
    "Wait for green, then tap as fast as you can. Too early and you restart."
   ],
   [
    "Word Chain",
    "Neelu says a word — you reply with a word starting with its last letter."
   ],
   [
    "Movie Guess",
    "Guess the Malayalam movie from Neelu's clues."
   ],
   [
    "Number Puzzle",
    "Find the pattern and say what number comes next."
   ]
  ],
  "demo_chips": [
   "Hi Neelu",
   "Tell me a joke",
   "Who created you?",
   "How do I level up?",
   "Brain of Neelu entha?",
   "Live friend aano?",
   "How do I install?"
  ],
  "tabs": [
   {
    "id": "overview",
    "label": "Overview",
    "intro": "What Neelu is, who created her, the two modes, and how to install.",
    "cards": []
   },
   {
    "id": "care",
    "label": "Care & Level",
    "intro": "Care for Neelu every day, earn XP slowly, and unlock more as she levels up.",
    "cards": [
     [
      "Care Actions",
      "Food, water, sleep, bath, play and talk — Talking Tom-style care with hunger, happiness, energy and cleanliness meters."
     ],
     [
      "XP & 4 Levels",
      "Hard, slow levelling: Lv.1 New 0 XP, Lv.2 Friend 150, Lv.3 Smart 350, Lv.4 Max Neelu 600. Real care, not spam."
     ],
     [
      "Skins & Level Unlocks",
      "Features and skins unlock step by step as Neelu levels up — not everything at once, so every level feels earned."
     ],
     [
      "Basic Mini Games",
      "Memory, Guess the Number and Reaction Test, with XP for wins and a daily cap per game."
     ],
     [
      "Cooldowns & Daily Caps",
      "No repeat farming: cooldowns, daily caps and vague mood-clue hints only — never direct answers."
     ]
    ]
   },
   {
    "id": "chat",
    "label": "Chat & Brain Memory",
    "intro": "Talk offline or online — and Neelu remembers what you teach her.",
    "cards": [
     [
      "Offline Manglish Brain",
      "No internet needed: jokes, stories, calculator and commands in Manglish, right on your phone."
     ],
     [
      "Brain of Neelu Memory",
      "Add, edit, delete and pin facts she should remember. She uses them in chat, and they stay on your device."
     ],
     [
      "Copy & Retry",
      "Simple copy and retry on every reply — retry regenerates a different answer."
     ],
     [
      "Swipe-to-Reply & Reactions",
      "WhatsApp-style swipe-to-reply and emoji reactions. Neelu sometimes reacts back, by context."
     ],
     [
      "Gemini Chat — Your Own Key",
      "Online mode uses Gemini with your own free API key. No key? Her offline brain still replies."
     ]
    ]
   },
   {
    "id": "voice",
    "label": "Voice & Language",
    "intro": "A clean female voice in your language — Manglish, Malayalam or English.",
    "cards": [
     [
      "Female Voice — 3 Languages",
      "Neelu speaks Manglish, Malayalam and English in a clean, standard female voice. Manglish is read aloud as proper Malayalam."
     ],
     [
      "Language Detection",
      "Write or speak in Manglish, Malayalam or English — Neelu detects your language and replies in it."
     ],
     [
      "Emojis Are Never Read Aloud",
      "Voice stays clean: emojis and symbols are skipped, never read or explained aloud."
     ]
    ]
   },
   {
    "id": "live",
    "label": "Live Feeling",
    "intro": "Neelu feels alive — she checks on you, speaks up, and floats with you.",
    "cards": [
     [
      "Animated Floating Avatar",
      "Neelu floats over other apps with animation and expression bubbles. Turn it on in Settings and allow 'Display over other apps'."
     ],
     [
      "Tap to Speak / Tap to Mute",
      "Tap the floating avatar to hear what she needs or a small tip — tap again to mute her."
     ],
     [
      "Morning & Night Check-In",
      "She greets you in the morning, and late at night gently asks — 'Aren't you sleeping? Shall we talk or play?'"
     ],
     [
      "Care Alerts & Quiet Hours",
      "When a care need drops, she speaks up herself. Quiet hours keep her from ever over-disturbing you."
     ],
     [
      "Reminders & Wake-Up Alarm",
      "Set reminders, and tell her 'ravile 10:30-nu ezhunelppikku' — she wakes you in her Malayalam voice, with snooze and cancel."
     ]
    ]
   },
   {
    "id": "controls",
    "label": "Controls",
    "intro": "Control apps by voice or text — Neelu helps, you stay in charge.",
    "cards": [
     [
      "App Controls — Voice + Text",
      "Say or type 'YouTube thurakku' — Neelu opens the app for you. Both voice and text control work."
     ],
     [
      "YouTube Search",
      "Ask Neelu to search YouTube and she opens the results for you."
     ],
     [
      "WhatsApp Draft",
      "Neelu prepares your WhatsApp message draft — you check it and tap Send yourself."
     ],
     [
      "Commands Button",
      "One tap shows what you can ask — commands, care, chat and controls in one place."
     ]
    ]
   },
   {
    "id": "settings",
    "label": "Settings & Security",
    "intro": "Your lock, your settings, your data — tidy and in your control.",
    "cards": [
     [
      "Fingerprint / PIN Lock",
      "Real security for your Neelu: unlock with your fingerprint or PIN."
     ],
     [
      "Settings Categories",
      "Short, tidy categories — Display, Language, Audio & Sound and more. Tap one, see only its settings. Nothing repeats."
     ],
     [
      "Graphics & Font Size",
      "Graphics Low/Medium/High keeps low-RAM phones smooth, with adjustable font size."
     ],
     [
      "Backup & Restore",
      "Back up your Neelu data and restore it when you need it."
     ],
     [
      "Update Checker & Feedback",
      "Check for updates in the app, and send feedback, a star rating or an error report."
     ],
     [
      "Info, Credits, About & Licence Menu",
      "Info, Credits, About and Licence are separate items in the menu — each in its own place."
     ]
    ]
   },
   {
    "id": "soon",
    "label": "Coming Soon",
    "intro": "Not in First Version — planned for future updates, one step at a time.",
    "cards": [
     [
      "Health Care",
      "Gentle general care support in a future version — never a doctor's diagnosis."
     ],
     [
      "Music Library",
      "Play music inside Neelu with background playback while you use other apps."
     ],
     [
      "Screen Share",
      "With your permission, Neelu sees your screen and helps by voice."
     ],
     [
      "Email",
      "Read and narrate email, and send only with your permission."
     ],
     [
      "Calendar, Habit, Focus & Expense",
      "Daily-life helpers: calendar, habits, focus time and expense tracking."
     ],
     [
      "Safe Roleplay",
      "Safe, family-friendly roleplay — clean stories and scenes only. 18+ content stays restricted."
     ],
     [
      "More Levels & Extra Games",
      "New levels, new unlocks and extra games in monthly feature updates."
     ]
    ]
   }
  ],
  "demo": {
   "hello": "{wish}! I'm Neelu. Talk to me — ask me a joke, about levels, or how to install.",
   "greet": "{wish}! I'm Neelu, your Malayali AI friend. What's up?",
   "wish_ok": "{wish}! How are you?",
   "wish_fix": "Hehe, it's {part} now. {wish}!",
   "creator": "I was created by Aabith, my creator — AEMP4 visual creator. Instagram: @its.me_aabith_",
   "level": "Lv.1 New 0 XP, Lv.2 Friend 150, Lv.3 Smart 350, Lv.4 Max Neelu 600. Care for me — food, water, sleep, bath, play, talk — finish missions and win basic games. Cooldowns and daily caps keep it real.",
   "install": "Download the Android APK {version} ({size}) from this page — uninstall the old app first, allow install from your browser, then install. Or get the web version from GitHub: github.com/its-me-aabith/neelu-malayali-ai-friend",
   "voice": "In the real app I talk in a clean female voice — Manglish, Malayalam and English — and I never read emojis aloud. This is only a small demo.",
   "brain": "My Brain of Neelu remembers what you teach me — add, edit, pin or delete facts anytime. It stays on your phone only.",
   "livefriend": "I'm your live friend! If you go quiet I'll check on you, and if I need care I'll tell you myself. Late at night I'll gently ask — aren't you sleeping? Shall we talk or play?",
   "bye": "Good night! Let's talk again tomorrow. Sweet dreams.",
   "fallback": "Got it! This is a demo — in the real app I reply much better, with memory, voice and Gemini. Try asking for a joke!",
   "jokes": [
    "Teacher: Did you do your homework? Student: Yes miss, but I left it at home. Teacher: Where is home? Student: Right next to the homework!",
    "Doctor: You must exercise daily. Patient: I do, doctor — I get up daily to charge my phone!",
    "Friend: How much battery is left? Me: 1%. Friend: Then let's stop talking. Me: That's what I said first — I forgot to charge it!"
   ]
  }
 },
 "mg": {
  "nav_features": "Features",
  "nav_demo": "Demo",
  "use_zella": "Neelu Use Cheyyu",
  "use_zella_note": "Browser-il thanne full Neelu — chat, care, levels, Brain memory, voice. Install venda; kooduthal features Android app-il undu.",
  "nav_creator": "Creator",
  "nav_suggestions": "Suggestions",
  "nav_install": "Install",
  "hero_eyebrow": "● Online · Malayali AI Friend",
  "hero_title": "Hai, njan <span class=\"grad\">Neelu</span>",
  "hero_tagline": "Memory ulla ninte live Malayali friend.<br><span>Aval ninne orkkum, Malayalam samsaarikkum, gently ninne check cheyyum, nee care cheythaal level up aakum.</span>",
  "hero_created": "Undaakkiyathu <strong>Aabith</strong>",
  "hero_chat_btn": "Neelu-vinodu Chat Cheyyu",
  "hero_install_btn": "GitHub-il Ninnu Install Cheyyu",
  "android_badge": "Android App — Ippo Kittum (Offline APK)",
  "apk_btn": "Android App Download Cheyyu (APK) {version}",
  "apk_note": "Offline APK {version} ({size}) — First Version, Core Friend. Offline mode-inu internet-um key-um venda. Online Gemini chat-inu swantham free key add cheyyu.",
  "apk_steps": "Install steps: aadyam pazhaya app uninstall cheyyu, pinne ZELLA.apk download cheythu open cheyyu, Android chodichaal browser-il ninnu install allow cheyyu ('Install unknown apps'), pinne Install tap cheyyu. Update manual aanu — puthiya APK ivide ninnu download cheyyanam.",
  "apk_done": "Download thudangi. Downloads nokki ZELLA.apk open cheythu install cheyyu.",
  "stay_connected": "Kooduthal updates-inu connected aayi irikku",
  "follow_creator": "Creator-ne Follow Cheyyu @its.me_aabith_",
  "safe_line": "Safe & Family Friendly — 18+ content restricted aanu",
  "stat_features": "V1 Features",
  "stat_levels": "Levels",
  "stat_games": "Mini Games",
  "stat_langs": "Bhaashakal",
  "features_eyebrow": "// 28 V1 Features · 8 Categories",
  "features_title": "Enthokke Undu Ullil",
  "features_intro": "Oro category-kkum swantham tab undu — aa category mathram kaanan tab tap cheyyu. First Version-il ippo live aayathu mathrame kaanikku.",
  "about_eyebrow": "// Neelu-vine Kurichu",
  "about_title": "Chatbot alla.<br>Oru friend aanu.",
  "about_p1": "Neelu <strong>memory</strong> ulla oru Malayali AI <strong>live friend</strong> aanu. Nee ninte peru vechu login cheyyum, nee padippikkunnathu aval orkkum, avalude creator eppozhum <strong>Aabith</strong> aanennum avalkku ariyam.",
  "about_p2": "Nee silent aayaal aval aadyam samsaarikkum, care venamenkil aval parayum, raathri vaiki gently ninne check cheyyum — orikkalum over-disturb cheyyilla.",
  "about_li1": "Ninte peru vechu login — Neelu ellaayidathum aa peru upayogikkum",
  "about_li2": "Creator eppozhum Aabith thanne",
  "about_li3": "7 categories-il aayi 28 live V1 features, pinne oru Coming Soon tab-um",
  "about_li4": "Ninte chat-um memory-um ninte device-il thanne nilkkum",
  "modes_title": "Randu Modes",
  "creator_eyebrow": "// Aaraanu Undaakkiyathu",
  "creator_title": "Undaakkiyathu Aabith",
  "creator_p": "Cinema edits, typography, posters ennivayude pinnile visual creator-um video editor-um aanu Aabith. Oru Malayalikku avante bhaashayil samsaarikkunna, avane orkkunna, avanodu koode valarunna oru AI friend venam ennu karuthi aanu avan Neelu-vine undaakkiyathu — offline-il care game aayi, online-il smart assistant aayi.",
  "github_repo": "GitHub Repo",
  "whats_new_title": "{version}-il puthiyathu enthellam",
  "whats_new_text": "Chat overlap fix aayi, floating avatar bubble avalude koode neengum, keyboard varumbol tab bar marayum, Gemini key errors ippo clear aayi parayum, Word Chain / Movie Guess / Number Puzzle kalikkam, password-encrypted backup, web app home screen-ilekku add cheyyam. First Version Core Friend — Created by Aabith.",
  "tutorial_title": "GitHub-il Ninnu Neelu Install Cheyyu (Web Version)",
  "voice_cmd_title": "Try cheyyenda commands — voice allenkil text",
  "voice_cmd_note": "Parayaam allenkil type cheyyaam — app controls randu vazhiyum work cheyyum. Mic tap cheyyu, Manglish-ilo Malayalam-ilo samsaarikkuka, text check cheythu send cheyyu.",
  "xp_title": "XP engane kittum",
  "games_title": "Basic mini games",
  "routine_title": "Daily routine ≈ 85 XP",
  "routine_li1": "Divasam muzhuvan care actions — 30 XP vare",
  "routine_li2": "Oro mini game-um 3 pravashyam jayikkuka — 45 XP vare",
  "routine_li3": "Daily missions — 12 XP",
  "routine_li4": "10 unique chat messages — 10 XP",
  "routine_note": "Aa speed-il: Lv.2 randu divasam kondu, Lv.4 Max Neelu oru aazhcha nalla care kondu.",
  "farming_title": "Farming illa, friendship mathram",
  "farming_li1": "Care actions-inu cooldown undu — spam cheythaal onnum kittilla",
  "farming_li2": "Oro category-kkum daily cap, midnight IST reset aakum",
  "farming_li3": "Repeat chat messages-inu XP illa",
  "farming_li4": "Hints vague mood clues mathram, direct answer orikkalum illa",
  "demo_eyebrow": "// Try Cheyyu",
  "demo_title": "Chat Demo",
  "demo_intro": "Select cheytha bhaashayil Neelu-vinodu chat cheyyu. Default offline demo replies — real online replies-inu thazhe ninte swantham free Gemini API key add cheyyu, ivideyum app-ilum work aakum.",
  "demo_sub": "demo · offline replies",
  "demo_send": "Send",
  "demo_placeholder": "Neelu-vinu message ayakkuka...",
  "key_label": "Gemini API Key (online chat)",
  "key_ph": "Ninte key ivide paste cheyyu",
  "key_save": "Key Save Cheyyu", "key_clear": "Key Remove Cheyyu", "key_show": "Kaanikku", "key_hide": "Maraykku",
  "key_test": "Test Connection",
  "key_saved": "Key ee browser-il mathram save aayi. Online replies on.",
  "key_not_saved": "Key save cheythittilla — offline demo replies mathram.",
  "key_help": "Free key: aistudio.google.com/apikey — sign in cheythu Create API key amarthi copy cheythu ivide paste cheyyu. Key ninte browser-il mathram, Google Gemini-kku mathram pokum. Same key app-ilum (Settings) work aakum.",
  "key_empty": "Aadyam key paste cheyyu.", "key_removed": "Key remove cheythu.",
  "key_testing": "Key test cheyyunnu...", "key_ok": "Ninte key vechu Gemini connect aayi.",
  "key_bad": "Key work aayilla (invalid/blocked). Offline reply thannu.",
  "key_quota": "Gemini quota/rate limit aayi. Offline reply thannu.",
  "key_net": "Gemini-kku internet illa. Offline reply thannu.",
  "key_invalid": "Aa API key invalid aanu. aistudio.google.com/apikey-il ninnu full key veendum copy cheyyu. Offline reply thannu.",
  "key_not_enabled": "Aa key/project-inu Gemini API enable cheythittilla, allenkil key restricted aanu. Generative Language API enable cheythu veendum try cheyyu. Offline reply thannu.",
  "key_model": "Aa key-kku Gemini model kandilla. Test Connection try cheyyu. Offline reply thannu.",
  "footer_quote": "\"Neelu oru app mathram alla,<br><em>aval oru friend aanu.</em>\"",
  "footer_line": "NEELU {version} — Malayali AI Friend · Undaakkiyathu Aabith",
  "license_line": "License: personal, non-commercial use mathram. Rename, republish, sell cheyyan paadilla. Created by Aabith — credit nilanirthanam.",
  "sugg_eyebrow": "// Suggestions & Comments",
  "sugg_title": "Neelu-vinu Enthenkilum Suggest Cheyyu",
  "sugg_intro": "Oru idea, comment, allenkil fix cheyyenda enthenkilum undo? Ivide ezhuthu — submit cheythaal GitHub thurakkum, ninte suggestion Neelu-vinte repo-yil oru <strong>issue</strong> aayi pre-fill cheythirikkum. Post cheyyan <strong>free GitHub account</strong> venam, post cheythaal <strong>ellaavarkkum vaayikkaam</strong>, discussion-il cherukayum cheyyaam. Ee website onnum store cheyyilla.",
  "sugg_name_label": "Ninte peru (optional)",
  "sugg_name_placeholder": "Ninte peru...",
  "sugg_text_label": "Ninte suggestion",
  "sugg_text_placeholder": "Neelu-vinu aduthathu enthu kittanam? Enthu ishtappettu, allenkil enthu thetti?...",
  "sugg_submit": "GitHub-il Suggestion Post Cheyyu",
  "sugg_see_all": "Ella Suggestions-um Kaanu",
  "sugg_error": "Aadyam ninte suggestion ezhuthu — box empty aakaan paadilla.",
  "sugg_warning": "Public warning: suggestions GitHub-il publicly post cheyyum, ellaavarkkum vaayikkaam. Ninte phone number, password, API key, mattu private details ivide orikkalum share cheyyaruthu. Maximum 1000 characters.",
  "sugg_too_long": "Ninte suggestion valare neelam kooduthal aanu — 1000 characters-inu thazhe nirthu.",
  "unlocks": "Unlocks:",
  "game_xp": "<strong>XP:</strong> divasathe aadyathe 3 jayangalukku 15 / 10 / 5.",
  "marquee": [
   "LIVE FRIEND",
   "BRAIN OF NEELU",
   "CARE & LEVEL",
   "MALAYALAM VOICE",
   "FLOATING AVATAR",
   "APP CONTROLS",
   "28 V1 FEATURES",
   "CREATED BY AABITH"
  ],
  "modes": [
   [
    "Online Mode",
    "Ninte swantham key vechu Gemini chat, voice, app controls."
   ],
   [
    "Offline Mode",
    "Neelu-vine care cheyyu, XP neduka, level up cheyyuka. Internet venda."
   ]
  ],
  "steps": [
   [
    "GitHub repo thurakku",
    "github.com/its-me-aabith/neelu-malayali-ai-friend"
   ],
   [
    "Neelu download cheyyu",
    "Code → Download ZIP, extract cheyyu, allenkil repo git clone cheyyu."
   ],
   [
    "Requirements install cheyyu",
    "Folder terminal-il: <code>pip install -r requirements.txt</code>"
   ],
   [
    "Gemini key add cheyyu",
    ".env.example .env aakki copy cheythu <code>GEMINI_API_KEY</code> add cheyyu. Optional aanu — offline athillathe work cheyyum. Key orikkalum share cheyyaruthu."
   ],
   [
    "App run cheyyu",
    "<code>python app.py</code>"
   ],
   [
    "Browser-il thurakku",
    "<code>127.0.0.1:5000</code> poku — mic-inu Chrome aanu best."
   ],
   [
    "Login cheyyu",
    "Ninte peru vechu login cheyyu. Creator eppozhum Aabith thanne. Venamenkil fingerprint/PIN lock set cheyyu."
   ],
   [
    "Mode choose cheyyu",
    "Care-um level-up-um aanel Offline, chat-um talk-um aanel Online."
   ]
  ],
  "commands": [
   "YouTube thurakku",
   "Joke parayu",
   "Katha parayu",
   "Padikku ente favourite colour pink aanu",
   "Ente favourite colour entha?",
   "Reminder set cheyyu",
   "Ravile 10:30-nu ezhunelppikku",
   "Enikku bore adikkunnu",
   "Good night"
  ],
  "levels": [
   [
    "New",
    "Classic skin + chat, care, basic games"
   ],
   [
    "Friend",
    "Pink Bow skin + Brain of Neelu, reactions"
   ],
   [
    "Smart",
    "Star skin + live speech, care alerts"
   ],
   [
    "Max Neelu",
    "Golden Crown skin + full live friend"
   ]
  ],
  "xp_head": [
   "Action",
   "XP",
   "Rule"
  ],
  "xp_rows": [
   [
    "Care: food / sleep / bath / play",
    "+4 XP veetham",
    "Cooldown undu"
   ],
   [
    "Care: water / talk",
    "+2 XP veetham",
    "Care cap 30 XP/day"
   ],
   [
    "Main care missions (7)",
    "+15 XP veetham",
    "One-time, kazhinjaal claim cheyyu"
   ],
   [
    "Daily missions (4)",
    "+3 XP veetham",
    "Midnight IST reset"
   ],
   [
    "Chat messages",
    "+1 XP veetham",
    "Unique messages, cap 10/day"
   ],
   [
    "Mini game jayangal",
    "15 / 10 / 5 XP",
    "Divasam oro game-inum 3 XP jayangal"
   ]
  ],
  "games": [
   [
    "Memory",
    "Cards flip cheythu pairs match cheyyu. Oro card-um evide aanennu orkku."
   ],
   [
    "Guess the Number",
    "Neelu oru number choose cheyyum. Guess cheyyu, kooduthal aano kuravaano ennu aval parayum."
   ],
   [
    "Reaction Test",
    "Green varaan wait cheyyu, pinne ethra vegam pattumo tap cheyyu. Nerathe aayaal restart."
   ],
   [
    "Word Chain",
    "Neelu oru vakku parayum — avasana aksharathil thudangunna vakku nee parayanam."
   ],
   [
    "Movie Guess",
    "Neelu-vinte clues vechu Malayalam movie guess cheyyu."
   ],
   [
    "Number Puzzle",
    "Pattern kandu pidichu ini varunna number parayu."
   ]
  ],
  "demo_chips": [
   "Hai Neelu",
   "Joke parayu",
   "Aaraanu ninne undaakkiyathu?",
   "Engane level up cheyyaam?",
   "Brain of Neelu entha?",
   "Live friend aano?",
   "Engane install cheyyaam?"
  ],
  "tabs": [
   {
    "id": "overview",
    "label": "Aadyam Ariyaam",
    "intro": "Neelu enthaanu, aaraanu undaakkiyathu, randu modes, engane install cheyyaam.",
    "cards": []
   },
   {
    "id": "care",
    "label": "Care & Level",
    "intro": "Daily Neelu-vine care cheyyu, pathukke XP neduka, level up aakumbol kooduthal unlock cheyyuka.",
    "cards": [
     [
      "Care Actions",
      "Food, water, sleep, bath, play, talk — vishappu, santhosham, energy, vrithi meters-odu koodi Talking Tom-style care."
     ],
     [
      "XP & 4 Levels",
      "Hard, slow levelling: Lv.1 New 0 XP, Lv.2 Friend 150, Lv.3 Smart 350, Lv.4 Max Neelu 600. Real care, spam alla."
     ],
     [
      "Skins & Level Unlocks",
      "Neelu level up aakumbol features-um skins-um step by step unlock aakum — ellaam orumichu alla, oro level-um nediyathu pole thonnum."
     ],
     [
      "Basic Mini Games",
      "Memory, Guess the Number, Reaction Test — jayangalukku XP, oro game-inum daily cap."
     ],
     [
      "Cooldowns & Daily Caps",
      "Repeat farming illa: cooldowns, daily caps, vague mood-clue hints mathram — direct answers orikkalum illa."
     ]
    ]
   },
   {
    "id": "chat",
    "label": "Chat & Brain Memory",
    "intro": "Offline aayum online aayum samsaarikkuka — nee padippikkunnathu Neelu orkkum.",
    "cards": [
     [
      "Offline Manglish Brain",
      "Internet venda: jokes, kathakal, calculator, commands — ellaam Manglish-il, ninte phone-il thanne."
     ],
     [
      "Brain of Neelu Memory",
      "Aval orkkenda facts add, edit, delete, pin cheyyam. Chat-il aval athu upayogikkum, ellaam ninte device-il thanne nilkkum."
     ],
     [
      "Copy & Retry",
      "Oro reply-kkum simple copy-um retry-um — retry vere oru answer undaakkum."
     ],
     [
      "Swipe-to-Reply & Reactions",
      "WhatsApp-style swipe-to-reply-um emoji reactions-um. Chilappol Neelu context anusarichu react cheyyum."
     ],
     [
      "Gemini Chat — Ninte Swantham Key",
      "Online mode ninte swantham free API key vechu Gemini upayogikkum. Key illenkilum avalude offline brain reply tharum."
     ]
    ]
   },
   {
    "id": "voice",
    "label": "Voice & Bhaasha",
    "intro": "Ninte bhaashayil clean female voice — Manglish, Malayalam allenkil English.",
    "cards": [
     [
      "Female Voice — 3 Bhaashakal",
      "Neelu Manglish, Malayalam, English — clean, standard female voice-il samsaarikkum. Manglish nalla Malayalam aayi vaayichu kelppikkum."
     ],
     [
      "Language Detection",
      "Manglish, Malayalam allenkil English-il ezhuthuka allenkil samsaarikkuka — Neelu ninte bhaasha kandethi athil thanne reply tharum."
     ],
     [
      "Emojis Orikkalum Vaayichu Kelppikkilla",
      "Voice clean aayirikkum: emojis-um symbols-um skip cheyyum, orikkalum vaayikkukayo explain cheyyukayo illa."
     ]
    ]
   },
   {
    "id": "live",
    "label": "Live Feeling",
    "intro": "Neelu jeevan ullathu pole thonnum — aval ninne check cheyyum, samsaarikkum, ninte koode float cheyyum.",
    "cards": [
     [
      "Animated Floating Avatar",
      "Neelu animation-um expression bubbles-um aayi mattu apps-inu mukalil float cheyyum. Settings-il on cheythu 'Display over other apps' allow cheyyu."
     ],
     [
      "Tap Cheythaal Samsaarikkum / Veendum Tap Cheythaal Mute",
      "Avalkku enthu venamennu allenkil cheriya tip kelkkaan floating avatar tap cheyyu — veendum tap cheythaal mute aakum."
     ],
     [
      "Morning & Night Check-In",
      "Ravile aval wish cheyyum, raathri vaiki gently chodikkum — 'Nee urangunille? Samsaarikkam allenkil kalikkam?'"
     ],
     [
      "Care Alerts & Quiet Hours",
      "Care need kurayumbol aval thanne parayum. Quiet hours aval orikkalum over-disturb cheyyathe nirthum."
     ],
     [
      "Reminders & Wake-Up Alarm",
      "Reminders set cheyyu, 'ravile 10:30-nu ezhunelppikku' ennu parayu — aval avalude Malayalam voice-il ninne ezhunelppikkum, snooze-um cancel-um undu."
     ]
    ]
   },
   {
    "id": "controls",
    "label": "Controls",
    "intro": "Voice allenkil text vechu apps control cheyyu — Neelu sahayikkum, control ninte kayyil thanne.",
    "cards": [
     [
      "App Controls — Voice + Text",
      "'YouTube thurakku' ennu parayaam allenkil type cheyyaam — Neelu app thurannu tharum. Voice-um text-um randum work cheyyum."
     ],
     [
      "YouTube Search",
      "YouTube-il search cheyyan Neelu-vinodu parayu, aval results thurannu tharum."
     ],
     [
      "WhatsApp Draft",
      "Neelu ninte WhatsApp message draft ready aakkum — nee check cheythu swantham Send amarthanam."
     ],
     [
      "Commands Button",
      "Oru tap-il nee chodikkaavunnathu ellaam kaanam — commands, care, chat, controls ellaam oridathu."
     ]
    ]
   },
   {
    "id": "settings",
    "label": "Settings & Security",
    "intro": "Ninte lock, ninte settings, ninte data — neat aayi, ninte control-il.",
    "cards": [
     [
      "Fingerprint / PIN Lock",
      "Ninte Neelu-vinu real security: fingerprint allenkil PIN vechu unlock cheyyu."
     ],
     [
      "Settings Categories",
      "Cheriya, neat categories — Display, Language, Audio & Sound, kooduthalum. Onnu tap cheythaal athinte settings mathram kaanam. Onnum repeat illa."
     ],
     [
      "Graphics & Font Size",
      "Graphics Low/Medium/High low-RAM phone smooth aakkum, font size adjust cheyyaanum pattum."
     ],
     [
      "Backup & Restore",
      "Ninte Neelu data backup cheyyu, aavashyam varumbol restore cheyyu."
     ],
     [
      "Update Checker & Feedback",
      "App-il updates check cheyyu, feedback, star rating allenkil error report ayakkuka."
     ],
     [
      "Info, Credits, About & Licence Menu",
      "Info, Credits, About, Licence — menu-il separate items aanu, oro onnum swantham sthalathu."
     ]
    ]
   },
   {
    "id": "soon",
    "label": "Udane Varum",
    "intro": "First Version-il illa — future updates-inu plan cheythathu, oro step aayi.",
    "cards": [
     [
      "Health Care",
      "Future version-il gentle general care support — orikkalum doctor-ude diagnosis alla."
     ],
     [
      "Music Library",
      "Neelu-vinu ullil music play cheyyam, mattu apps upayogikkumbolum background playback continue cheyyum."
     ],
     [
      "Screen Share",
      "Ninte permission-odu koodi, Neelu ninte screen kandu voice vechu sahayikkum."
     ],
     [
      "Email",
      "Email vaayichu kelppikkum, ninte permission-odu koodi mathram ayakkum."
     ],
     [
      "Calendar, Habit, Focus & Expense",
      "Daily-life helpers: calendar, habits, focus time, expense tracking."
     ],
     [
      "Safe Roleplay",
      "Safe, family-friendly roleplay — clean kathakalum scenes-um mathram. 18+ content restricted thanne."
     ],
     [
      "Kooduthal Levels & Extra Games",
      "Monthly feature updates-il puthiya levels, puthiya unlocks, extra games."
     ]
    ]
   }
  ],
  "demo": {
   "hello": "{wish}! Njan Neelu. Ennodu samsaarikkuka — joke, levels, allenkil engane install cheyyaam ennu chodikku.",
   "greet": "{wish}! Njan Neelu, ninte Malayali AI friend. Entha vishesham?",
   "wish_ok": "{wish}! Sugam aano?",
   "wish_fix": "Hehe, ippo {part} aanu. {wish}!",
   "creator": "Enne undaakkiyathu Aabith aanu, ente creator — AEMP4 visual creator. Instagram: @its.me_aabith_",
   "level": "Lv.1 New 0 XP, Lv.2 Friend 150, Lv.3 Smart 350, Lv.4 Max Neelu 600. Enne care cheyyu — food, water, sleep, bath, play, talk — missions kazhikku, basic games jayikku. Cooldowns-um daily caps-um athu real aakki nirthum.",
   "install": "Ee page-il ninnu Android APK {version} ({size}) download cheyyu — aadyam pazhaya app uninstall cheyyu, browser-il ninnu install allow cheyyu, pinne install cheyyu. Allenkil web version GitHub-il ninnu edukkaam: github.com/its-me-aabith/neelu-malayali-ai-friend",
   "voice": "Real app-il njan clean female voice-il samsaarikkum — Manglish, Malayalam, English — emojis orikkalum vaayichu kelppikkilla. Ithu cheriya demo mathram aanu.",
   "brain": "Ente Brain of Neelu nee padippikkunnathu orkkum — facts eppozhum add, edit, pin, delete cheyyam. Athu ninte phone-il mathram nilkkum.",
   "livefriend": "Njan ninte live friend aanu! Nee silent aayaal njan ninne check cheyyum, care venamenkil njan thanne parayum. Raathri vaiki njan gently chodikkum — nee urangunille? Samsaarikkam allenkil kalikkam?",
   "bye": "Good night! Naale veendum samsaarikkam. Sweet dreams.",
   "fallback": "Manassilaayi! Ithu demo aanu — real app-il njan ithilum nannaayi reply tharum, memory, voice, Gemini ellaamodu koodi. Joke chodikku!",
   "jokes": [
    "Teacher: Homework cheytho? Student: Cheythu miss, pakshe veettil vechu poyi. Teacher: Veedu evide? Student: Homework-inte aduthu thanne!",
    "Doctor: Daily exercise cheyyanam. Patient: Cheyyunnundu doctor — daily phone charge cheyyan ezhunelkkum!",
    "Friend: Battery ethra undu? Njan: 1%. Friend: Ennaal samsaaram nirtham. Njan: Athu thanne njan aadyam paranjathu — charge cheyyan marannu!"
   ]
  }
 },
 "ml": {
  "nav_features": "ഫീച്ചറുകൾ",
  "nav_demo": "ഡെമോ",
  "use_zella": "Neelu ഉപയോഗിക്കൂ",
  "use_zella_note": "ബ്രൗസറിൽ തന്നെ മുഴുവൻ Neelu — ചാറ്റ്, പരിചരണം, ലെവലുകൾ, Brain ഓർമ്മ, ശബ്ദം. ഇൻസ്റ്റാൾ വേണ്ട; കൂടുതൽ ഫീച്ചറുകൾ Android ആപ്പിലുണ്ട്.",
  "nav_creator": "ക്രിയേറ്റർ",
  "nav_suggestions": "നിർദ്ദേശങ്ങൾ",
  "nav_install": "ഇൻസ്റ്റാൾ",
  "hero_eyebrow": "● ഓൺലൈൻ · മലയാളി AI ഫ്രണ്ട്",
  "hero_title": "ഹായ്, ഞാൻ <span class=\"grad\">Neelu</span>",
  "hero_tagline": "ഓർമ്മയുള്ള നിന്റെ ലൈവ് മലയാളി ഫ്രണ്ട്.<br><span>അവൾ നിന്നെ ഓർക്കും, മലയാളം സംസാരിക്കും, സ്നേഹത്തോടെ നിന്നെ ചെക്ക് ചെയ്യും, നീ പരിചരിച്ചാൽ ലെവൽ അപ്പ് ആകും.</span>",
  "hero_created": "ഉണ്ടാക്കിയത് <strong>Aabith</strong>",
  "hero_chat_btn": "നീലുവിനോട് ചാറ്റ് ചെയ്യൂ",
  "hero_install_btn": "GitHub-ൽ നിന്ന് ഇൻസ്റ്റാൾ ചെയ്യൂ",
  "android_badge": "ആൻഡ്രോയിഡ് ആപ്പ് — ഇപ്പോൾ ലഭ്യം (ഓഫ്‌ലൈൻ APK)",
  "apk_btn": "ആൻഡ്രോയിഡ് ആപ്പ് ഡൗൺലോഡ് ചെയ്യൂ (APK) {version}",
  "apk_note": "ഓഫ്‌ലൈൻ APK {version} ({size}) — ഫസ്റ്റ് വേർഷൻ, കോർ ഫ്രണ്ട്. ഓഫ്‌ലൈൻ മോഡിന് ഇന്റർനെറ്റും കീയും വേണ്ട. ഓൺലൈൻ Gemini ചാറ്റിന് സ്വന്തം ഫ്രീ കീ ചേർക്കൂ.",
  "apk_steps": "ഇൻസ്റ്റാൾ സ്റ്റെപ്പുകൾ: ആദ്യം പഴയ ആപ്പ് അൺഇൻസ്റ്റാൾ ചെയ്യൂ, പിന്നെ ZELLA.apk ഡൗൺലോഡ് ചെയ്ത് തുറക്കൂ, Android ചോദിച്ചാൽ ബ്രൗസറിൽ നിന്ന് ഇൻസ്റ്റാൾ അനുവദിക്കൂ ('Install unknown apps'), പിന്നെ Install ടാപ്പ് ചെയ്യൂ. അപ്‌ഡേറ്റ് മാനുവൽ ആണ് — പുതിയ APK ഇവിടെ നിന്ന് ഡൗൺലോഡ് ചെയ്യണം.",
  "apk_done": "ഡൗൺലോഡ് തുടങ്ങി. ഡൗൺലോഡുകൾ നോക്കി ZELLA.apk തുറന്ന് ഇൻസ്റ്റാൾ ചെയ്യൂ.",
  "stay_connected": "കൂടുതൽ അപ്‌ഡേറ്റുകൾക്ക് കണക്റ്റഡ് ആയി ഇരിക്കൂ",
  "follow_creator": "ക്രിയേറ്ററെ ഫോളോ ചെയ്യൂ @its.me_aabith_",
  "safe_line": "സുരക്ഷിതവും കുടുംബസൗഹൃദവും — 18+ ഉള്ളടക്കം നിയന്ത്രിച്ചിരിക്കുന്നു",
  "stat_features": "V1 ഫീച്ചറുകൾ",
  "stat_levels": "ലെവലുകൾ",
  "stat_games": "മിനി ഗെയിമുകൾ",
  "stat_langs": "ഭാഷകൾ",
  "features_eyebrow": "// 28 V1 ഫീച്ചറുകൾ · 8 വിഭാഗങ്ങൾ",
  "features_title": "എന്തൊക്കെയുണ്ട് ഉള്ളിൽ",
  "features_intro": "ഓരോ വിഭാഗത്തിനും സ്വന്തം ടാബുണ്ട് — ആ വിഭാഗം മാത്രം കാണാൻ ടാബ് ടാപ്പ് ചെയ്യൂ. ഫസ്റ്റ് വേർഷനിൽ ഇപ്പോൾ ലൈവ് ആയത് മാത്രമേ കാണിക്കൂ.",
  "about_eyebrow": "// നീലുവിനെ കുറിച്ച്",
  "about_title": "ചാറ്റ്ബോട്ട് അല്ല.<br>ഒരു ഫ്രണ്ട് ആണ്.",
  "about_p1": "Neelu <strong>ഓർമ്മയുള്ള</strong> ഒരു മലയാളി AI <strong>ലൈവ് ഫ്രണ്ട്</strong> ആണ്. നീ നിന്റെ പേര് വെച്ച് ലോഗിൻ ചെയ്യും, നീ പഠിപ്പിക്കുന്നത് അവൾ ഓർക്കും, അവളുടെ ക്രിയേറ്റർ എപ്പോഴും <strong>Aabith</strong> ആണെന്നും അവൾക്കറിയാം.",
  "about_p2": "നീ സൈലന്റ് ആയാൽ അവൾ ആദ്യം സംസാരിക്കും, പരിചരണം വേണമെങ്കിൽ അവൾ പറയും, രാത്രി വൈകി സ്നേഹത്തോടെ നിന്നെ ചെക്ക് ചെയ്യും — ഒരിക്കലും അധികം ശല്യപ്പെടുത്തില്ല.",
  "about_li1": "നിന്റെ പേര് വെച്ച് ലോഗിൻ — Neelu എല്ലായിടത്തും ആ പേര് ഉപയോഗിക്കും",
  "about_li2": "ക്രിയേറ്റർ എപ്പോഴും Aabith തന്നെ",
  "about_li3": "7 വിഭാഗങ്ങളിലായി 28 ലൈവ് V1 ഫീച്ചറുകൾ, പിന്നെ ഒരു ഉടൻ വരുന്നു ടാബും",
  "about_li4": "നിന്റെ ചാറ്റും ഓർമ്മയും നിന്റെ ഡിവൈസിൽ തന്നെ നിൽക്കും",
  "modes_title": "രണ്ട് മോഡുകൾ",
  "creator_eyebrow": "// ആരാണ് ഉണ്ടാക്കിയത്",
  "creator_title": "ഉണ്ടാക്കിയത് Aabith",
  "creator_p": "സിനിമ എഡിറ്റുകൾ, ടൈപ്പോഗ്രഫി, പോസ്റ്ററുകൾ എന്നിവയുടെ പിന്നിലെ വിഷ്വൽ ക്രിയേറ്ററും വീഡിയോ എഡിറ്ററുമാണ് Aabith. ഒരു മലയാളിക്ക് അവന്റെ ഭാഷയിൽ സംസാരിക്കുന്ന, അവനെ ഓർക്കുന്ന, അവനോട് കൂടെ വളരുന്ന ഒരു AI ഫ്രണ്ട് വേണമെന്ന് കരുതിയാണ് അവൻ നീലുവിനെ ഉണ്ടാക്കിയത് — ഓഫ്‌ലൈനിൽ കെയർ ഗെയിമായി, ഓൺലൈനിൽ സ്മാർട്ട് അസിസ്റ്റന്റായി.",
  "github_repo": "GitHub റെപ്പോ",
  "whats_new_title": "{version}-ൽ പുതിയത് എന്തെല്ലാം",
  "whats_new_text": "ചാറ്റ് ഓവർലാപ്പ് പരിഹരിച്ചു, ഫ്ലോട്ടിംഗ് അവതാർ ബബിൾ അവളോടൊപ്പം നീങ്ങും, കീബോർഡ് വരുമ്പോൾ ടാബ് ബാർ മറയും, Gemini കീ പിശകുകൾ ഇപ്പോൾ വ്യക്തമായി പറയും, Word Chain / Movie Guess / Number Puzzle കളിക്കാം, പാസ്‌വേഡ് എൻക്രിപ്റ്റ് ചെയ്ത ബാക്കപ്പ്, വെബ് ആപ്പ് ഹോം സ്ക്രീനിലേക്ക് ചേർക്കാം. ഫസ്റ്റ് വേർഷൻ കോർ ഫ്രണ്ട് — ആബിത് സൃഷ്ടിച്ചത്.",
  "tutorial_title": "GitHub-ൽ നിന്ന് Neelu ഇൻസ്റ്റാൾ ചെയ്യൂ (വെബ് പതിപ്പ്)",
  "voice_cmd_title": "ശ്രമിക്കേണ്ട കമാൻഡുകൾ — വോയ്സ് അല്ലെങ്കിൽ ടെക്സ്റ്റ്",
  "voice_cmd_note": "പറയാം അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യാം — ആപ്പ് കൺട്രോളുകൾ രണ്ട് വഴിയും പ്രവർത്തിക്കും. മൈക്ക് ടാപ്പ് ചെയ്യൂ, മംഗ്ലീഷിലോ മലയാളത്തിലോ സംസാരിക്കൂ, ടെക്സ്റ്റ് ചെക്ക് ചെയ്ത് അയക്കൂ.",
  "xp_title": "XP എങ്ങനെ കിട്ടും",
  "games_title": "ബേസിക് മിനി ഗെയിമുകൾ",
  "routine_title": "ദൈനംദിന റൂട്ടീൻ ≈ 85 XP",
  "routine_li1": "ദിവസം മുഴുവൻ പരിചരണ പ്രവർത്തനങ്ങൾ — 30 XP വരെ",
  "routine_li2": "ഓരോ മിനി ഗെയിമും 3 പ്രാവശ്യം ജയിക്കൂ — 45 XP വരെ",
  "routine_li3": "ഡെയ്ലി മിഷനുകൾ — 12 XP",
  "routine_li4": "10 യുണീക്ക് ചാറ്റ് മെസ്സേജുകൾ — 10 XP",
  "routine_note": "ആ വേഗത്തിൽ: Lv.2 രണ്ട് ദിവസം കൊണ്ട്, Lv.4 Max Neelu ഒരാഴ്ച നല്ല പരിചരണം കൊണ്ട്.",
  "farming_title": "ഫാർമിംഗ് ഇല്ല, സൗഹൃദം മാത്രം",
  "farming_li1": "പരിചരണ പ്രവർത്തനങ്ങൾക്ക് കൂൾഡൗൺ ഉണ്ട് — സ്പാം ചെയ്താൽ ഒന്നും കിട്ടില്ല",
  "farming_li2": "ഓരോ വിഭാഗത്തിനും ഡെയ്ലി ക്യാപ്, അർദ്ധരാത്രി IST റീസെറ്റ് ആകും",
  "farming_li3": "ആവർത്തിച്ച ചാറ്റ് മെസ്സേജുകൾക്ക് XP ഇല്ല",
  "farming_li4": "ഹിന്റുകൾ അവ്യക്തമായ മൂഡ് സൂചനകൾ മാത്രം, നേരിട്ടുള്ള ഉത്തരം ഒരിക്കലുമില്ല",
  "demo_eyebrow": "// ശ്രമിക്കൂ",
  "demo_title": "ചാറ്റ് ഡെമോ",
  "demo_intro": "തിരഞ്ഞെടുത്ത ഭാഷയിൽ നീലുവിനോട് ചാറ്റ് ചെയ്യൂ. സ്ഥിരമായി ഓഫ്‌ലൈൻ ഡെമോ മറുപടികൾ — യഥാർത്ഥ ഓൺലൈൻ മറുപടികൾക്ക് താഴെ നിങ്ങളുടെ സൗജന്യ Gemini API കീ ചേർക്കൂ, ഇവിടെയും ആപ്പിലും പ്രവർത്തിക്കും.",
  "demo_sub": "ഡെമോ · ഓഫ്‌ലൈൻ മറുപടികൾ",
  "demo_send": "അയക്കൂ",
  "demo_placeholder": "നീലുവിന് മെസ്സേജ് അയക്കൂ...",
  "key_label": "Gemini API കീ (ഓൺലൈൻ ചാറ്റ്)",
  "key_ph": "നിങ്ങളുടെ കീ ഇവിടെ ഒട്ടിക്കൂ",
  "key_save": "കീ സേവ് ചെയ്യൂ", "key_clear": "കീ നീക്കൂ", "key_show": "കാണിക്കൂ", "key_hide": "മറയ്ക്കൂ",
  "key_test": "കണക്ഷൻ പരിശോധിക്കൂ",
  "key_saved": "കീ ഈ ബ്രൗസറിൽ മാത്രം സേവ് ചെയ്തു. ഓൺലൈൻ മറുപടികൾ ഓൺ.",
  "key_not_saved": "കീ സേവ് ചെയ്തിട്ടില്ല — ഓഫ്‌ലൈൻ ഡെമോ മറുപടികൾ മാത്രം.",
  "key_help": "സൗജന്യ കീ: aistudio.google.com/apikey — സൈൻ ഇൻ ചെയ്ത് Create API key അമർത്തി കോപ്പി ചെയ്ത് ഇവിടെ ഒട്ടിക്കൂ. കീ നിങ്ങളുടെ ബ്രൗസറിൽ മാത്രം, Google Gemini-ക്ക് മാത്രം പോകും. അതേ കീ ആപ്പിലും (ക്രമീകരണങ്ങൾ) പ്രവർത്തിക്കും.",
  "key_empty": "ആദ്യം കീ ഒട്ടിക്കൂ.", "key_removed": "കീ നീക്കി.",
  "key_testing": "കീ പരിശോധിക്കുന്നു...", "key_ok": "നിങ്ങളുടെ കീ ഉപയോഗിച്ച് Gemini കണക്ട് ആയി.",
  "key_bad": "കീ പ്രവർത്തിച്ചില്ല (അസാധു/തടഞ്ഞു). ഓഫ്‌ലൈൻ മറുപടി നൽകി.",
  "key_quota": "Gemini ക്വാട്ട/റേറ്റ് ലിമിറ്റ് എത്തി. ഓഫ്‌ലൈൻ മറുപടി നൽകി.",
  "key_net": "Gemini-ക്ക് ഇന്റർനെറ്റ് ഇല്ല. ഓഫ്‌ലൈൻ മറുപടി നൽകി.",
  "key_invalid": "ആ API കീ അസാധുവാണ്. aistudio.google.com/apikey-ൽ നിന്ന് മുഴുവൻ കീ വീണ്ടും പകർത്തൂ. ഓഫ്‌ലൈൻ മറുപടി നൽകി.",
  "key_not_enabled": "ആ കീ/പ്രോജക്റ്റിന് Gemini API പ്രവർത്തനക്ഷമമാക്കിയിട്ടില്ല, അല്ലെങ്കിൽ കീ നിയന്ത്രിതമാണ്. Generative Language API പ്രവർത്തനക്ഷമമാക്കി വീണ്ടും ശ്രമിക്കൂ. ഓഫ്‌ലൈൻ മറുപടി നൽകി.",
  "key_model": "ആ കീക്ക് Gemini മോഡൽ കണ്ടെത്തിയില്ല. Test Connection ശ്രമിക്കൂ. ഓഫ്‌ലൈൻ മറുപടി നൽകി.",
  "footer_quote": "\"Neelu ഒരു ആപ്പ് മാത്രമല്ല,<br><em>അവൾ ഒരു ഫ്രണ്ട് ആണ്.</em>\"",
  "footer_line": "NEELU {version} — മലയാളി AI ഫ്രണ്ട് · ഉണ്ടാക്കിയത് Aabith",
  "license_line": "ലൈസൻസ്: വ്യക്തിഗത, വാണിജ്യേതര ഉപയോഗം മാത്രം. പേര് മാറ്റാനോ വീണ്ടും പ്രസിദ്ധീകരിക്കാനോ വിൽക്കാനോ പാടില്ല. Created by Aabith — ക്രെഡിറ്റ് നിലനിർത്തണം.",
  "sugg_eyebrow": "// നിർദ്ദേശങ്ങളും അഭിപ്രായങ്ങളും",
  "sugg_title": "നീലുവിന് എന്തെങ്കിലും നിർദ്ദേശിക്കൂ",
  "sugg_intro": "ഒരു ആശയം, അഭിപ്രായം, അല്ലെങ്കിൽ ശരിയാക്കേണ്ട എന്തെങ്കിലും ഉണ്ടോ? ഇവിടെ എഴുതൂ — സമർപ്പിച്ചാൽ GitHub തുറക്കും, നിന്റെ നിർദ്ദേശം നീലുവിന്റെ റെപ്പോയിൽ ഒരു <strong>issue</strong> ആയി മുൻകൂട്ടി നിറച്ചിരിക്കും. പോസ്റ്റ് ചെയ്യാൻ <strong>സൗജന്യ GitHub അക്കൗണ്ട്</strong> വേണം, പോസ്റ്റ് ചെയ്താൽ <strong>എല്ലാവർക്കും വായിക്കാം</strong>, ചർച്ചയിൽ ചേരുകയും ചെയ്യാം. ഈ വെബ്സൈറ്റ് ഒന്നും സൂക്ഷിക്കുന്നില്ല.",
  "sugg_name_label": "നിന്റെ പേര് (ഓപ്ഷണൽ)",
  "sugg_name_placeholder": "നിന്റെ പേര്...",
  "sugg_text_label": "നിന്റെ നിർദ്ദേശം",
  "sugg_text_placeholder": "നീലുവിന് അടുത്തത് എന്ത് കിട്ടണം? എന്ത് ഇഷ്ടപ്പെട്ടു, അല്ലെങ്കിൽ എന്ത് തെറ്റി?...",
  "sugg_submit": "GitHub-ൽ നിർദ്ദേശം പോസ്റ്റ് ചെയ്യൂ",
  "sugg_see_all": "എല്ലാ നിർദ്ദേശങ്ങളും കാണൂ",
  "sugg_error": "ആദ്യം നിന്റെ നിർദ്ദേശം എഴുതൂ — ബോക്സ് ശൂന്യമാകാൻ പാടില്ല.",
  "sugg_warning": "പൊതു മുന്നറിയിപ്പ്: നിർദ്ദേശങ്ങൾ GitHub-ൽ പരസ്യമായി പോസ്റ്റ് ചെയ്യും, എല്ലാവർക്കും വായിക്കാം. നിന്റെ ഫോൺ നമ്പർ, പാസ്‌വേഡ്, API കീ, മറ്റ് സ്വകാര്യ വിവരങ്ങൾ ഇവിടെ ഒരിക്കലും പങ്കിടരുത്. പരമാവധി 1000 അക്ഷരങ്ങൾ.",
  "sugg_too_long": "നിന്റെ നിർദ്ദേശം വളരെ നീളമുള്ളതാണ് — 1000 അക്ഷരങ്ങൾക്ക് താഴെ നിർത്തൂ.",
  "unlocks": "അൺലോക്ക്:",
  "game_xp": "<strong>XP:</strong> ദിവസത്തെ ആദ്യത്തെ 3 ജയങ്ങൾക്ക് 15 / 10 / 5.",
  "marquee": [
   "ലൈവ് ഫ്രണ്ട്",
   "BRAIN OF NEELU",
   "പരിചരണവും ലെവലും",
   "മലയാള ശബ്ദം",
   "ഫ്ലോട്ടിംഗ് അവതാർ",
   "ആപ്പ് കൺട്രോളുകൾ",
   "28 V1 ഫീച്ചറുകൾ",
   "CREATED BY AABITH"
  ],
  "modes": [
   [
    "ഓൺലൈൻ മോഡ്",
    "നിന്റെ സ്വന്തം കീ വെച്ച് Gemini ചാറ്റ്, ശബ്ദം, ആപ്പ് കൺട്രോളുകൾ."
   ],
   [
    "ഓഫ്‌ലൈൻ മോഡ്",
    "നീലുവിനെ പരിചരിക്കൂ, XP നേടൂ, ലെവൽ അപ്പ് ചെയ്യൂ. ഇന്റർനെറ്റ് വേണ്ട."
   ]
  ],
  "steps": [
   [
    "GitHub റെപ്പോ തുറക്കൂ",
    "github.com/its-me-aabith/neelu-malayali-ai-friend"
   ],
   [
    "Neelu ഡൗൺലോഡ് ചെയ്യൂ",
    "Code → Download ZIP, എക്സ്ട്രാക്റ്റ് ചെയ്യൂ, അല്ലെങ്കിൽ റെപ്പോ git clone ചെയ്യൂ."
   ],
   [
    "ആവശ്യകതകൾ ഇൻസ്റ്റാൾ ചെയ്യൂ",
    "ഫോൾഡർ ടെർമിനലിൽ: <code>pip install -r requirements.txt</code>"
   ],
   [
    "Gemini കീ ചേർക്കൂ",
    ".env.example .env ആക്കി പകർത്തി <code>GEMINI_API_KEY</code> ചേർക്കൂ. ഓപ്ഷണൽ ആണ് — ഓഫ്‌ലൈൻ അതില്ലാതെ പ്രവർത്തിക്കും. കീ ഒരിക്കലും പങ്കിടരുത്."
   ],
   [
    "ആപ്പ് റൺ ചെയ്യൂ",
    "<code>python app.py</code>"
   ],
   [
    "ബ്രൗസറിൽ തുറക്കൂ",
    "<code>127.0.0.1:5000</code> പോകൂ — മൈക്കിന് Chrome ആണ് മികച്ചത്."
   ],
   [
    "ലോഗിൻ ചെയ്യൂ",
    "നിന്റെ പേര് വെച്ച് ലോഗിൻ ചെയ്യൂ. ക്രിയേറ്റർ എപ്പോഴും Aabith തന്നെ. വേണമെങ്കിൽ ഫിംഗർപ്രിന്റ്/PIN ലോക്ക് സെറ്റ് ചെയ്യൂ."
   ],
   [
    "മോഡ് തിരഞ്ഞെടുക്കൂ",
    "പരിചരണവും ലെവൽ-അപ്പും ആണെങ്കിൽ ഓഫ്‌ലൈൻ, ചാറ്റും സംസാരവും ആണെങ്കിൽ ഓൺലൈൻ."
   ]
  ],
  "commands": [
   "YouTube thurakku",
   "തമാശ പറയൂ",
   "കഥ പറയൂ",
   "പഠിക്കൂ എന്റെ പ്രിയപ്പെട്ട നിറം പിങ്ക് ആണ്",
   "എന്റെ പ്രിയപ്പെട്ട നിറം എന്താ?",
   "റിമൈൻഡർ സെറ്റ് ചെയ്യൂ",
   "രാവിലെ 10:30-ന് എഴുന്നേൽപ്പിക്കൂ",
   "എനിക്ക് ബോറടിക്കുന്നു",
   "ശുഭ രാത്രി"
  ],
  "levels": [
   [
    "New",
    "ക്ലാസിക് സ്കിൻ + ചാറ്റ്, പരിചരണം, ബേസിക് ഗെയിമുകൾ"
   ],
   [
    "Friend",
    "പിങ്ക് ബോ സ്കിൻ + Brain of Neelu, റിയാക്ഷനുകൾ"
   ],
   [
    "Smart",
    "സ്റ്റാർ സ്കിൻ + ലൈവ് സംസാരം, കെയർ അലേർട്ടുകൾ"
   ],
   [
    "Max Neelu",
    "ഗോൾഡൻ ക്രൗൺ സ്കിൻ + പൂർണ്ണ ലൈവ് ഫ്രണ്ട്"
   ]
  ],
  "xp_head": [
   "പ്രവർത്തനം",
   "XP",
   "നിയമം"
  ],
  "xp_rows": [
   [
    "പരിചരണം: ഭക്ഷണം / ഉറക്കം / കുളി / കളി",
    "ഓരോന്നിനും +4 XP",
    "കൂൾഡൗൺ ഉണ്ട്"
   ],
   [
    "പരിചരണം: വെള്ളം / സംസാരം",
    "ഓരോന്നിനും +2 XP",
    "കെയർ ക്യാപ് 30 XP/ദിവസം"
   ],
   [
    "പ്രധാന കെയർ മിഷനുകൾ (7)",
    "ഓരോന്നിനും +15 XP",
    "ഒറ്റത്തവണ, കഴിഞ്ഞാൽ ക്ലെയിം ചെയ്യൂ"
   ],
   [
    "ഡെയ്ലി മിഷനുകൾ (4)",
    "ഓരോന്നിനും +3 XP",
    "അർദ്ധരാത്രി IST റീസെറ്റ്"
   ],
   [
    "ചാറ്റ് മെസ്സേജുകൾ",
    "ഓരോന്നിനും +1 XP",
    "യുണീക്ക് മെസ്സേജുകൾ, ക്യാപ് 10/ദിവസം"
   ],
   [
    "മിനി ഗെയിം ജയങ്ങൾ",
    "15 / 10 / 5 XP",
    "ദിവസം ഓരോ ഗെയിമിനും 3 XP ജയങ്ങൾ"
   ]
  ],
  "games": [
   [
    "Memory",
    "കാർഡുകൾ മറിച്ച് ജോഡികൾ ചേർക്കൂ. ഓരോ കാർഡും എവിടെയാണെന്ന് ഓർക്കൂ."
   ],
   [
    "Guess the Number",
    "Neelu ഒരു നമ്പർ തിരഞ്ഞെടുക്കും. ഊഹിക്കൂ, കൂടുതലാണോ കുറവാണോ എന്ന് അവൾ പറയും."
   ],
   [
    "Reaction Test",
    "പച്ച വരാൻ കാത്തിരിക്കൂ, പിന്നെ എത്ര വേഗം പറ്റുമോ ടാപ്പ് ചെയ്യൂ. നേരത്തെ ആയാൽ റീസ്റ്റാർട്ട്."
   ],
   [
    "Word Chain",
    "നീലു ഒരു വാക്ക് പറയും — അതിന്റെ അവസാന അക്ഷരത്തിൽ തുടങ്ങുന്ന വാക്ക് നിങ്ങൾ പറയണം."
   ],
   [
    "Movie Guess",
    "നീലുവിന്റെ സൂചനകൾ വെച്ച് മലയാളം സിനിമ ഊഹിക്കൂ."
   ],
   [
    "Number Puzzle",
    "പാറ്റേൺ കണ്ടെത്തി അടുത്ത നമ്പർ പറയൂ."
   ]
  ],
  "demo_chips": [
   "ഹായ് Neelu",
   "തമാശ പറയൂ",
   "ആരാണ് നിന്നെ ഉണ്ടാക്കിയത്?",
   "എങ്ങനെ ലെവൽ അപ്പ് ചെയ്യാം?",
   "Brain of Neelu എന്താ?",
   "ലൈവ് ഫ്രണ്ട് ആണോ?",
   "എങ്ങനെ ഇൻസ്റ്റാൾ ചെയ്യാം?"
  ],
  "tabs": [
   {
    "id": "overview",
    "label": "അവലോകനം",
    "intro": "Neelu എന്താണ്, ആരാണ് ഉണ്ടാക്കിയത്, രണ്ട് മോഡുകൾ, എങ്ങനെ ഇൻസ്റ്റാൾ ചെയ്യാം.",
    "cards": []
   },
   {
    "id": "care",
    "label": "പരിചരണവും ലെവലും",
    "intro": "ദിവസവും നീലുവിനെ പരിചരിക്കൂ, പതുക്കെ XP നേടൂ, ലെവൽ അപ്പ് ആകുമ്പോൾ കൂടുതൽ അൺലോക്ക് ചെയ്യൂ.",
    "cards": [
     [
      "പരിചരണ പ്രവർത്തനങ്ങൾ",
      "ഭക്ഷണം, വെള്ളം, ഉറക്കം, കുളി, കളി, സംസാരം — വിശപ്പ്, സന്തോഷം, ഊർജ്ജം, വൃത്തി മീറ്ററുകളോടെ Talking Tom-ശൈലി പരിചരണം."
     ],
     [
      "XP-യും 4 ലെവലുകളും",
      "കഠിനവും പതുക്കെയുമുള്ള ലെവലിംഗ്: Lv.1 New 0 XP, Lv.2 Friend 150, Lv.3 Smart 350, Lv.4 Max Neelu 600. യഥാർത്ഥ പരിചരണം, സ്പാം അല്ല."
     ],
     [
      "സ്കിന്നുകളും ലെവൽ അൺലോക്കുകളും",
      "Neelu ലെവൽ അപ്പ് ആകുമ്പോൾ ഫീച്ചറുകളും സ്കിന്നുകളും ഘട്ടം ഘട്ടമായി അൺലോക്ക് ആകും — എല്ലാം ഒരുമിച്ചല്ല, ഓരോ ലെവലും നേടിയത് പോലെ തോന്നും."
     ],
     [
      "ബേസിക് മിനി ഗെയിമുകൾ",
      "Memory, Guess the Number, Reaction Test — ജയങ്ങൾക്ക് XP, ഓരോ ഗെയിമിനും ഡെയ്ലി ക്യാപ്."
     ],
     [
      "കൂൾഡൗണുകളും ഡെയ്ലി ക്യാപ്പുകളും",
      "ആവർത്തിച്ച് ഫാർമിംഗ് ഇല്ല: കൂൾഡൗണുകൾ, ഡെയ്ലി ക്യാപ്പുകൾ, അവ്യക്തമായ മൂഡ് സൂചനകൾ മാത്രം — നേരിട്ടുള്ള ഉത്തരങ്ങൾ ഒരിക്കലുമില്ല."
     ]
    ]
   },
   {
    "id": "chat",
    "label": "ചാറ്റും ബ്രെയിൻ ഓർമ്മയും",
    "intro": "ഓഫ്‌ലൈനായും ഓൺലൈനായും സംസാരിക്കൂ — നീ പഠിപ്പിക്കുന്നത് Neelu ഓർക്കും.",
    "cards": [
     [
      "ഓഫ്‌ലൈൻ മംഗ്ലീഷ് ബ്രെയിൻ",
      "ഇന്റർനെറ്റ് വേണ്ട: തമാശകൾ, കഥകൾ, കാൽക്കുലേറ്റർ, കമാൻഡുകൾ — എല്ലാം മംഗ്ലീഷിൽ, നിന്റെ ഫോണിൽ തന്നെ."
     ],
     [
      "Brain of Neelu ഓർമ്മ",
      "അവൾ ഓർക്കേണ്ട വസ്തുതകൾ ചേർക്കാം, തിരുത്താം, ഇല്ലാതാക്കാം, പിൻ ചെയ്യാം. ചാറ്റിൽ അവൾ അത് ഉപയോഗിക്കും, എല്ലാം നിന്റെ ഡിവൈസിൽ തന്നെ നിൽക്കും."
     ],
     [
      "Copy-യും Retry-യും",
      "ഓരോ മറുപടിക്കും ലളിതമായ copy-യും retry-യും — retry വേറൊരു ഉത്തരം ഉണ്ടാക്കും."
     ],
     [
      "Swipe-to-Reply-യും റിയാക്ഷനുകളും",
      "WhatsApp-ശൈലി swipe-to-reply-യും ഇമോജി റിയാക്ഷനുകളും. ചിലപ്പോൾ Neelu സന്ദർഭം അനുസരിച്ച് പ്രതികരിക്കും."
     ],
     [
      "Gemini ചാറ്റ് — നിന്റെ സ്വന്തം കീ",
      "ഓൺലൈൻ മോഡ് നിന്റെ സ്വന്തം സൗജന്യ API കീ വെച്ച് Gemini ഉപയോഗിക്കും. കീ ഇല്ലെങ്കിലും അവളുടെ ഓഫ്‌ലൈൻ ബ്രെയിൻ മറുപടി തരും."
     ]
    ]
   },
   {
    "id": "voice",
    "label": "ശബ്ദവും ഭാഷയും",
    "intro": "നിന്റെ ഭാഷയിൽ വൃത്തിയുള്ള സ്ത്രീ ശബ്ദം — മംഗ്ലീഷ്, മലയാളം അല്ലെങ്കിൽ ഇംഗ്ലീഷ്.",
    "cards": [
     [
      "സ്ത്രീ ശബ്ദം — 3 ഭാഷകൾ",
      "Neelu മംഗ്ലീഷ്, മലയാളം, ഇംഗ്ലീഷ് — വൃത്തിയുള്ള, സ്റ്റാൻഡേർഡ് സ്ത്രീ ശബ്ദത്തിൽ സംസാരിക്കും. മംഗ്ലീഷ് നല്ല മലയാളമായി വായിച്ചു കേൾപ്പിക്കും."
     ],
     [
      "ഭാഷ തിരിച്ചറിയൽ",
      "മംഗ്ലീഷ്, മലയാളം അല്ലെങ്കിൽ ഇംഗ്ലീഷിൽ എഴുതൂ അല്ലെങ്കിൽ സംസാരിക്കൂ — Neelu നിന്റെ ഭാഷ കണ്ടെത്തി അതിൽ തന്നെ മറുപടി തരും."
     ],
     [
      "ഇമോജികൾ ഒരിക്കലും വായിച്ചു കേൾപ്പിക്കില്ല",
      "ശബ്ദം വൃത്തിയായിരിക്കും: ഇമോജികളും ചിഹ്നങ്ങളും ഒഴിവാക്കും, ഒരിക്കലും വായിക്കുകയോ വിശദീകരിക്കുകയോ ഇല്ല."
     ]
    ]
   },
   {
    "id": "live",
    "label": "ലൈവ് ഫീലിംഗ്",
    "intro": "Neelu ജീവനുള്ളത് പോലെ തോന്നും — അവൾ നിന്നെ ചെക്ക് ചെയ്യും, സംസാരിക്കും, നിന്റെ കൂടെ ഫ്ലോട്ട് ചെയ്യും.",
    "cards": [
     [
      "ആനിമേറ്റഡ് ഫ്ലോട്ടിംഗ് അവതാർ",
      "Neelu ആനിമേഷനും എക്സ്പ്രഷൻ ബബിളുകളുമായി മറ്റ് ആപ്പുകൾക്ക് മുകളിൽ ഫ്ലോട്ട് ചെയ്യും. സെറ്റിംഗ്സിൽ ഓൺ ചെയ്ത് 'Display over other apps' അനുവദിക്കൂ."
     ],
     [
      "ടാപ്പ് ചെയ്താൽ സംസാരിക്കും / വീണ്ടും ടാപ്പ് ചെയ്താൽ മ്യൂട്ട്",
      "അവൾക്ക് എന്ത് വേണമെന്നോ ചെറിയ ടിപ്പോ കേൾക്കാൻ ഫ്ലോട്ടിംഗ് അവതാർ ടാപ്പ് ചെയ്യൂ — വീണ്ടും ടാപ്പ് ചെയ്താൽ മ്യൂട്ട് ആകും."
     ],
     [
      "രാവിലെയും രാത്രിയും ചെക്ക്-ഇൻ",
      "രാവിലെ അവൾ ആശംസിക്കും, രാത്രി വൈകി സ്നേഹത്തോടെ ചോദിക്കും — 'നീ ഉറങ്ങുന്നില്ലേ? സംസാരിക്കാം അല്ലെങ്കിൽ കളിക്കാം?'"
     ],
     [
      "കെയർ അലേർട്ടുകളും ക്വയറ്റ് അവേഴ്സും",
      "പരിചരണ ആവശ്യം കുറയുമ്പോൾ അവൾ തന്നെ പറയും. ക്വയറ്റ് അവേഴ്സ് അവൾ ഒരിക്കലും അധികം ശല്യപ്പെടുത്താതെ നിർത്തും."
     ],
     [
      "റിമൈൻഡറുകളും വേക്ക്-അപ്പ് അലാറവും",
      "റിമൈൻഡറുകൾ സെറ്റ് ചെയ്യൂ, 'ravile 10:30-nu ezhunelppikku' എന്ന് പറയൂ — അവൾ അവളുടെ മലയാള ശബ്ദത്തിൽ നിന്നെ എഴുന്നേൽപ്പിക്കും, സ്നൂസും ക്യാൻസലും ഉണ്ട്."
     ]
    ]
   },
   {
    "id": "controls",
    "label": "കൺട്രോളുകൾ",
    "intro": "വോയ്സ് അല്ലെങ്കിൽ ടെക്സ്റ്റ് വെച്ച് ആപ്പുകൾ നിയന്ത്രിക്കൂ — Neelu സഹായിക്കും, നിയന്ത്രണം നിന്റെ കയ്യിൽ തന്നെ.",
    "cards": [
     [
      "ആപ്പ് കൺട്രോളുകൾ — വോയ്സ് + ടെക്സ്റ്റ്",
      "'YouTube thurakku' എന്ന് പറയാം അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യാം — Neelu ആപ്പ് തുറന്നു തരും. വോയ്സും ടെക്സ്റ്റും രണ്ടും പ്രവർത്തിക്കും."
     ],
     [
      "YouTube തിരയൽ",
      "YouTube-ൽ തിരയാൻ നീലുവിനോട് പറയൂ, അവൾ ഫലങ്ങൾ തുറന്നു തരും."
     ],
     [
      "WhatsApp ഡ്രാഫ്റ്റ്",
      "Neelu നിന്റെ WhatsApp മെസ്സേജ് ഡ്രാഫ്റ്റ് തയ്യാറാക്കും — നീ ചെക്ക് ചെയ്ത് സ്വയം Send അമർത്തണം."
     ],
     [
      "കമാൻഡ്സ് ബട്ടൺ",
      "ഒരു ടാപ്പിൽ നീ ചോദിക്കാവുന്നത് എല്ലാം കാണാം — കമാൻഡുകൾ, പരിചരണം, ചാറ്റ്, കൺട്രോളുകൾ എല്ലാം ഒരിടത്ത്."
     ]
    ]
   },
   {
    "id": "settings",
    "label": "സെറ്റിംഗ്സും സുരക്ഷയും",
    "intro": "നിന്റെ ലോക്ക്, നിന്റെ സെറ്റിംഗ്സ്, നിന്റെ ഡാറ്റ — വൃത്തിയായി, നിന്റെ നിയന്ത്രണത്തിൽ.",
    "cards": [
     [
      "ഫിംഗർപ്രിന്റ് / PIN ലോക്ക്",
      "നിന്റെ നീലുവിന് യഥാർത്ഥ സുരക്ഷ: ഫിംഗർപ്രിന്റ് അല്ലെങ്കിൽ PIN വെച്ച് അൺലോക്ക് ചെയ്യൂ."
     ],
     [
      "സെറ്റിംഗ്സ് വിഭാഗങ്ങൾ",
      "ചെറിയ, വൃത്തിയുള്ള വിഭാഗങ്ങൾ — Display, Language, Audio & Sound, കൂടുതലും. ഒന്ന് ടാപ്പ് ചെയ്താൽ അതിന്റെ സെറ്റിംഗ്സ് മാത്രം കാണാം. ഒന്നും ആവർത്തിക്കില്ല."
     ],
     [
      "ഗ്രാഫിക്സും ഫോണ്ട് വലുപ്പവും",
      "Graphics Low/Medium/High ലോ-RAM ഫോൺ സ്മൂത്ത് ആക്കും, ഫോണ്ട് വലുപ്പം ക്രമീകരിക്കാനും പറ്റും."
     ],
     [
      "ബാക്കപ്പും റീസ്റ്റോറും",
      "നിന്റെ Neelu ഡാറ്റ ബാക്കപ്പ് ചെയ്യൂ, ആവശ്യം വരുമ്പോൾ റീസ്റ്റോർ ചെയ്യൂ."
     ],
     [
      "അപ്‌ഡേറ്റ് ചെക്കറും ഫീഡ്ബാക്കും",
      "ആപ്പിൽ അപ്‌ഡേറ്റുകൾ ചെക്ക് ചെയ്യൂ, ഫീഡ്ബാക്ക്, സ്റ്റാർ റേറ്റിംഗ് അല്ലെങ്കിൽ എറർ റിപ്പോർട്ട് അയക്കൂ."
     ],
     [
      "Info, Credits, About, Licence മെനു",
      "Info, Credits, About, Licence — മെനുവിൽ പ്രത്യേക ഇനങ്ങളാണ്, ഓരോന്നും സ്വന്തം സ്ഥലത്ത്."
     ]
    ]
   },
   {
    "id": "soon",
    "label": "ഉടൻ വരുന്നു",
    "intro": "ഫസ്റ്റ് വേർഷനിൽ ഇല്ല — ഭാവി അപ്‌ഡേറ്റുകൾക്ക് ആസൂത്രണം ചെയ്തത്, ഓരോ ഘട്ടമായി.",
    "cards": [
     [
      "ഹെൽത്ത് കെയർ",
      "ഭാവി പതിപ്പിൽ സ്നേഹപൂർവ്വമായ പൊതു പരിചരണ പിന്തുണ — ഒരിക്കലും ഡോക്ടറുടെ രോഗനിർണയം അല്ല."
     ],
     [
      "മ്യൂസിക് ലൈബ്രറി",
      "നീലുവിന് ഉള്ളിൽ സംഗീതം പ്ലേ ചെയ്യാം, മറ്റ് ആപ്പുകൾ ഉപയോഗിക്കുമ്പോഴും ബാക്ക്ഗ്രൗണ്ട് പ്ലേബാക്ക് തുടരും."
     ],
     [
      "സ്ക്രീൻ ഷെയർ",
      "നിന്റെ അനുവാദത്തോടെ, Neelu നിന്റെ സ്ക്രീൻ കണ്ട് വോയ്സ് വെച്ച് സഹായിക്കും."
     ],
     [
      "ഇമെയിൽ",
      "ഇമെയിൽ വായിച്ചു കേൾപ്പിക്കും, നിന്റെ അനുവാദത്തോടെ മാത്രം അയക്കും."
     ],
     [
      "കലണ്ടർ, ശീലം, ഫോക്കസ്, ചെലവ്",
      "ദൈനംദിന സഹായികൾ: കലണ്ടർ, ശീലങ്ങൾ, ഫോക്കസ് സമയം, ചെലവ് ട്രാക്കിംഗ്."
     ],
     [
      "സുരക്ഷിത റോൾപ്ലേ",
      "സുരക്ഷിതവും കുടുംബസൗഹൃദവുമായ റോൾപ്ലേ — വൃത്തിയുള്ള കഥകളും രംഗങ്ങളും മാത്രം. 18+ ഉള്ളടക്കം നിയന്ത്രിച്ചിരിക്കുന്നു."
     ],
     [
      "കൂടുതൽ ലെവലുകളും അധിക ഗെയിമുകളും",
      "മാസിക ഫീച്ചർ അപ്‌ഡേറ്റുകളിൽ പുതിയ ലെവലുകൾ, പുതിയ അൺലോക്കുകൾ, അധിക ഗെയിമുകൾ."
     ]
    ]
   }
  ],
  "demo": {
   "hello": "{wish}! ഞാൻ Neelu. എന്നോട് സംസാരിക്കൂ — തമാശ, ലെവലുകൾ, അല്ലെങ്കിൽ എങ്ങനെ ഇൻസ്റ്റാൾ ചെയ്യാം എന്ന് ചോദിക്കൂ.",
   "greet": "{wish}! ഞാൻ Neelu, നിന്റെ മലയാളി AI ഫ്രണ്ട്. എന്താ വിശേഷം?",
   "wish_ok": "{wish}! സുഖമാണോ?",
   "wish_fix": "ഹെഹെ, ഇപ്പോൾ {part} ആണ്. {wish}!",
   "creator": "എന്നെ ഉണ്ടാക്കിയത് Aabith ആണ്, എന്റെ ക്രിയേറ്റർ — AEMP4 വിഷ്വൽ ക്രിയേറ്റർ. Instagram: @its.me_aabith_",
   "level": "Lv.1 New 0 XP, Lv.2 Friend 150, Lv.3 Smart 350, Lv.4 Max Neelu 600. എന്നെ പരിചരിക്കൂ — ഭക്ഷണം, വെള്ളം, ഉറക്കം, കുളി, കളി, സംസാരം — മിഷനുകൾ കഴിക്കൂ, ബേസിക് ഗെയിമുകൾ ജയിക്കൂ. കൂൾഡൗണുകളും ഡെയ്ലി ക്യാപ്പുകളും അത് യഥാർത്ഥമാക്കി നിർത്തും.",
   "install": "ഈ പേജിൽ നിന്ന് Android APK {version} ({size}) ഡൗൺലോഡ് ചെയ്യൂ — ആദ്യം പഴയ ആപ്പ് അൺഇൻസ്റ്റാൾ ചെയ്യൂ, ബ്രൗസറിൽ നിന്ന് ഇൻസ്റ്റാൾ അനുവദിക്കൂ, പിന്നെ ഇൻസ്റ്റാൾ ചെയ്യൂ. അല്ലെങ്കിൽ വെബ് പതിപ്പ് GitHub-ൽ നിന്ന് എടുക്കാം: github.com/its-me-aabith/neelu-malayali-ai-friend",
   "voice": "യഥാർത്ഥ ആപ്പിൽ ഞാൻ വൃത്തിയുള്ള സ്ത്രീ ശബ്ദത്തിൽ സംസാരിക്കും — മംഗ്ലീഷ്, മലയാളം, ഇംഗ്ലീഷ് — ഇമോജികൾ ഒരിക്കലും വായിച്ചു കേൾപ്പിക്കില്ല. ഇത് ചെറിയ ഡെമോ മാത്രമാണ്.",
   "brain": "എന്റെ Brain of Neelu നീ പഠിപ്പിക്കുന്നത് ഓർക്കും — വസ്തുതകൾ എപ്പോഴും ചേർക്കാം, തിരുത്താം, പിൻ ചെയ്യാം, ഇല്ലാതാക്കാം. അത് നിന്റെ ഫോണിൽ മാത്രം നിൽക്കും.",
   "livefriend": "ഞാൻ നിന്റെ ലൈവ് ഫ്രണ്ട് ആണ്! നീ സൈലന്റ് ആയാൽ ഞാൻ നിന്നെ ചെക്ക് ചെയ്യും, പരിചരണം വേണമെങ്കിൽ ഞാൻ തന്നെ പറയും. രാത്രി വൈകി ഞാൻ സ്നേഹത്തോടെ ചോദിക്കും — നീ ഉറങ്ങുന്നില്ലേ? സംസാരിക്കാം അല്ലെങ്കിൽ കളിക്കാം?",
   "bye": "ശുഭ രാത്രി! നാളെ വീണ്ടും സംസാരിക്കാം. മധുര സ്വപ്നങ്ങൾ.",
   "fallback": "മനസ്സിലായി! ഇത് ഡെമോ ആണ് — യഥാർത്ഥ ആപ്പിൽ ഞാൻ ഇതിലും നന്നായി മറുപടി തരും, ഓർമ്മ, ശബ്ദം, Gemini എല്ലാമോട് കൂടി. തമാശ ചോദിക്കൂ!",
   "jokes": [
    "ടീച്ചർ: ഹോംവർക്ക് ചെയ്തോ? വിദ്യാർത്ഥി: ചെയ്തു മിസ്, പക്ഷേ വീട്ടിൽ വെച്ച് പോയി. ടീച്ചർ: വീട് എവിടെ? വിദ്യാർത്ഥി: ഹോംവർക്കിന്റെ അടുത്ത് തന്നെ!",
    "ഡോക്ടർ: ദിവസവും വ്യായാമം ചെയ്യണം. രോഗി: ചെയ്യുന്നുണ്ട് ഡോക്ടർ — ദിവസവും ഫോൺ ചാർജ് ചെയ്യാൻ എഴുന്നേൽക്കും!",
    "ഫ്രണ്ട്: ബാറ്ററി എത്രയുണ്ട്? ഞാൻ: 1%. ഫ്രണ്ട്: എന്നാൽ സംസാരം നിർത്താം. ഞാൻ: അത് തന്നെ ഞാൻ ആദ്യം പറഞ്ഞത് — ചാർജ് ചെയ്യാൻ മറന്നു!"
   ]
  }
 }
};

/* ---------- icons (inline SVG line icons) ---------- */
const I = {
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  heart:'<path d="M12 21s-7-4.6-9.5-9A5.5 5.5 0 0 1 12 6.5 5.5 5.5 0 0 1 21.5 12C19 16.4 12 21 12 21z"/>',
  mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 19v3"/>',
  game:'<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v4M5 13h4"/><circle cx="16" cy="11.5" r=".5"/><circle cx="18.5" cy="14" r=".5"/>',
  book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
  shield:'<path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  tool:'<path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
  hash:'<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
  zap:'<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
  phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/>'
};
const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[n] || ""}</svg>`;
const fillVer = (s) => String(s).split("{version}").join(APK_VERSION).split("{size}").join(APK_SIZE);

/* ---------- demo brain (pure; replies follow selected language) ---------- */
function wishPart(lang, h) {
  const parts = { en:["Good morning","Good afternoon","Good evening","Good night"],
    mg:["Good morning","Good afternoon","Good evening","Good night"],
    ml:["സുപ്രഭാതം","ശുഭ ഉച്ച","ശുഭ സന്ധ്യ","ശുഭ രാത്രി"] }[lang]
    || ["Good morning","Good afternoon","Good evening","Good night"];
  if (h >= 5 && h < 12) return { wish: parts[0], part: lang === "ml" ? "രാവിലെ" : "morning" };
  if (h < 17) return { wish: parts[1], part: lang === "ml" ? "ഉച്ച" : "afternoon" };
  if (h < 21) return { wish: parts[2], part: lang === "ml" ? "വൈകുന്നേരം" : "evening" };
  return { wish: parts[3], part: lang === "ml" ? "രാത്രി" : "night" };
}
let jokeIdx = 0;
function demoReply(raw, lang) {
  const d = (I18N[lang] || I18N.en).demo;
  const m = String(raw).toLowerCase();
  const { wish, part } = wishPart(lang, new Date().getHours());
  const fill = (s) => fillVer(s.split("{wish}").join(wish).split("{part}").join(part));
  if (/\b(hai|hi|hello|hey)\b/.test(m) || /ഹായ്|ഹലോ/.test(m)) return fill(d.greet);
  if (/good (morning|afternoon|evening|night)/.test(m)) {
    const said = m.match(/good (morning|afternoon|evening|night)/)[0];
    return said === wish.toLowerCase() ? fill(d.wish_ok) : fill(d.wish_fix);
  }
  if (/സുപ്രഭാതം|ശുഭ (ഉച്ച|സന്ധ്യ|രാത്രി)/.test(m)) return fill(d.wish_ok);
  if (/joke|തമാശ/.test(m)) return d.jokes[jokeIdx++ % d.jokes.length];
  if (/created|creator|undakki|who made|ഉണ്ടാക്കി|ക്രിയേറ്റർ/.test(m)) return d.creator;
  if (/level|xp|game|ലെവൽ|ഗെയിം/.test(m)) return d.level;
  if (/install|download|github|setup|ഇൻസ്റ്റാൾ/.test(m)) return fill(d.install);
  if (/brain|memory|orkk|padikku|ഓർമ്മ|പഠിക്കൂ/.test(m)) return d.brain;
  if (/live friend|bore|vishapp|hungry|sleepy|urangunille|ലൈവ് ഫ്രണ്ട്|ബോറ|വിശപ്പ്/.test(m)) return d.livefriend;
  if (/voice|samsaar|ശബ്ദ/.test(m)) return d.voice;
  if (/bye|good ?night|pokaam|ശുഭ രാത്രി/.test(m)) return d.bye;
  return d.fallback;
}
function demoHello(lang) {
  const d = (I18N[lang] || I18N.en).demo;
  return d.hello.split("{wish}").join(wishPart(lang, new Date().getHours()).wish);
}

/* ---------- suggestions: pre-filled GitHub issue, nothing stored ---------- */
const SUGGESTION_MAX_CHARS = 1000;
const SUGGESTION_NAME_MAX_CHARS = 60;
function buildSuggestionUrl(name, suggestion) {
  const text = String(suggestion == null ? "" : suggestion).trim().slice(0, SUGGESTION_MAX_CHARS);
  if (!text) return null;
  const who = String(name == null ? "" : name).trim().slice(0, SUGGESTION_NAME_MAX_CHARS) || "Anonymous";
  const title = "Suggestion from " + who;
  const body = "Name: " + who + "\n\nSuggestion:\n" + text +
    "\n\n---\nSent from the NEELU website suggestions form.";
  return "https://github.com/its-me-aabith/neelu-malayali-ai-friend/issues/new?title=" +
    encodeURIComponent(title) + "&body=" + encodeURIComponent(body);
}
if (typeof module !== "undefined" && module.exports)
  module.exports = { I18N, demoReply, demoHello, buildSuggestionUrl, SUGGESTION_MAX_CHARS, APK_VERSION, APK_SIZE, APK_URL };

/* ---------- DOM init (browser only) ---------- */
if (typeof document !== "undefined") {
const $ = (s) => document.querySelector(s);
let lang = localStorage.getItem("zella-site-lang") || "en";
if (!I18N[lang]) lang = "en";
let activeTab = "overview";

const themeBtn = $("#themeBtn");
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  localStorage.setItem("zella-site-theme", t);
  themeBtn.innerHTML = icon(t === "dark" ? "sun" : "moon");
}
setTheme(localStorage.getItem("zella-site-theme") || "dark");
themeBtn.onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");

$("#burgerBtn").innerHTML = icon("menu");
$("#burgerBtn").onclick = () => $("#navLinks").classList.toggle("open");
document.querySelectorAll("#navLinks a").forEach((a) => a.onclick = () => $("#navLinks").classList.remove("open"));

const TAB_ICONS = { overview:"user", care:"heart", chat:"chat", voice:"mic", live:"zap",
  controls:"phone", settings:"shield", soon:"book" };
const GAME_ICONS = ["grid","hash","zap","chat","star","hash"];
const LEVELS = [["Lv.1","0 XP"],["Lv.2","150 XP"],["Lv.3","350 XP"],["Lv.4","600 XP"]];

/* tabs: one category visible at a time */
function activateTab(id, focus) {
  if (!I18N[lang].tabs.some((t) => t.id === id)) id = "overview";
  activeTab = id;
  document.querySelectorAll(".tab-btn").forEach((b) => {
    const on = b.dataset.tab === id;
    b.classList.toggle("active", on);
    b.setAttribute("aria-selected", on ? "true" : "false");
    b.tabIndex = on ? 0 : -1;
    if (on && focus) b.focus();
  });
  document.querySelectorAll(".tab-panel").forEach((p) => { p.hidden = p.id !== "panel-" + id; });
  observeReveals();
}
document.querySelectorAll("[data-goto-tab]").forEach((a) =>
  a.addEventListener("click", () => activateTab(a.dataset.gotoTab, false)));

/* demo chat */
const demoMsgs = $("#demoMsgs");
function addMsg(text, who) {
  const div = document.createElement("div");
  div.className = "msg " + who;
  div.textContent = text;
  demoMsgs.appendChild(div);
  demoMsgs.scrollTop = demoMsgs.scrollHeight;
}
function resetDemo() {
  demoMsgs.innerHTML = "";
  addMsg(demoHello(lang), "zella");
  $("#demoChips").innerHTML = I18N[lang].demo_chips.map((c) =>
    `<button class="chip" type="button">${c}</button>`).join("");
  document.querySelectorAll("#demoChips .chip").forEach((chip) => {
    chip.onclick = () => { addMsg(chip.textContent, "user");
      setTimeout(() => addMsg(demoReply(chip.textContent, lang), "zella"), 450); };
  });
}

/* ---------- user's own Gemini API key (website demo, v1.3.5) ----------
   Key only in this browser's localStorage, sent only to Google. */
const SITE_KEY_LS = "zella_gemini_key";
const cleanSiteKey134 = (v) => String(v || "").trim().replace(/^["']+|["']+$/g, "")
  .replace(/^key\s*=\s*/i, "").replace(/\s+/g, "").replace(/^["']+|["']+$/g, "");
const siteKey = () => { try { return cleanSiteKey134(localStorage.getItem(SITE_KEY_LS) || ""); } catch { return ""; } };
function renderSiteKey() {
  const t = I18N[lang];
  const inp = $("#siteApiKey"); if (!inp) return;
  inp.placeholder = t.key_ph;
  if (document.activeElement !== inp) inp.value = "";
  $("#siteKeyState").textContent = siteKey() ? t.key_saved : t.key_not_saved;
  $("#siteKeyShow").textContent = inp.type === "password" ? t.key_show : t.key_hide;
}
async function siteGemini(text) {
  const key = siteKey(); if (!key) return { error: "nokey" };
  const langName = lang === "ml" ? "Malayalam script" : lang === "mg" ? "Manglish (Malayalam in Roman script)" : "English";
  const sys = "You are Neelu, a friendly Malayali AI friend created by Aabith. Reply in " + langName +
    ", short and natural. Never explain emojis. Safe and family friendly.";
  for (const model of ["gemini-2.5-flash", "gemini-2.0-flash"]) {
    try {
      const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent", {
        method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({ system_instruction: { parts: [{ text: sys }] },
          contents: [{ role: "user", parts: [{ text }] }],
          generationConfig: { temperature: 0.8, maxOutputTokens: 1024, thinkingConfig: { thinkingBudget: 0 } } }) });
      if (!r.ok) {
        let detail = "";
        try { const e = await r.json();
          detail = ((e.error && (e.error.status + " " + e.error.message)) || ""); } catch {}
        if (r.status === 429 || /RESOURCE_EXHAUSTED|quota/i.test(detail)) return { error: "key_quota" };
        if (/API_KEY_INVALID|API key not valid|invalid api key/i.test(detail)) return { error: "key_invalid" };
        if (/SERVICE_DISABLED|PERMISSION_DENIED|not enabled|has not been used|API key.*restrict/i.test(detail))
          return { error: "key_not_enabled" };
        if (r.status === 404 || /NOT_FOUND|not found|not supported/i.test(detail)) continue;
        if ([400,401,403].includes(r.status)) return { error: "key_invalid" };
        continue;
      }
      const d = await r.json();
      const out = ((d.candidates || [])[0]?.content?.parts || []).map((x) => x.text || "").join("").trim();
      if (out) return { reply: out };
    } catch { return { error: "key_net" }; }
  }
  return { error: "key_model" };
}
$("#siteKeySave").onclick = () => {
  const v = cleanSiteKey134($("#siteApiKey").value), t = I18N[lang];
  if (!v) { $("#siteKeyOut").textContent = t.key_empty; return; }
  try { localStorage.setItem(SITE_KEY_LS, v); } catch {}
  $("#siteApiKey").value = ""; $("#siteApiKey").type = "password";
  $("#siteKeyOut").textContent = t.key_saved; renderSiteKey();
};
$("#siteKeyClear").onclick = () => {
  try { localStorage.removeItem(SITE_KEY_LS); } catch {}
  $("#siteApiKey").value = ""; $("#siteKeyOut").textContent = I18N[lang].key_removed; renderSiteKey();
};
$("#siteKeyShow").onclick = () => {
  const inp = $("#siteApiKey"); inp.type = inp.type === "password" ? "text" : "password"; renderSiteKey();
};
$("#siteKeyTest").onclick = async () => {
  const t = I18N[lang];
  if (!siteKey()) { $("#siteKeyOut").textContent = t.key_not_saved; return; }
  $("#siteKeyOut").textContent = t.key_testing;
  const g = await siteGemini("Hai ennu mathram parayu");
  $("#siteKeyOut").textContent = g.reply ? t.key_ok + " Reply: " + g.reply : t[g.error] || t.key_bad;
};
$("#demoForm").onsubmit = async (e) => {
  e.preventDefault();
  const input = $("#demoInput");
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  addMsg(text, "user");
  if (siteKey()) {
    const g = await siteGemini(text);
    if (g.reply) { addMsg(g.reply, "zella"); return; }
    $("#siteKeyOut").textContent = I18N[lang][g.error] || I18N[lang].key_bad;
  }
  setTimeout(() => addMsg(demoReply(text, lang), "zella"), 450);
};

/* suggestions form */
$("#suggestForm").onsubmit = (e) => {
  e.preventDefault();
  const err = $("#suggError");
  if ($("#suggText").value.trim().length > SUGGESTION_MAX_CHARS) {
    err.textContent = I18N[lang].sugg_too_long; err.hidden = false;
    $("#suggText").classList.add("invalid"); $("#suggText").focus(); return;
  }
  const url = buildSuggestionUrl($("#suggName").value, $("#suggText").value);
  if (!url) {
    err.textContent = I18N[lang].sugg_error; err.hidden = false;
    $("#suggText").classList.add("invalid"); $("#suggText").focus(); return;
  }
  err.hidden = true;
  $("#suggText").classList.remove("invalid");
  window.open(url, "_blank", "noopener");
};
$("#suggText").addEventListener("input", () => {
  if ($("#suggText").value.trim()) {
    $("#suggError").hidden = true;
    $("#suggText").classList.remove("invalid");
  }
});

/* APK download buttons (existing direct-release mechanism) */
document.querySelectorAll(".apk-download").forEach((btn) => {
  btn.addEventListener("click", () => {
    const box = btn.closest(".apk-box");
    const status = box ? box.querySelector(".apk-status") : null;
    if (status) status.textContent = I18N[lang].apk_done;
    window.location.href = APK_URL;
  });
});

const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
function observeReveals() { document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el)); }

function applyLang(next) {
  lang = I18N[next] ? next : "en";
  localStorage.setItem("zella-site-lang", lang);
  document.documentElement.lang = lang === "ml" ? "ml" : lang === "mg" ? "ml-Latn" : "en";
  $("#langSelect").value = lang;
  const t = I18N[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = t[el.dataset.i18n];
    if (typeof v === "string") el.innerHTML = fillVer(v);
  });
  $("#demoInput").placeholder = t.demo_placeholder;
  renderSiteKey();
  $("#suggName").placeholder = t.sugg_name_placeholder;
  $("#suggText").placeholder = t.sugg_text_placeholder;

  const strip = t.marquee.map((w) => `<span>${w} <b>·</b></span>`).join("");
  $("#marqueeTrack").innerHTML = strip + strip;

  /* tab bar + panels, labels/intros/cards in selected language */
  $("#tabBar").innerHTML = t.tabs.map((tab) =>
    `<button class="tab-btn" type="button" role="tab" id="tab-${tab.id}" data-tab="${tab.id}"
       aria-controls="panel-${tab.id}" aria-selected="false">${icon(TAB_ICONS[tab.id])}<span>${tab.label}</span></button>`).join("");
  document.querySelectorAll(".tab-btn").forEach((b) => {
    b.onclick = () => activateTab(b.dataset.tab, false);
    b.onkeydown = (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const ids = t.tabs.map((x) => x.id);
      const i = ids.indexOf(activeTab);
      const n = ids[(i + (e.key === "ArrowRight" ? 1 : ids.length - 1)) % ids.length];
      activateTab(n, true);
    };
  });
  t.tabs.forEach((tab) => {
    const intro = $("#intro-" + tab.id);
    if (intro) intro.textContent = tab.intro;
    const box = $("#cards-" + tab.id);
    if (box) box.innerHTML = tab.cards.map(([title, desc], i) =>
      `<article class="card${tab.id === "soon" ? " soon-card" : ""}"><span class="num">${String(i + 1).padStart(2, "0")} ——</span><div class="ic">${icon(TAB_ICONS[tab.id])}</div><h3>${title}</h3><p>${desc}</p></article>`).join("");
  });

  $("#modeCards").innerHTML = t.modes.map(([title, desc], i) =>
    `<article class="card"><span class="num">0${i + 1} ——</span><div class="ic">${icon(i ? "heart" : "chat")}</div><h3>${title}</h3><p>${desc}</p></article>`).join("");
  $("#installSteps").innerHTML = t.steps.map(([title, desc]) =>
    `<li><strong>${title}</strong>${desc}</li>`).join("");
  $("#commandChips").innerHTML = t.commands.map((c) => `<span class="chip">"${c}"</span>`).join("");
  $("#levelCards").innerHTML = t.levels.map(([name, skin], i) =>
    `<article class="card"><span class="num">${LEVELS[i][0]}</span><div class="level-xp">${LEVELS[i][1]}</div><h3>${name}</h3><p>${t.unlocks} ${skin}</p></article>`).join("");
  $("#xpTable").innerHTML = "<tr>" + t.xp_head.map((h) => `<th>${h}</th>`).join("") + "</tr>" +
    t.xp_rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("");
  $("#gameCards").innerHTML = t.games.map(([title, desc], i) =>
    `<article class="card"><div class="ic">${icon(GAME_ICONS[i])}</div><h3>${title}</h3><p>${desc}</p><p>${t.game_xp}</p></article>`).join("");

  activateTab(activeTab, false);
  resetDemo();
  observeReveals();
}
$("#langSelect").onchange = (e) => applyLang(e.target.value);
applyLang(lang);
}
