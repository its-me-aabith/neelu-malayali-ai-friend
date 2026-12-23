"use strict";
/* Graphics quality (Settings > Appearance): Low / Medium / High.
   Saved choice (localStorage zella_graphics) always wins; until the user
   picks one, low-RAM / few-core devices default to Low, others Medium.
   Applied as gfx-low|gfx-medium|gfx-high on <html> and <body> (style.css).
   "lite" is kept in sync with Low for the older low-RAM rules.
   */
const GFX_LEVELS = ["low", "medium", "high"];
function gfxDefault() {
  const mem = navigator.deviceMemory, cores = navigator.hardwareConcurrency;
  return ((mem && mem <= 2) || (cores && cores <= 4)) ? "low" : "medium";
}
function gfxSaved() {
  try { const v = localStorage.getItem("zella_graphics"); return GFX_LEVELS.includes(v) ? v : null; }
  catch { return null; }
}
function currentGraphics() { return gfxSaved() || gfxDefault(); }
function applyGraphics(level) {
  if (!GFX_LEVELS.includes(level)) level = gfxDefault();
  for (const el of [document.documentElement, document.body]) {
    if (!el) continue;
    el.classList.remove("gfx-low", "gfx-medium", "gfx-high");
    el.classList.add("gfx-" + level);
  }
  document.documentElement.classList.toggle("lite", level === "low");
  return level;
}
(function graphicsInit(){
  applyGraphics(currentGraphics());
  document.addEventListener("visibilitychange", () => {
    document.documentElement.classList.toggle("paused", document.hidden);
  });
})();

/* NEELU rebuild — Created by Aabith. All personal state in localStorage.
   Web copy (docs/app/, v1.4.0): same UI as the Android app; window.ZELLA_WEB
   (set by web.js) routes Android-only features to the download popup. */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const KEY = "zella2_state";
const APP_VERSION = "1.5.2";
const avatarSrc = () => window.ZELLA_AVATAR || "zella-avatar.jpg";
const LEVELS = [
  { lv: 1, name: "New", xp: 0 }, { lv: 2, name: "Friend", xp: 150 },
  { lv: 3, name: "Smart", xp: 350 }, { lv: 4, name: "Max Neelu", xp: 600 },
];
const SKINS = [
  { id: "classic", name: "Classic", xp: 0, icon: "flower" },
  { id: "pinkbow", name: "Pink Bow", xp: 150, icon: "heart" },
  { id: "star", name: "Star", xp: 350, icon: "star" },
  { id: "golden", name: "Golden Crown", xp: 600, icon: "crown" },
];
/* standard SVG line icons (no emoji in UI chrome) */
const ICON_PATHS = {
  dots:'<circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>',
 plus:'<path d="M12 5v14M5 12h14"/>', sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
 file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
 cloud:'<path d="M17.5 19a4.5 4.5 0 0 0 .4-9A7 7 0 0 0 4.6 12 4 4 0 0 0 6 19z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 smile:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14a4.5 4.5 0 0 0 7 0"/><path d="M9 9.5h.01M15 9.5h.01"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 game:'<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v4M5 13h4"/><path d="M16 11h.01M19 14h.01"/>',
 chat:'<path d="M21 12a8 8 0 0 1-8 8H4l-1 1V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z"/><path d="M8.5 11h7M8.5 14.5h4"/>',
 music:'<path d="M9 18V6l10-2v11"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/>',
 food:'<path d="M4 12h16a8 8 0 0 1-16 0z"/><path d="M2 20h20M9 8c0-2 2-2 2-4M14 8c0-2 2-2 2-4"/>',
 drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
 bath:'<path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M6 12V6a2 2 0 0 1 4 0M7 21l-1 1M17 21l1 1"/>',
 play:'<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z"/>',
 brain:'<path d="M9 4a3 3 0 0 0-3 3 3.5 3.5 0 0 0-2 6 3.5 3.5 0 0 0 5 3zM15 4a3 3 0 0 1 3 3 3.5 3.5 0 0 1 2 6 3.5 3.5 0 0 1-5 3z"/><path d="M12 4v16"/>',
 hash:'<path d="M9 4 7 20M17 4l-2 16M4 9h17M3 15h17"/>',
 zap:'<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
 phone:'<path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
 video:'<rect x="2" y="6" width="13" height="12" rx="2"/><path d="m15 10 7-3v10l-7-3"/>',
 settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
 camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
 image:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m4 18 5-5 3 3 3-3 5 5"/>',
 folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 send:'<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
 repeat:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
 stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',
 coffee:'<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h2a3 3 0 0 1 0 6h-2M7 3v2M11 3v2"/>',
 pause:'<path d="M9 5v14M15 5v14"/>', home:'<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
 check:'<path d="m4 12.5 5 5L20 6.5"/>', gift:'<rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13M12 8a3 3 0 1 1 3-3c0 2-3 3-3 3zM12 8a3 3 0 1 0-3-3c0 2 3 3 3 3z"/>',
 square:'<rect x="5" y="5" width="14" height="14" rx="2"/>',
 lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 flower:'<circle cx="12" cy="12" r="2.5"/><path d="M12 9.5c-3-1-3-6 0-6.5 3 .5 3 5.5 0 6.5zM14.5 12c1-3 6-3 6.5 0-.5 3-5.5 3-6.5 0zM12 14.5c3 1 3 6 0 6.5-3-.5-3-5.5 0-6.5zM9.5 12c-1 3-6 3-6.5 0 .5-3 5.5-3 6.5 0z"/>',
 heart:'<path d="M12 20.5S4 15.5 4 9.8A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8c0 5.7-8 10.7-8 10.7z"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z"/>',
 crown:'<path d="m3 8 4.5 4L12 5l4.5 7L21 8l-1.5 10h-15z"/>',
 apple:'<path d="M12 8c1-2.5 3-3.5 5-3.5 0 2.5-1.5 4.5-4 4.5M12 8c-4-2.5-8 .5-8 5 0 4 3 8 5.5 8 1 0 1.5-.5 2.5-.5s1.5.5 2.5.5C17 21 20 17 20 13c0-4.5-4-7.5-8-5z"/>',
 pen:'<path d="M17 3a2.8 2.8 0 1 1 4 4L8 20l-5 1 1-5z"/>',
 volume:'<path d="M4 10v4h4l5 4V6l-5 4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
 reply:'<path d="m9 17-5-5 5-5"/><path d="M4 12h9a7 7 0 0 1 7 7v1"/>',
 alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17.5h.01"/>',
 chevronDown:'<path d="m6 9 6 6 6-6"/>',
};
const icon = (name) => `<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24">${ICON_PATHS[name] || ICON_PATHS.star}</svg></span>`;
function hydrateIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((el) => { el.outerHTML = icon(el.dataset.icon); });
}
hydrateIcons();
/* time-based wishes (local time) */
function wishForHour(h) {
  const key = h >= 5 && h < 12 ? "morning" : h >= 12 && h < 17 ? "afternoon" : h >= 17 && h < 21 ? "evening" : "night";
  const en = { morning: "Good Morning", afternoon: "Good Afternoon", evening: "Good Evening", night: "Good Night" }[key];
  let label = en;
  try { label = t("wish" + key.charAt(0).toUpperCase() + key.slice(1)); } catch {}
  return { key, label, ml: en };
}
const wishNow = () => wishForHour(new Date().getHours());
window.ZELLA_TEST = { wishForHour };
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const nowTime = () => new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

const cloneDefault140 = (o) => (typeof structuredClone === "function" ? structuredClone(o) : JSON.parse(JSON.stringify(o)));
const DEFAULT = {
  profile: { name: "", phone: "", place: "", age: "", hobby: "" },
  xp: 0, skin: "classic", theme: "dark", chatColour: "#E75480",
  wallpaper: { data: "", blur: 0, opacity: 100 },
  settings: { click: true, float: true, musicVol: 40, voice: "auto", speed: 1, voiceOn: true, lang: "manglish", fontSize: "normal", fingerprint: false, nativeWake: false, overlay: false },
  wake: null,
  customAvatar: "",
  care: { hunger: 70, happiness: 70, energy: 80, cleanliness: 80, last: Date.now() },
  counts: { food: 0, water: 0, sleep: 0, bath: 0, play: 0, talk: 0 },
  daily: { date: today(), counts: { food: 0, water: 0, play: 0, talk: 0 }, claimed: [] },
  missionsClaimed: [], gamesWon: 0, tasksDone: 0,
  xpDay: { date: today(), chat: 0, care: 0, game: 0, msgs: [] }, cooldowns: {}, lastMsg: "", gameWins: {},
  facts: {}, reminders: [], drafts: [], sent: [],
  chats: [], activeChat: null,
  home: { light: false, fan: false }, loggedIn: false, tutorialDone: false, lastSeenDate: "", errorLog: [], feedbackRating: 0,
};
let S;
try { S = Object.assign(cloneDefault140(DEFAULT), JSON.parse(localStorage.getItem(KEY) || "{}")); }
catch { S = cloneDefault140(DEFAULT); }
S.profile = Object.assign({}, DEFAULT.profile, S.profile);
S.settings = Object.assign({}, DEFAULT.settings, S.settings);
S.care = Object.assign({}, DEFAULT.care, S.care);
S.wallpaper = Object.assign({}, DEFAULT.wallpaper, S.wallpaper);
/* date-cheat mitigation: the app day never moves backwards, even if the
   device clock is set back; daily caps/missions use this monotonic date. */
const effToday = () => {
  const t = today();
  if (!S.lastSeenDate || t > S.lastSeenDate) S.lastSeenDate = t;
  return S.lastSeenDate;
};
if (!Array.isArray(S.errorLog)) S.errorLog = [];
if (S.daily.date !== effToday()) S.daily = { date: effToday(), counts: { food: 0, water: 0, play: 0, talk: 0 }, claimed: [] };
if (S.xpDay.date !== effToday()) S.xpDay = { date: effToday(), chat: 0, care: 0, game: 0, msgs: [] };
if (!Array.isArray(S.xpDay.msgs)) S.xpDay.msgs = [];
if (!S.gameWins || typeof S.gameWins !== "object") S.gameWins = {};
try { const _l = localStorage.getItem("zella_lang"); if (_l && !S.settings.lang) S.settings.lang = _l; } catch {}
/* v1.3.1 migration: face recognition removed - purge any saved face/voice identity data so login can never be blocked by it. Fingerprint/PIN (Android) is the only lock. */
delete S.faceDesc; delete S.voiceReg; delete S.settings.security;
/* v1.4.0: clean old Zella-branded history text */
try{(S.chats||[]).forEach(c=>{(c.msgs||[]).forEach(m=>{if(m.text)m.text=String(m.text).replace(/I am Zella/g,"I am Neelu").replace(/Njan Zella aanu/g,"Njan Neelu aanu");});});}catch(e){}
/* ---------- i18n: English / Manglish (default) / Malayalam / Hindi / Tamil ----------
   Order in every entry: [en, manglish, ml, hi, ta]. UI text, chat replies and
   voice all follow S.settings.lang (saved in localStorage). */
const LANGS = ["en", "manglish", "ml", "hi", "ta"];
const LANG_META = {
  en:       { tagline: "Your English Assistant",        tts: "en-IN", stt: "en-IN", voiceName: "English",   html: "en" },
  manglish: { tagline: "Ninte Malayali Assistant",      tts: "ml-IN", stt: "ml-IN", voiceName: "Malayalam", html: "en" },
  ml:       { tagline: "നിങ്ങളുടെ മലയാളി അസിസ്റ്റന്റ്",        tts: "ml-IN", stt: "ml-IN", voiceName: "മലയാളം",     html: "ml" },
  hi:       { tagline: "आपकी हिंदी सहायक",               tts: "hi-IN", stt: "hi-IN", voiceName: "हिंदी",       html: "hi" },
  ta:       { tagline: "உங்கள் தமிழ் உதவியாளர்",          tts: "ta-IN", stt: "ta-IN", voiceName: "தமிழ்",       html: "ta" },
};
const lang = () => ["en","manglish","ml"].includes(S.settings.lang) ? S.settings.lang : "manglish"; /* V1: Hindi/Tamil coming later */
const I18N = {
chat:["Chat","Chat","ചാറ്റ്","चैट","சாட்"], voice:["Voice","Voice","വോയ്‌സ്","वॉइस","குரல்"],
image:["Image","Image","ചിത്രം","छवि","படம்"], home:["Home","Home","ഹോം","होम","முகப்பு"],
settings:["Settings","Settings","സെറ്റിംഗ്സ്","सेटिंग्स","அமைப்புகள்"],
chats:["Chats","Chats","ചാറ്റുകൾ","चैट्स","சாட்கள்"], newChat:["New Chat","New Chat","പുതിയ ചാറ്റ്","नई चैट","புதிய சாட்"],
searchChats:["Search chats...","Search chats...","ചാറ്റുകൾ തിരയൂ...","चैट खोजें...","சாட்களைத் தேடு..."],
today:["Today","Today","ഇന്ന്","आज","இன்று"],
deleteHistory:["Delete Chat History","Delete Chat History","ചാറ്റ് ചരിത്രം ഇല്ലാതാക്കൂ","चैट इतिहास हटाएँ","சாட் வரலாற்றை நீக்கு"],
tools:["Tools","Tools","ടൂളുകൾ","टूल्स","கருவிகள்"], email:["Email","Email","ഇമെയിൽ","ईमेल","மின்னஞ்சல்"],
weather:["Weather","Weather","കാലാവസ്ഥ","मौसम","வானிலை"],
reminders:["Reminders","Reminders","ഓർമ്മപ്പെടുത്തലുകൾ","रिमाइंडर","நினைவூட்டல்கள்"],
logout:["Logout","Logout","ലോഗൗട്ട്","लॉगआउट","வெளியேறு"],
welcomeBack:["Welcome Back!","Welcome Back!","വീണ്ടും സ്വാഗതം!","फिर से स्वागत है!","மீண்டும் வரவேற்கிறோம்!"],
loginSub:["Your Neelu is ready.","Ninte Neelu ready aanu.","നിങ്ങളുടെ നീലു തയ്യാറാണ്.","आपकी नीलू तैयार है.","உங்கள் நீலு தயார்."],
name:["Name","Name","പേര്","नाम","பெயர்"], phoneNumber:["Phone Number","Phone Number","ഫോൺ നമ്പർ","फ़ोन नंबर","தொலைபேசி எண்"],
namePh:["Your name","Ninte peru","നിങ്ങളുടെ പേര്","आपका नाम","உங்கள் பெயர்"],
phonePh:["10-digit number","10-digit number","10 അക്ക നമ്പർ","10 अंकों का नंबर","10 இலக்க எண்"],
continue:["Continue","Continue","തുടരൂ","जारी रखें","தொடர்"],
continueGoogle:["Continue with Google","Continue with Google","Google ഉപയോഗിച്ച് തുടരൂ","Google से जारी रखें","Google உடன் தொடர்"],
createdBy:["Created by Aabith","Created by Aabith","ആബിത് സൃഷ്ടിച്ചത്","आबिथ द्वारा बनाया गया","ஆபித் உருவாக்கியது"],
online:["Online","Online","ഓൺലൈൻ","ऑनलाइन","ஆன்லைன்"],
offlineMode:["Offline Mode","Offline Mode","ഓഫ്‌ലൈൻ മോഡ്","ऑफ़लाइन मोड","ஆஃப்லைன் பயன்முறை"],
onlineMode:["Online Mode","Online Mode","ഓൺലൈൻ മോഡ്","ऑनलाइन मोड","ஆன்லைன் பயன்முறை"],
levelUpYour:["Level Up Your Neelu","Level Up Your Neelu","നിങ്ങളുടെ നീലുവിനെ ലെവൽ അപ്പ് ചെയ്യൂ","अपनी नीलू को लेवल अप करें","உங்கள் நீலுவை லெவல் அப் செய்"],
liveChat:["Live Chat","Live Chat","ലൈവ് ചാറ്റ്","लाइव चैट","நேரடி சாட்"],
level:["Level","Level","ലെവൽ","लेवल","லெவல்"], tasksDone:["Tasks Done","Tasks Done","പൂർത്തിയായ ജോലികൾ","पूरे कार्य","முடிந்த பணிகள்"],
gamesWon:["Games Won","Games Won","ജയിച്ച ഗെയിമുകൾ","जीते खेल","வென்ற விளையாட்டுகள்"],
recentChat:["Recent Chat","Recent Chat","സമീപകാല ചാറ്റ്","हाल की चैट","சமீபத்திய சாட்"],
openChat:["Open chat","Chat thurakku","ചാറ്റ് തുറക്കൂ","चैट खोलें","சாட் திற"],
music:["Music","Music","സംഗീതം","संगीत","இசை"],
friendProfile:["Friend Profile","Friend Profile","സുഹൃത്ത് പ്രൊഫൈൽ","मित्र प्रोफ़ाइल","நண்பர் சுயவிவரம்"],
place:["Place","Place","സ്ഥലം","स्थान","இடம்"], age:["Age","Age","വയസ്സ്","उम्र","வயது"],
hobby:["Hobby","Hobby","ഹോബി","शौक","பொழுதுபோக்கு"],
notTold:["not told yet...","paranjittilla...","ഇതുവരെ പറഞ്ഞിട്ടില്ല...","अभी बताया नहीं...","இன்னும் சொல்லவில்லை..."],
saveProfile:["Save Profile","Save Profile","പ്രൊഫൈൽ സേവ് ചെയ്യൂ","प्रोफ़ाइल सेव करें","சுயவிவரத்தைச் சேமி"],
food:["Food","Food","ഭക്ഷണം","खाना","உணவு"], water:["Water","Water","വെള്ളം","पानी","தண்ணீர்"],
sleep:["Sleep","Sleep","ഉറക്കം","नींद","தூக்கம்"], bath:["Bath","Bath","കുളി","नहाना","குளியல்"],
play:["Play","Play","കളി","खेल","விளையாடு"], talk:["Talk","Talk","സംസാരം","बात","பேசு"],
hint:["Hint","Hint","സൂചന","संकेत","குறிப்பு"],
careMissions7:["7 Care Missions","7 Care Missions","7 പരിചരണ ദൗത്യങ്ങൾ","7 देखभाल मिशन","7 பராமரிப்பு பணிகள்"],
dailyMissions:["Daily Missions","Daily Missions","ദൈനംദിന ദൗത്യങ്ങൾ","रोज़ के मिशन","தினசரி பணிகள்"],
skins:["Skins","Skins","സ്കിന്നുകൾ","स्किन","ஸ்கின்கள்"], miniGames:["Mini Games","Mini Games","ചെറിയ ഗെയിമുകൾ","छोटे खेल","சிறு விளையாட்டுகள்"],
memory:["Memory","Memory","ഓർമ്മ","याददाश्त","நினைவு"], guessNumber:["Guess Number","Guess Number","നമ്പർ ഊഹിക്കൂ","नंबर सोचो","எண்ணை யூகி"],
reaction:["Reaction","Reaction","പ്രതികരണം","प्रतिक्रिया","எதிர்வினை"],
camera:["Camera","Camera","ക്യാമറ","कैमरा","கேமரா"], gallery:["Gallery","Gallery","ഗാലറി","गैलरी","கேலரி"],
file:["File","File","ഫയൽ","फ़ाइल","கோப்பு"],
msgPh:["Message Neelu...","Message Neelu...","നീലുവിന് സന്ദേശം...","नीलू को संदेश...","நீலுவுக்கு செய்தி..."],
scrollToLatest:["Scroll to latest message","Latest message-ilekku poku","ഏറ്റവും പുതിയ സന്ദേശത്തിലേക്ക് പോകൂ","नवीनतम संदेश पर जाएँ","சமீபத்திய செய்திக்குச் செல்"],
zellaVoice:["Neelu Voice","Neelu Voice","നീലുവിന്റെ ശബ്ദം","नीलू की आवाज़","நீலுவின் குரல்"],
voiceTextPh:["What you say will appear here. Edit and send.","Nee paranjathu ivide varum. Edit cheythu send cheyyam.","നിങ്ങൾ പറയുന്നത് ഇവിടെ വരും. എഡിറ്റ് ചെയ്ത് അയക്കാം.","आप जो कहेंगे वह यहाँ आएगा। बदलकर भेज सकते हैं।","நீங்கள் சொல்வது இங்கே வரும். திருத்தி அனுப்பலாம்."],
listen:["Listen","Kelu","കേൾക്കൂ","सुनो","கேள்"], send:["Send","Send","അയക്കൂ","भेजें","அனுப்பு"],
liveLoop:["Live Loop","Live Loop","ലൈവ് ലൂപ്പ്","लाइव लूप","நேரடி லூப்"],
liveStop:["Live Stop","Live Stop","ലൈവ് നിർത്തൂ","लाइव बंद","நேரடி நிறுத்து"],
stop:["Stop","Stop","നിർത്തൂ","रुको","நிறுத்து"],
voiceChange:["Voice Change","Voice Change","ശബ്ദം മാറ്റൂ","आवाज़ बदलें","குரல் மாற்று"],
autoFemale:["Auto Female","Auto Female","ഓട്ടോ സ്ത്രീ ശബ്ദം","ऑटो महिला","தானியங்கி பெண்"],
softFemale:["Soft Female","Soft Female","മൃദു സ്ത്രീ ശബ്ദം","मुलायम महिला","மென்மையான பெண்"],
brightFemale:["Bright Female","Bright Female","തെളിഞ്ഞ സ്ത്രീ ശബ്ദം","चमकीली महिला","பிரகாசமான பெண்"],
calmFemale:["Calm Female","Calm Female","ശാന്ത സ്ത്രീ ശബ്ദം","शांत महिला","அமைதியான பெண்"],
speed:["Speed","Speed","വേഗത","गति","வேகம்"],
imageSub:["Upload a photo, preview it, set it as wallpaper.","Photo upload cheyyu, preview kaanu, wallpaper aakkam.","ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യൂ, പ്രിവ്യൂ കാണൂ, വാൾപേപ്പർ ആക്കാം.","फ़ोटो अपलोड करें, देखें, वॉलपेपर बनाएँ।","புகைப்படம் பதிவேற்று, பார், வால்பேப்பர் ஆக்கு."],
setWallpaper:["Set as wallpaper","Wallpaper aakku","വാൾപേപ്പർ ആക്കൂ","वॉलपेपर बनाएँ","வால்பேப்பர் ஆக்கு"],
sendToChat:["Send to chat","Chat-il ayakkuka","ചാറ്റിൽ അയക്കൂ","चैट में भेजें","சாட்டில் அனுப்பு"],
remove:["Remove","Remove","നീക്കൂ","हटाएँ","அகற்று"],
language:["Language","Language","ഭാഷ","भाषा","மொழி"],
chooseLanguage:["Choose language","Bhasha select cheyyu","ഭാഷ തിരഞ്ഞെടുക്കൂ","भाषा चुनें","மொழியைத் தேர்ந்தெடு"],
languageNote:["UI, chat replies and Neelu's voice will all use this language.","UI, chat replies, Neelu voice ellaam ee bhashayil aakum.","UI, ചാറ്റ് മറുപടികൾ, നീലുവിന്റെ ശബ്ദം എല്ലാം ഈ ഭാഷയിൽ ആകും.","UI, चैट जवाब और नीलू की आवाज़ सब इस भाषा में होंगे।","UI, சாட் பதில்கள், நீலுவின் குரல் எல்லாம் இந்த மொழியில் இருக்கும்."],
wakeTitle:["Wake-up","Wake-up","ഉണർത്തൽ","जगाना","எழுப்புதல்"],
wakeTimeLabel:["Wake-up time","Wake-up time","ഉണരേണ്ട സമയം","जागने का समय","எழும் நேரம்"],
setWake:["Set Wake-up","Set Wake-up","ഉണർത്തൽ സെറ്റ് ചെയ്യൂ","जगाना सेट करें","எழுப்புதல் அமை"],
cancelWake:["Cancel Wake-up","Cancel Wake-up","ഉണർത്തൽ റദ്ദാക്കൂ","जगाना रद्द करें","எழுப்புதலை ரத்து செய்"],
wakeNote:['You can also say in chat: "wake me at 7" / "ravile 10:30-nu ezhunelppikku".','Chat-ilum parayam: "ravile 10:30-nu ezhunelppikku" / "wake me at 7".','ചാറ്റിലും പറയാം: "രാവിലെ 10:30-ന് ഉണർത്തൂ" / "wake me at 7".','चैट में भी कह सकते हैं: "सुबह 7 बजे जगाओ" / "wake me at 7".','சாட்டிலும் சொல்லலாம்: "காலை 7 மணிக்கு எழுப்பு" / "wake me at 7".'],
closedNote:["The web version can wake you only while this tab is open. Waking you when the app is closed needs the Android version.","Tab open aayirikkumbol mathram web version ezhunelppikkum. App closed aayalum ezhunelppikkan Android version venam.","ഈ ടാബ് തുറന്നിരിക്കുമ്പോൾ മാത്രമേ വെബ് പതിപ്പിന് ഉണർത്താൻ കഴിയൂ. ആപ്പ് അടച്ചാലും ഉണർത്താൻ Android പതിപ്പ് വേണം.","वेब संस्करण तभी जगा सकता है जब यह टैब खुला हो। ऐप बंद होने पर जगाने के लिए Android संस्करण चाहिए।","இந்த டேப் திறந்திருக்கும்போது மட்டுமே வெப் பதிப்பு எழுப்பும். ஆப் மூடியிருந்தாலும் எழுப்ப Android பதிப்பு தேவை."],
snooze:["Snooze 5 min","Snooze 5 min","5 മിനിറ്റ് കൂടി","5 मिनट और","5 நிமிடம் தள்ளு"],
imUp:["I'm up","I'm up","ഞാൻ എഴുന്നേറ്റു","मैं उठ गया","நான் எழுந்துவிட்டேன்"],
wakeNone:["No wake-up set.","Wake-up set cheythittilla.","ഉണർത്തൽ സെറ്റ് ചെയ്തിട്ടില്ല.","कोई जगाना सेट नहीं है।","எழுப்புதல் அமைக்கவில்லை."],
wakeSetFor:["Wake-up set for {time}.","{time}-nu ezhunelppikkam set cheythu.","{time}-ന് ഉണർത്താൻ സെറ്റ് ചെയ്തു.","{time} बजे जगाना सेट किया।","{time} மணிக்கு எழுப்ப அமைத்தது."],
wakeConfirm:["Okay {name}, I will wake you at {time}. Please keep this tab open; if the app is closed, the Android version is needed to wake you.","Sheri {name}, {time}-nu njan ninne ezhunelppikkam. Ee tab open vecholu; app closed aayal ezhunelppikkan Android version venam.","ശരി {name}, {time}-ന് ഞാൻ നിങ്ങളെ ഉണർത്താം. ഈ ടാബ് തുറന്നു വെക്കൂ; ആപ്പ് അടച്ചാൽ ഉണർത്താൻ Android പതിപ്പ് വേണം.","ठीक है {name}, मैं आपको {time} बजे जगाऊँगी। यह टैब खुला रखें; ऐप बंद हो तो जगाने के लिए Android संस्करण चाहिए।","சரி {name}, {time} மணிக்கு நான் உங்களை எழுப்புவேன். இந்த டேபைத் திறந்து வைக்கவும்; ஆப் மூடியிருந்தால் எழுப்ப Android பதிப்பு தேவை."],
wakeAskTime:["What time should I wake you? Say like: wake me at 7.","Ethra manikku ezhunelppikkanam? Ingane parayu: ravile 10:30-nu ezhunelppikku.","എത്ര മണിക്ക് ഉണർത്തണം? ഇങ്ങനെ പറയൂ: രാവിലെ 10:30-ന് ഉണർത്തൂ.","कितने बजे जगाऊँ? ऐसे कहें: सुबह 7 बजे जगाओ।","எத்தனை மணிக்கு எழுப்ப வேண்டும்? இப்படிச் சொல்லுங்கள்: காலை 7 மணிக்கு எழுப்பு."],
wakeCancelled:["Wake-up cancelled.","Wake-up cancel cheythu.","ഉണർത്തൽ റദ്ദാക്കി.","जगाना रद्द किया।","எழுப்புதல் ரத்து செய்யப்பட்டது."],
wakeSnoozed:["Okay, I will wake you again in 5 minutes.","Sheri, 5 minute kazhinju veendum ezhunelppikkam.","ശരി, 5 മിനിറ്റ് കഴിഞ്ഞ് വീണ്ടും ഉണർത്താം.","ठीक है, 5 मिनट बाद फिर जगाऊँगी।","சரி, 5 நிமிடம் கழித்து மீண்டும் எழுப்புவேன்."],
wakeGreeting:["Good morning {name}! Time to wake up. Have a beautiful day!","Good morning {name}! Ezhunelkku, samayam aayi. Nalla divasam aakatte!","സുപ്രഭാതം {name}! എഴുന്നേൽക്കൂ, സമയമായി. നല്ല ദിവസം ആകട്ടെ!","सुप्रभात {name}! उठिए, समय हो गया। आपका दिन अच्छा हो!","காலை வணக்கம் {name}! எழுந்திருங்கள், நேரம் ஆகிவிட்டது. நல்ல நாளாக அமையட்டும்!"],
wakeMissed:["Good morning {name}! I could not wake you at {time} because the app was closed, so I am greeting you now that you opened it.","Good morning {name}! {time}-nu app closed aayathu kondu ezhunelppikkan pattiyilla, ippo open cheythappo parayunnu.","സുപ്രഭാതം {name}! {time}-ന് ആപ്പ് അടച്ചിരുന്നതിനാൽ ഉണർത്താൻ കഴിഞ്ഞില്ല, ഇപ്പോൾ തുറന്നപ്പോൾ പറയുന്നു.","सुप्रभात {name}! {time} बजे ऐप बंद था इसलिए जगा नहीं पाई, अब खोलने पर बता रही हूँ।","காலை வணக்கம் {name}! {time} மணிக்கு ஆப் மூடியிருந்ததால் எழுப்ப முடியவில்லை, இப்போது திறந்ததும் சொல்கிறேன்."],
avatarPhoto:["Neelu Avatar Photo","Neelu Avatar Photo","നീലുവിന്റെ അവതാർ ഫോട്ടോ","नीलू अवतार फ़ोटो","நீலு அவதார் புகைப்படம்"],
avatarPhotoNote:["Make a gallery / camera photo Neelu's avatar. It changes on every screen.","Gallery / camera photo Neelu avatar aakkam. Ella screen-ilum maarum.","ഗാലറി / ക്യാമറ ഫോട്ടോ നീലുവിന്റെ അവതാർ ആക്കാം. എല്ലാ സ്ക്രീനിലും മാറും.","गैलरी / कैमरा फ़ोटो को नीलू का अवतार बनाएँ। हर स्क्रीन पर बदलेगा।","கேலரி / கேமரா புகைப்படத்தை நீலுவின் அவதார் ஆக்கலாம். எல்லா திரையிலும் மாறும்."],
resetDefault:["Reset Default","Reset Default","ഡിഫോൾട്ട് ആക്കൂ","डिफ़ॉल्ट करें","இயல்புநிலை"],
myProfile:["My Profile","My Profile","എന്റെ പ്രൊഫൈൽ","मेरी प्रोफ़ाइल","என் சுயவிவரம்"],
phone:["Phone","Phone","ഫോൺ","फ़ोन","தொலைபேசி"], save:["Save","Save","സേവ് ചെയ്യൂ","सेव करें","சேமி"],
soundVoice:["Sound & Voice","Sound & Voice","ശബ്ദവും വോയ്‌സും","ध्वनि और आवाज़","ஒலி மற்றும் குரல்"],
voiceReplies:["Voice Replies","Voice Replies","ശബ്ദ മറുപടികൾ","आवाज़ में जवाब","குரல் பதில்கள்"],
voiceChoice:["Voice Choice","Voice Choice","ശബ്ദം തിരഞ്ഞെടുക്കൂ","आवाज़ चुनें","குரல் தேர்வு"],
voiceSpeed:["Voice Speed","Voice Speed","ശബ്ദ വേഗത","आवाज़ की गति","குரல் வேகம்"],
musicNote:["Music volume and click sounds are in the Music / Appearance cards below.","Music volume-um click sounds-um thazhe Music / Appearance cards-il undu.","സംഗീത വോളിയവും ക്ലിക്ക് ശബ്ദങ്ങളും താഴെയുള്ള കാർഡുകളിൽ ഉണ്ട്.","संगीत वॉल्यूम और क्लिक ध्वनि नीचे के कार्ड में हैं।","இசை ஒலியளவும் கிளிக் ஒலிகளும் கீழே உள்ள அட்டைகளில் உள்ளன."],
geminiConn:["Gemini Connection","Gemini Connection","Gemini കണക്ഷൻ","Gemini कनेक्शन","Gemini இணைப்பு"],
testConn:["Test Connection","Test Connection","കണക്ഷൻ പരിശോധിക്കൂ","कनेक्शन जाँचें","இணைப்பைச் சோதி"],
apiKey:["Gemini API Key","Gemini API Key","Gemini API കീ","Gemini API कुंजी","Gemini API விசை"],
apiKeyPh:["Paste your key here","Ninte key ivide paste cheyyu","നിങ്ങളുടെ കീ ഇവിടെ ഒട്ടിക്കൂ","अपनी कुंजी यहाँ चिपकाएँ","உங்கள் விசையை இங்கே ஒட்டவும்"],
apiKeySave:["Save Key","Key Save Cheyyu","കീ സേവ് ചെയ്യൂ","कुंजी सेव करें","விசையைச் சேமி"],
apiKeyClear:["Remove Key","Key Remove Cheyyu","കീ നീക്കൂ","कुंजी हटाएँ","விசையை நீக்கு"],
apiKeyShow:["Show","Kaanikku","കാണിക്കൂ","दिखाएँ","காட்டு"],
apiKeyHide:["Hide","Maraykku","മറയ്ക്കൂ","छिपाएँ","மறை"],
apiKeySaved:["Key saved on this device only.","Key ee device-il mathram save aayi.","കീ ഈ ഉപകരണത്തിൽ മാത്രം സേവ് ചെയ്തു.","कुंजी केवल इस डिवाइस पर सेव है।","விசை இந்த சாதனத்தில் மட்டும் சேமிக்கப்பட்டது."],
apiKeyNotSaved:["No key saved. Offline mode only.","Key save cheythittilla. Offline mode mathram.","കീ സേവ് ചെയ്തിട്ടില്ല. ഓഫ്‌ലൈൻ മോഡ് മാത്രം.","कोई कुंजी सेव नहीं। केवल ऑफ़लाइन मोड।","விசை சேமிக்கப்படவில்லை. ஆஃப்லைன் முறை மட்டும்."],
apiKeyHelp:["Free key: aistudio.google.com/apikey — sign in, Create API key, copy and paste here. The key stays only on your phone/browser (not encrypted — anyone with your unlocked device could see it), is never in backup files, and is sent only to Google Gemini.","Free key: aistudio.google.com/apikey — sign in cheythu Create API key amarthi copy cheythu ivide paste cheyyu. Key ninte phone/browser-il mathram, backup file-il varilla, Google Gemini-kku mathram pokum.","സൗജന്യ കീ: aistudio.google.com/apikey — സൈൻ ഇൻ ചെയ്ത് Create API key അമർത്തി കോപ്പി ചെയ്ത് ഇവിടെ ഒട്ടിക്കൂ. കീ നിങ്ങളുടെ ഫോൺ/ബ്രൗസറിൽ മാത്രം, ബാക്കപ്പിൽ വരില്ല, Google Gemini-ക്ക് മാത്രം പോകും.","मुफ़्त कुंजी: aistudio.google.com/apikey — साइन इन करके Create API key दबाएँ, कॉपी करके यहाँ चिपकाएँ। कुंजी केवल आपके फ़ोन/ब्राउज़र में रहती है।","இலவச விசை: aistudio.google.com/apikey — உள்நுழைந்து Create API key அழுத்தி நகலெடுத்து இங்கே ஒட்டவும். விசை உங்கள் தொலைபேசி/உலாவியில் மட்டும் இருக்கும்."],
apiKeyEmpty:["Paste a key first.","Aadyam key paste cheyyu.","ആദ്യം കീ ഒട്ടിക്കൂ.","पहले कुंजी चिपकाएँ।","முதலில் விசையை ஒட்டவும்."],
apiKeyRemoved:["Key removed.","Key remove cheythu.","കീ നീക്കി.","कुंजी हटाई गई।","விசை நீக்கப்பட்டது."],
apiKeyTesting:["Testing key...","Key test cheyyunnu...","കീ പരിശോധിക്കുന്നു...","कुंजी जाँच रहे हैं...","விசையைச் சோதிக்கிறது..."],
apiKeyOk:["Gemini connected with your key.","Ninte key vechu Gemini connect aayi.","നിങ്ങളുടെ കീ ഉപയോഗിച്ച് Gemini കണക്ട് ആയി.","आपकी कुंजी से Gemini जुड़ गया।","உங்கள் விசையுடன் Gemini இணைந்தது."],
apiKeyBad:["Key did not work (invalid or blocked). Offline reply given.","Key work aayilla (invalid/blocked). Offline reply thannu.","കീ പ്രവർത്തിച്ചില്ല (അസാധു/തടഞ്ഞു). ഓഫ്‌ലൈൻ മറുപടി നൽകി.","कुंजी काम नहीं की। ऑफ़लाइन जवाब दिया।","விசை வேலை செய்யவில்லை. ஆஃப்லைன் பதில் தந்தது."],
apiKeyQuota:["Gemini quota/rate limit reached. Offline reply given.","Gemini quota/rate limit aayi. Offline reply thannu.","Gemini ക്വാട്ട/റേറ്റ് ലിമിറ്റ് എത്തി. ഓഫ്‌ലൈൻ മറുപടി നൽകി.","Gemini सीमा पूरी हुई। ऑफ़लाइन जवाब दिया।","Gemini வரம்பு எட்டியது. ஆஃப்லைன் பதில் தந்தது."],
apiKeyNet:["No internet for Gemini. Offline reply given.","Gemini-kku internet illa. Offline reply thannu.","Gemini-ക്ക് ഇന്റർനെറ്റ് ഇല്ല. ഓഫ്‌ലൈൻ മറുപടി നൽകി.","Gemini के लिए इंटरनेट नहीं। ऑफ़लाइन जवाब दिया।","Gemini-க்கு இணையம் இல்லை. ஆஃப்லைன் பதில் தந்தது."],
apiKeyInvalid:["That API key is invalid. Copy the full key again from aistudio.google.com/apikey and paste it here. Offline reply given.","Aa API key invalid aanu. aistudio.google.com/apikey-il ninnu full key veendum copy cheythu ivide paste cheyyu. Offline reply thannu.","ആ API കീ അസാധുവാണ്. aistudio.google.com/apikey-ൽ നിന്ന് മുഴുവൻ കീ വീണ്ടും പകർത്തി ഇവിടെ ഒട്ടിക്കൂ. ഓഫ്‌ലൈൻ മറുപടി നൽകി.","वह API कुंजी अमान्य है। ऑफ़लाइन जवाब दिया।","அந்த API விசை தவறானது. ஆஃப்லைன் பதில் தந்தது."],
apiKeyNotEnabled:["Gemini API is not enabled for that key/project, or the key is restricted. Enable the Generative Language API for the key, then try again. Offline reply given.","Aa key/project-inu Gemini API enable cheythittilla, allenkil key restricted aanu. Key-kku Generative Language API enable cheythu veendum try cheyyu. Offline reply thannu.","ആ കീ/പ്രോജക്റ്റിന് Gemini API പ്രവർത്തനക്ഷമമാക്കിയിട്ടില്ല, അല്ലെങ്കിൽ കീ നിയന്ത്രിതമാണ്. Generative Language API പ്രവർത്തനക്ഷമമാക്കി വീണ്ടും ശ്രമിക്കൂ. ഓഫ്‌ലൈൻ മറുപടി നൽകി.","उस कुंजी के लिए Gemini API सक्षम नहीं है। ऑफ़लाइन जवाब दिया।","அந்த விசைக்கு Gemini API இயக்கப்படவில்லை. ஆஃப்லைன் பதில் தந்தது."],
apiKeyModel:["Gemini model not found for that key. Try Test Connection in Settings. Offline reply given.","Aa key-kku Gemini model kandilla. Settings-il Test Connection try cheyyu. Offline reply thannu.","ആ കീക്ക് Gemini മോഡൽ കണ്ടെത്തിയില്ല. ക്രമീകരണങ്ങളിൽ Test Connection ശ്രമിക്കൂ. ഓഫ്‌ലൈൻ മറുപടി നൽകി.","उस कुंजी के लिए Gemini मॉडल नहीं मिला। ऑफ़लाइन जवाब दिया।","அந்த விசைக்கு Gemini மாதிரி கிடைக்கவில்லை. ஆஃப்லைன் பதில் தந்தது."],
appearance:["Appearance","Appearance","രൂപം","रूप","தோற்றம்"],
darkMode:["Dark Mode","Dark Mode","ഡാർക്ക് മോഡ്","डार्क मोड","இருண்ட பயன்முறை"],
chatColour:["Chat Colour","Chat Colour","ചാറ്റ് നിറം","चैट रंग","சாட் நிறம்"],
pink:["Pink","Pink","പിങ്ക്","गुलाबी","இளஞ்சிவப்பு"], blue:["Blue","Blue","നീല","नीला","நீலம்"],
green:["Green","Green","പച്ച","हरा","பச்சை"], purple:["Purple","Purple","പർപ്പിൾ","बैंगनी","ஊதா"],
floatingAvatar:["Floating Avatar","Floating Avatar","ഫ്ലോട്ടിംഗ് അവതാർ","फ्लोटिंग अवतार","மிதக்கும் அவதார்"],
clickSounds:["Button Click Sounds","Button Click Sounds","ബട്ടൺ ക്ലിക്ക് ശബ്ദങ്ങൾ","बटन क्लिक ध्वनि","பொத்தான் கிளிக் ஒலிகள்"],
wallpaper:["Wallpaper","Wallpaper","വാൾപേപ്പർ","वॉलपेपर","வால்பேப்பர்"],
default:["Default","Default","ഡിഫോൾട്ട്","डिफ़ॉल्ट","இயல்புநிலை"],
blur:["Blur","Blur","ബ്ലർ","धुंधलापन","மங்கல்"], opacity:["Opacity","Opacity","അതാര്യത","अपारदर्शिता","ஒளிபுகா தன்மை"],
dreamy:["Dreamy","Dreamy","സ്വപ്നം","सपना","கனவு"], cutePop:["Cute Pop","Cute Pop","ക്യൂട്ട് പോപ്പ്","क्यूट पॉप","கியூட் பாப்"],
lofi:["Lo-fi","Lo-fi","ലോ-ഫൈ","लो-फ़ाई","லோ-ஃபை"], pause:["Pause","Pause","താൽക്കാലികമായി നിർത്തൂ","रोकें","இடைநிறுத்து"],
volume:["Volume","Volume","വോളിയം","वॉल्यूम","ஒலியளவு"],
avatarSkin:["Avatar Skin","Avatar Skin","അവതാർ സ്കിൻ","अवतार स्किन","அவதார் ஸ்கின்"],
data:["Data","Data","ഡാറ്റ","डेटा","தரவு"],
clearChat:["Clear Chat","Clear Chat","ചാറ്റ് മായ്ക്കൂ","चैट साफ़ करें","சாட்டை அழி"],
clearAllData:["Clear All Data","Clear All Data","എല്ലാ ഡാറ്റയും മായ്ക്കൂ","सारा डेटा साफ़ करें","எல்லா தரவையும் அழி"],
dataNote:["Profile, chat and memory stay only on this device.","Profile, chat, memory ellaam ee device-il mathram.","പ്രൊഫൈൽ, ചാറ്റ്, ഓർമ്മ എല്ലാം ഈ ഉപകരണത്തിൽ മാത്രം.","प्रोफ़ाइल, चैट और यादें केवल इस डिवाइस पर रहती हैं।","சுயவிவரம், சாட், நினைவு எல்லாம் இந்த சாதனத்தில் மட்டுமே."],
aboutTitle:["Info / Credits / About","Info / Credits / About","വിവരങ്ങൾ / ക്രെഡിറ്റ്സ് / കുറിച്ച്","जानकारी / क्रेडिट / बारे में","தகவல் / கிரெடிட்ஸ் / பற்றி"],
aboutText:["NEELU — Malayali AI Friend · Created by Aabith · Version 1.5.1 First Version · Core Friend: care, levels, chat, Brain memory, voice, floating avatar, app controls, weather, reminders.","NEELU — Malayali AI Friend · Created by Aabith · Version 1.5.1 First Version · Core Friend: care, levels, chat, Brain memory, voice, floating avatar, app controls, weather, reminders.","NEELU — മലയാളി AI സുഹൃത്ത് · ആബിത് സൃഷ്ടിച്ചത് · പതിപ്പ് 1.5.1 · ഓഫ്‌ലൈൻ + ഓൺലൈൻ, പരിചരണ ദൗത്യങ്ങൾ, ഗെയിമുകൾ, ലൈവ് വോയ്‌സ്, ആപ്പ് നിയന്ത്രണം, ഇമെയിൽ ഡ്രാഫ്റ്റ്, കാലാവസ്ഥ, ഓർമ്മപ്പെടുത്തലുകൾ, ഓർമ്മ.","NEELU — मलयाली AI मित्र · आबिथ द्वारा बनाया गया · संस्करण 1.5.1 · ऑफ़लाइन + ऑनलाइन, देखभाल मिशन, खेल, लाइव आवाज़, ऐप नियंत्रण, ईमेल ड्राफ्ट, मौसम, रिमाइंडर, यादें।","NEELU — மலையாளி AI நண்பர் · ஆபித் உருவாக்கியது · பதிப்பு 1.5.1 · ஆஃப்லைன் + ஆன்லைன், பராமரிப்பு பணிகள், விளையாட்டுகள், நேரடி குரல், ஆப் கட்டுப்பாடு, மின்னஞ்சல் வரைவு, வானிலை, நினைவூட்டல்கள், நினைவு."],
followCreator:["Follow Creator","Follow Creator","സ്രഷ്ടാവിനെ ഫോളോ ചെയ്യൂ","निर्माता को फॉलो करें","உருவாக்கியவரைப் பின்தொடர்"],
viewLicense:["License","License","ലൈസൻസ്","लाइसेंस","உரிமம்"],
creatorLine:["Creator @its.me_aabith_","Creator @its.me_aabith_","സ്രഷ്ടാവ് @its.me_aabith_","निर्माता @its.me_aabith_","உருவாக்கியவர் @its.me_aabith_"],
licenseLine:['License: personal use is ok; do not rename / republish / sell; keep the "Created by Aabith" credit. Full text is shown in the License section in this app.','License: personal use ok; rename / republish / sell cheyyan paadilla; "Created by Aabith" credit kalayaruthu. Full text LICENSE file-il undu.','ലൈസൻസ്: വ്യക്തിഗത ഉപയോഗം ആകാം; പേര് മാറ്റാനോ വീണ്ടും പ്രസിദ്ധീകരിക്കാനോ വിൽക്കാനോ പാടില്ല; "Created by Aabith" ക്രെഡിറ്റ് നീക്കരുത്. മുഴുവൻ വാചകം LICENSE ഫയലിൽ ഉണ്ട്.','लाइसेंस: व्यक्तिगत उपयोग ठीक है; नाम बदलना / फिर प्रकाशित करना / बेचना मना है; "Created by Aabith" क्रेडिट न हटाएँ। पूरा पाठ LICENSE फ़ाइल में है।','உரிமம்: தனிப்பட்ட பயன்பாடு சரி; பெயர் மாற்ற / மீண்டும் வெளியிட / விற்கக் கூடாது; "Created by Aabith" கிரெடிட்டை நீக்காதீர்கள். முழு உரை LICENSE கோப்பில் உள்ளது.'],
chipHi:["Hi","Hi","ഹായ്","हाय","ஹாய்"], chipJoke:["Tell a joke","Joke parayu","തമാശ പറയൂ","चुटकुला सुनाओ","ஜோக் சொல்"],
chipSong:["Sing a song","Song parayu","പാട്ട് പാടൂ","गाना गाओ","பாட்டு பாடு"],
chipMotivation:["Motivation","Motivation","പ്രചോദനം","प्रेरणा","ஊக்கம்"],
chipStory:["Tell a story","Katha parayu","കഥ പറയൂ","कहानी सुनाओ","கதை சொல்"],
chipMovie:["Suggest a movie","Movie suggest cheyyu","സിനിമ നിർദ്ദേശിക്കൂ","फ़िल्म सुझाओ","படம் பரிந்துரை"],
wishMorning:["Good Morning","Good Morning","സുപ്രഭാതം","सुप्रभात","காலை வணக்கம்"],
wishAfternoon:["Good Afternoon","Good Afternoon","ശുഭ ഉച്ച","शुभ दोपहर","மதிய வணக்கம்"],
wishEvening:["Good Evening","Good Evening","ശുഭ സായാഹ്നം","शुभ संध्या","மாலை வணக்கம்"],
wishNight:["Good Night","Good Night","ശുഭരാത്രി","शुभ रात्रि","இரவு வணக்கம்"],
tasksDoneN:["Tasks done: {n}","Tasks done: {n}","പൂർത്തിയായ ജോലികൾ: {n}","पूरे कार्य: {n}","முடிந்த பணிகள்: {n}"],
you:["You","Nee","നിങ്ങൾ","आप","நீங்கள்"],
noChatYet:["No chat yet.","Chat thudangiyittilla.","ഇതുവരെ ചാറ്റ് ഇല്ല.","अभी कोई चैट नहीं।","இன்னும் சாட் இல்லை."],
careMoodHappy:["Neelu is happy","Neelu happy aanu","നീലു സന്തോഷവതിയാണ്","नीलू खुश है","நீலு மகிழ்ச்சியாக இருக்கிறாள்"],
careMoodNeed:["Neelu needs something...","Neelu-vinu entho venam...","നീലുവിന് എന്തോ വേണം...","नीलू को कुछ चाहिए...","நீலுவுக்கு ஏதோ வேண்டும்..."],
hunger:["Hunger","Hunger","വിശപ്പ്","भूख","பசி"], happiness:["Happiness","Happiness","സന്തോഷം","खुशी","மகிழ்ச்சி"],
energy:["Energy","Energy","ഊർജ്ജം","ऊर्जा","ஆற்றல்"], cleanliness:["Cleanliness","Cleanliness","വൃത്തി","सफ़ाई","சுத்தம்"],
claim:["Claim","Claim","ക്ലെയിം","दावा करें","பெறு"], unlocked:["Unlocked","Unlocked","അൺലോക്ക് ആയി","अनलॉक हुआ","திறக்கப்பட்டது"],
m1:["Give Neelu food 3 times","Neelu-vinu 3 pravashyam food kodukku","നീലുവിന് 3 തവണ ഭക്ഷണം കൊടുക്കൂ","नीलू को 3 बार खाना दो","நீலுவுக்கு 3 முறை உணவு கொடு"],
m2:["Give water 2 times","2 pravashyam vellam kodukku","2 തവണ വെള്ളം കൊടുക്കൂ","2 बार पानी दो","2 முறை தண்ணீர் கொடு"],
m3:["Let Neelu sleep","Neelu-vine urakkan vidu","നീലുവിനെ ഉറങ്ങാൻ വിടൂ","नीलू को सोने दो","நீலுவைத் தூங்க விடு"],
m4:["Give Neelu a bath","Neelu-vine kulippikku","നീലുവിനെ കുളിപ്പിക്കൂ","नीलू को नहलाओ","நீலுவைக் குளிப்பாட்டு"],
m5:["Play with Neelu / win a game","Neelu-vinodu kalikku / game jayikku","നീലുവിനോട് കളിക്കൂ / ഗെയിം ജയിക്കൂ","नीलू के साथ खेलो / खेल जीतो","நீலுவுடன் விளையாடு / விளையாட்டில் வெல்"],
m6:["Talk to Neelu with 5 messages","Neelu-vinodu 5 message samsaarikkuka","നീലുവിനോട് 5 സന്ദേശങ്ങൾ സംസാരിക്കൂ","नीलू से 5 संदेश बात करो","நீலுவுடன் 5 செய்திகள் பேசு"],
m7:["Complete 4 care missions","4 care missions complete cheyyu","4 പരിചരണ ദൗത്യങ്ങൾ പൂർത്തിയാക്കൂ","4 देखभाल मिशन पूरे करो","4 பராமரிப்பு பணிகளை முடி"],
d1:["Give food today","Innu food kodukku","ഇന്ന് ഭക്ഷണം കൊടുക്കൂ","आज खाना दो","இன்று உணவு கொடு"],
d2:["Give water today","Innu vellam kodukku","ഇന്ന് വെള്ളം കൊടുക്കൂ","आज पानी दो","இன்று தண்ணீர் கொடு"],
d3:["Play today","Innu kalikku","ഇന്ന് കളിക്കൂ","आज खेलो","இன்று விளையாடு"],
d4:["Talk with 3 messages today","Innu 3 message samsaarikkuka","ഇന്ന് 3 സന്ദേശങ്ങൾ സംസാരിക്കൂ","आज 3 संदेश बात करो","இன்று 3 செய்திகள் பேசு"],
careSayFood:["Thank you {name}, I ate the food. My tummy is full now.","Nanni {name}, food kazhichu. Ippo vayar niranju.","നന്ദി {name}, ഭക്ഷണം കഴിച്ചു. ഇപ്പോൾ വയർ നിറഞ്ഞു.","धन्यवाद {name}, खाना खा लिया। अब पेट भर गया।","நன்றி {name}, உணவு சாப்பிட்டேன். இப்போது வயிறு நிறைந்தது."],
careSayWater:["I drank water, feeling fresh.","Vellam kudichu, nalla fresh aayi.","വെള്ളം കുടിച്ചു, നല്ല ഫ്രഷ് ആയി.","पानी पी लिया, ताज़गी आ गई।","தண்ணீர் குடித்தேன், புத்துணர்ச்சி வந்தது."],
careSaySleep:["I slept a little, now I have good energy.","Kurachu urangi, ippo nalla energy undu.","കുറച്ച് ഉറങ്ങി, ഇപ്പോൾ നല്ല ഊർജ്ജം ഉണ്ട്.","थोड़ी देर सोई, अब अच्छी ऊर्जा है।","சிறிது தூங்கினேன், இப்போது நல்ல ஆற்றல் உள்ளது."],
careSayBath:["I had a bath, now I am clean.","Kulichu, ippo nalla clean aayi.","കുളിച്ചു, ഇപ്പോൾ നല്ല വൃത്തിയായി.","नहा लिया, अब साफ़ हूँ।","குளித்தேன், இப்போது சுத்தமாக இருக்கிறேன்."],
careSayPlay:["I loved playing. Thank you.","Kalichathu valare ishtam aayi. Nanni.","കളിച്ചത് വളരെ ഇഷ്ടമായി. നന്ദി.","खेलना बहुत पसंद आया। धन्यवाद।","விளையாடியது மிகவும் பிடித்தது. நன்றி."],
careSayTalk:["I love talking with you.","Ninnodu samsaarikkunnathu enikku valare ishtam aanu.","നിങ്ങളോട് സംസാരിക്കുന്നത് എനിക്ക് വളരെ ഇഷ്ടമാണ്.","आपसे बात करना मुझे बहुत पसंद है।","உங்களுடன் பேசுவது எனக்கு மிகவும் பிடிக்கும்."],
cooldown:["Just done — wait a little, then try again. Nothing changed now.","Ippo cheythathe ullu — kurachu kazhinju veendum cheyyam. Ippo onnum maarilla.","ഇപ്പോൾ ചെയ്തതേയുള്ളൂ — കുറച്ച് കഴിഞ്ഞ് വീണ്ടും ചെയ്യാം. ഇപ്പോൾ ഒന്നും മാറില്ല.","अभी किया है — थोड़ी देर बाद फिर करें। अभी कुछ नहीं बदला।","இப்போதுதான் செய்தேன் — சிறிது நேரம் கழித்து மீண்டும் செய். இப்போது எதுவும் மாறாது."],
hintWait:["First take care of Neelu, or wait a little. Then I will give a small clue.","Aadyam Neelu-vine care cheythu nokku, allenkil kurachu wait cheyyu. Appol cheriya clue tharam.","ആദ്യം നീലുവിനെ പരിചരിച്ച് നോക്കൂ, അല്ലെങ്കിൽ കുറച്ച് കാത്തിരിക്കൂ. അപ്പോൾ ചെറിയ സൂചന തരാം.","पहले नीलू की देखभाल करो, या थोड़ा रुको। फिर छोटा संकेत दूँगी।","முதலில் நீலுவைப் பராமரித்துப் பார், அல்லது சிறிது காத்திரு. அப்போது சிறு குறிப்பு தருவேன்."],
clueHunger:["Something is missing... my tummy is saying so.","Enikku entho kuravundu... vayaru parayunnundu.","എനിക്ക് എന്തോ കുറവുണ്ട്... വയർ പറയുന്നുണ്ട്.","कुछ कमी है... पेट कह रहा है।","ஏதோ குறைவு உள்ளது... வயிறு சொல்கிறது."],
clueHappiness:["My mind feels a little dull... if someone were with me.","Manassu kurachu dull aanu... aarelum koode undayirunnenkil.","മനസ്സ് കുറച്ച് മങ്ങിയതാണ്... ആരെങ്കിലും കൂടെ ഉണ്ടായിരുന്നെങ്കിൽ.","मन थोड़ा उदास है... कोई साथ होता तो।","மனம் சிறிது சோர்வாக உள்ளது... யாராவது உடன் இருந்தால்."],
clueEnergy:["My eyes are closing... if I got a little rest.","Kannukal adanju pokunnu... kurachu rest kittiyirunnenkil.","കണ്ണുകൾ അടഞ്ഞുപോകുന്നു... കുറച്ച് വിശ്രമം കിട്ടിയിരുന്നെങ്കിൽ.","आँखें बंद हो रही हैं... थोड़ा आराम मिलता तो।","கண்கள் மூடுகின்றன... சிறிது ஓய்வு கிடைத்தால்."],
clueCleanliness:["Something feels not fresh... if I saw water.","Entho oru fresh illayma... vellam kandirunnenkil.","എന്തോ ഒരു ഫ്രഷ് ഇല്ലായ്മ... വെള്ളം കണ്ടിരുന്നെങ്കിൽ.","कुछ ताज़गी नहीं लग रही... पानी दिखता तो।","ஏதோ புத்துணர்ச்சி இல்லை... தண்ணீர் பார்த்தால்."],
levelUpTitle:["Level Up!","Level Up!","ലെവൽ അപ്പ്!","लेवल अप!","லெவல் அப்!"],
newAvatar:["New Avatar Unlocked: {name}","New Avatar Unlocked: {name}","പുതിയ അവതാർ അൺലോക്ക്: {name}","नया अवतार अनलॉक: {name}","புதிய அவதார் திறக்கப்பட்டது: {name}"],
zellaGrew:["Neelu grew up!","Neelu valarnnu!","നീലു വളർന്നു!","नीलू बड़ी हो गई!","நீலு வளர்ந்துவிட்டாள்!"],
super:["Super!","Super!","സൂപ്പർ!","सुपर!","சூப்பர்!"], no:["No","No","വേണ്ട","नहीं","வேண்டாம்"],
yes:["Yes","Yes","അതെ","हाँ","ஆம்"], close:["Close","Close","അടയ്ക്കൂ","बंद करें","மூடு"],
cancel:["Cancel","Cancel","റദ്ദാക്കൂ","रद्द करें","ரத்து செய்"],
verified:["Verified","Verified","പരിശോധിച്ചു","सत्यापित","சரிபார்க்கப்பட்டது"],
speaking:["Speaking...","Speaking...","സംസാരിക്കുന്നു...","बोल रही हूँ...","பேசுகிறேன்..."],
listening:["Listening...","Listening...","കേൾക്കുന്നു...","सुन रही हूँ...","கேட்கிறேன்..."],
micHint:["Tap the mic and speak","Mic amarthi samsaarikkuka","മൈക്ക് അമർത്തി സംസാരിക്കൂ","माइक दबाकर बोलें","மைக்கை அழுத்திப் பேசுங்கள்"],
chatsNone:["No chats","Chats illa","ചാറ്റുകൾ ഇല്ല","कोई चैट नहीं","சாட்கள் இல்லை"],
sayHiStart:["Say hi to start chatting","Hai paranjhu chat thudangu","ഹായ് പറഞ്ഞ് ചാറ്റ് തുടങ്ങൂ","हाय कहकर चैट शुरू करें","ஹாய் சொல்லி சாட் தொடங்கு"],
photoWord:["Photo","Photo","ഫോട്ടോ","फ़ोटो","புகைப்படம்"],
gameChances:["{name}: {left} XP chance(s) left (15/10/5)","{name}: {left} XP chances left (15/10/5)","{name}: {left} XP അവസരങ്ങൾ ബാക്കി (15/10/5)","{name}: {left} XP मौके बचे (15/10/5)","{name}: {left} XP வாய்ப்புகள் மீதம் (15/10/5)"],
matchCards:["Match the same cards","Same cards match cheyyu","ഒരേ കാർഡുകൾ ചേർക്കൂ","एक जैसे कार्ड मिलाओ","ஒரே அட்டைகளைப் பொருத்து"],
won:["You won!","Jayichu!","ജയിച്ചു!","जीत गए!","வென்றுவிட்டீர்கள்!"],
guessPrompt:["Guess a number from 1 to 100","1 muthal 100 vare oru number guess cheyyu","1 മുതൽ 100 വരെ ഒരു നമ്പർ ഊഹിക്കൂ","1 से 100 तक एक नंबर सोचो","1 முதல் 100 வரை ஒரு எண்ணை யூகி"],
check:["Check","Check","പരിശോധിക്കൂ","जाँचें","சரிபார்"],
enterNumber:["Enter a number","Number adikku","നമ്പർ അടിക്കൂ","नंबर लिखो","எண்ணை எழுது"],
correctTries:["Correct! Won in {n} tries","Correct! {n} try-il jayichu","ശരിയാണ്! {n} ശ്രമത്തിൽ ജയിച്ചു","सही! {n} कोशिशों में जीते","சரி! {n} முயற்சிகளில் வென்றீர்கள்"],
newGame:["New Game","New Game","പുതിയ ഗെയിം","नया खेल","புதிய விளையாட்டு"],
higher:["A little bigger","Kurachu koodi valuthu","കുറച്ച് കൂടി വലുത്","थोड़ा बड़ा","சிறிது பெரியது"],
lower:["A little smaller","Kurachu cheruthu","കുറച്ച് ചെറുത്","थोड़ा छोटा","சிறிது சிறியது"],
reactionReady:["Click when you are ready","Ready aakumbol click cheyyu","തയ്യാറാകുമ്പോൾ ക്ലിക്ക് ചെയ്യൂ","तैयार होने पर क्लिक करो","தயாரானதும் கிளிக் செய்"],
reactionWait:["Wait until it turns green...","Green aakunnathu vare wait cheyyu...","പച്ചയാകുന്നത് വരെ കാത്തിരിക്കൂ...","हरा होने तक रुको...","பச்சையாகும் வரை காத்திரு..."],
reactionNow:["Click now!","Ippo click cheyyu!","ഇപ്പോൾ ക്ലിക്ക് ചെയ്യൂ!","अब क्लिक करो!","இப்போது கிளிக் செய்!"],
reactionEarly:["Clicked too early! Try again","Nerathe click cheythu! Veendum try cheyyu","നേരത്തെ ക്ലിക്ക് ചെയ്തു! വീണ്ടും ശ്രമിക്കൂ","जल्दी क्लिक किया! फिर कोशिश करो","முன்னதாகவே கிளிக் செய்தீர்கள்! மீண்டும் முயற்சி செய்"],
reactionWin:[" — You won!"," — Jayichu!"," — ജയിച്ചു!"," — जीत गए!"," — வென்றுவிட்டீர்கள்!"],
reactionNeed:[" — needs under 500ms, try again"," — 500ms-inu thazhe venam, veendum try cheyyu"," — 500ms-ന് താഴെ വേണം, വീണ്ടും ശ്രമിക്കൂ"," — 500ms से कम चाहिए, फिर कोशिश करो"," — 500ms-க்குக் கீழ் வேண்டும், மீண்டும் முயற்சி செய்"],
skinNeed:["{name} needs {xp} XP. Now {now} XP","{name} inu {xp} XP venam. Ippo {now} XP","{name}-ന് {xp} XP വേണം. ഇപ്പോൾ {now} XP","{name} के लिए {xp} XP चाहिए। अभी {now} XP","{name}-க்கு {xp} XP வேண்டும். இப்போது {now} XP"],
skinSelected:["{name} look selected","{name} look select cheythu","{name} സ്കിൻ തിരഞ്ഞെടുത്തു","{name} स्किन चुनी","{name} ஸ்கின் தேர்ந்தெடுக்கப்பட்டது"],
profileSaved:["Profile saved","Profile save cheythu","പ്രൊഫൈൽ സേവ് ചെയ്തു","प्रोफ़ाइल सेव हुई","சுயவிவரம் சேமிக்கப்பட்டது"],
phone10:["Phone must be 10 digits","Phone 10 digit venam","ഫോണിന് 10 അക്കം വേണം","फ़ोन 10 अंकों का होना चाहिए","தொலைபேசி 10 இலக்கங்கள் வேண்டும்"],
logoutDone:["Logged out","Logout cheythu","ലോഗൗട്ട് ചെയ്തു","लॉगआउट हुआ","வெளியேறினீர்கள்"],
chatColourChanged:["Chat colour changed","Chat colour maatti","ചാറ്റ് നിറം മാറ്റി","चैट रंग बदला","சாட் நிறம் மாற்றப்பட்டது"],
wallpaperSet:["Wallpaper set","Wallpaper set cheythu","വാൾപേപ്പർ സെറ്റ് ചെയ്തു","वॉलपेपर सेट हुआ","வால்பேப்பர் அமைக்கப்பட்டது"],
wallpaperRemoved:["Wallpaper removed","Wallpaper remove cheythu","വാൾപേപ്പർ നീക്കി","वॉलपेपर हटाया","வால்பேப்பர் அகற்றப்பட்டது"],
musicPaused:["Music paused","Music pause cheythu","സംഗീതം നിർത്തി","संगीत रोका","இசை இடைநிறுத்தப்பட்டது"],
musicPlaying:["{name} playing","{name} play cheyyunnu","{name} പ്ലേ ചെയ്യുന്നു","{name} बज रहा है","{name} இயங்குகிறது"],
avatarChanged:["Neelu avatar changed","Neelu avatar maatti","നീലുവിന്റെ അവതാർ മാറ്റി","नीलू अवतार बदला","நீலு அவதார் மாற்றப்பட்டது"],
avatarReset:["Default Neelu avatar restored","Default Neelu avatar veendum vechu","ഡിഫോൾട്ട് നീലു അവതാർ വീണ്ടും വെച്ചു","डिफ़ॉल्ट नीलू अवतार वापस रखा","இயல்புநிலை நீலு அவதார் மீண்டும் வைக்கப்பட்டது"],
voiceOn:["Voice replies ON","Voice replies ON","ശബ്ദ മറുപടികൾ ഓൺ","आवाज़ जवाब चालू","குரல் பதில்கள் இயக்கம்"],
voiceOff:["Voice replies OFF","Voice replies OFF","ശബ്ദ മറുപടികൾ ഓഫ്","आवाज़ जवाब बंद","குரல் பதில்கள் நிறுத்தம்"],
callEnded:["Call ended","Call end cheythu","കോൾ അവസാനിപ്പിച്ചു","कॉल खत्म हुई","அழைப்பு முடிந்தது"],
storageFull:["Storage is full. Make the wallpaper smaller.","Storage full aanu. Wallpaper cheruthakku.","സ്റ്റോറേജ് നിറഞ്ഞു. വാൾപേപ്പർ ചെറുതാക്കൂ.","स्टोरेज भर गया है। वॉलपेपर छोटा करें।","சேமிப்பு நிறைந்தது. வால்பேப்பரைச் சிறியதாக்கு."],
missionDone:["Mission complete. Thank you {name}.","Mission complete aayi. Nanni {name}.","ദൗത്യം പൂർത്തിയായി. നന്ദി {name}.","मिशन पूरा हुआ। धन्यवाद {name}।","பணி முடிந்தது. நன்றி {name}."],
gameWonSay:["You won. Super {name}.","Nee jayichu. Super {name}.","നിങ്ങൾ ജയിച്ചു. സൂപ്പർ {name}.","आप जीत गए। सुपर {name}।","நீங்கள் வென்றீர்கள். சூப்பர் {name}."],
voiceMissing:["{voice} voice is not on this device. Install a {voice} ({code}) female voice in device Settings and Neelu will speak in {voice}. Voice is paused now to avoid a wrong English accent.","Malayalam voice ee device-il illa. Settings-il Malayalam (ml-IN) female voice install cheythaal Neelu Malayalathil samsaarikkum. English accent ozhivaakkan ippo voice nirthivechittundu.","{voice} ശബ്ദം ഈ ഉപകരണത്തിൽ ഇല്ല. ക്രമീകരണങ്ങളിൽ {voice} ({code}) സ്ത്രീ ശബ്ദം ഇൻസ്റ്റാൾ ചെയ്താൽ നീലു ആ ഭാഷയിൽ സംസാരിക്കും. തെറ്റായ ഇംഗ്ലീഷ് ഉച്ചാരണം ഒഴിവാക്കാൻ ശബ്ദം ഇപ്പോൾ നിർത്തിവെച്ചിരിക്കുന്നു.","इस डिवाइस पर {voice} आवाज़ नहीं है। सेटिंग्स में {voice} ({code}) महिला आवाज़ इंस्टॉल करें, फिर नीलू उस भाषा में बोलेगी। गलत अंग्रेज़ी उच्चारण से बचने के लिए आवाज़ अभी रोकी गई है।","இந்த சாதனத்தில் {voice} குரல் இல்லை. அமைப்புகளில் {voice} ({code}) பெண் குரலை நிறுவினால் நீலு அந்த மொழியில் பேசுவாள். தவறான ஆங்கில உச்சரிப்பைத் தவிர்க்க குரல் இப்போது நிறுத்தப்பட்டுள்ளது."],
voiceLabel:["Voice: {name} ({voice})","Voice: {name} (Malayalam)","ശബ്ദം: {name} ({voice})","आवाज़: {name} ({voice})","குரல்: {name} ({voice})"],
voiceNone:["Voice: no {voice} voice","Voice: Malayalam voice illa","ശബ്ദം: {voice} ശബ്ദം ഇല്ല","आवाज़: {voice} आवाज़ नहीं","குரல்: {voice} குரல் இல்லை"],
licenseTitle:["License","License","ലൈസൻസ്","लाइसेंस","உரிமம்"],
licenseBody:["NEELU — Malayali AI Friend. Copyright (c) 2026 Aabith. You may use NEELU for your own personal, non-commercial use. You may not rename, rebrand, republish, redistribute or sell it, and you must keep the \"Created by Aabith\" credit. Full text is shown in the License section in this app.","NEELU — Malayali AI Friend. Copyright (c) 2026 Aabith. Personal, non-commercial use ok aanu. Rename, rebrand, republish, redistribute, sell cheyyan paadilla. \"Created by Aabith\" credit kalayaruthu. Full text: app folder-ile LICENSE file.","NEELU — മലയാളി AI സുഹൃത്ത്. പകർപ്പവകാശം (c) 2026 ആബിത്. വ്യക്തിഗത, വാണിജ്യേതര ഉപയോഗം ആകാം. പേര് മാറ്റാനോ വീണ്ടും പ്രസിദ്ധീകരിക്കാനോ വിൽക്കാനോ പാടില്ല. \"Created by Aabith\" ക്രെഡിറ്റ് നീക്കരുത്. മുഴുവൻ വാചകം: ആപ്പ് ഫോൾഡറിലെ LICENSE ഫയൽ.","NEELU — मलयाली AI मित्र। कॉपीराइट (c) 2026 आबिथ। व्यक्तिगत, गैर-व्यावसायिक उपयोग ठीक है। नाम बदलना, फिर प्रकाशित करना या बेचना मना है। \"Created by Aabith\" क्रेडिट न हटाएँ। पूरा पाठ: ऐप फ़ोल्डर में LICENSE फ़ाइल।","NEELU — மலையாளி AI நண்பர். பதிப்புரிமை (c) 2026 ஆபித். தனிப்பட்ட, வணிகமற்ற பயன்பாடு சரி. பெயர் மாற்ற, மீண்டும் வெளியிட, விற்கக் கூடாது. \"Created by Aabith\" கிரெடிட்டை நீக்காதீர்கள். முழு உரை: ஆப் கோப்புறையில் LICENSE கோப்பு."],
appOpened:["{name} opened.","{name} thurannu.","{name} തുറന്നു.","{name} खुला।","{name} திறக்கப்பட்டது."],
popupBlocked:["Popup blocked. Allow popups in the browser.","Popup block aayi. Browser-il popup allow cheyyu.","പോപ്പ്അപ്പ് ബ്ലോക്ക് ആയി. ബ്രൗസറിൽ പോപ്പ്അപ്പ് അനുവദിക്കൂ.","पॉपअप ब्लॉक हुआ। ब्राउज़र में पॉपअप अनुमति दें।","பாப்அப் தடுக்கப்பட்டது. உலாவியில் பாப்அப்பை அனுமதிக்கவும்."],
appClosed:["{name} closed.","{name} close cheythu.","{name} അടച്ചു.","{name} बंद हुआ।","{name} மூடப்பட்டது."],
closeLimit:["I did not open this tab, so the browser will not let me close it. Please close it yourself.","Ee tab njan thurannathalla, browser limit kaaranam close cheyyan pattilla. Nee thanne close cheyyanam.","ഈ ടാബ് ഞാൻ തുറന്നതല്ല, ബ്രൗസർ പരിധി കാരണം അടയ്ക്കാൻ കഴിയില്ല. നിങ്ങൾ തന്നെ അടയ്ക്കണം.","यह टैब मैंने नहीं खोला, इसलिए ब्राउज़र मुझे बंद नहीं करने देगा। कृपया खुद बंद करें।","இந்த டேபை நான் திறக்கவில்லை, எனவே உலாவி மூட விடாது. நீங்களே மூடுங்கள்."],
searchDone:["Searched on Google: {q}","Google-il search cheythu: {q}","Google-ൽ തിരഞ്ഞു: {q}","Google पर खोजा: {q}","Google-இல் தேடியது: {q}"],
musicOn:["Playing music.","Music play cheyyunnu.","സംഗീതം പ്ലേ ചെയ്യുന്നു.","संगीत बज रहा है।","இசை இயங்குகிறது."],
musicOff:["Music stopped.","Music nirthi.","സംഗീതം നിർത്തി.","संगीत बंद किया।","இசை நிறுத்தப்பட்டது."],
timeNow:["The time now is {time}.","Ippo samayam {time} aanu.","ഇപ്പോൾ സമയം {time} ആണ്.","अभी समय {time} है।","இப்போது நேரம் {time}."],
inboxOpened:["Inbox opened.","Inbox thurannu.","ഇൻബോക്സ് തുറന്നു.","इनबॉक्स खुला।","இன்பாக்ஸ் திறக்கப்பட்டது."],
draftOpened:["Email draft screen opened. Write the details.","Email draft screen thurannu. Details ezhuthu.","ഇമെയിൽ ഡ്രാഫ്റ്റ് സ്ക്രീൻ തുറന്നു. വിവരങ്ങൾ എഴുതൂ.","ईमेल ड्राफ्ट स्क्रीन खुली। विवरण लिखें।","மின்னஞ்சல் வரைவுத் திரை திறக்கப்பட்டது. விவரங்களை எழுதுங்கள்."],
remindersOpened:["Reminders opened.","Reminders thurannu.","ഓർമ്മപ്പെടുത്തലുകൾ തുറന്നു.","रिमाइंडर खुले।","நினைவூட்டல்கள் திறக்கப்பட்டன."],
weatherNow:["In {name} it is now {temp} degrees, {cond}.","{name}-il ippo {temp} degree, {cond} aanu.","{name}-ൽ ഇപ്പോൾ {temp} ഡിഗ്രി, {cond} ആണ്.","{name} में अभी {temp} डिग्री, {cond} है।","{name}-இல் இப்போது {temp} டிகிரி, {cond}."],
placeNotFound:["Could not find a place called {city}. Try another name.","{city} enna sthalam kandilla. Vere peru try cheyyu.","{city} എന്ന സ്ഥലം കണ്ടില്ല. വേറെ പേര് ശ്രമിക്കൂ.","{city} नाम की जगह नहीं मिली। दूसरा नाम आज़माएँ।","{city} என்ற இடம் கிடைக்கவில்லை. வேறு பெயர் முயற்சி செய்."],
weatherNet:["Internet is needed for weather. Check your connection.","Weather edukkan internet venam. Connection check cheyyu.","കാലാവസ്ഥയ്ക്ക് ഇന്റർനെറ്റ് വേണം. കണക്ഷൻ പരിശോധിക്കൂ.","मौसम के लिए इंटरनेट चाहिए। कनेक्शन जाँचें।","வானிலைக்கு இணையம் தேவை. இணைப்பைச் சரிபார்."],
wikiNotFound:["Could not find {topic} on Wikipedia.","{topic}-ne kurichu Wikipedia-il kandilla.","{topic}-നെ കുറിച്ച് Wikipedia-യിൽ കണ്ടില്ല.","{topic} Wikipedia पर नहीं मिला।","{topic} Wikipedia-இல் கிடைக்கவில்லை."],
wikiNet:["Internet is needed for Wikipedia.","Wikipedia edukkan internet venam.","Wikipedia-യ്ക്ക് ഇന്റർനെറ്റ് വേണം.","Wikipedia के लिए इंटरनेट चाहिए।","Wikipedia-க்கு இணையம் தேவை."],
speedChanged:["Speed changed.","Speed maatti.","വേഗത മാറ്റി.","गति बदली।","வேகம் மாற்றப்பட்டது."],
liveStarted:["Live loop started. Please speak.","Live loop thudangi. Samsaarikkuka.","ലൈവ് ലൂപ്പ് തുടങ്ങി. സംസാരിക്കൂ.","लाइव लूप शुरू हुआ। बोलिए।","நேரடி லூப் தொடங்கியது. பேசுங்கள்."],
nameEnter:["Enter your name","Name adikku","പേര് അടിക്കൂ","नाम लिखें","பெயரை எழுதுங்கள்"],
phone10Err:["Phone number must be 10 digits","Phone number 10 digit venam","ഫോൺ നമ്പറിന് 10 അക്കം വേണം","फ़ोन नंबर 10 अंकों का होना चाहिए","தொலைபேசி எண் 10 இலக்கங்கள் வேண்டும்"],
googleFirst:["First enter your name and 10-digit phone, then tap Continue.","Aadyam name-um 10-digit phone-um adichu Continue cheyyu.","ആദ്യം പേരും 10 അക്ക ഫോണും അടിച്ച് തുടരൂ അമർത്തൂ.","पहले नाम और 10 अंकों का फ़ोन लिखकर जारी रखें दबाएँ।","முதலில் பெயரும் 10 இலக்க தொலைபேசியும் எழுதி தொடர் அழுத்துங்கள்."],
welcomeBackSay:["{wish} {name}, welcome back.","{wish} {name}, welcome back.","{wish} {name}, വീണ്ടും സ്വാഗതം.","{wish} {name}, फिर से स्वागत है।","{wish} {name}, மீண்டும் வரவேற்கிறோம்."],

/* ---- v1.1.0 strings ---- */
infoItem:["Info","Info","വിവരങ്ങൾ","जानकारी","தகவல்"],
creditsItem:["Credits","Credits","ക്രെഡിറ്റ്സ്","क्रेडिट","கிரெடிட்ஸ்"],
aboutItem:["About","About","കുറിച്ച്","बारे में","பற்றி"],
commands:["Commands","Commands","കമാൻഡുകൾ","कमांड","கட்டளைகள்"],
liveVoice:["Live Voice","Live Voice","ലൈവ് വോയ്‌സ്","लाइव आवाज़","நேரடி குரல்"],
voiceMessage:["Voice message","Voice message","ശബ്ദ സന്ദേശം","आवाज़ संदेश","குரல் செய்தி"],
fontSize:["Font Size","Font Size","അക്ഷര വലുപ്പം","अक्षर आकार","எழுத்து அளவு"],
fontSmall:["Small","Cheruthu","ചെറുത്","छोटा","சிறியது"],
fontNormal:["Normal","Normal","സാധാരണം","सामान्य","சாதாரணம்"],
fontLarge:["Large","Valuthu","വലുത്","बड़ा","பெரியது"],
graphics:["Graphics","Graphics","ഗ്രാഫിക്സ്","ग्राफ़िक्स","கிராபிக்ஸ்"],
gfxLow:["Low (saves RAM)","Low (RAM save cheyyum)","കുറവ് (RAM ലാഭിക്കും)","कम (RAM बचाए)","குறைவு (RAM சேமிக்கும்)"],
gfxMedium:["Medium","Medium","ഇടത്തരം","मध्यम","நடுத்தரம்"],
gfxHigh:["High (full glow)","High (full glow)","കൂടുതൽ (പൂർണ്ണ ഗ്ലോ)","उच्च (पूरा ग्लो)","அதிகம் (முழு ஒளிர்வு)"],
gfxHint:["Low is best for low-RAM phones. High gives full glow and animation.","RAM kuranja phone-inu Low aanu best. High-il full glow-um animation-um kittum.","കുറഞ്ഞ RAM ഫോണിന് Low ആണ് നല്ലത്. High-ൽ പൂർണ്ണ ഗ്ലോയും ആനിമേഷനും കിട്ടും.","कम RAM वाले फ़ोन के लिए Low सबसे अच्छा है। High में पूरा ग्लो और एनिमेशन मिलेगा।","குறைந்த RAM போனுக்கு Low சிறந்தது. High-இல் முழு ஒளிர்வும் அனிமேஷனும் கிடைக்கும்."],
deviceTitle:["Device & Security (Android)","Device & Security (Android)","ഉപകരണവും സുരക്ഷയും (Android)","डिवाइस और सुरक्षा (Android)","சாதனம் & பாதுகாப்பு (Android)"],
fingerprintUnlock:["Fingerprint Unlock","Fingerprint Unlock","വിരലടയാള അൺലോക്ക്","फ़िंगरप्रिंट अनलॉक","கைரேகை திறப்பு"],
nativeWake:["Wake Alarm (app closed)","Wake Alarm (app closed)","ഉണർത്തൽ അലാറം (ആപ്പ് അടച്ചാലും)","जगाने का अलार्म (ऐप बंद हो तो भी)","எழுப்பு அலாரம் (ஆப் மூடியிருந்தாலும்)"],
overlayAvatar:["Floating Avatar over other apps","Floating Avatar (mattulla apps-inu mukalil)","മറ്റ് ആപ്പുകൾക്ക് മുകളിൽ ഫ്ലോട്ടിംഗ് അവതാർ","दूसरे ऐप्स के ऊपर फ़्लोटिंग अवतार","மற்ற ஆப்ஸின் மேல் மிதக்கும் அவதார்"],
deviceNote:["These need the Android app. On web, Neelu will tell you honestly if they are not available.","Ithu Android app-il mathram. Web-il pattillenkil Neelu sheriyayi parayum.","ഇവയ്ക്ക് Android ആപ്പ് വേണം. വെബിൽ ലഭ്യമല്ലെങ്കിൽ നീലു സത്യസന്ധമായി പറയും.","इनके लिए Android ऐप चाहिए। वेब पर उपलब्ध न हो तो नीलू सच बता देगी।","இவற்றுக்கு Android ஆப் தேவை. வெபில் இல்லையெனில் நீலு உண்மையாகச் சொல்லும்."],
nativeUnavailable:["This needs the Android app, so it cannot be turned on here.","Ithu Android app-il mathrame pattullu, ivide on aakkan pattilla.","ഇതിന് Android ആപ്പ് വേണം, ഇവിടെ ഓൺ ആക്കാൻ കഴിയില്ല.","इसके लिए Android ऐप चाहिए, यहाँ चालू नहीं हो सकता।","இதற்கு Android ஆப் தேவை, இங்கே இயக்க முடியாது."],
updateTitle:["App Update","App Update","ആപ്പ് അപ്‌ഡേറ്റ്","ऐप अपडेट","ஆப் புதுப்பிப்பு"],
versionLabel:["Version","Version","പതിപ്പ്","संस्करण","பதிப்பு"],
checkUpdate:["Check for Update","Update undo nokku","അപ്‌ഡേറ്റ് ഉണ്ടോ നോക്കൂ","अपडेट देखें","புதுப்பிப்பு பார்"],
updateLatest:["You are on the latest version ({v}).","Nee latest version-il aanu ({v}).","നിങ്ങൾ ഏറ്റവും പുതിയ പതിപ്പിലാണ് ({v}).","आप नवीनतम संस्करण पर हैं ({v})।","நீங்கள் சமீபத்திய பதிப்பில் உள்ளீர்கள் ({v})."],
updateNew:["New version {v} is available.","Puthiya version {v} undu.","പുതിയ പതിപ്പ് {v} ലഭ്യമാണ്.","नया संस्करण {v} उपलब्ध है।","புதிய பதிப்பு {v} உள்ளது."],
updateDownload:["Refresh","Refresh cheyyu","അപ്‌ഡേറ്റ് ഡൗൺലോഡ് ചെയ്യൂ","अपडेट डाउनलोड करें","புதுப்பிப்பைப் பதிவிறக்கு"],
updateOffline:["Could not check for updates. Check your internet and try again.","Update nokkan pattiyilla. Internet check cheythu veendum try cheyyu.","അപ്‌ഡേറ്റ് നോക്കാൻ കഴിഞ്ഞില്ല. ഇന്റർനെറ്റ് പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കൂ.","अपडेट नहीं देख पाए। इंटरनेट जाँचकर फिर कोशिश करें।","புதுப்பிப்பைப் பார்க்க முடியவில்லை. இணையத்தைச் சரிபார்த்து மீண்டும் முயலுங்கள்."],
backupTitle:["Backup & Restore","Backup & Restore","ബാക്കപ്പും പുനഃസ്ഥാപനവും","बैकअप और रिस्टोर","காப்புப்பிரதி & மீட்பு"],
backupExport:["Export Backup","Backup export cheyyu","ബാക്കപ്പ് എക്സ്പോർട്ട് ചെയ്യൂ","बैकअप निर्यात करें","காப்புப்பிரதி ஏற்றுமதி"],
backupImport:["Import Backup","Backup import cheyyu","ബാക്കപ്പ് ഇമ്പോർട്ട് ചെയ്യൂ","बैकअप आयात करें","காப்புப்பிரதி இறக்குமதி"],
backupNote:["Backup is a password-encrypted file with your profile, chat and memory. Your Gemini API key is never included. If you forget the password, the backup cannot be restored.","Backup password vechu encrypt cheytha file aanu — profile, chat, memory athil undaakum. Gemini API key orikkalum varilla. Password marannal backup restore cheyyan pattilla.","ബാക്കപ്പ് പാസ്‌വേഡ് എൻക്രിപ്റ്റ് ചെയ്ത ഫയലാണ് — പ്രൊഫൈൽ, ചാറ്റ്, ഓർമ്മ അതിലുണ്ടാകും. Gemini API കീ ഒരിക്കലും വരില്ല. പാസ്‌വേഡ് മറന്നാൽ ബാക്കപ്പ് പുനഃസ്ഥാപിക്കാൻ കഴിയില്ല.","बैकअप पासवर्ड-एन्क्रिप्टेड फ़ाइल है।","காப்புப்பிரதி கடவுச்சொல் மறைகுறியாக்கப்பட்ட கோப்பு."],
backupDone:["Backup file downloaded.","Backup file download aayi.","ബാക്കപ്പ് ഫയൽ ഡൗൺലോഡ് ആയി.","बैकअप फ़ाइल डाउनलोड हुई।","காப்புப்பிரதி கோப்பு பதிவிறங்கியது."],
restoreDone:["Backup restored. Neelu will restart now.","Backup restore aayi. Neelu restart aakum.","ബാക്കപ്പ് പുനഃസ്ഥാപിച്ചു. നീലു ഇപ്പോൾ പുനരാരംഭിക്കും.","बैकअप रिस्टोर हुआ। नीलू अब फिर शुरू होगी।","காப்புப்பிரதி மீட்கப்பட்டது. நீலு மீண்டும் தொடங்கும்."],
restoreBad:["That file is not a valid NEELU backup.","Aa file sheriyaya NEELU backup alla.","ആ ഫയൽ ശരിയായ NEELU ബാക്കപ്പ് അല്ല.","वह फ़ाइल सही NEELU बैकअप नहीं है।","அந்தக் கோப்பு சரியான NEELU காப்புப்பிரதி அல்ல."],
feedbackTitle:["Feedback & Suggestions","Feedback & Suggestions","അഭിപ്രായവും നിർദ്ദേശങ്ങളും","प्रतिक्रिया और सुझाव","கருத்து & பரிந்துரைகள்"],
feedbackType:["Type","Type","തരം","प्रकार","வகை"],
feedbackWord:["Feedback","Feedback","അഭിപ്രായം","प्रतिक्रिया","கருத்து"],
suggestionWord:["Suggestion","Suggestion","നിർദ്ദേശം","सुझाव","பரிந்துரை"],
bugWord:["Bug report","Bug report","പിഴവ് റിപ്പോർട്ട്","बग रिपोर्ट","பிழை அறிக்கை"],
feedbackMsg:["Your message","Ninte message","നിങ്ങളുടെ സന്ദേശം","आपका संदेश","உங்கள் செய்தி"],
feedbackPh:["Write here...","Ivide ezhuthu...","ഇവിടെ എഴുതൂ...","यहाँ लिखें...","இங்கே எழுதுங்கள்..."],
feedbackPublic:["Copy copies your feedback on this device — paste it to @its.me_aabith_ on Instagram. Nothing is posted from here.","Copy cheythaal feedback ee device-il copy aakum — Instagram-il @its.me_aabith_-inu paste cheythu ayakkam. Ivide ninnu onnum post aavilla.","Copy അമർത്തിയാൽ അഭിപ്രായം ഈ ഉപകരണത്തിൽ പകർത്തും — Instagram-ൽ @its.me_aabith_-ന് പേസ്റ്റ് ചെയ്ത് അയക്കാം. ഇവിടെ നിന്ന് ഒന്നും പോസ്റ്റ് ആവില്ല.","Copy से आपकी प्रतिक्रिया इस डिवाइस पर कॉपी होगी — Instagram पर @its.me_aabith_ को पेस्ट करके भेजें। यहाँ से कुछ पोस्ट नहीं होगा।","Copy அழுத்தினால் கருத்து இந்த சாதனத்தில் நகலாகும் — Instagram-இல் @its.me_aabith_-க்கு ஒட்டி அனுப்பவும். இங்கிருந்து எதுவும் பதிவாகாது."],
feedbackSend:["Copy Feedback","Feedback Copy Cheyyu","അഭിപ്രായം പകർത്തൂ","प्रतिक्रिया कॉपी करें","கருத்தை நகலெடு"],
feedbackEmpty:["Please write a message first.","Aadyam oru message ezhuthu.","ആദ്യം ഒരു സന്ദേശം എഴുതൂ.","पहले संदेश लिखें।","முதலில் செய்தி எழுதுங்கள்."],
skip:["Skip","Skip","ഒഴിവാക്കൂ","छोड़ें","தவிர்"],
next:["Next","Next","അടുത്തത്","आगे","அடுத்து"],
doneWord:["Done","Done","കഴിഞ്ഞു","हो गया","முடிந்தது"],
attachHonest:["Photo received, {name}. I can preview it here, but I cannot analyse photos offline. You can set it as wallpaper from the Image tab.","Photo kitti, {name}. Ivide preview kaanam, pakshe offline-il photo analyse cheyyan pattilla. Image tab-il wallpaper aakkam.","ഫോട്ടോ കിട്ടി, {name}. ഇവിടെ പ്രിവ്യൂ കാണാം, പക്ഷേ ഓഫ്‌ലൈനിൽ ഫോട്ടോ വിശകലനം ചെയ്യാൻ കഴിയില്ല. Image ടാബിൽ വാൾപേപ്പർ ആക്കാം.","फ़ोटो मिला, {name}। यहाँ प्रीव्यू देख सकते हैं, लेकिन ऑफ़लाइन फ़ोटो का विश्लेषण नहीं कर सकती। Image टैब से वॉलपेपर बना सकते हैं।","புகைப்படம் கிடைத்தது, {name}. இங்கே முன்னோட்டம் பார்க்கலாம், ஆனால் ஆஃப்லைனில் புகைப்படத்தைப் பகுப்பாய்வு செய்ய முடியாது. Image டேபில் வால்பேப்பர் ஆக்கலாம்."],
fileHonest:["File received: {name}. I cannot open this file type inside NEELU yet.","File kitti: {name}. Ee file type NEELU-vinullil thurakkan ippo pattilla.","ഫയൽ കിട്ടി: {name}. ഈ ഫയൽ തരം നീലുവിനുള്ളിൽ ഇപ്പോൾ തുറക്കാൻ കഴിയില്ല.","फ़ाइल मिली: {name}। इस फ़ाइल प्रकार को NEELU में अभी नहीं खोल सकती।","கோப்பு கிடைத்தது: {name}. இந்தக் கோப்பு வகையை நீலுவில் இப்போது திறக்க முடியாது."],
emailMock:["Demo inbox: these are sample emails, not your real mailbox. Drafts are saved only on this device; sending here does not deliver a real email.","Demo inbox: ithu sample emails aanu, ninte real mailbox alla. Drafts ee device-il mathram; ivide send cheythal real email pokilla.","ഡെമോ ഇൻബോക്സ്: ഇവ സാമ്പിൾ ഇമെയിലുകളാണ്, നിങ്ങളുടെ യഥാർത്ഥ മെയിൽബോക്സ് അല്ല. ഡ്രാഫ്റ്റുകൾ ഈ ഉപകരണത്തിൽ മാത്രം; ഇവിടെ അയച്ചാൽ യഥാർത്ഥ ഇമെയിൽ പോകില്ല.","डेमो इनबॉक्स: ये नमूना ईमेल हैं, आपका असली मेलबॉक्स नहीं। ड्राफ़्ट सिर्फ़ इस डिवाइस पर रहते हैं; यहाँ भेजने से असली ईमेल नहीं जाता।","டெமோ இன்பாக்ஸ்: இவை மாதிரி மின்னஞ்சல்கள், உங்கள் உண்மையான மெயில்பாக்ஸ் அல்ல. டிராஃப்ட்கள் இந்தச் சாதனத்தில் மட்டும்; இங்கே அனுப்பினால் உண்மையான மின்னஞ்சல் போகாது."],
unknownLang:["Sorry {name}, I do not know that language yet. I can chat in English, Manglish and Malayalam. Tap Commands to see what I can do.","Sorry {name}, aa bhasha enikku ariyilla. English, Manglish, Malayalam ennivayil samsaarikkam. Enikku enthu cheyyan pattum ennu kaanan Commands amarthu.","ക്ഷമിക്കണം {name}, ആ ഭാഷ എനിക്ക് അറിയില്ല. ഇംഗ്ലീഷ്, മാംഗ്ലീഷ്, മലയാളം എന്നിവയിൽ സംസാരിക്കാം. എനിക്ക് എന്ത് ചെയ്യാൻ കഴിയുമെന്ന് കാണാൻ Commands അമർത്തൂ.","माफ़ करें {name}, वह भाषा मुझे नहीं आती। मैं English, Manglish, Malayalam में बात कर सकती हूँ।","மன்னிக்கவும் {name}, அந்த மொழி எனக்குத் தெரியாது. English, Manglish, Malayalam ஆகியவற்றில் பேசலாம்."],
brainItem:["Brain of Neelu","Brain of Neelu","നീലുവിന്റെ ബ്രെയിൻ","नीलू का ब्रेन","நீலுவின் பிரெய்ன்"],
roleplayItem:["Roleplay","Roleplay","റോൾപ്ലേ","रोलप्ले","ரோல்பிளே"],
moreTools:["More Tools","More Tools","കൂടുതൽ ടൂളുകൾ","और टूल्स","மேலும் கருவிகள்"],
licenceItem:["Licence","Licence","ലൈസൻസ്","लाइसेंस","உரிமம்"],
setDisplay:["Display","Display","ഡിസ്പ്ലേ","डिस्प्ले","டிஸ்பிளே"],
setLanguage:["Language","Language","ഭാഷ","भाषा","மொழி"],
setAudio:["Audio & Sound","Audio & Sound","ഓഡിയോ & സൗണ്ട്","ऑडियो और साउंड","ஆடியோ & ஒலி"],
setFloating:["Floating & Avatar","Floating & Avatar","ഫ്ലോട്ടിംഗ് & അവതാർ","फ्लोटिंग और अवतार","மிதக்கும் & அவதார்"],
setDevice:["Device & Security","Device & Security","ഉപകരണം & സുരക്ഷ","डिवाइस और सुरक्षा","சாதனம் & பாதுகாப்பு"],
setData:["Data","Data","ഡാറ്റ","डेटा","தரவு"],
setFeedback:["Feedback & Update","Feedback & Update","ഫീഡ്ബാക്ക് & അപ്ഡേറ്റ്","प्रतिक्रिया और अपडेट","கருத்து & புதுப்பிப்பு"],
backWord:["Back","Back","തിരികെ","वापस","பின்"],
copyWord:["Copy","Copy","കോപ്പി","कॉपी","நகல்"],
retryWord:["Retry","Retry","വീണ്ടും","फिर से","மீண்டும்"],
lockedLv:["Unlocks at Lv.{lv}","Lv.{lv}-il unlock aavum","Lv.{lv}-ൽ അൺലോക്ക് ആകും","Lv.{lv} पर खुलेगा","Lv.{lv}-இல் திறக்கும்"],
wordChain:["Word Chain","Word Chain","വാക്ക് ചെയിൻ","शब्द शृंखला","சொல் சங்கிலி"],
movieGuess:["Movie Guess","Movie Guess","സിനിമ ഊഹം","फ़िल्म अनुमान","படம் யூகம்"],
numberPuzzle:["Number Puzzle","Number Puzzle","നമ്പർ പസിൽ","संख्या पहेली","எண் புதிர்"],
gameLevel:["Game Level","Game Level","ഗെയിം ലെവൽ","गेम स्तर","விளையாட்டு நிலை"],
easyWord:["Easy","Easy","എളുപ്പം","आसान","எளிது"],
mediumWord:["Medium","Medium","ഇടത്തരം","मध्यम","நடுத்தரம்"],
hardWord:["Hard","Hard","കഠിനം","कठिन","கடினம்"],
healthItem:["Health","Health","ആരോഗ്യം","स्वास्थ्य","ஆரோக்கியம்"],
musicLibrary:["Music Library","Music Library","സംഗീത ലൈബ്രറി","संगीत लाइब्रेरी","இசை நூலகம்"],
calendarItem:["Calendar","Calendar","കലണ്ടർ","कैलेंडर","நாட்காட்டி"],
habitsItem:["Habit Tracker","Habit Tracker","ശീല ട്രാക്കർ","आदत ट्रैकर","பழக்க கண்காணிப்பு"],
focusItem:["Focus Timer","Focus Timer","ഫോക്കസ് ടൈമർ","फोकस टाइमर","கவன டைமர்"],
expenseItem:["Expense Note","Expense Note","ചെലവ് കുറിപ്പ്","खर्च नोट","செலவு குறிப்பு"],
emergencyItem:["Emergency Contact","Emergency Contact","അടിയന്തര കോൺടാക്റ്റ്","आपातकालीन संपर्क","அவசர தொடர்பு"],
learnMlItem:["Malayalam Word of the Day","Malayalam Word of the Day","ഇന്നത്തെ മലയാളം വാക്ക്","आज का मलयालम शब्द","இன்றைய மலையாளச் சொல்"],
translateItem:["Translation","Translation","പരിഭാഷ","अनुवाद","மொழிபெயர்ப்பு"],
voiceDiaryItem:["Voice Diary","Voice Diary","വോയ്‌സ് ഡയറി","आवाज़ डायरी","குரல் நாட்குறிப்பு"],
newsItem:["News & Movies","News & Movies","വാർത്ത & സിനിമ","समाचार और फ़िल्म","செய்தி & படம்"],
};
const userName = () => (S.profile.name || "").trim() ||
  ({ en: "friend", manglish: "friend", ml: "സുഹൃത്തേ", hi: "दोस्त", ta: "நண்பரே" })[lang()] || "friend";
function fillName(str) {
  let n = userName();
  if (lang() === "ml" && /^[A-Za-z ]+$/.test(n)) { try { n = manglishToMalayalam(n); } catch {} }
  return String(str).split("{name}").join(n);
}
function t(key, vars) {
  const row = I18N[key];
  let s = row ? row[LANGS.indexOf(lang())] : key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split("{" + k + "}").join(v);
  return fillName(s);
}

/* ---------- v1.4.0 chat scroll: messages scroll alone, composer fixed ----------
   The composer is a flex:none row in the 100dvh chat column (style.css
   body.chat-open), so it never moves when messages scroll. It rides above
   the keyboard because Android adjustResize / dvh shrink the column.
   chatStickToBottom133 = user is at (or sent from) the latest message:
   new content keeps them pinned there. Scrolled up: position is kept and
   the down-arrow button appears until they return to the bottom. */
let chatStickToBottom133 = true;
function chatAtBottom133() {
  const m = $("#messages");
  if (!m || !m.clientHeight) return true;
  return m.scrollHeight - m.scrollTop - m.clientHeight <= 24;
}
function updateScrollBottomBtn133() {
  const b = $("#scrollBottomBtn"), m = $("#messages"), scr = $("#screen-chat");
  if (!b || !m || !scr) return;
  const chatVisible = !scr.classList.contains("hidden");
  b.classList.toggle("hidden", !chatVisible || chatAtBottom133() || m.scrollHeight <= m.clientHeight + 24);
  try { b.setAttribute("aria-label", t("scrollToLatest")); } catch {}
}
function scrollChatToBottom133(smooth) {
  const m = $("#messages");
  if (!m) return;
  chatStickToBottom133 = true;
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const go = () => {
    if (smooth && !reduced && m.scrollTo) m.scrollTo({ top: m.scrollHeight, behavior: "smooth" });
    else m.scrollTop = m.scrollHeight;
    updateScrollBottomBtn133();
  };
  go();
  if (smooth) setTimeout(updateScrollBottomBtn133, 500);
  else requestAnimationFrame(go); /* again after layout/images settle */
}
function afterChatAppend133() {
  if (chatStickToBottom133) scrollChatToBottom133(false);
  else updateScrollBottomBtn133();
}
(function bindChatScroll133() {
  const m = $("#messages"), b = $("#scrollBottomBtn");
  if (!m || !b || b.dataset.bound133) return;
  b.dataset.bound133 = "1";
  m.addEventListener("scroll", () => {
    chatStickToBottom133 = chatAtBottom133();
    updateScrollBottomBtn133();
  }, { passive: true });
  m.addEventListener("load", afterChatAppend133, true); /* late images */
  b.onclick = () => scrollChatToBottom133(true);
  const onResize = () => { /* keyboard open/close, rotation */
    const scr = $("#screen-chat");
    if (chatStickToBottom133 && scr && !scr.classList.contains("hidden")) scrollChatToBottom133(false);
    else updateScrollBottomBtn133();
  };
  window.addEventListener("resize", onResize);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", onResize);
  const inp = $("#msgInput");
  if (inp) inp.addEventListener("focus", () => setTimeout(onResize, 300));
  updateScrollBottomBtn133();
})();
/* localized offline brain replies (main intents) */
const BRAIN = {
en: { hi:"Hi {name}! How are you? Tell me something.", how:"I am fine. How are you?",
  name:"My name is Neelu. I am your English assistant friend.",
  creator:"Aabith created me. Aabith is my creator, always.",
  thanks:"You are welcome, {name}. Tell me if you need anything else.",
  bored:"Feeling bored? Play a game in Offline Mode, or I can tell a joke.",
  tired:"Feeling tired? Drink some water and take rest. I am here with you.",
  night:"Good night {name}. Sleep well, see you tomorrow.",
  morning:"Good morning {name}! Have a wonderful day.",
  jokes:["Teacher: Why is your homework blank? Student: Sir, the current went. Teacher: Then light a candle. Student: The matchbox is in the prayer room, sir!",
    "Doctor: You need rest. Patient: Then who will pay the bill, doctor? Doctor: Let your family take rest for that!",
    "Mom: Keep the phone and study. Me: Mom, I am studying on the phone itself. Mom: Then write the exam on the phone too!"],
  quotes:["Take a small step every day. That is the big change.","When you feel like giving up, remember that starting itself was a victory.","Do not watch others speed, make your own path."],
  songs:["La la la, a little song for you, {name}...","Twinkle twinkle little star, how I wonder what you are..."],
  stories:["In a small village there was a cuckoo. It sang every morning. One day rain came and all birds hid, but the cuckoo sang from under the tree. When the rain stopped, the whole village was listening. Courage is the best song."],
  movies:["Premam, a feel-good Malayalam cinema about school, college and love.","Bangalore Days, cousins, friendship and fun in Bangalore.","Manjummel Boys, friendship and survival, a must-watch in theatre."],
  moviePrefix:"A good Malayalam movie: ", fallback:"That is a nice thing, {name}. Connect Gemini online and I will give a better reply. For now, try asking for a joke, song, story, weather or calculator." },
manglish: { hi:"Hai {name}! Entha vishesham? Ennodu enthenkilum parayu.", how:"Enikku sukham aanu. Ninakku sukham aano?",
  name:"Ente peru Neelu. Njan ninte Malayali AI friend aanu.",
  creator:"Enne undakkiyathu Aabith aanu. Aabith aanu ente creator, eppozhum.",
  thanks:"Welcome {name}. Vere enthenkilum venamenkil parayu.",
  bored:"Bored aano? Offline mode-il oru game kalikkam, allenkil joke parayam.",
  tired:"Kshenam aano? Kurachu vellam kudichu rest edukku. Njan ivide undu.",
  night:"Good night {name}. Nalla urakkam, nale kaanam.",
  morning:"Good morning {name}! Innathe divasam nannayi pokatte.",
  jokes:[], quotes:[], songs:[], stories:[], movies:[], moviePrefix:"Oru nalla Malayalam movie: ",
  fallback:"Athu nalla karyam aanu {name}. Online Gemini connect cheythal njan ithinu kooduthal nalla marupadi tharam. Ippo joke, song, katha, weather, calculator enniva chodichu nokku." },
ml: { hi:"ഹായ് {name}! എന്താ വിശേഷം? എന്നോട് എന്തെങ്കിലും പറയൂ.", how:"എനിക്ക് സുഖമാണ്. നിങ്ങൾക്ക് സുഖമാണോ?",
  name:"എന്റെ പേര് നീലു. ഞാൻ നിങ്ങളുടെ മലയാളി AI സുഹൃത്താണ്.",
  creator:"എന്നെ ഉണ്ടാക്കിയത് ആബിത് ആണ്. ആബിത് ആണ് എന്റെ സ്രഷ്ടാവ്, എപ്പോഴും.",
  thanks:"സ്വാഗതം {name}. വേറെ എന്തെങ്കിലും വേണമെങ്കിൽ പറയൂ.",
  bored:"ബോറടിക്കുന്നുണ്ടോ? ഓഫ്‌ലൈൻ മോഡിൽ ഒരു ഗെയിം കളിക്കാം, അല്ലെങ്കിൽ ഒരു തമാശ പറയാം.",
  tired:"ക്ഷീണമാണോ? കുറച്ച് വെള്ളം കുടിച്ച് വിശ്രമിക്കൂ. ഞാൻ ഇവിടെ ഉണ്ട്.",
  night:"ശുഭരാത്രി {name}. നല്ല ഉറക്കം, നാളെ കാണാം.",
  morning:"സുപ്രഭാതം {name}! ഇന്നത്തെ ദിവസം നന്നായി പോകട്ടെ.",
  jokes:["ടീച്ചർ: ഹോംവർക്ക് ചെയ്തില്ലേ? വിദ്യാർത്ഥി: സാർ, കറണ്ട് പോയിരുന്നു. ടീച്ചർ: അപ്പോൾ മെഴുകുതിരി കത്തിച്ച് ചെയ്യാമായിരുന്നില്ലേ? വിദ്യാർത്ഥി: തീപ്പെട്ടി പൂജാമുറിയിലാണ് സാർ!",
    "ഡോക്ടർ: നിങ്ങൾക്ക് വിശ്രമം വേണം. രോഗി: അപ്പോൾ ബിൽ ആര് അടയ്ക്കും ഡോക്ടർ? ഡോക്ടർ: അതിന് നിങ്ങളുടെ കുടുംബം വിശ്രമിക്കട്ടെ!",
    "അമ്മ: ഫോൺ വെച്ച് പഠിക്കൂ. ഞാൻ: അമ്മേ, ഫോണിൽ തന്നെയാണ് പഠിക്കുന്നത്. അമ്മ: അപ്പോൾ പരീക്ഷയും ഫോണിൽ എഴുതിക്കോ!"],
  quotes:["ചെറിയ ചുവടാണെങ്കിലും ദിവസവും എടുക്കൂ. അതാണ് വലിയ മാറ്റം.","തോറ്റു എന്ന് തോന്നുമ്പോൾ ഓർക്കൂ, തുടങ്ങിയത് തന്നെ വിജയമാണ്.","മറ്റുള്ളവരുടെ വേഗത നോക്കണ്ട, നിങ്ങളുടെ വഴി നിങ്ങൾ തന്നെ ഉണ്ടാക്കൂ."],
  songs:["താമസമെന്തേ വരുവാൻ... പ്രണയ സന്ധ്യ...","ആയിരം കണ്ണുമായി കാത്തിരുന്നു നിന്നെ ഞാൻ..."],
  stories:["ഒരു ചെറിയ ഗ്രാമത്തിൽ ഒരു കുയിൽ ഉണ്ടായിരുന്നു. അത് ദിവസവും രാവിലെ പാട്ട് പാടും. ഒരു ദിവസം മഴ വന്നപ്പോൾ എല്ലാ പക്ഷികളും ഒളിച്ചു, പക്ഷേ കുയിൽ മരത്തിന്റെ ചുവട്ടിൽ നിന്ന് പാടി. മഴ കഴിഞ്ഞപ്പോൾ ഗ്രാമം മുഴുവൻ ആ പാട്ട് കേട്ടിരുന്നു. ധൈര്യമാണ് ഏറ്റവും നല്ല പാട്ട്."],
  movies:["പ്രേമം — സ്കൂൾ, കോളേജ്, പ്രണയം എല്ലാം ഒരുമിച്ച ഒരു ഫീൽ-ഗുഡ് സിനിമ.","ബാംഗ്ലൂർ ഡേയ്സ് — കസിൻസ്, സൗഹൃദം, ബാംഗ്ലൂർ ജീവിതം, സൂപ്പർ ഫൺ.","മഞ്ഞുമ്മൽ ബോയ്സ് — സൗഹൃദവും അതിജീവനവും, തിയേറ്ററിൽ കാണേണ്ട സിനിമ."],
  moviePrefix:"ഒരു നല്ല മലയാള സിനിമ: ",
  fallback:"അത് നല്ല കാര്യമാണ് {name}. ഓൺലൈൻ Gemini കണക്ട് ചെയ്താൽ ഞാൻ ഇതിന് കൂടുതൽ നല്ല മറുപടി തരാം. ഇപ്പോൾ തമാശ, പാട്ട്, കഥ, കാലാവസ്ഥ, കാൽക്കുലേറ്റർ എന്നിവ ചോദിച്ച് നോക്കൂ." },
hi: { hi:"हाय {name}! कैसे हो? मुझसे कुछ कहो।", how:"मैं ठीक हूँ। आप कैसे हैं?",
  name:"मेरा नाम नीलू है। मैं आपकी हिंदी सहायक मित्र हूँ।",
  creator:"मुझे आबिथ ने बनाया है। आबिथ ही मेरे निर्माता हैं, हमेशा।",
  thanks:"आपका स्वागत है {name}। कुछ और चाहिए तो बताइए।",
  bored:"बोर हो रहे हो? ऑफ़लाइन मोड में एक खेल खेलो, या मैं चुटकुला सुनाऊँ।",
  tired:"थक गए हो? थोड़ा पानी पीकर आराम करो। मैं यहाँ हूँ।",
  night:"शुभ रात्रि {name}। अच्छी नींद सोओ, कल मिलेंगे।",
  morning:"सुप्रभात {name}! आपका दिन अच्छा जाए।",
  jokes:["टीचर: होमवर्क क्यों नहीं किया? छात्र: सर, बिजली चली गई थी। टीचर: तो मोमबत्ती जलाकर कर लेते। छात्र: माचिस पूजा घर में है सर!",
    "डॉक्टर: आपको आराम चाहिए। मरीज़: तो बिल कौन देगा डॉक्टर? डॉक्टर: उसके लिए आपका परिवार आराम कर ले!",
    "माँ: फ़ोन रखकर पढ़ो। मैं: माँ, फ़ोन पर ही पढ़ रहा हूँ। माँ: तो परीक्षा भी फ़ोन पर लिख लो!"],
  quotes:["छोटा कदम हो, रोज़ लो। वही बड़ा बदलाव है।","जब हार मानने का मन करे, याद रखो कि शुरू करना ही जीत थी।","दूसरों की गति मत देखो, अपना रास्ता खुद बनाओ।"],
  songs:["ला ला ला, आपके लिए एक छोटा गाना, {name}...","चंदा मामा दूर के, पुए पकाए बूर के..."],
  stories:["एक छोटे गाँव में एक कोयल थी। वह रोज़ सुबह गाती थी। एक दिन बारिश आई और सारे पंछी छिप गए, लेकिन कोयल पेड़ के नीचे से गाती रही। बारिश रुकी तो पूरा गाँव उसका गाना सुन रहा था। साहस ही सबसे अच्छा गाना है।"],
  movies:["प्रेमम — स्कूल, कॉलेज और प्यार की फील-गुड मलयालम फ़िल्म।","बैंगलोर डेज़ — कज़िन, दोस्ती और बैंगलोर की मस्ती।","मंजुम्मेल बॉयज़ — दोस्ती और सर्वाइवल, थिएटर में देखने लायक फ़िल्म।"],
  moviePrefix:"एक अच्छी मलयालम फ़िल्म: ",
  fallback:"यह अच्छी बात है {name}। ऑनलाइन Gemini जोड़ने पर मैं बेहतर जवाब दूँगी। अभी चुटकुला, गाना, कहानी, मौसम या कैलकुलेटर पूछकर देखिए।" },
ta: { hi:"ஹாய் {name}! எப்படி இருக்கிறீர்கள்? என்னிடம் ஏதாவது சொல்லுங்கள்.", how:"நான் நலமாக இருக்கிறேன். நீங்கள் நலமா?",
  name:"என் பெயர் நீலு. நான் உங்கள் தமிழ் உதவியாளர் நண்பர்.",
  creator:"என்னை ஆபித் உருவாக்கினார். ஆபித் தான் என் உருவாக்கியவர், எப்போதும்.",
  thanks:"வரவேற்கிறேன் {name}. வேறு ஏதாவது வேண்டுமானால் சொல்லுங்கள்.",
  bored:"சலிப்பாக இருக்கிறதா? ஆஃப்லைன் பயன்முறையில் ஒரு விளையாட்டு விளையாடலாம், அல்லது ஜோக் சொல்கிறேன்.",
  tired:"சோர்வாக இருக்கிறதா? சிறிது தண்ணீர் குடித்து ஓய்வெடுங்கள். நான் இங்கே இருக்கிறேன்.",
  night:"இரவு வணக்கம் {name}. நல்ல தூக்கம், நாளை பார்க்கலாம்.",
  morning:"காலை வணக்கம் {name}! இன்றைய நாள் நன்றாக அமையட்டும்.",
  jokes:["ஆசிரியர்: வீட்டுப்பாடம் ஏன் செய்யவில்லை? மாணவன்: சார், மின்சாரம் போய்விட்டது. ஆசிரியர்: மெழுகுவர்த்தி ஏற்றிச் செய்திருக்கலாமே? மாணவன்: தீப்பெட்டி பூஜை அறையில் உள்ளது சார்!",
    "மருத்துவர்: உங்களுக்கு ஓய்வு தேவை. நோயாளி: அப்போது பில் யார் கட்டுவார் மருத்துவரே? மருத்துவர்: அதற்கு உங்கள் குடும்பம் ஓய்வெடுக்கட்டும்!",
    "அம்மா: போனை வைத்துவிட்டுப் படி. நான்: அம்மா, போனில்தான் படிக்கிறேன். அம்மா: அப்போது தேர்வையும் போனிலேயே எழுதிவிடு!"],
  quotes:["சிறிய அடியாக இருந்தாலும் தினமும் எடுங்கள். அதுதான் பெரிய மாற்றம்.","தோற்றுவிட்டதாகத் தோன்றும்போது நினைவில் கொள்ளுங்கள், தொடங்கியதே வெற்றி.","மற்றவர்களின் வேகத்தைப் பார்க்காதீர்கள், உங்கள் வழியை நீங்களே உருவாக்குங்கள்."],
  songs:["லா லா லா, உங்களுக்காக ஒரு சிறு பாட்டு, {name}...","நிலா நிலா ஓடி வா, நில்லாமல் ஓடி வா..."],
  stories:["ஒரு சிறிய கிராமத்தில் ஒரு குயில் இருந்தது. அது தினமும் காலையில் பாடும். ஒரு நாள் மழை வந்தபோது எல்லாப் பறவைகளும் ஒளிந்தன, ஆனால் குயில் மரத்தடியில் நின்று பாடியது. மழை நின்றதும் கிராமம் முழுவதும் அந்தப் பாட்டைக் கேட்டுக்கொண்டிருந்தது. தைரியமே சிறந்த பாட்டு."],
  movies:["பிரேமம் — பள்ளி, கல்லூரி, காதல் எல்லாம் சேர்ந்த ஃபீல்-குட் மலையாளப் படம்.","பெங்களூர் டேய்ஸ் — உறவினர்கள், நட்பு, பெங்களூர் வாழ்க்கை, சூப்பர் வேடிக்கை.","மஞ்சும்மல் பாய்ஸ் — நட்பும் உயிர்பிழைப்பும், திரையரங்கில் பார்க்க வேண்டிய படம்."],
  moviePrefix:"ஒரு நல்ல மலையாளப் படம்: ",
  fallback:"அது நல்ல விஷயம் {name}. ஆன்லைன் Gemini இணைத்தால் இதற்கு இன்னும் நல்ல பதில் தருவேன். இப்போது ஜோக், பாட்டு, கதை, வானிலை, கால்குலேட்டர் கேட்டுப் பாருங்கள்." },
};
const brain = () => {
  const b = BRAIN[lang()] || BRAIN.manglish, out = {};
  for (const [k, v] of Object.entries(b))
    out[k] = Array.isArray(v) ? v.map(fillName) : fillName(v);
  return out;
};

const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast(t("storageFull")); } };

let toastTimer;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.remove("hidden");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add("hidden"), 3200);
}
function esc(s) { return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

/* ---------- click sound + music (Web Audio) ---------- */
let audioCtx = null, musicTimer = null, musicGain = null, currentTrack = -1;
function ctx() { if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)(); return audioCtx; }
function clickSound() {
  if (!S.settings.click) return;
  try { const c = ctx(), o = c.createOscillator(), g = c.createGain();
    o.frequency.value = 660; g.gain.setValueAtTime(0.05, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.08);
    o.connect(g).connect(c.destination); o.start(); o.stop(c.currentTime + 0.09); } catch {}
}
document.addEventListener("click", (e) => { if (e.target.closest("button")) clickSound(); });
const TRACKS = [
  { name: "Dreamy", notes: [523, 587, 659, 784, 659, 587], gap: 620, type: "sine" },
  { name: "Cute Pop", notes: [659, 784, 880, 784, 659, 587, 523], gap: 340, type: "triangle" },
  { name: "Lo-fi", notes: [392, 440, 523, 440, 349, 392], gap: 760, type: "sine" },
];
function playMusic(i) {
  stopMusic(); currentTrack = i;
  const c = ctx(); musicGain = c.createGain();
  musicGain.gain.value = S.settings.musicVol / 100 * 0.16; musicGain.connect(c.destination);
  let n = 0; const tr = TRACKS[i];
  const step = () => { const o = c.createOscillator();
    o.type = tr.type; o.frequency.value = tr.notes[n++ % tr.notes.length];
    o.connect(musicGain); o.start(); o.stop(c.currentTime + tr.gap / 1000 * 0.92); };
  step(); musicTimer = setInterval(step, tr.gap);
  toast(t("musicPlaying", { name: tr.name }));
}
function stopMusic() { if (musicTimer) clearInterval(musicTimer); musicTimer = null; currentTrack = -1; }

/* ---------- voice: clean female Malayalam TTS, no emoji reading ---------- */
const ML = { hai:"ഹായ്", hello:"ഹലോ", njan:"ഞാൻ", aanu:"ആണ്", aabith:"ആബിത്", zella:"നീലു", entha:"എന്താ",
  sukham:"സുഖം", ninakku:"നിനക്ക്", enikku:"എനിക്ക്", parayu:"പറയൂ", parayam:"പറയാം", nanni:"നന്ദി",
  vellam:"വെള്ളം", food:"ഭക്ഷണം", kazhichu:"കഴിച്ചു", urangam:"ഉറങ്ങാം", kalikkam:"കളിക്കാം",
  snehathode:"സ്നേഹത്തോടെ", nale:"നാളെ", kaanam:"കാണാം", innu:"ഇന്ന്", ippo:"ഇപ്പോൾ", ippol:"ഇപ്പോൾ",
  kurachu:"കുറച്ച്", nalla:"നല്ല", valare:"വളരെ", ishtam:"ഇഷ്ടം", peru:"പേര്", ente:"എന്റെ",
  ninte:"നിന്റെ", athu:"അത്", ithu:"ഇത്", alla:"അല്ല", undu:"ഉണ്ട്", illa:"ഇല്ല", venam:"വേണം",
  cheyyam:"ചെയ്യാം", cheyyu:"ചെയ്യൂ", thurakku:"തുറക്കൂ", pokam:"പോകാം", varu:"വരൂ", kelkku:"കേൾക്കൂ",
  vishesham:"വിശേഷം", ennodu:"എന്നോട്", enthenkilum:"എന്തെങ്കിലും", sheri:"ശരി", sheriyaanu:"ശരിയാണ്",
  welcome:"സ്വാഗതം", back:"തിരികെ", good:"ഗുഡ്", morning:"മോർണിംഗ്", afternoon:"ആഫ്റ്റർനൂൺ",
  evening:"ഈവനിംഗ്", night:"നൈറ്റ്", suprabhatham:"സുപ്രഭാതം", shubharathri:"ശുഭരാത്രി",
  urakkam:"ഉറക്കം", divasam:"ദിവസം", innathe:"ഇന്നത്തെ", nannayi:"നന്നായി", pokatte:"പോകട്ടെ",
  kshenam:"ക്ഷീണം", aano:"ആണോ", rest:"വിശ്രമം", edukku:"എടുക്കൂ", ivide:"ഇവിടെ",
  bored:"ബോറടിക്കുന്നു", game:"ഗെയിം", joke:"തമാശ", song:"പാട്ട്", paattu:"പാട്ട്", katha:"കഥ",
  movie:"സിനിമ", cinema:"സിനിമ", motivation:"പ്രചോദനം", dhairyam:"ധൈര്യം", creator:"സ്രഷ്ടാവ്",
  undakkiyathu:"ഉണ്ടാക്കിയത്", eppozhum:"എപ്പോഴും", friend:"സുഹൃത്ത്", malayali:"മലയാളി",
  profile:"പ്രൊഫൈൽ", save:"സേവ്", cheythu:"ചെയ്തു", place:"സ്ഥലം", age:"വയസ്സ്", hobby:"ഹോബി",
  football:"ഫുട്ബോൾ", kochi:"കൊച്ചി", thrissur:"തൃശ്ശൂർ", kozhikode:"കോഴിക്കോട്", calicut:"കോഴിക്കോട്",
  kerala:"കേരളം", india:"ഇന്ത്യ", veedu:"വീട്", amma:"അമ്മ", achan:"അച്ഛൻ", appan:"അപ്പൻ",
  makan:"മകൻ", kutty:"കുട്ടി", penkutti:"പെൺകുട്ടി", gramam:"ഗ്രാമം", mazha:"മഴ", kadal:"കടൽ",
  maram:"മരം", poovu:"പൂവ്", ila:"ഇല", vithu:"വിത്ത്", sneham:"സ്നേഹം", snehathode:"സ്നേഹത്തോടെ",
  kaathirippu:"കാത്തിരിപ്പ്", valarcha:"വളർച്ച", rahasyam:"രഹസ്യം", daya:"ദയ", sampathu:"സമ്പത്ത്",
  paadum:"പാടും", paadi:"പാടി", daily:"ദിവസവും", ravile:"രാവിലെ", vaikittu:"വൈകിട്ട്",
  samayam:"സമയം", ethra:"എത്ര", aaraanu:"ആരാണ്", enthaanu:"എന്താണ്", engane:"എങ്ങനെ",
  evide:"എവിടെ", eppo:"എപ്പോൾ", enthinu:"എന്തിന്", aaru:"ആര്", ethu:"ഏത്",
  njanum:"ഞാനും", neeyum:"നീയും", nammal:"നമ്മൾ", ningal:"നിങ്ങൾ", avan:"അവൻ", aval:"അവൾ",
  avar:"അവർ", ithokke:"ഇതൊക്കെ", athokke:"അതൊക്കെ", ellam:"എല്ലാം", ellaam:"എല്ലാം",
  onnum:"ഒന്നും", kurach:"കുറച്ച്", kooduthal:"കൂടുതൽ", cheriya:"ചെറിയ", valiya:"വലിയ",
  puthiya:"പുതിയ", pazhaya:"പഴയ", nallathu:"നല്ലത്", mosham:"മോശം", super:"സൂപ്പർ",
  jayichu:"ജയിച്ചു", thottu:"തോറ്റു", kalichu:"കളിച്ചു", kandu:"കണ്ടു", kettu:"കേട്ടു",
  poyi:"പോയി", vannu:"വന്നു", vannittundu:"വന്നിട്ടുണ്ട്", pokunnu:"പോകുന്നു", varunnu:"വരുന്നു",
  cheyyunnu:"ചെയ്യുന്നു", parayunnu:"പറയുന്നു", kelkkunnu:"കേൾക്കുന്നു", nokkunnu:"നോക്കുന്നു",
  aayi:"ആയി", aakum:"ആകും", aakkam:"ആക്കാം", aakki:"ആക്കി", aayirunnu:"ആയിരുന്നു",
  venamenkil:"വേണമെങ്കിൽ", pattum:"പറ്റും", pattilla:"പറ്റില്ല", ariyam:"അറിയാം", ariyilla:"അറിയില്ല",
  orthu:"ഓർത്തു", orkkuka:"ഓർക്കുക", marannu:"മറന്നു", padichu:"പഠിച്ചു", padikkam:"പഠിക്കാം",
  thudangi:"തുടങ്ങി", thudangam:"തുടങ്ങാം", nirthi:"നിർത്തി", nirthu:"നിർത്തൂ", mathi:"മതി",
  veendum:"വീണ്ടും", pinne:"പിന്നെ", aadyam:"ആദ്യം", avasanam:"അവസാനം", ippozhum:"ഇപ്പോഴും",
  appol:"അപ്പോൾ", enkil:"എങ്കിൽ", pakshe:"പക്ഷേ", athukondu:"അതുകൊണ്ട്", kaaranam:"കാരണം",
  vayar:"വയർ", niranju:"നിറഞ്ഞു", vishakkunnu:"വിശക്കുന്നു", kudichu:"കുടിച്ചു", fresh:"ഫ്രഷ്",
  energy:"ഊർജ്ജം", clean:"വൃത്തി", kulichu:"കുളിച്ചു", happy:"സന്തോഷം", manassu:"മനസ്സ്",
  manassil:"മനസ്സിൽ", kannu:"കണ്ണ്", kannil:"കണ്ണിൽ", mukham:"മുഖം", shabdam:"ശബ്ദം",
  thiricharinju:"തിരിച്ചറിഞ്ഞു", register:"രജിസ്റ്റർ", verify:"വെരിഫൈ", security:"സുരക്ഷ",
  settings:"സെറ്റിംഗ്സ്", music:"സംഗീതം", play:"പ്ലേ", pause:"പോസ്", stop:"സ്റ്റോപ്പ്",
  open:"തുറക്കൂ", close:"അടയ്ക്കൂ", search:"തിരയൂ", youtube:"യൂട്യൂബ്", google:"ഗൂഗിൾ",
  instagram:"ഇൻസ്റ്റാഗ്രാം", whatsapp:"വാട്സ്ആപ്പ്", email:"ഇമെയിൽ", inbox:"ഇൻബോക്സ്",
  draft:"ഡ്രാഫ്റ്റ്", send:"അയക്കൂ", ayachu:"അയച്ചു", reminder:"ഓർമ്മപ്പെടുത്തൽ",
  weather:"കാലാവസ്ഥ", degree:"ഡിഗ്രി", rain:"മഴ", cloudy:"മേഘാവൃതം", clear:"തെളിഞ്ഞ",
  light:"ലൈറ്റ്", fan:"ഫാൻ", on:"ഓൺ", off:"ഓഫ്", level:"ലെവൽ", mission:"മിഷൻ",
  complete:"പൂർത്തിയായി", claim:"ക്ലെയിം", skin:"സ്കിൻ", unlocked:"അൺലോക്ക് ആയി",
  photo:"ഫോട്ടോ", camera:"ക്യാമറ", gallery:"ഗാലറി", file:"ഫയൽ", wallpaper:"വാൾപേപ്പർ",
  chat:"ചാറ്റ്", message:"സന്ദേശം", voice:"ശബ്ദം", call:"കോൾ", video:"വീഡിയോ",
  peru:"പേര്", phone:"ഫോൺ", number:"നമ്പർ", digit:"അക്കം", error:"പിശക്",
  connection:"കണക്ഷൻ", online:"ഓൺലൈൻ", offline:"ഓഫ്‌ലൈൻ", server:"സെർവർ",
  try:"ശ്രമിക്കൂ", veendum:"വീണ്ടും", nokku:"നോക്കൂ", nokki:"നോക്കി", kandilla:"കണ്ടില്ല",
  kittiyilla:"കിട്ടിയില്ല", kitti:"കിട്ടി", tharam:"തരാം", tharu:"തരൂ", kodukku:"കൊടുക്കൂ",
  edukkam:"എടുക്കാം", pokaam:"പോകാം", varaam:"വരാം", irikku:"ഇരിക്കൂ", nilkku:"നിൽക്കൂ",
  samsaarikkuka:"സംസാരിക്കൂ", samsaarikkam:"സംസാരിക്കാം", samsaarikkunnu:"സംസാരിക്കുന്നു",
  kelkkam:"കേൾക്കാം", paadam:"പാടാം", ezhutham:"എഴുതാം", vaayikkam:"വായിക്കാം",
  manassilaayi:"മനസ്സിലായി", manassilaayilla:"മനസ്സിലായില്ല", ishtamaayi:"ഇഷ്ടമായി",
  valuthakku:"വലുതാക്കൂ", cheruthakku:"ചെറുതാക്കൂ", thudangiyathu:"തുടങ്ങിയത്",
  vijayam:"വിജയം", strength:"ശക്തി", confidence:"ആത്മവിശ്വാസം", dream:"സ്വപ്നം",
  support:"പിന്തുണ", prayathnam:"പ്രയത്നം", kashtam:"കഷ്ടം", slow:"പതുക്കെ",
  munnottu:"മുന്നോട്ട്", pinnottu:"പിന്നോട്ട്", mukalil:"മുകളിൽ", thazhe:"താഴെ",
  akathu:"അകത്ത്", purathu:"പുറത്ത്", aduthu:"അടുത്ത്", dooram:"ദൂരം",
  teacher:"ടീച്ചർ", student:"വിദ്യാർത്ഥി", doctor:"ഡോക്ടർ", patient:"രോഗി",
  school:"സ്കൂൾ", college:"കോളേജ്", exam:"പരീക്ഷ", homework:"ഹോംവർക്ക്",
  result:"ഫലം", pass:"പാസ്", party:"പാർട്ടി", bus:"ബസ്", ticket:"ടിക്കറ്റ്",
  seat:"സീറ്റ്", yathra:"യാത്ര", dress:"വസ്ത്രം", quality:"ഗുണനിലവാരം",
  size:"വലുപ്പം", gym:"ജിം", weight:"ഭാരം", password:"പാസ്‌വേഡ്",
  comments:"കമന്റുകൾ", followers:"ഫോളോവേഴ്സ്", account:"അക്കൗണ്ട്",
  cinema:"സിനിമ", edit:"എഡിറ്റ്", edits:"എഡിറ്റുകൾ", love:"സ്നേഹം",
  family:"കുടുംബം", emotion:"വികാരം", friendship:"സൗഹൃദം", comedy:"കോമഡി",
  theatre:"തിയേറ്റർ", survival:"അതിജീവനം", feel:"ഫീൽ",
};
/* English words inside Manglish replies: Malayalam-script phonetic spellings
   so the ml voice pronounces them as English (water = വാട്ടർ, NOT വെതർ/weather).
   Checked BEFORE the ML dictionary and syllable transliteration, whole-word,
   case-insensitive. Manglish words still go through ML / transliteration. */
const EN_TTS = {
  water:"വാട്ടർ", weather:"വെതർ", food:"ഫുഡ്", sleep:"സ്ലീപ്പ്", play:"പ്ലേ",
  chat:"ചാറ്റ്", voice:"വോയ്സ്", setting:"സെറ്റിംഗ്", settings:"സെറ്റിംഗ്സ്", online:"ഓൺലൈൻ",
  offline:"ഓഫ്‌ലൈൻ", game:"ഗെയിം", games:"ഗെയിംസ്", level:"ലെവൽ", levels:"ലെവൽസ്",
  claim:"ക്ലെയിം", mission:"മിഷൻ", missions:"മിഷൻസ്", reminder:"റിമൈൻഡർ", reminders:"റിമൈൻഡേഴ്സ്",
  alarm:"അലാറം", wake:"വേക്ക്", wakeup:"വേക്കപ്പ്", up:"അപ്പ്", phone:"ഫോൺ",
  camera:"ക്യാമറ", photo:"ഫോട്ടോ", photos:"ഫോട്ടോസ്", video:"വീഡിയോ", videos:"വീഡിയോസ്",
  call:"കോൾ", calls:"കോൾസ്", music:"മ്യൂസിക്", song:"സോങ്", songs:"സോങ്സ്",
  joke:"ജോക്ക്", jokes:"ജോക്സ്", story:"സ്റ്റോറി", stories:"സ്റ്റോറീസ്", movie:"മൂവി",
  movies:"മൂവീസ്", calculator:"കാൽക്കുലേറ്റർ", email:"ഇമെയിൽ", emails:"ഇമെയിൽസ്", draft:"ഡ്രാഫ്റ്റ്",
  drafts:"ഡ്രാഫ്റ്റ്സ്", send:"സെൻഡ്", download:"ഡൗൺലോഡ്", install:"ഇൻസ്റ്റാൾ", update:"അപ്ഡേറ്റ്",
  updates:"അപ്ഡേറ്റ്സ്", backup:"ബാക്കപ്പ്", restore:"റിസ്റ്റോർ", language:"ലാംഗ്വേജ്", languages:"ലാംഗ്വേജസ്",
  english:"ഇംഗ്ലീഷ്", hindi:"ഹിന്ദി", tamil:"തമിഴ്", malayalam:"മലയാളം", manglish:"മംഗ്ലീഷ്",
  happy:"ഹാപ്പി", hungry:"ഹംഗ്രി", hunger:"ഹംഗർ", energy:"എനർജി", clean:"ക്ലീൻ",
  bath:"ബാത്ത്", talk:"ടോക്ക്", friend:"ഫ്രണ്ട്", friends:"ഫ്രണ്ട്സ്", smart:"സ്മാർട്ട്",
  max:"മാക്സ്", star:"സ്റ്റാർ", crown:"ക്രൗൺ", skin:"സ്കിൻ", skins:"സ്കിൻസ്",
  profile:"പ്രൊഫൈൽ", name:"നെയിം", place:"പ്ലേസ്", age:"ഏജ്", hobby:"ഹോബി",
  hobbies:"ഹോബീസ്", care:"കെയർ", happiness:"ഹാപ്പിനെസ്", cleanliness:"ക്ലീൻലിനെസ്", good:"ഗുഡ്",
  morning:"മോർണിംഗ്", afternoon:"ആഫ്റ്റർനൂൺ", evening:"ഈവനിംഗ്", night:"നൈറ്റ്", welcome:"വെൽക്കം",
  back:"ബാക്ക്", hai:"ഹായ്", hi:"ഹായ്", hello:"ഹലോ", bye:"ബൈ",
  thank:"താങ്ക്", thanks:"താങ്ക്സ്", please:"പ്ലീസ്", sorry:"സോറി", ok:"ഓക്കേ",
  okay:"ഓക്കേ", yes:"യെസ്", no:"നോ", stop:"സ്റ്റോപ്പ്", start:"സ്റ്റാർട്ട്",
  open:"ഓപ്പൺ", close:"ക്ലോസ്", search:"സെർച്ച്", the:"ദ", is:"ഇസ്",
  are:"ആർ", and:"ആൻഡ്", or:"ഓർ", to:"ടു", for:"ഫോർ",
  with:"വിത്ത്", this:"ദിസ്", that:"ദാറ്റ്", what:"വാട്ട്", how:"ഹൗ",
  who:"ഹൂ", when:"വെൻ", where:"വെയർ", why:"വൈ", can:"കാൻ",
  will:"വിൽ", want:"വാണ്ട്", need:"നീഡ്", very:"വെരി", much:"മച്ച്",
  you:"യൂ", your:"യുവർ", me:"മീ", my:"മൈ", i:"ഐ",
  dont:"ഡോണ്ട്", cant:"കാന്റ്", wont:"വോണ്ട്", isnt:"ഇസന്റ്", plus:"പ്ലസ്",
  equals:"ഈക്വൽസ്", check:"ചെക്ക്", normal:"നോർമൽ", live:"ലൈവ്", youtube:"യൂട്യൂബ്",
  whatsapp:"വാട്സ്ആപ്പ്", instagram:"ഇൻസ്റ്റാഗ്രാം", google:"ഗൂഗിൾ", gmail:"ജിമെയിൽ", spotify:"സ്പോട്ടിഫൈ",
  maps:"മാപ്സ്", map:"മാപ്പ്", github:"ഗിറ്റ്ഹബ്", gemini:"ജെമിനി", zella:"നീലു",
  aabith:"ആബിത്", akhil:"അഖിൽ", ai:"എഐ", cv:"സിവി", pdf:"പിഡിഎഫ്",
  ats:"എടിഎസ്", xp:"എക്സ്പി", template:"ടെംപ്ലേറ്റ്", templates:"ടെംപ്ലേറ്റ്സ്", feedback:"ഫീഡ്ബാക്ക്",
  rating:"റേറ്റിംഗ്", ratings:"റേറ്റിംഗ്സ്", floating:"ഫ്ലോട്ടിംഗ്", avatar:"അവതാർ", screen:"സ്ക്രീൻ",
  share:"ഷെയർ", fingerprint:"ഫിംഗർപ്രിന്റ്", lock:"ലോക്ക്", security:"സെക്യൂരിറ്റി", stranger:"സ്ട്രേഞ്ചർ",
  register:"രജിസ്റ്റർ", verify:"വെരിഫൈ", tutorial:"ട്യൂട്ടോറിയൽ", font:"ഫോണ്ട്", size:"സൈസ്",
  graphics:"ഗ്രാഫിക്സ്", graphic:"ഗ്രാഫിക്", low:"ലോ", medium:"മീഡിയം", high:"ഹൈ",
  dark:"ഡാർക്ക്", light:"ലൈറ്റ്", wallpaper:"വാൾപേപ്പർ", colour:"കളർ", color:"കളർ",
  colours:"കളേഴ്സ്", colors:"കളേഴ്സ്", pink:"പിങ്ക്", blue:"ബ്ലൂ", green:"ഗ്രീൻ",
  purple:"പർപ്പിൾ", volume:"വോള്യം", speed:"സ്പീഡ്", slow:"സ്ലോ", fast:"ഫാസ്റ്റ്",
  login:"ലോഗിൻ", logout:"ലോഗൗട്ട്", password:"പാസ്‌വേഡ്", account:"അക്കൗണ്ട്", button:"ബട്ടൺ",
  tap:"ടാപ്പ്", click:"ക്ലിക്ക്", menu:"മെനു", home:"ഹോം", device:"ഡിവൈസ്",
  tab:"ടാബ്", tabs:"ടാബ്സ്", sound:"സൗണ്ട്", sounds:"സൗണ്ട്സ്", maker:"മേക്കർ",
  control:"കൺട്രോൾ", controls:"കൺട്രോൾസ്", suggestion:"സജഷൻ", suggestions:"സജഷൻസ്", command:"കമാൻഡ്",
  commands:"കമാൻഡ്സ്", feature:"ഫീച്ചർ", features:"ഫീച്ചേഴ്സ്", comment:"കമന്റ്", comments:"കമന്റ്സ്",
  follower:"ഫോളോവർ", followers:"ഫോളോവേഴ്സ്", assistant:"അസിസ്റ്റന്റ്", re:"റീ", time:"ടൈം",
  date:"ഡേറ്റ്", today:"ടുഡേ", tomorrow:"ടുമോറോ", yesterday:"യെസ്റ്റർഡേ", minute:"മിനിറ്റ്",
  minutes:"മിനിറ്റ്സ്", hour:"അവർ", hours:"അവേഴ്സ്", second:"സെക്കൻഡ്", seconds:"സെക്കൻഡ്സ്",
  percent:"പെർസെന്റ്", point:"പോയിന്റ്", points:"പോയിന്റ്സ്", daily:"ഡെയ്ലി", weekly:"വീക്ലി",
  hint:"ഹിന്റ്", hints:"ഹിന്റ്സ്", guess:"ഗെസ്", number:"നമ്പർ", numbers:"നമ്പേഴ്സ്",
  reaction:"റിയാക്ഷൻ", memory:"മെമ്മറി", win:"വിൻ", lose:"ലൂസ്", score:"സ്കോർ",
  free:"ഫ്രീ", premium:"പ്രീമിയം", safe:"സേഫ്", family:"ഫാമിലി", creator:"ക്രിയേറ്റർ",
  follow:"ഫോളോ", credits:"ക്രെഡിറ്റ്സ്", credit:"ക്രെഡിറ്റ്", about:"എബൗട്ട്", info:"ഇൻഫോ",
  license:"ലൈസൻസ്", version:"വേർഷൻ", app:"ആപ്പ്", apps:"ആപ്സ്", website:"വെബ്സൈറ്റ്",
  mode:"മോഡ്", switch:"സ്വിച്ച്", connect:"കണക്ട്", connection:"കണക്ഷൻ", internet:"ഇന്റർനെറ്റ്",
  data:"ഡാറ്റ", clear:"ക്ലിയർ", delete:"ഡിലീറ്റ്", save:"സേവ്", edit:"എഡിറ്റ്",
  edits:"എഡിറ്റ്സ്", preview:"പ്രിവ്യൂ", upload:"അപ്‌ലോഡ്", gallery:"ഗാലറി", file:"ഫയൽ",
  files:"ഫയൽസ്", attach:"അറ്റാച്ച്", message:"മെസേജ്", messages:"മെസേജസ്", type:"ടൈപ്പ്",
  speak:"സ്പീക്ക്", listen:"ലിസൺ", hear:"ഹിയർ", read:"റീഡ്", write:"റൈറ്റ്",
  learn:"ലേൺ", teach:"ടീച്ച്", remember:"റിമെമ്പർ", forget:"ഫോർഗെറ്റ്", question:"ക്വസ്റ്റ്യൻ",
  questions:"ക്വസ്റ്റ്യൻസ്", answer:"ആൻസർ", answers:"ആൻസേഴ്സ്", help:"ഹെൽപ്പ്", problem:"പ്രോബ്ലം",
  error:"എറർ", success:"സക്സസ്", done:"ഡൺ", ready:"റെഡി", wait:"വെയിറ്റ്",
  try:"ട്രൈ", again:"എഗൈൻ", new:"ന്യൂ", old:"ഓൾഡ്", big:"ബിഗ്",
  small:"സ്മോൾ", hot:"ഹോട്ട്", cold:"കോൾഡ്", rain:"റെയിൻ", sunny:"സണ്ണി",
  cloudy:"ക്ലൗഡി", wind:"വിൻഡ്", degree:"ഡിഗ്രി", degrees:"ഡിഗ്രീസ്", city:"സിറ്റി",
  temperature:"ടെമ്പറേച്ചർ", fresh:"ഫ്രഷ്", rest:"റെസ്റ്റ്", worry:"വറി", playing:"പ്ലേയിംഗ്", chatting:"ചാറ്റിംഗ്",
  talking:"ടോക്കിംഗ്", sleeping:"സ്ലീപ്പിംഗ്", eating:"ഈറ്റിംഗ്", drinking:"ഡ്രിങ്കിംഗ്", listening:"ലിസണിംഗ്",
  speaking:"സ്പീക്കിംഗ്", reading:"റീഡിംഗ്", writing:"റൈറ്റിംഗ്", learning:"ലേണിംഗ്", waiting:"വെയിറ്റിംഗ്",
  loading:"ലോഡിംഗ്", connecting:"കണക്ടിംഗ്", downloading:"ഡൗൺലോഡിംഗ്", updating:"അപ്ഡേറ്റിംഗ്", installing:"ഇൻസ്റ്റാളിംഗ്",
  calling:"കോളിംഗ്", kochi:"കൊച്ചി", kozhikode:"കോഴിക്കോട്", calicut:"കോഴിക്കോട്", thrissur:"തൃശ്ശൂർ",
  thiruvananthapuram:"തിരുവനന്തപുരം", trivandrum:"ട്രിവാൻഡ്രം", kannur:"കണ്ണൂർ", palakkad:"പാലക്കാട്", malappuram:"മലപ്പുറം",
  alappuzha:"ആലപ്പുഴ", kottayam:"കോട്ടയം", kollam:"കൊല്ലം", wayanad:"വയനാട്", idukki:"ഇടുക്കി",
  kasaragod:"കാസർഗോഡ്", ernakulam:"എറണാകുളം", kerala:"കേരളം", india:"ഇന്ത്യ", bangalore:"ബാംഗ്ലൂർ",
  bengaluru:"ബെംഗളൂരു", chennai:"ചെന്നൈ", mumbai:"മുംബൈ", delhi:"ഡൽഹി", hyderabad:"ഹൈദരാബാദ്",
  dubai:"ദുബായ്",
};
const EN_PHRASES = [["level up", "ലെവൽ അപ്പ്"], ["memory game", "മെമ്മറി ഗെയിം"], ["wake up", "വേക്ക് അപ്പ്"]];
/* Manglish words the syllable transliterator gets wrong */
const ML_FIX = { vechu:"വെച്ച്", aakku:"ആക്കൂ", nallathaanu:"നല്ലതാണ്", nallathaayi:"നല്ലതായി",
  sheriyaayi:"ശരിയായി", okke:"ഒക്കെ", alle:"അല്ലേ", ille:"ഇല്ലേ", undo:"ഉണ്ടോ", venda:"വേണ്ട",
  venamo:"വേണമോ", pattumo:"പറ്റുമോ", ariyamo:"അറിയാമോ", cheyyan:"ചെയ്യാൻ", pokan:"പോകാൻ",
  varan:"വരാൻ", parayan:"പറയാൻ", kelkkan:"കേൾക്കാൻ", nokkan:"നോക്കാൻ", kaanan:"കാണാൻ",
  kalikkan:"കളിക്കാൻ", urangan:"ഉറങ്ങാൻ", kazhikkan:"കഴിക്കാൻ", kudikkan:"കുടിക്കാൻ",
  kulikkan:"കുളിക്കാൻ", edukkan:"എടുക്കാൻ", kodukkan:"കൊടുക്കാൻ", tharan:"തരാൻ",
  tharum:"തരും", aakam:"ആകും", thurakkam:"തുറക്കാം", amarthiyaal:"അമർത്തിയാൽ", pole:"പോലെ" };
/* Manglish suffixes after a hyphen: Settings-il, games-um, Neelu-vinu */
const ML_SUFFIX = { il:"ഇൽ", ile:"ഇലെ", ilum:"ഇലും", um:"ഉം", kku:"ക്ക്", kk:"ക്ക്",
  yodu:"യോട്", odu:"ഓട്", ye:"യെ", la:"ല", aayi:"ആയി", aanu:"ആണ്", vechu:"വെച്ച്", pole:"പോലെ" };
function ttsWord(bare) {
  if (EN_TTS[bare]) return EN_TTS[bare];
  if (ML_FIX[bare]) return ML_FIX[bare];
  if (ML[bare]) return ML[bare];
  /* plurals / verb forms of known English words: songs, boxes, playing, played */
  if (bare.endsWith("ies") && EN_TTS[bare.slice(0, -3) + "y"]) return EN_TTS[bare.slice(0, -3) + "y"] + "സ്";
  if (bare.endsWith("es") && EN_TTS[bare.slice(0, -2)]) return EN_TTS[bare.slice(0, -2)] + "സ്";
  if (bare.endsWith("s") && EN_TTS[bare.slice(0, -1)]) return EN_TTS[bare.slice(0, -1)] + "സ്";
  if (bare.endsWith("ing")) {
    const stem = EN_TTS[bare.slice(0, -3)] || EN_TTS[bare.slice(0, -3) + "e"];
    if (stem) return stem + "ഇംഗ്";
  }
  if (bare.endsWith("ed")) {
    const stem = EN_TTS[bare.slice(0, -2)] || EN_TTS[bare.slice(0, -1)];
    if (stem) return stem + "ഡ്";
  }
  return transliterateWord(bare);
}
function cleanForSpeech(text) {
  return String(text)
    .replace(/[\u{1F000}-\u{1FAFF}\u{2190}-\u{2BFF}\u{FE00}-\u{FE0F}\u{200D}\u{20D0}-\u{20FF}]/gu, " ")
    .replace(/[*_#>`~|•·\\/@$^]/g, " ")
    .replace(/https?:\/\/\S+/g, " link ")
    .replace(/\s+/g, " ").trim();
}
/* Manglish -> Malayalam script: dictionary first, then syllable transliteration
   so unknown Manglish words are still spoken as Malayalam, not English. */
const ML_CONS = { kh:"ഖ", gh:"ഘ", ng:"ങ", ch:"ച", jh:"ഝ", nj:"ഞ", th:"ത", dh:"ധ", ph:"ഫ", bh:"ഭ",
  sh:"ശ", zh:"ഴ", k:"ക", g:"ഗ", c:"ക", j:"ജ", t:"ത", d:"ദ", n:"ന", p:"പ", b:"ബ", m:"മ",
  y:"യ", r:"ര", l:"ല", v:"വ", w:"വ", s:"സ", h:"ഹ", f:"ഫ", z:"സ" };
const ML_VOW = { aa:"ാ", ee:"ീ", oo:"ൂ", ai:"ൈ", au:"ൗ", a:"", i:"ി", u:"ു", e:"െ", o:"ൊ" };
const ML_VOW_INIT = { aa:"ആ", ee:"ഈ", oo:"ഊ", ai:"ഐ", au:"ഔ", a:"അ", i:"ഇ", u:"ഉ", e:"എ", o:"ഒ" };
function transliterateWord(w) {
  if (!/^[a-z]+$/.test(w)) return w;
  let out = "", i = 0;
  const two = () => w.slice(i, i + 2);
  while (i < w.length) {
    const pair = two();
    if (ML_VOW[pair] !== undefined && pair.length === 2 && /aa|ee|oo|ai|au/.test(pair)) {
      out += out ? ML_VOW[pair] : ML_VOW_INIT[pair]; i += 2; continue;
    }
    if (ML_CONS[pair]) {
      const cons = ML_CONS[pair]; i += 2;
      const v2 = two();
      if (/aa|ee|oo|ai|au/.test(v2)) { out += cons + ML_VOW[v2]; i += 2; }
      else if (ML_VOW[w[i]] !== undefined && w[i]) { out += cons + ML_VOW[w[i]]; i += 1; }
      else out += cons + "്";
      continue;
    }
    const ch = w[i];
    if (ML_CONS[ch]) {
      const cons = ML_CONS[ch]; i += 1;
      const v2 = two();
      if (/aa|ee|oo|ai|au/.test(v2)) { out += cons + ML_VOW[v2]; i += 2; }
      else if (w[i] && ML_VOW[w[i]] !== undefined) { out += cons + ML_VOW[w[i]]; i += 1; }
      else out += cons + "്";
      continue;
    }
    if (ML_VOW[ch] !== undefined) { out += out ? ML_VOW[ch] : ML_VOW_INIT[ch]; i += 1; continue; }
    out += ch; i += 1;
  }
  return out.replace(/്$/, "്");
}
function manglishToMalayalam(text) {
  let s = String(text).replace(/%/g, " percent ").replace(/\+/g, " plus ")
    .replace(/=/g, " equals ").replace(/&/g, " and ");
  s = cleanForSpeech(s);
  for (const [phrase, ml] of EN_PHRASES)
    s = s.replace(new RegExp("\\b" + phrase.replace(/ /g, "\\s+") + "\\b", "gi"), ml);
  return s.split(" ").map((w) => {
    const m = w.match(/^([^A-Za-z]*)([A-Za-z][A-Za-z'-]*[A-Za-z]|[A-Za-z])([^A-Za-z]*)$/);
    if (!m) return w;
    /* hyphenated parts: English compounds (wake-up) get a space, Manglish
       suffixes (Settings-il, games-um) join onto the word */
    let out = "";
    m[2].split("-").filter(Boolean).forEach((part, i) => {
      const bare = part.toLowerCase().replace(/'/g, "");
      const suffix = i > 0 && ML_SUFFIX[bare];
      if (i === 0) out = ttsWord(bare);
      else if (!suffix) out += " " + ttsWord(bare);
      else {
        const dep = { "അ":"", "ആ":"ാ", "ഇ":"ി", "ഈ":"ീ", "ഉ":"ു", "ഊ":"ൂ", "എ":"െ", "ഒ":"ൊ", "ഐ":"ൈ", "ഔ":"ൗ" }[suffix[0]];
        if (dep !== undefined && out.endsWith("്")) out = out.slice(0, -1) + dep + suffix.slice(1);
        else if (dep !== undefined && out.endsWith("ം")) out = out.slice(0, -1) + "മ" + dep + suffix.slice(1);
        else out += suffix;
      }
    });
    return m[1] + out + m[3];
  }).join(" ");
}
function langVoices() {
  if (!("speechSynthesis" in window)) return [];
  const prefix = LANG_META[lang()].tts.split("-")[0];
  const female = /sobhana|heera|kalpana|priya|swara|veena|lekha|female|woman|zira|samantha|google.*(malayalam|hindi|tamil|english)|microsoft.*(heera|kalpana|swara)/i;
  const male = /\bmale\b|david|ravi|arjun|george|mohan|valluvar|hemant/i;
  return speechSynthesis.getVoices()
    .filter((v) => v.lang && v.lang.toLowerCase().startsWith(prefix))
    .sort((a, b) => ((female.test(b.name) ? 1 : 0) - (female.test(a.name) ? 1 : 0)) ||
                    ((male.test(a.name) ? 1 : 0) - (male.test(b.name) ? 1 : 0)));
}
function malayalamVoices() { return langVoices(); }
function pickVoice() {
  const vs = langVoices();
  if (!vs.length) return null;
  const idx = { auto: 0, soft: 0, bright: 1, calm: 2 }[S.settings.voice] || 0;
  return vs[Math.min(idx, vs.length - 1)];
}
let voiceWarned = false;
function updateVoiceWarning() {
  const meta = LANG_META[lang()];
  const has = langVoices().length > 0;
  const msg = t("voiceMissing", { voice: meta.voiceName, code: meta.tts });
  ["#voiceWarning", "#setVoiceWarning", "#langVoiceWarning"].forEach((id) => {
    const el = $(id); if (el) { el.textContent = has ? "" : msg; el.classList.toggle("hidden", has); }
  });
  const vn = $("#voiceName");
  if (vn) { const v = pickVoice(); vn.textContent = v ? t("voiceLabel", { name: v.name, voice: meta.voiceName }) : t("voiceNone", { voice: meta.voiceName }); }
  return has;
}
if ("speechSynthesis" in window) speechSynthesis.onvoiceschanged = updateVoiceWarning;
let speaking = false;
let speakGen140=0;
function stopSpeaking140(){ speakGen140++; speaking=false; try{speechSynthesis.cancel();}catch(e){} setVoiceUI(""); }
window.stopSpeaking140=stopSpeaking140;
function shortForSpeech140(text){ const t=String(text||"").trim(); const parts=t.match(/[^.!?]+[.!?]+/g)||[t]; let out=parts.slice(0,2).join(" ").trim(); if(out.length>220) out=out.slice(0,220).trim(); return out||t.slice(0,220); }
function speak(text, onDone, force) {
  const gen=++speakGen140;
  const shortText=shortForSpeech140(text);
  const clean = lang() === "manglish" ? manglishToMalayalam(shortText) : cleanForSpeech(shortText);
  if ((!force && !S.settings.voiceOn) || !clean || !("speechSynthesis" in window)) { onDone && onDone(); return; }
  if (!updateVoiceWarning()) {
    if (!voiceWarned) { voiceWarned = true; toast(t("voiceNone", { voice: LANG_META[lang()].voiceName })); }
    /* still try device default voice instead of staying silent */
  }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(clean);
  const v = pickVoice(); u.voice = v; u.lang = (v && v.lang) || LANG_META[lang()].tts;
  const presets = { auto: 1.1, soft: 1.0, bright: 1.25, calm: 0.95 };
  u.pitch = presets[S.settings.voice] || 1.1;
  u.rate = Number(S.settings.speed) || 1;
  speaking = true; setVoiceUI(t("speaking"));
  let done = false;
  u.onend = u.onerror = () => { if (done || gen!==speakGen140) return; done = true; speaking = false; setVoiceUI(""); onDone && onDone(); }; setTimeout(()=>{if(!done&&gen===speakGen140){done=true;speaking=false;setVoiceUI("");try{speechSynthesis.cancel();}catch(e){} onDone&&onDone();}},20000);
  speechSynthesis.speak(u);
}
let geminiLabel = "Online";
function setVoiceUI(status) {
  const vs = $("#voiceStatus"), cs = $("#chatStatus"), w = $("#wave");
  if (status) { if (vs) vs.textContent = status; if (cs) cs.textContent = "● " + status; w && w.classList.add("on"); }
  else { if (vs) vs.textContent = t("micHint"); if (cs) cs.textContent = "● " + geminiLabel; w && w.classList.remove("on"); }
}

/* ---------- XP / levels (hard rules) ---------- */
function levelOf(xp = S.xp) { let cur = LEVELS[0]; for (const l of LEVELS) if (xp >= l.xp) cur = l; return cur; }
function addXP(amount, category) {
  if (S.xpDay.date !== effToday()) S.xpDay = { date: effToday(), chat: 0, care: 0, game: 0, msgs: [] };
  if (S.daily.date !== effToday()) S.daily = { date: effToday(), counts: { food: 0, water: 0, play: 0, talk: 0 }, claimed: [] };
  const caps = { chat: 10, care: 30, game: 45 };
  if (category && caps[category] !== undefined) {
    if (S.xpDay[category] >= caps[category]) return 0;
    amount = Math.min(amount, caps[category] - S.xpDay[category]);
    S.xpDay[category] += amount;
  }
  const before = levelOf().lv;
  S.xp += amount; save(); renderXP();
  if (levelOf().lv > before) levelUpPopup();
  else if (amount > 0) toast("+" + amount + " XP");
  return amount;
}
function renderXP() {
  const l = levelOf(), next = LEVELS.find((x) => x.xp > S.xp);
  const pct = next ? Math.round((S.xp - l.xp) / (next.xp - l.xp) * 100) : 100;
  $("#levelBadge").textContent = "Lv." + l.lv;
  $("#xpFill").style.width = pct + "%";
  $("#xpText").textContent = S.xp + " XP · Lv." + l.lv + " " + pct + "%" +
    (next ? " · next Lv." + next.lv + " at " + next.xp + " XP" : " · MAX");
  $("#homeLevel").textContent = "Lv." + l.lv + " " + l.name;
  $("#homeXpFill").style.width = pct + "%";
  $("#homeTasks").textContent = t("tasksDoneN", { n: S.tasksDone });
  $("#offlineXp").textContent = S.xp + " XP · Lv." + l.lv;
  $("#statXp").textContent = S.xp; $("#statLevel").textContent = l.lv;
  $("#statTasks").textContent = S.tasksDone; $("#statGames").textContent = S.gamesWon;
  $("#careLevel").textContent = "Lv." + l.lv + " " + l.name + " · " + S.xp + " XP";
  $("#mpLevel").textContent = "Level " + l.lv + " " + l.name + " · " + S.xp + " XP";
}
function levelUpPopupBase110() {
  const l = levelOf();
  const skin = SKINS.find((s) => s.xp === l.xp);
  openModal(t("levelUpTitle"), `<div style="text-align:center">
    <img class="avatar-lg skin-avatar" src="${avatarSrc()}">
    <h3>Lv.${l.lv} ${l.name}</h3>
    <p>${skin ? t("newAvatar", { name: skin.name }) : t("zellaGrew")}</p>
    <button class="btn primary" onclick="closeModal()">${t("super")}</button></div>`);
  speak(t("levelUpTitle") + " " + l.lv + ". " + t("missionDone"));
  renderSkins();
}

/* ---------- modal ---------- */
function openModal(title, html) {
  $("#modalTitle").textContent = title; $("#modalBody").innerHTML = html;
  $("#modal").classList.remove("hidden");
}
function closeModal() { $("#modal").classList.add("hidden"); stopCamera(); }
window.closeModal = closeModal;
$("#modalClose").onclick = closeModal;
$("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });
function confirmModal(title, text, yesLabel, onYes) {
  openModal(title, `<p>${esc(text)}</p><div class="row">
    <button class="btn primary" id="cmYes">${esc(yesLabel)}</button>
    <button class="btn soft" onclick="closeModal()">${t("no")}</button></div>`);
  $("#cmYes").onclick = () => { closeModal(); onYes(); };
}

/* ---------- navigation ---------- */
let currentScreen = "login";
function showBase110(name) {
  currentScreen = name;
  document.body.classList.toggle("chat-open", name === "chat");
  document.body.classList.toggle("profile-open", name === "profile");
  ["login", "home", "offline", "chat", "voice", "image", "profile"].forEach((s) =>
    $("#screen-" + s).classList.toggle("hidden", s !== name));
  const inApp = name !== "login";
  $("#topbar").classList.toggle("hidden", !inApp);
  $("#xpStrip").classList.toggle("hidden", !inApp);
  $("#bottomNav").classList.toggle("hidden", !inApp);
  $("#floatAvatar").classList.toggle("hidden", !inApp || !S.settings.float);
  $$("#bottomNav button").forEach((b) => b.classList.toggle("active", b.dataset.nav === name));
  $$(".tabs .tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === name));
  if (name === "home") renderHome();
  if (name === "offline") { decayCare(); renderMeters(); renderMissions(); renderSkins(); fillProfile(); }
  if (name === "chat") { renderMessages(); renderChatList(); }
  if (name === "profile") { fillMenuProfile(); renderSkins(); }
  try { applyFloatPos134(); } catch {} /* module consts may not be ready on first init */
  window.scrollTo(0, 0);
}
$$("#bottomNav button").forEach((b) => b.onclick = () => show(b.dataset.nav));
$$(".tabs .tab").forEach((b) => b.onclick = () => show(b.dataset.tab));
$("#goOffline").onclick = () => show("offline");
$("#goOnline").onclick = () => openOnlineMode134();
$("#recentOpen").onclick = () => show("chat");
{ const hm = $("#homeMusic"); if (hm) hm.onclick = () => playMusic(0); }
$("#chatMenuBtn").onclick = () => show("profile");

/* drawer */
function openDrawer() { renderChatList(); $("#drawer").classList.remove("hidden"); $("#scrim").classList.remove("hidden"); }
function closeDrawer() { $("#drawer").classList.add("hidden"); $("#scrim").classList.add("hidden"); }
$("#drawerBtn").onclick = openDrawer;
$("#drawerClose").onclick = closeDrawer;
$("#scrim").onclick = closeDrawer;
$("#logoutBtn").onclick = () => { S.loggedIn = false; save(); closeDrawer(); show("login"); toast(t("logoutDone")); };

/* ---------- theme / wallpaper / colour ---------- */
function applyTheme() {
  document.documentElement.dataset.theme = S.theme;
  $("#themeBtn").innerHTML = icon(S.theme === "dark" ? "moon" : "sun");
  $("#darkToggle").checked = S.theme === "dark";
  document.documentElement.style.setProperty("--chat", S.chatColour);
  $("#chatColour").value = S.chatColour;
  const wp = $("#wallpaper");
  if (S.wallpaper.data) {
    wp.style.backgroundImage = `url(${S.wallpaper.data})`;
    wp.style.filter = `blur(${S.wallpaper.blur}px)`;
    wp.style.opacity = S.wallpaper.opacity / 100 * 0.55;
  } else { wp.style.backgroundImage = ""; wp.style.opacity = 0; }
  $("#wpBlur").value = S.wallpaper.blur; $("#blurVal").textContent = S.wallpaper.blur;
  $("#wpOpacity").value = S.wallpaper.opacity; $("#opacityVal").textContent = S.wallpaper.opacity + "%";
}
$("#themeBtn").onclick = () => { S.theme = S.theme === "dark" ? "bright" : "dark"; save(); applyTheme(); };
$("#darkToggle").onchange = (e) => { S.theme = e.target.checked ? "dark" : "bright"; save(); applyTheme(); };
$("#chatColour").onchange = (e) => { S.chatColour = e.target.value; save(); applyTheme(); toast(t("chatColourChanged")); };
$("#wpBlur").oninput = (e) => { S.wallpaper.blur = +e.target.value; save(); applyTheme(); };
$("#wpOpacity").oninput = (e) => { S.wallpaper.opacity = +e.target.value; save(); applyTheme(); };
$("#wpGallery").onclick = () => $("#wpInput").click();
$("#wpInput").onchange = (e) => readImage(e.target.files[0], (data) => { S.wallpaper.data = data; save(); applyTheme(); toast(t("wallpaperSet")); });
$("#wpDefault").onclick = $("#wpRemove").onclick = () => { S.wallpaper = { data: "", blur: 0, opacity: 100 }; save(); applyTheme(); toast(t("wallpaperRemoved")); };
function readImage(file, cb) {
  if (!file) return;
  const img = new Image(), url = URL.createObjectURL(file);
  img.onload = () => {
    const scale = Math.min(1, 1000 / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = img.width * scale; c.height = img.height * scale;
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(url); cb(c.toDataURL("image/jpeg", 0.82));
  };
  img.src = url;
}

/* ---------- skins ---------- */
function applyAvatar() {
  const src = S.customAvatar || avatarSrc();
  $$(".skin-avatar").forEach((img) => { if (img.getAttribute("src") !== src) img.src = src; });
}
function applySkin() {
  applyAvatar();
  $$(".skin-avatar").forEach((img) => {
    img.classList.remove("skin-pinkbow", "skin-star", "skin-golden");
    if (S.skin !== "classic") img.classList.add("skin-" + S.skin);
  });
}
function skinHTML() {
  return SKINS.map((s) => {
    const locked = S.xp < s.xp;
    return `<button class="skin ${locked ? "locked" : ""} ${S.skin === s.id ? "selected" : ""}" data-skin="${s.id}">
      <img class="${s.id !== "classic" ? "skin-" + s.id : ""}" src="${S.customAvatar || avatarSrc()}">
      <div>${icon(s.icon)}${s.name}</div><div class="muted small">${locked ? icon("lock") + s.xp + " XP" : t("unlocked")}</div></button>`;
  }).join("");
}
function renderSkins() {
  $("#skins").innerHTML = skinHTML(); $("#skinsMenu").innerHTML = skinHTML();
  $$(".skin").forEach((b) => b.onclick = () => {
    const s = SKINS.find((x) => x.id === b.dataset.skin);
    if (S.xp < s.xp) { toast(t("skinNeed", { name: s.name, xp: s.xp, now: S.xp })); return; }
    S.skin = s.id; save(); applySkin(); renderSkins(); toast(t("skinSelected", { name: s.name }));
  });
  applySkin();
}

/* ---------- home / profile ---------- */
function renderHome() {
  $("#greeting").textContent = wishNow().label + ", " + userName();
  const chat = activeChat();
  const last = chat && chat.msgs.length ? chat.msgs[chat.msgs.length - 1] : null;
  $("#recentChat").textContent = last ? (last.role === "user" ? t("you") + ": " : "Neelu: ") + last.text.slice(0, 90) : t("noChatYet");
  renderXP();
}
function fillProfile() {
  $("#pfName").value = S.profile.name; $("#pfPlace").value = S.profile.place;
  $("#pfAge").value = S.profile.age; $("#pfHobby").value = S.profile.hobby;
  const filled = ["name", "place", "age", "hobby"].filter((k) => String(S.profile[k]).trim()).length;
  const pct = filled * 25;
  $("#profilePct").textContent = pct + "%";
  $("#profileRing").style.strokeDashoffset = 213.6 * (1 - pct / 100);
}
$("#profileSave").onclick = () => {
  S.profile.name = $("#pfName").value.trim(); S.profile.place = $("#pfPlace").value.trim();
  S.profile.age = $("#pfAge").value.trim(); S.profile.hobby = $("#pfHobby").value.trim();
  save(); fillProfile(); renderHome(); toast(t("profileSaved"));
};
function fillMenuProfile() {
  $("#mpName").value = S.profile.name; $("#mpPhone").value = S.profile.phone;
  $("#mpPlace").value = S.profile.place; $("#mpAge").value = S.profile.age; $("#mpHobby").value = S.profile.hobby;
  $("#floatToggle").checked = S.settings.float; $("#clickToggle").checked = S.settings.click;
  $("#musicVol").value = S.settings.musicVol;
  syncVoiceControls(); updateVoiceWarning(); refreshGeminiStatus();
  renderXP();
}
$("#mpSave").onclick = () => {
  if ($("#mpPhone").value && !/^\d{10}$/.test($("#mpPhone").value.trim())) { toast(t("phone10")); return; }
  S.profile = { name: $("#mpName").value.trim(), phone: $("#mpPhone").value.trim(),
    place: $("#mpPlace").value.trim(), age: $("#mpAge").value.trim(), hobby: $("#mpHobby").value.trim() };
  save(); toast(t("profileSaved"));
};
$("#avatarGalleryBtn").onclick = () => $("#avatarInput").click();
$("#avatarCameraBtn").onclick = () => $("#avatarCameraInput").click();
["#avatarInput", "#avatarCameraInput"].forEach((id) => $(id).onchange = (e) => {
  const f = e.target.files[0]; e.target.value = "";
  if (!f) return;
  readImage(f, (data) => { S.customAvatar = data; save(); applySkin(); toast(t("avatarChanged")); });
});
$("#avatarResetBtn").onclick = () => { S.customAvatar = ""; save(); applySkin(); toast(t("avatarReset")); };
$("#floatToggle").onchange = (e) => { S.settings.float = e.target.checked; save(); show(currentScreen); };
$("#clickToggle").onchange = (e) => { S.settings.click = e.target.checked; save(); };
$("#musicVol").oninput = (e) => { S.settings.musicVol = +e.target.value; save();
  if (musicGain) musicGain.gain.value = S.settings.musicVol / 100 * 0.16; };
$$(".track").forEach((b) => b.onclick = () => playMusic(+b.dataset.track));
$("#musicPause").onclick = () => { stopMusic(); toast(t("musicPaused")); };
$("#clearChatBtn").onclick = () => confirmModal("Clear Chat", "Ella chat history-um delete cheyyatte?", "Yes, clear", () => {
  S.chats = []; S.activeChat = null; save(); renderMessages(); renderChatList(); toast("Chat clear cheythu");
});
$("#clearDataBtn").onclick = () => confirmModal("Clear All Data",
  "Profile, XP, chat, memory ellaam delete aakum. Sure aano?", "Yes, delete all", () => {
    localStorage.removeItem(KEY); try { localStorage.removeItem("zella_gemini_key"); } catch {} location.reload();
  });

/* ---------- care system ---------- */
const METERS = [["hunger", "hunger", "food"], ["happiness", "happiness", "smile"], ["energy", "energy", "zap"], ["cleanliness", "cleanliness", "drop"]];
function decayCare() {
  const hours = (Date.now() - S.care.last) / 3600000;
  if (hours > 0.01) {
    S.care.hunger = Math.max(0, S.care.hunger - hours * 6);
    S.care.happiness = Math.max(0, S.care.happiness - hours * 4);
    S.care.energy = Math.max(0, S.care.energy - hours * 5);
    S.care.cleanliness = Math.max(0, S.care.cleanliness - hours * 3);
    S.care.last = Date.now(); save();
  }
}
function renderMeters() {
  $("#meters").innerHTML = METERS.map(([k, label]) => {
    const v = Math.round(S.care[k]);
    return `<div class="meter"><span>${icon(METERS.find(m=>m[0]===k)[2])}${t(label)}</span><div class="bar"><div class="bar-fill" style="width:${v}%"></div></div><span>${v}%</span></div>`;
  }).join("");
  const low = METERS.map(([k]) => [k, S.care[k]]).sort((a, b) => a[1] - b[1])[0];
  $("#careMood").textContent = low[1] < 35 ? t("careMoodNeed") : t("careMoodHappy");
}
const CARE = {
  food: { meter: "hunger", amt: 35, say: "careSayFood", xp: 4 },
  water: { meter: "hunger", amt: 12, say: "careSayWater", xp: 2 },
  sleep: { meter: "energy", amt: 45, say: "careSaySleep", xp: 4 },
  bath: { meter: "cleanliness", amt: 50, say: "careSayBath", xp: 4 },
  play: { meter: "happiness", amt: 35, say: "careSayPlay", xp: 0 },
  talk: { meter: "happiness", amt: 18, say: "careSayTalk", xp: 2 },
};
$$(".care").forEach((b) => b.onclick = () => careAction(b.dataset.care));
function careAction(kind) {
  const c = CARE[kind], now = Date.now();
  const cooled = now - (S.cooldowns[kind] || 0) < 5 * 60 * 1000;
  if (cooled) { toast(t("cooldown")); renderMeters(); return false; } /* cooldown: meter/XP unchanged */
  decayCare();
  if (S.care[c.meter] >= 100) { toast(say120("Already full — no XP for this now.", "Already full aanu — ippo ithinu XP illa.")); renderMeters(); return false; }
  S.care[c.meter] = Math.min(100, S.care[c.meter] + c.amt);
  if (kind === "food") S.care.happiness = Math.min(100, S.care.happiness + 8);
  S.counts[kind] = (S.counts[kind] || 0) + 1;
  if (S.daily.counts[kind] !== undefined) S.daily.counts[kind]++;
  S.cooldowns[kind] = now; hintReady = true; addXP(c.xp, "care");
  save(); renderMeters(); renderMissions(); speak(t(c.say));
  if (kind === "talk") show("chat");
  if (kind === "play") { const won150=(S.playSet140&&S.playSet140.date===effToday())?S.playSet140.won.length:0; toast(say120("Play alone gives no XP. Win all 6 games once today for XP — "+won150+"/6 done.","Play mathram XP tharilla. Innu 6 games-um one time jayichaal XP kittum — "+won150+"/6 aayi.")); const ga=$("#gameArea"); if(ga) ga.scrollIntoView({behavior:"smooth"}); }
}
let hintReady = false, hintTimerStart = 0;
$("#hintBtn").onclick = () => {
  if (!hintReady) {
    if (!hintTimerStart) hintTimerStart = Date.now();
    if (Date.now() - hintTimerStart < 45000) {
      $("#hintText").textContent = t("hintWait");
      return;
    }
    hintReady = true;
  }
  decayCare();
  const low = METERS.map(([k]) => [k, S.care[k]]).sort((a, b) => a[1] - b[1])[0];
  const clues = { hunger: t("clueHunger"), happiness: t("clueHappiness"),
    energy: t("clueEnergy"), cleanliness: t("clueCleanliness") };
  $("#hintText").textContent = clues[low[0]];
  speak(clues[low[0]]);
};

/* missions */
const MISSIONS = [
  { id: "m1", label: "m1", get: () => S.counts.food, target: 3 },
  { id: "m2", label: "m2", get: () => S.counts.water, target: 2 },
  { id: "m3", label: "m3", get: () => S.counts.sleep, target: 1 },
  { id: "m4", label: "m4", get: () => S.counts.bath, target: 1 },
  { id: "m5", label: "m5", get: () => S.counts.play + S.gamesWon, target: 2 },
  { id: "m6", label: "m6", get: () => S.counts.talk, target: 5 },
  { id: "m7", label: "m7", get: () => S.missionsClaimed.length, target: 4 },
];
const DAILY = [
  { id: "d1", label: "d1", get: () => S.daily.counts.food, target: 1 },
  { id: "d2", label: "d2", get: () => S.daily.counts.water, target: 1 },
  { id: "d3", label: "d3", get: () => S.daily.counts.play, target: 1 },
  { id: "d4", label: "d4", get: () => S.daily.counts.talk, target: 3 },
];
function missionHTML(list, claimed, xpEach, kind) {
  return list.map((m) => {
    const done = m.get() >= m.target, isClaimed = claimed.includes(m.id);
    return `<div class="mission"><span>${icon(isClaimed ? "check" : done ? "gift" : "square")}</span>
      <div class="grow">${esc(t(m.label))}<span class="muted small">${Math.min(m.get(), m.target)}/${m.target} · +${xpEach} XP</span></div>
      ${done && !isClaimed ? `<button class="btn primary claim" data-kind="${kind}" data-id="${m.id}">${t("claim")}</button>` : ""}</div>`;
  }).join("");
}
function renderMissions() {
  $("#missions").innerHTML = missionHTML(MISSIONS, S.missionsClaimed, 15, "main");
  $("#dailyMissions").innerHTML = missionHTML(DAILY, S.daily.claimed, 3, "daily");
  $$(".claim").forEach((b) => b.onclick = () => {
    if (b.disabled) return; b.disabled = true; /* double-tap guard */
    const claimed = b.dataset.kind === "main" ? S.missionsClaimed : S.daily.claimed;
    if (claimed.includes(b.dataset.id)) { renderMissions(); return; }
    if (b.dataset.kind === "main") { S.missionsClaimed.push(b.dataset.id); S.tasksDone++; addXP(15); }
    else { S.daily.claimed.push(b.dataset.id); S.tasksDone++; addXP(3, "care"); }
    save(); renderMissions(); renderXP(); speak(t("missionDone"));
  });
}

/* ---------- games ---------- */
function gameWinsToday(name) {
  const g = S.gameWins[name];
  return g && g.date === effToday() ? g.count : 0;
}
function gameLabel134(name) {
  return { memory: t("memory"), guess: t("guessNumber"), reaction: t("reaction"),
    wordchain: t("wordChain"), movieguess: t("movieGuess"), numpuzzle: t("numberPuzzle") }[name] || name;
}
function gameLevelWord134(level) {
  return t(level === "easy" ? "easyWord" : level === "hard" ? "hardWord" : "mediumWord");
}
function renderGameChancesBase110() {
  const el = $("#gameChances"); if (!el) return;
  el.textContent = ["memory", "guess", "reaction"].map((n) => {
    const left = Math.max(0, 3 - gameWinsToday(n));
    return say120("Win every game once to get XP.","Ella games-um one time jayichaal XP kittum.");
  }).join(" · ");
}
function gameWinBase110(name) {
  if(S.daily.date!==effToday())S.daily={date:effToday(),counts:{food:0,water:0,play:0,talk:0},claimed:[]};
  S.gamesWon++; S.counts.play++;
  if (S.daily.counts.play !== undefined) S.daily.counts.play++;
  if (!S.playSet140 || S.playSet140.date !== effToday()) S.playSet140 = { date: effToday(), won: [] };
  if (!S.playSet140.won.includes(name)) S.playSet140.won.push(name);
  const total = 6, got = S.playSet140.won.length;
  if (got >= total && !S.playSet140.paid) {
    S.playSet140.paid = true;
    const paid = addXP(30, "game");
    toast(say120("All games won once! +" + paid + " XP", "Ella games-um jayichu! +" + paid + " XP"));
  } else {
    toast(say120("Good! " + got + "/" + total + " games. Win all once for XP.",
      "Kollam! " + got + "/" + total + " games. Ellaam jayichaal XP kittum."));
  }
  save(); renderXP(); renderMissions(); renderGameChances(); speak(t("gameWonSay"));
}
$$(".game-open").forEach((b) => b.onclick = () => startGame(b.dataset.game));
function startGameBase110(kind) {
  const area = $("#gameArea"); delete area.dataset.won; renderGameChances();
  if (kind === "memory") {
    const icons = ["apple", "flower", "star"];
    const deck = [...icons, ...icons].sort(() => Math.random() - 0.5);
    let open = [], matched = 0, lock = false;
    area.innerHTML = `<p class="muted">${t("matchCards")}</p><div class="memory-grid">` +
      deck.map((ic, i) => `<button class="mem-card" data-i="${i}">?</button>`).join("") + "</div>";
    $$(".mem-card").forEach((card) => card.onclick = () => {
      if (lock || card.classList.contains("open")) return;
      const i = +card.dataset.i;
      card.innerHTML = icon(deck[i]); card.classList.add("open"); open.push(card);
      if (open.length === 2) {
        lock = true;
        const [a, b] = open;
        if (deck[+a.dataset.i] === deck[+b.dataset.i]) {
          a.classList.add("done"); b.classList.add("done"); matched++; open = []; lock = false;
          if (matched === 3 && !area.dataset.won) { area.dataset.won = "1"; area.innerHTML += "<p><b>" + t("won") + "</b></p>"; gameWin("memory"); }
        } else setTimeout(() => {
          [a, b].forEach((c) => { c.textContent = "?"; c.classList.remove("open"); });
          open = []; lock = false;
        }, 1100);
      }
    });
  }
  if (kind === "guess") {
    const target = 1 + Math.floor(Math.random() * 100);
    let tries = 0;
    area.innerHTML = `<p class="muted">${t("guessPrompt")}</p>
      <div class="row"><input id="guessIn" type="number" min="1" max="100" placeholder="Number">
      <button class="btn primary" id="guessBtn">${t("check")}</button></div><p id="guessMsg"></p>`;
    let guessWon = false;
    $("#guessBtn").onclick = () => {
      if (guessWon) return;
      const v = +$("#guessIn").value; tries++;
      if (!v) { $("#guessMsg").textContent = t("enterNumber"); return; }
      if (v === target) {
        guessWon = true;
        $("#guessBtn").disabled = true; $("#guessIn").disabled = true;
        $("#guessMsg").innerHTML = `<b>${t("correctTries", { n: tries })}</b> <button class="btn soft" id="guessAgain">${t("newGame")}</button>`;
        $("#guessAgain").onclick = () => startGame("guess");
        gameWin("guess");
      }
      else $("#guessMsg").textContent = v < target ? t("higher") : t("lower");
    };
  }
  if (kind === "reaction") {
    area.innerHTML = `<div id="reactionBox">${t("reactionReady")}</div>`;
    const box = $("#reactionBox"); let state = "idle", start = 0, timer;
    box.onclick = () => {
      if (state === "idle") {
        state = "wait"; box.style.background = "#c62828"; box.textContent = t("reactionWait");
        timer = setTimeout(() => { state = "go"; start = performance.now();
          box.style.background = "#2e7d32"; box.textContent = t("reactionNow"); }, 1200 + Math.random() * 2500);
      } else if (state === "wait") {
        clearTimeout(timer); state = "idle"; box.style.background = "#888";
        box.textContent = t("reactionEarly");
      } else if (state === "go") {
        const ms = Math.round(performance.now() - start); state = "idle"; box.style.background = "#888";
        box.textContent = ms + " ms" + (ms < 500 ? t("reactionWin") : t("reactionNeed"));
        if (ms < 500) gameWin("reaction");
      }
    };
  }
}

/* ---------- chats ---------- */
function activeChat() {
  let c = S.chats.find((x) => x.id === S.activeChat);
  if (!c) { c = { id: Date.now(), title: "New Chat", msgs: [] }; S.chats.unshift(c); S.activeChat = c.id; save(); }
  return c;
}
function newChat() {
  const c = { id: Date.now(), title: "New Chat", msgs: [] };
  S.chats.unshift(c); S.activeChat = c.id; save();
  renderMessages(); renderChatList(); show("chat");
}
$("#newChatBtn").onclick = () => { closeDrawer(); newChat(); };
$("#deleteHistoryBtn").onclick = () => confirmModal("Delete Chat History",
  "Ella chats-um delete cheyyatte?", "Yes, delete", () => {
    S.chats = []; S.activeChat = null; save(); renderMessages(); renderChatList(); toast("History delete cheythu");
  });
$("#chatSearch").oninput = () => renderChatList();
function renderChatListBase110() {
  const q = ($("#chatSearch").value || "").toLowerCase();
  const list = S.chats.filter((c) => !q || c.title.toLowerCase().includes(q) ||
    c.msgs.some((m) => m.text.toLowerCase().includes(q)));
  $("#chatList").innerHTML = list.length ? list.map((c) =>
    `<div class="chat-item ${c.id === S.activeChat ? "active" : ""}" data-id="${c.id}">
       <span>${icon("chat")}</span><span class="grow">${esc(c.title)}</span>
       <button class="icon-btn del-chat" data-id="${c.id}" aria-label="Delete">${icon("trash")}</button></div>`).join("")
    : `<p class="muted small">${t("chatsNone")}</p>`;
  $$(".chat-item").forEach((el) => el.onclick = (e) => {
    if (e.target.closest(".del-chat")) return;
    S.activeChat = +el.dataset.id; save(); closeDrawer(); show("chat");
  });
  $$(".del-chat").forEach((b) => b.onclick = () => {
    S.chats = S.chats.filter((c) => c.id !== +b.dataset.id);
    if (S.activeChat === +b.dataset.id) S.activeChat = S.chats[0]?.id || null;
    save(); renderChatList(); renderMessages();
  });
}
function renderMessagesBase110() {
  const c = activeChat();
  $("#messages").innerHTML = c.msgs.map((m) =>
    `<div class="msg ${m.role}">${m.img ? `<img src="${m.img}">` : esc(m.text)}<span class="time">${esc(m.time || "")}${m.role === "user" ? icon("check") : ""}</span></div>`).join("")
    || `<p class="muted" style="text-align:center">${t("sayHiStart")}</p>`;
  scrollChatToBottom133(false);
}
function pushMsgBase110(role, text, img) {
  const c = activeChat();
  c.msgs.push({ role, text, img: img || "", time: nowTime() });
  if (role === "user" && c.title === "New Chat") c.title = text.slice(0, 34) || "Photo";
  save(); renderMessages();
}

/* ---------- brain content ---------- */
const JOKES = [
  "Teacher: Homework cheythille? Student: Sir, current poyirunnu. Teacher: Candle kathichu cheyyamayirunnille? Student: Theepetti pooja roomil aanu sir!",
  "Doctor: Ningalkku rest venam. Patient: Appo bill aaru adakkum? Doctor: Athinu family rest edukkatte!",
  "Amma: Phone vechu padikku. Njan: Phone-il thanneyaanu padikkunnathu. Amma: Appo exam-um phone-il ezhuthikko!",
  "Conductor: Ticket edukku. Yathrakkaran: Enikku seat illa. Conductor: Seat-inalla, yathrakkanu ticket!",
  "Friend: Puthiya phone kandayo? Njan: Kandu, charge cheyyan marannu alle? Friend: Engane arinju? Njan: Screen off aanu!",
  "Kutty: Amma, njan astronaut aakum. Amma: Aadyam school bus miss aakkathirikku!",
  "Shopkeeper: Ee dress nalla quality aanu. Customer: Appo ningal thanne idu! Shopkeeper: Enikku size illa!",
  "Appan: Result enthaayi? Makan: Pass aayal party ennu paranjille? Appan: Appo? Makan: Party cancel!",
  "Njan gym-il poyi. Trainer: Weight ethra? Njan: Phone-inte weight mathram!",
  "WiFi password chodichappo friend paranjathu 'parayilla'. Adichu nokkiyappo athu thanne password!",
];
const SONGS = [
  "Thamasamenthe varuvan... pranaya sandhya...",
  "Aayiram kannumayi kaathirunnu ninne njan...",
  "Mizhiyil ninnu mizhiyilekku...",
  "Pularumbol poomaram... oru cheru paattu paadam...",
  "Ente kannil nee mathram... ente manassil nee mathram...",
];
const STORIES = [
  "Oru cheriya gramathil oru kuyil undayirunnu. Athu daily ravile paattu paadum. Oru divasam mazha vannappo ella pakshikalum ollichu, pakshe kuyil marathinte chuvattil ninnu paadi. Mazha kazhinjappo gramam muzhuvan aa paattu kettirunnu. Dhairyam aanu ettavum nalla paattu.",
  "Oru kochu penkutti oru vithu nattu. Daily vellam ozhichu, snehathode nokki. Aadyam onnum vannilla, pakshe aval nirthiyilla. Oru divasam cheriya ila vannu, pinne poovu. Kaathirippum snehavum aanu valarchayude rahasyam.",
  "Oru meen pidikkaran daily kadalil pokum. Oru divasam meen onnum kittiyilla, pakshe kadal theerathu oru kochu aama vazhi thetti kidannu. Ayal athine vellathil vittu. Pinneedu daily aa aama ayale kaanan varumayirunnu. Daya aanu ettavum valiya sampathu.",
];
const MOVIES = [
  "Premam — school, college, love ellaam orumichu oru feel-good cinema.",
  "Bangalore Days — cousins, friendship, Bangalore life, super fun.",
  "Kumbalangi Nights — family-um emotion-um nalla reethiyil paranja cinema.",
  "Aavesham — full energy, comedy, Fahadh-inte mass performance.",
  "Manjummel Boys — friendship-um survival-um, theatre-il kaanenda cinema.",
];
const QUOTES = [
  "Cheriya step aanenkilum daily edukku, athaanu valiya change.",
  "Thottu ennu thonnumbol orkkuka, thudangiyathu thanne vijayam aanu.",
  "Mattullavarude speed nokkanda, ninte vazhi nee undaakku.",
  "Kashtam varumbol nikkanda, slow aayalum munnottu po.",
  "Ninte dream cheruthalla, prayathnam valuthakku.",
  "Innu cheyyan pattunnathu naalekku vekkanda.",
  "Confidence ennal ellam ariyuka alla, padikkan thayyaravuka aanu.",
  "Oru divasam kondu ellaam maarilla, pakshe oru divasam thudangam.",
  "Nee thanneyaanu ninte ettavum valiya support.",
  "Veezhumbol ezhunelkkuka, athaanu real strength.",
];
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

/* app controls */
const openedTabs = {};
const APPS = {
  youtube: "https://www.youtube.com", instagram: "https://www.instagram.com",
  gmail: "https://mail.google.com", whatsapp: "https://web.whatsapp.com",
  spotify: "https://open.spotify.com", google: "https://www.google.com",
  maps: "https://maps.google.com", github: "https://github.com",
  gemini: "https://gemini.google.com",
  chrome: "https://www.google.com/chrome/", contacts: "https://contacts.google.com",
  facebook: "https://www.facebook.com", telegram: "https://web.telegram.org",
  twitter: "https://x.com", amazon: "https://www.amazon.in",
  flipkart: "https://www.flipkart.com", settings: "about:blank",
};
const APP_DISPLAY_120 = { youtube:"YouTube", instagram:"Instagram", whatsapp:"WhatsApp",
  gmail:"Gmail", spotify:"Spotify", google:"Google", maps:"Google Maps", github:"GitHub",
  gemini:"Gemini", chrome:"Chrome", contacts:"Contacts", facebook:"Facebook",
  telegram:"Telegram", twitter:"X (Twitter)", amazon:"Amazon", flipkart:"Flipkart", settings:"Settings" };
function openApp(name) {
  if (window.ZELLA_WEB) {
    if (window.zellaWebLimit) window.zellaWebLimit("appControls");
    return window.zellaWebText
      ? window.zellaWebText("appOpenWeb", { name: APP_DISPLAY_120[name] || cap(name) })
      : t("nativeUnavailable");
  }
  const b = window.AndroidBridge;
  if (b && typeof b.openApp === "function") {
    try {
      const r = b.openApp(name);
      if (r === "opened") return t("appOpened", { name: APP_DISPLAY_120[name] || cap(name) });
      if (r === "not_installed") return t("nativeUnavailable");
    } catch {}
  }
  const w = window.open(APPS[name], "_blank");
  if (w) openedTabs[name] = w;
  return w ? t("appOpened", { name: APP_DISPLAY_120[name] || cap(name) }) : t("popupBlocked");
}
function closeApp(name) {
  if (window.ZELLA_WEB) {
    if (window.zellaWebLimit) window.zellaWebLimit("appControls");
    return window.zellaWebText
      ? window.zellaWebText("appCloseWeb", { name: APP_DISPLAY_120[name] || cap(name) })
      : t("nativeUnavailable");
  }
  const w = openedTabs[name];
  if (w && !w.closed) { w.close(); delete openedTabs[name]; return t("appClosed", { name }); }
  return t("closeLimit");
}

/* ---------- command brain (runs before Gemini) ---------- */
/* Malayalam-script transcript -> Manglish keywords for command matching */
const ML_TO_MANGLISH = { "യൂട്യൂബ്":"youtube", "ഇൻസ്റ്റാഗ്രാം":"instagram", "ഗൂഗിൾ":"google",
  "വാട്സ്ആപ്പ്":"whatsapp", "ജിമെയിൽ":"gmail", "സ്പോട്ടിഫൈ":"spotify", "തുറക്കൂ":"thurakku",
  "തുറക്ക്":"thurakku", "അടയ്ക്കൂ":"close", "അടക്ക്":"close", "നിർത്തൂ":"nirthu", "നിർത്ത്":"nirthu",
  "മതി":"mathi", "സ്റ്റോപ്പ്":"stop", "തിരയൂ":"search", "സെർച്ച്":"search", "ചെയ്യൂ":"cheyyu",
  "ചെയ്യ്":"cheyyu", "പറയൂ":"parayu", "പറയ്":"parayu", "തമാശ":"joke", "പാട്ട്":"song",
  "കഥ":"katha", "സിനിമ":"movie", "സംഗീതം":"music", "ഇമെയിൽ":"email", "കാലാവസ്ഥ":"weather",
  "സമയം":"time", "എന്താ":"entha", "എന്താണ്":"enthaanu", "ആരാണ്":"aaraanu", "ഞാൻ":"njan",
  "ആണ്":"aanu", "ആബിത്":"aabith", "ആബിദ്":"aabith", "നീലു":"zella", "ഹായ്":"hai",
  "സുപ്രഭാതം":"good morning", "ശുഭരാത്രി":"good night", "എന്റെ":"ente", "പേര്":"peru",
  "സ്ഥലം":"place", "വയസ്സ്":"vayassu", "ഹോബി":"hobby", "ഫുട്ബോൾ":"football",
  "കൊച്ചി":"kochi", "തൃശ്ശൂർ":"thrissur", "കോഴിക്കോട്":"kozhikode", "വിശക്കുന്നു":"vishakkunnu",
  "ഭക്ഷണം":"food", "തരൂ":"tharu", "കൊടുക്കൂ":"kodukku", "എല്ലാം":"ellaam", "ഓർമ്മപ്പെടുത്തൽ":"reminder" };
function normalizeTranscript(text) {
  let t = String(text || "").toLowerCase();
  for (const [ml, mg] of Object.entries(ML_TO_MANGLISH)) t = t.split(ml).join(" " + mg + " ");
  return t.replace(/\s+/g, " ").trim();
}
const KNOWN_PLACES = ["kochi","thrissur","kozhikode","calicut","kannur","palakkad","malappuram","kottayam",
  "ernakulam","thiruvananthapuram","trivandrum","kollam","alappuzha","idukki","wayanad","kasaragod",
  "pathanamthitta","bangalore","bengaluru","chennai","mumbai","delhi","dubai","qatar","kuwait"];
function autoFillProfile(m) {
  /* questions never fill profile */
  if (/\?/.test(m) || /\b(entha|enthaanu|aaraanu|aara|evide|engane|undo|aano)\b/.test(m)) return "";
  let changed = "", x;
  const cleanVal = (v) => cap(v.trim().replace(/\s+aanu$/i, "").replace(/[^a-z ]/gi, "").trim());
  if ((x = m.match(/ente (?:peru|name) ([a-z]+)(?: aanu)?$/i)) && x[1] !== "entha") {
    S.profile.name = cleanVal(x[1]); changed = "peru";
  } else if ((x = m.match(/ente (?:place|sthalam|naadu) ([a-z]+)(?: aanu)?$/i))) {
    S.profile.place = cleanVal(x[1]); changed = "place";
  } else if ((x = m.match(/njan ([a-z]+)(?:il|ile) aanu$/i)) ||
             ((x = m.match(/njan ([a-z]+) aanu$/i)) && KNOWN_PLACES.includes(x[1]))) {
    S.profile.place = cleanVal(x[1]); changed = "place";
  }
  if ((x = m.match(/ente (?:age|vayassu) (\d{1,3})(?: aanu)?$/i))) { S.profile.age = x[1]; changed = "age"; }
  if ((x = m.match(/ente hobby ([a-z ]+?)(?: aanu)?$/i))) { S.profile.hobby = cleanVal(x[1]); changed = "hobby"; }
  if (changed) { save(); fillProfile(); }
  return changed;
}
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

async function handleCommandBase110(raw) {
  { const _dr=dateReply140(String(raw||"").toLowerCase()); if(_dr && /(date|ethu day|innathe)/.test(String(raw).toLowerCase())) return _dr; }
  const m = normalizeTranscript(raw);
  const wakeCmd = parseWakeCommand(raw) || parseWakeCommand(m);
  if (wakeCmd) {
    if (wakeCmd.cancel) { wakeFiring = false; clearWake(); return t("wakeCancelled"); }
    if (wakeCmd.askTime) return t("wakeAskTime");
    return setWake(wakeCmd.time);
  }
  const langReply = languageGate110(raw);
  if (langReply) return langReply;
  const brainReply = brainReply110(raw, m);
  if (brainReply) return brainReply;
  const appReply = appControl110(raw, m);
  if (appReply) return appReply;
  if (lang() !== "manglish") {
    const b = brain(), r = String(raw || "").toLowerCase();
    if (/joke|चुटकुला|ஜோக்|തമാശ/.test(r) || /joke|thamasam/.test(m)) return pick(b.jokes);
    if (/song|sing|गाना|பாட்டு|പാട്ട്/.test(r) || /song|paattu/.test(m)) return pick(b.songs);
    if (/story|कहानी|கதை|കഥ/.test(r) || /katha|story/.test(m)) return pick(b.stories);
    if (/movie|film|फ़िल्म|படம்|സിനിമ/.test(r) || /movie|cinema/.test(m)) return b.moviePrefix + pick(b.movies);
    if (/motivation|प्रेरणा|ஊக்கம்|പ്രചോദനം/.test(r) || /motivation|dhairyam/.test(m)) return pick(b.quotes);
    if (/creator|who made|who created|निर्माता|உருவாக்கிய|സ്രഷ്ടാവ്|ഉണ്ടാക്കിയ/.test(r) || /creator|undakkiyath/.test(m)) return b.creator;
    if (/bored|बोर|சலிப்பு|ബോറടി/.test(r) || /bored|maduthu/.test(m)) return b.bored;
    if (/tired|थक|சோர்வு|ക്ഷീണം/.test(r) || /tired|kshenam/.test(m)) return b.tired;
    if (/thank|धन्यवाद|நன்றி|നന്ദി/.test(r) || /nanni|thanks/.test(m)) return b.thanks;
    if (/your name|तुम्हारा नाम|आपका नाम|உங்கள் பெயர்|നിങ്ങളുടെ പേര്|എന്റെ പേര്/.test(r)) return b.name;
    if (/how are you|कैसे हो|எப்படி இருக்க|സുഖമാണോ/.test(r) || /sukham/.test(m)) return b.how;
    if (/good night|शुभ रात्रि|இரவு வணக்கம்|ശുഭരാത്രി/.test(r)) return b.night;
    if (/good morning|सुप्रभात|காலை வணக்கம்|സുപ്രഭാതം/.test(r)) return b.morning;
    if (/^(hi|hai|hello|hey|हाय|ஹாய்|ഹായ്)\b/.test(r.trim())) return b.hi;
  }
  const wishMatch = m.match(/good (morning|afternoon|evening|night)/);
  if (wishMatch) {
    const now = wishNow(), said = wishMatch[1];
    const name = userName();
    if (said === now.key) {
      return now.label + " " + name + "! " + (now.key === "night" ? "Nalla urakkam, nale kaanam." :
        now.key === "morning" ? "Innathe divasam nannayi pokatte." : "Entha vishesham?");
    }
    return "Hehe, ippo " + said + " alla " + name + ", " + now.label.toLowerCase() +
      " aanu samayam. " + now.label + "!";
  }

  if (/close all|ellaam close|ellam close/.test(m)) {
    confirmModal("Close All Apps", "Neelu thuranna ella tabs-um close cheyyatte?", "Yes, close all", () => {
      Object.keys(openedTabs).forEach((k) => { try { openedTabs[k].close(); } catch {} delete openedTabs[k]; });
      toast("Ella tabs-um close cheythu");
    });
    return "Confirmation chodichittundu, Yes amarthiyaal close cheyyam.";
  }
  for (const name of Object.keys(APPS)) {
    if (m.includes(name) && /(close|adakku|nirthu|बंद|மூடு|അടയ്ക്ക|അടക്ക്)/.test(String(raw).toLowerCase()) || m.includes(name) && /(close|adakku|nirthu)/.test(m)) return closeApp(name);
    if (m.includes(name) && (/(thurakku|open|thura)/.test(m) || /(खोलो|खोल|திற|തുറക്ക|തുറക്ക്)/.test(String(raw).toLowerCase()))) return openApp(name);
  }
  let x;
  if ((x = m.match(/^(?:search|google search) (.+)/)) || (x = m.match(/(.+) search cheyyu/))) {
    window.open("https://www.google.com/search?q=" + encodeURIComponent(x[1]), "_blank");
    return t("searchDone", { q: x[1] });
  }
  if (/music (play|idakku|kelkku)/.test(m) || m === "music") { playMusic(0); return t("musicOn"); }
  if (/music (stop|pause|nirthu)/.test(m)) { stopMusic(); return t("musicOff"); }
  if (/light on/.test(m)) { S.home.light = true; save(); return "Light on aakki."; }
  if (/light off/.test(m)) { S.home.light = false; save(); return "Light off aakki."; }
  if (/fan on/.test(m)) { S.home.fan = true; save(); return "Fan on aakki."; }
  if (/fan off/.test(m)) { S.home.fan = false; save(); return "Fan off aakki."; }
  if (/(time|samayam) entha/.test(m) || /what.*time|समय|நேரம்|സമയം/.test(String(raw).toLowerCase())) return t("timeNow", { time: nowTime() });
  if (/email/.test(m) && /(draft|ezhuthu|make|undakku)/.test(m)) { openEmailDraft(); return t("draftOpened"); }
  if (/email|inbox/.test(m)) { return say120("Email is coming soon. I can make a draft for you.","Email coming soon aanu. Draft undaakkan paranjaal undaakkam."); }
  if (/reminder/.test(m)) { openReminders(); return t("remindersOpened"); }
  if ((x = m.match(/weather(?: in| at)? ([a-z ]+)?/)) && /weather|kaalavastha/.test(m)) {
    const city = (x[1] || S.profile.place || "Kozhikode").trim();
    return await weatherText(city);
  }
  if ((x = m.match(/wikipedia (.+)/)) || (x = m.match(/(?:who is|what is|aaraanu|enthaanu) (.+)/))) {
    return await wikiText(x[1].replace(/\?$/, ""));
  }
  if ((x = m.match(/([\d\s+\-*/().%]+)/)) && /[+\-*/]/.test(m) && /\d/.test(m) &&
      (/(ethra|calculate|calculator|=|\?)/.test(m) || /^[\d\s+\-*/().%]+$/.test(m))) {
    const expr = x[1].trim();
    const val = evalExpr110(expr);
    if (val !== null && isFinite(val)) return expr + " = " + Math.round(val * 1000) / 1000;
  }
  if ((x = raw.match(/padikku[, ]+(?:ente )?(.+?) (.+?) aanu/i))) {
    S.facts[x[1].trim().toLowerCase()] = x[2].trim(); save();
    return "Padichu. Ninte " + x[1].trim() + " " + x[2].trim() + " aanennu njan orkunnu.";
  }
  if ((x = m.match(/ente (.+?) entha/)) && S.facts[x[1].trim()]) {
    return "Ninte " + x[1].trim() + " " + S.facts[x[1].trim()] + " aanu. Njan orthu vechittundu.";
  }
  const filled = autoFillProfile(m);
  if (filled) return "Sheri, ninte " + filled + " profile-il save cheythu.";
  if (/joke|thamasam/.test(m)) return pick(JOKES);
  if (/song|paattu|pattu/.test(m)) return pick(SONGS);
  if (/katha|story/.test(m)) return pick(STORIES);
  if (/movie|cinema suggest/.test(m)) return "Oru nalla Malayalam movie: " + pick(MOVIES);
  if (/motivation|dhairyam/.test(m)) return pick(QUOTES);
  if (/creator|undakkiyath|srishtichath/.test(m)) return "Enne undakkiyathu Aabith aanu. Aabith aanu ente creator, eppozhum.";
  if (/bored|maduthu/.test(m)) return "Bored aano? Offline mode-il oru game kalikkam, allenkil joke parayam.";
  if (/tired|kshenam|thalarnnu/.test(m)) return "Kshenam aano? Kurachu vellam kudichu rest edukku. Njan ivide undu.";
  if (/give food|food (tharu|kodukku|please)|vishakkunnu|feed me/.test(m)) { return careAction("food")===false ? say120("I just ate. Give me a little time.","Ippo kazhichathe ullu. Kurachu kazhinju thaa.") : say120("Food eaten, thank you.","Food kazhichu, nanni."); }
  return null;
}
async function weatherText(city) {
  try {
    const g = await (await fetch("https://geocoding-api.open-meteo.com/v1/search?name=" +
      encodeURIComponent(city) + "&count=1")).json();
    if (!g.results?.length) return t("placeNotFound", { city });
    const { latitude, longitude, name } = g.results[0];
    const w = await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`)).json();
    const codes = { 0: "clear sky", 1: "mostly clear", 2: "partly cloudy", 3: "cloudy", 45: "fog",
      51: "light drizzle", 61: "rain", 63: "rain", 65: "heavy rain", 80: "rain showers", 95: "thunderstorm" };
    return t("weatherNow", { name, temp: Math.round(w.current.temperature_2m),
      cond: codes[w.current.weather_code] || "normal weather" });
  } catch { return t("weatherNet"); }
}
async function wikiText(topic) {
  try {
    const r = await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" +
      encodeURIComponent(topic.trim().replace(/\s+/g, "_")));
    if (!r.ok) return t("wikiNotFound", { topic });
    const d = await r.json();
    return (d.extract || "Details kittiyilla.").slice(0, 600);
  } catch { return t("wikiNet"); }
}

/* ---------- Gemini status + user's own API key (v1.4.0) ----------
   Key lives ONLY in this device/browser localStorage under its own
   entry (not in state S, so backup export never contains it) and is
   sent only to Google Gemini. Never log or display the full key. */
const GEMINI_KEY_LS = "zella_gemini_key";
function cleanGeminiKey134(v) {
  return String(v || "").trim().replace(/^["']+|["']+$/g, "")
    .replace(/^key\s*=\s*/i, "").replace(/\s+/g, "").replace(/^["']+|["']+$/g, "");
}
const geminiKey = () => { try { return cleanGeminiKey134(localStorage.getItem(GEMINI_KEY_LS) || ""); } catch { return ""; } };
function renderApiKeyUI() {
  const inp = $("#apiKeyInput"), st = $("#apiKeyState");
  if (inp && document.activeElement !== inp) inp.value = "";
  if (st) st.textContent = geminiKey() ? t("apiKeySaved") : t("apiKeyNotSaved");
  try { renderOnlineModeState134(); } catch {}
}
function setGeminiStatus(state, detail) {
  geminiLabel = state === "connected" ? "Gemini Connected" :
    state === "error" ? "Gemini Error" :
    state === "keysaved" ? "Gemini Key Saved" : "Offline Mode";
  const cs = $("#chatStatus"); if (cs && !speaking) cs.textContent = "● " + geminiLabel;
  const gs = $("#geminiStatus");
  if (gs) gs.textContent = geminiLabel + (detail ? " — " + detail : "") +
    (state === "offline" ? " (" + t("apiKeyNotSaved") + ")" : "");
  renderApiKeyUI();
}
async function refreshGeminiStatus() {
  if (geminiKey()) { setGeminiStatus("keysaved"); return { gemini_configured: true, own_key: true }; }
  try {
    const d = await (await fetch("/api/status")).json();
    setGeminiStatus(d.gemini_configured ? "connected" : "offline", d.model ? "model: " + d.model : "");
    return d;
  } catch { setGeminiStatus("offline"); return null; }
}
const GEMINI_MODELS_132 = ["gemini-2.5-flash", "gemini-2.0-flash"];
async function geminiDirect132(text, history) {
  const key = geminiKey();
  if (!key) return { error: "nokey" };
  const langName = lang() === "ml" ? "Malayalam script" : lang() === "en" ? "English" : "Manglish (Malayalam in Roman script)";
  const sys = "You are Neelu, a friendly Malayali AI friend created by Aabith. The user's name is " +
    (userName() || "friend") + ". Reply in " + langName + ", short and natural like a friend. " +
    "Never read or explain emojis. Safe and family friendly. If you do not know, say so honestly.";
  const contents = (history || []).filter((h) => h && h.text).slice(-8).map((h) => ({
    role: h.role === "user" ? "user" : "model", parts: [{ text: String(h.text).slice(0, 1000) }] }));
  contents.push({ role: "user", parts: [{ text }] });
  let lastErr = "net";
  for (const model of GEMINI_MODELS_132) {
    try {
      const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({ system_instruction: { parts: [{ text: sys }] }, contents,
          generationConfig: { temperature: 0.8, maxOutputTokens: 1024,
            thinkingConfig: { thinkingBudget: 0 } } }) });
      if (!r.ok) {
        let detail = "";
        try { const e = await r.json();
          detail = ((e.error && (e.error.status + " " + e.error.message)) || ""); } catch {}
        if (r.status === 429 || /RESOURCE_EXHAUSTED|quota/i.test(detail)) return { error: "quota" };
        if (/API_KEY_INVALID|API key not valid|invalid api key/i.test(detail)) return { error: "badkey" };
        if (/SERVICE_DISABLED|PERMISSION_DENIED|not enabled|has not been used|API key.*restrict/i.test(detail))
          return { error: "notenabled" };
        if (r.status === 404 || /NOT_FOUND|not found|not supported/i.test(detail)) {
          lastErr = "model"; continue; }
        if (r.status === 400 || r.status === 401 || r.status === 403) return { error: "badkey" };
        lastErr = "http" + r.status; continue;
      }
      const d = await r.json();
      const out = ((d.candidates || [])[0]?.content?.parts || []).map((p) => p.text || "").join("").trim();
      if (out) return { reply: out, model };
      lastErr = "empty";
    } catch { return { error: "net" }; }
  }
  return { error: lastErr };
}
function geminiErrKey134(err) {
  return err === "quota" ? "apiKeyQuota" : err === "net" ? "apiKeyNet" :
    err === "notenabled" ? "apiKeyNotEnabled" : err === "model" ? "apiKeyModel" : "apiKeyInvalid";
}
function geminiErrorToast132(err) {
  const k = geminiErrKey134(err);
  setGeminiStatus("error", t(k)); toast(t(k));
}

/* ---------- send flow ---------- */
let liveLoop = false;
async function sendMessageBase110(text, speakReply = true, displayText = null) {
  text = (text || "").trim();
  if (!text) return;
  pushMsg("user", displayText || text, "", window.__zellaMsgMeta120 || null); window.__zellaMsgMeta120 = null;
  S.counts.talk++; S.daily.counts.talk++;
  const msgKey = normalizeTranscript(text);
  if (!S.xpDay.msgs.includes(msgKey)) { S.xpDay.msgs.push(msgKey); S.lastMsg = msgKey; addXP(1, "chat"); }
  save(); renderMissions();
  const typing = document.createElement("div");
  typing.className = "typing"; typing.textContent = "...";
  $("#messages").appendChild(typing); afterChatAppend133();
  const started = Date.now();
  let reply = await handleCommand(text);
  if (reply === null && geminiKey()) {
    const c = activeChat();
    const g = await geminiDirect132(text, c.msgs.slice(-9, -1));
    if (g.reply) { reply = g.reply; setGeminiStatus("connected", g.model || ""); }
    else { geminiErrorToast132(g.error); reply = variedFallback110(); }
  } else if (reply === null) {
    try {
      const c = activeChat();
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: c.msgs.slice(-9, -1), lang: lang() }) });
      const d = await r.json();
      reply = d.reply || variedFallback110();
      if (d.gemini_error) { setGeminiStatus("error", d.gemini_error); toast("Gemini error: " + d.gemini_error + " — offline reply thannu"); }
      else if (d.source === "gemini") setGeminiStatus("connected");
      else refreshGeminiStatus();
    } catch { reply = variedFallback110(); }
  }
  const wait = Math.max(0, 900 - (Date.now() - started));
  await new Promise((r) => setTimeout(r, wait));
  typing.remove();
  const replyText = reply && typeof reply === "object" ? reply.text : reply;
  pushMsg("zella", replyText);
  if (reply && typeof reply === "object" && reply.langSwitch) renderLangChips110(reply.langSwitch);
  if (speakReply) speak(replyText, () => { if (liveLoop) startListening(true); });
  else if (liveLoop) startListening(true);
}
$("#sendBtn").onclick = () => { const v = $("#msgInput").value; $("#msgInput").value = ""; sendMessage(v); };
$("#msgInput").addEventListener("keydown", (e) => { if (e.key === "Enter") $("#sendBtn").click(); });
$$(".chip").forEach((c) => c.onclick = () => {
  if (c.disabled) return;
  const label = (c.dataset.chip ? t(c.dataset.chip) : c.textContent || "").trim();
  if (!label) return;
  c.disabled = true; /* rapid taps: one bubble per tap, text snapshotted now */
  Promise.resolve(sendMessage(label, true, label)).finally(() => { c.disabled = false; });
});

/* attach + image tab */
let pendingImage = "";
$("#attachBtn").onclick = () => $("#attachBar").classList.toggle("hidden");
$("#attachGallery").onclick = () => $("#fileInput").click();
$("#attachFile").onclick = () => $("#fileInput").click();
$("#attachCamera").onclick = () => $("#cameraInput").click();
function onAttach(file, input) {
  if (!file || input?.dataset.mode === "image") return;
  if (file.type.startsWith("image/")) readImage(file, (data) => {
    pushMsg("user", "", data);
    setTimeout(() => { const r = t("attachHonest"); pushMsg("zella", r); speak(r); }, 600);
  });
  else if (/\.txt$/i.test(file.name) && file.size < 200000) {
    if (file.size > 5000000) { toast(t("restoreBad")); return; } file.text().then((txt) => {
      pushMsg("user", "File: " + file.name);
      setTimeout(() => pushMsg("zella", txt.slice(0, 600) || t("fileHonest", { name: file.name })), 500);
    }).catch(() => toast(t("fileHonest", { name: file.name })));
  }
  else { pushMsg("user", "File: " + file.name);
    setTimeout(() => { const r = t("fileHonest", { name: file.name }); pushMsg("zella", r); speak(r); }, 500); }
  $("#attachBar").classList.add("hidden");
}
$("#fileInput").onchange = (e) => onAttach(e.target.files[0], e.target);
$("#cameraInput").onchange = (e) => onAttach(e.target.files[0], e.target);
$("#imgGallery").onclick = () => { $("#fileInput").dataset.mode = "image"; $("#fileInput").click(); };
$("#imgCamera").onclick = () => { $("#cameraInput").dataset.mode = "image"; $("#cameraInput").click(); };
["fileInput", "cameraInput"].forEach((id) => $("#" + id).addEventListener("change", (e) => {
  if (e.target.dataset.mode === "image" && e.target.files[0]) {
    readImage(e.target.files[0], (data) => {
      pendingImage = data;
      $("#imgPreview").src = data; $("#imgPreview").classList.remove("hidden");
    });
    e.target.dataset.mode = "";
  }
}));
$("#imgWallpaper").onclick = () => {
  if (!pendingImage) { toast("Aadyam photo select cheyyu"); return; }
  S.wallpaper.data = pendingImage; save(); applyTheme(); toast(t("wallpaperSet"));
};
$("#imgSendChat").onclick = () => {
  if (!pendingImage) { toast("Aadyam photo select cheyyu"); return; }
  show("chat"); pushMsg("user", "", pendingImage);
  setTimeout(() => pushMsg("zella", t("attachHonest")), 500);
};
$("#imgRemove").onclick = () => { pendingImage = ""; $("#imgPreview").classList.add("hidden"); };

/* ---------- speech recognition ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognizer = null;
function listenOnce(onResult, recLang, opts = {}) {
  if (!SR) { toast(t("voiceNone", { voice: LANG_META[lang()].voiceName })); onResult(""); return; }
  const maxMs = opts.maxMs || 12000, startedAt = Date.now();
  let finalText = "", interimText = "", finished = false, restarts = 0;
  const finish = () => {
    if (finished) return; finished = true; setVoiceUI("");
    onResult((finalText + " " + interimText).replace(/\s+/g, " ").trim());
  };
  const startRec = () => {
    if (finished) return;
    const r = new SR(); recognizer = r;
    r.lang = recLang || LANG_META[lang()].stt;
    r.interimResults = true; r.maxAlternatives = 5;
    r.continuous = !!opts.continuous;
    setVoiceUI(t("listening"));
    r.onresult = (e) => {
      interimText = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        if (res.isFinal) finalText = (finalText + " " + res[0].transcript).trim();
        else interimText += res[0].transcript;
      }
      const shown = (finalText + " " + interimText).trim();
      if (opts.onInterim) opts.onInterim(shown);
      else { $("#voiceText").value = shown; $("#msgInput").value = shown; }
      if (opts.until && opts.until(shown)) { try { r.stop(); } catch {} finish(); }
    };
    r.onerror = (e) => {
      if (opts.continuous && e && e.error === "no-speech" &&
          Date.now() - startedAt < maxMs && restarts < 6) { restarts++; setTimeout(startRec, 250); return; }
      finish();
    };
    r.onend = () => {
      if (finished) return;
      /* keep listening for the full phrase (long speech) */
      if (opts.continuous && Date.now() - startedAt < maxMs && restarts < 6 &&
          !(opts.until && opts.until((finalText + " " + interimText).trim()))) {
        restarts++; setTimeout(startRec, 200); return;
      }
      finish();
    };
    try { r.start(); } catch { finish(); }
  };
  startRec();
  setTimeout(() => { try { recognizer && recognizer.stop(); } catch {} finish(); }, maxMs + 1500);
}
let emptyTries = 0;
function startListening(autoSend) {
  listenOnce((text) => {
    if (!text) {
      if (liveLoop && ++emptyTries < 3) setTimeout(() => liveLoop && startListening(true), 600);
      else if (liveLoop) { liveLoop = false; emptyTries = 0; syncLiveBtn(); toast("Shabdam kettilla, live loop nirthi"); }
      return;
    }
    emptyTries = 0;
    if (/^(stop|nirthu|mathi|रुको|बंद|நிறுத்து|നിർത്തൂ)$/.test(normalizeTranscript(text).trim())) {
      liveLoop = false; syncLiveBtn(); toast("Live loop nirthi"); return;
    }
    $("#voiceText").value = text;
    if (autoSend) sendMessage(text);
  });
}
$("#micBtn").onclick = () => { stopSpeaking140();
  /* chat mic records a voice message inside the chat (speech-to-text bubble + reply) */
  const btn = $("#micBtn"); btn.classList.add("recording"); toast(t("listening"));
  listenOnce((text) => {
    btn.classList.remove("recording");
    if (text) sendMessage(text, true, text, { voice: true });
    else toast(t("voiceNone", { voice: LANG_META[lang()].voiceName }));
  }, null, { continuous: true, maxMs: 15000,
    onInterim: (shown) => { $("#msgInput").value = shown; } });
};
$("#liveVoiceBtn").onclick = () => { show("voice"); if (!liveLoop) $("#liveBtn").click(); };
$("#voiceMic").onclick = () => { stopSpeaking140(); startListening(false); };
$("#voiceSend").onclick = () => { const v = $("#voiceText").value; $("#voiceText").value = ""; show("chat"); sendMessage(v); };
function syncLiveBtn() { $("#liveBtn").innerHTML = icon(liveLoop ? "stop" : "repeat") + t(liveLoop ? "liveStop" : "liveLoop"); }
$("#liveBtn").onclick = () => {
  liveLoop = !liveLoop; syncLiveBtn();
  if (liveLoop) { speak(t("liveStarted"), () => liveLoop && startListening(true)); }
  else { stopSpeaking140(); try{recognizer && recognizer.stop();}catch(e){} }
};
$("#stopVoiceBtn").onclick = () => {
  liveLoop = false; syncLiveBtn(); stopSpeaking140();
  try{recognizer && recognizer.stop();}catch(e){}
};
function syncVoiceControls() {
  $("#voiceSelect").value = S.settings.voice; $("#setVoiceSelect").value = S.settings.voice;
  $("#speedSelect").value = String(S.settings.speed); $("#setSpeedSelect").value = String(S.settings.speed);
  $("#voiceOnToggle").checked = S.settings.voiceOn;
  const vt134 = $("#voiceReplyToggleVoice"); if (vt134) vt134.checked = S.settings.voiceOn;
}
["#voiceSelect", "#setVoiceSelect"].forEach((id) => $(id).onchange = (e) => {
  S.settings.voice = e.target.value; save(); syncVoiceControls(); speak(brain().hi);
});
["#speedSelect", "#setSpeedSelect"].forEach((id) => $(id).onchange = (e) => {
  S.settings.speed = +e.target.value; save(); syncVoiceControls(); speak(t("speedChanged"));
});
["#voiceOnToggle", "#voiceReplyToggleVoice"].forEach((id) => {
  const el = $(id); if (!el) return;
  el.onchange = (e) => {
    S.settings.voiceOn = e.target.checked; save(); syncVoiceControls();
    if (!e.target.checked) speechSynthesis.cancel();
    toast(t(e.target.checked ? "voiceOn" : "voiceOff"));
  };
});
$("#apiKeySaveBtn").onclick = () => {
  const v = cleanGeminiKey134($("#apiKeyInput").value);
  if (!v) { toast(t("apiKeyEmpty")); return; }
  try { localStorage.setItem(GEMINI_KEY_LS, v); } catch {}
  $("#apiKeyInput").value = ""; $("#apiKeyInput").type = "password";
  $("#apiKeyShowBtn").textContent = t("apiKeyShow");
  setGeminiStatus("keysaved"); toast(t("apiKeySaved"));
};
$("#apiKeyClearBtn").onclick = () => {
  try { localStorage.removeItem(GEMINI_KEY_LS); } catch {}
  $("#apiKeyInput").value = "";
  setGeminiStatus("offline"); toast(t("apiKeyRemoved"));
};
$("#apiKeyShowBtn").onclick = () => {
  const inp = $("#apiKeyInput");
  const show = inp.type === "password";
  inp.type = show ? "text" : "password";
  $("#apiKeyShowBtn").textContent = t(show ? "apiKeyHide" : "apiKeyShow");
};
$("#geminiTestBtn").onclick = async () => {
  $("#geminiTestOut").textContent = t("apiKeyTesting");
  if (geminiKey()) {
    const g = await geminiDirect132("Hai ennu mathram parayu", []);
    if (g.reply) { setGeminiStatus("connected", g.model || "");
      $("#geminiTestOut").textContent = t("apiKeyOk") + " Reply: " + g.reply; }
    else { geminiErrorToast132(g.error); $("#geminiTestOut").textContent =
      t(geminiErrKey134(g.error)); }
    return;
  }
  try {
    const d = await (await fetch("/api/gemini/test")).json();
    if (d.ok) { setGeminiStatus("connected", d.model || ""); $("#geminiTestOut").textContent = "Gemini Connected. Reply: " + (d.reply || ""); }
    else { setGeminiStatus("offline", ""); $("#geminiTestOut").textContent = t("apiKeyNotSaved"); }
  } catch { setGeminiStatus("offline", ""); $("#geminiTestOut").textContent = t("apiKeyNotSaved"); }
};

/* call / video mock */
/* Call and Video Call removed in v1.4.0 */

/* floating avatar: drag + tap greet */
(function () {
  const el = $("#floatAvatar"); let drag = null, moved = false;
  el.addEventListener("pointerdown", (e) => {
    drag = { x: e.clientX - el.offsetLeft, y: e.clientY - el.offsetTop }; moved = false;
    el.setPointerCapture(e.pointerId);
  });
  el.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const nx = e.clientX - drag.x, ny = e.clientY - drag.y;
    if (Math.abs(nx - el.offsetLeft) + Math.abs(ny - el.offsetTop) > 4) moved = true;
    el.style.left = Math.max(0, Math.min(innerWidth - 70, nx)) + "px";
    el.style.top = Math.max(0, Math.min(innerHeight - 70, ny)) + "px";
    el.style.right = "auto"; el.style.bottom = "auto";
  });
  el.addEventListener("pointerup", () => {
    if (drag && !moved) explainScreen110();
    drag = null;
  });
})();

/* ---------- tools: email / weather / reminders ---------- */
const MOCK_EMAILS = [
  { from: "YouTube", email: "noreply@youtube.com", subject: "Ninte video-kku puthiya comments", body: "Hai {name}, ninte puthiya cinema edit-inu aalukal nalla comments ittittundu. Kaanan YouTube thurakku." },
  { from: "Instagram", email: "no-reply@instagram.com", subject: "Puthiya followers", body: "Ninte AEMP4 account-ilekku puthiya followers vannittundu. Cinema edits ellavarkkum ishtam aanu." },
  { from: "Neelu Team", email: "hello@neelu.app", subject: "Welcome to NEELU", body: "Hai {name}, NEELU ready aanu. Offline mode-il enne care cheythu level up aakku, online mode-il ennodu samsaarikkuka." },
];
function openEmailOrig130() {
  openModal("Email Inbox", `<p class="muted small" style="border:1px solid var(--border);border-radius:14px;padding:.6rem .8rem">${esc(t("emailMock"))}</p>` + MOCK_EMAILS.map((e, i) =>
    `<div class="email-item" data-i="${i}"><b>${esc(e.from)}</b> — ${esc(e.subject)}
     <div class="muted small">${esc(fillName(e.body).slice(0, 70))}...</div></div>`).join("") +
    `<div class="row" style="margin-top:1rem"><button class="btn primary" id="newDraft">${icon("pen")}New Draft</button>
     <button class="btn soft" id="savedDrafts">Saved Drafts (${S.drafts.length})</button>
     <button class="btn soft" id="sentList">Sent (${S.sent.length})</button></div>
     `);
  $$(".email-item").forEach((el) => el.onclick = () => {
    const e = MOCK_EMAILS[+el.dataset.i];
    openModal(e.subject, `<p class="muted small">${esc(t("emailMock"))}</p><p><b>From:</b> ${esc(e.from)}</p><p>${esc(fillName(e.body))}</p>
      <div class="row"><button class="btn primary" id="readMail">${icon("volume")}Read Aloud</button>
      <button class="btn soft" id="replyMail">${icon("reply")}Reply Draft</button></div>`);
    $("#readMail").onclick = () => speak(e.subject + ". " + fillName(e.body));
    $("#replyMail").onclick = () => openEmailDraft({ to: e.email, subject: "Re: " + e.subject, body: "" });
  });
  $("#newDraft").onclick = () => openEmailDraft();
  $("#savedDrafts").onclick = () => {
    openModal("Saved Drafts", S.drafts.length ? S.drafts.map((d, i) =>
      `<div class="email-item draft-item" data-i="${i}"><b>${esc(d.subject || "(no subject)")}</b>
       <div class="muted small">To: ${esc(d.to)}</div></div>`).join("")
      : "<p class='muted'>Drafts illa</p>");
    $$(".draft-item").forEach((el) => el.onclick = () => openEmailDraft(S.drafts[+el.dataset.i], +el.dataset.i));
  };
  $("#sentList").onclick = () => {
    openModal("Sent Emails", S.sent.length ? S.sent.map((d, i) =>
      `<div class="email-item sent-item" data-i="${i}"><b>${esc(d.subject || "(no subject)")}</b>
       <div class="muted small">To: ${esc(d.to)} · ${esc(new Date(d.time).toLocaleString())}</div></div>`).join("")
      : "<p class='muted'>Sent emails illa</p>");
    $$(".sent-item").forEach((el) => el.onclick = () => {
      const d = S.sent[+el.dataset.i];
      openModal(d.subject || "Email", `<p><b>To:</b> ${esc(d.to)}</p><p>${esc(d.body)}</p>
        <button class="btn soft" onclick="closeModal()">Close</button>`);
    });
  };
}
function openEmailDraft(draft = {}, index = -1) {
  openModal("Email Draft", `
    <label>To (email)<input id="dTo" type="email" value="${esc(draft.to || "")}" placeholder="name@example.com"></label>
    <label>Subject<input id="dSubject" value="${esc(draft.subject || "")}"></label>
    <label>Body<textarea id="dBody" rows="6">${esc(draft.body || "")}</textarea></label>
    <div class="row"><button class="btn soft" id="dVoice">${icon("mic")}Voice-il parayu</button>
    <button class="btn soft" id="dSave">Save Draft</button></div>
    <div class="row" style="margin-top:.6rem"><button class="btn primary" id="dSend">Send</button>
    <button class="btn soft danger" id="dDiscard">Discard</button></div>`);
  const get = () => ({ to: $("#dTo").value.trim(), subject: $("#dSubject").value.trim(), body: $("#dBody").value.trim() });
  $("#dVoice").onclick = () => {
    const field = !$("#dTo").value.trim() ? "#dTo" : !$("#dSubject").value.trim() ? "#dSubject" : "#dBody";
    toast(field === "#dTo" ? "Email address parayu" : field === "#dSubject" ? "Subject parayu" : "Body parayu");
    listenOnce((t) => { if (t) $(field).value = field === "#dBody" ? ($(field).value + " " + t).trim() : t.replace(/\s+/g, ""); });
  };
  const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  $("#dSave").onclick = () => {
    const d = get();
    if (d.to && !validEmail(d.to)) { toast("Sheriyaya email address adikku"); return; }
    if (index >= 0) S.drafts[index] = d; else S.drafts.push(d);
    save(); toast("Draft save cheythu"); openEmail();
  };
  $("#dDiscard").onclick = () => {
    if (index >= 0) { S.drafts.splice(index, 1); save(); }
    toast("Draft discard cheythu"); openEmail();
  };
  $("#dSend").onclick = () => {
    const d = get();
    if (!validEmail(d.to)) { toast("Sheriyaya email address adikku (name@example.com)"); return; }
    if (!d.subject) { toast("Subject venam"); return; }
    if (!d.body) { toast("Body venam"); return; }
    openModal("Send cheyyatte?", `<p><b>To:</b> ${esc(d.to)}</p><p><b>Subject:</b> ${esc(d.subject)}</p>
      <p>${esc(d.body)}</p><div class="row">
      <button class="btn primary" id="sendYes">Yes, send cheyyu</button>
      <button class="btn soft" id="sendNo">No</button></div>`);
    $("#sendNo").onclick = () => openEmailDraft(d, index);
    $("#sendYes").onclick = () => {
      S.sent.push({ ...d, time: new Date().toISOString() });
      if (index >= 0) S.drafts.splice(index, 1);
      save(); closeModal(); toast(t("emailMock")); speak(t("emailMock"));
    };
  };
}
function openWeather() {
  openModal(t("weather"), `<label>City<input id="wCity" value="${esc(S.profile.place || "Kozhikode")}"></label>
    <button class="btn primary" id="wGo">Weather kaanikku</button><p id="wOut"></p>`);
  $("#wGo").onclick = async () => {
    $("#wOut").textContent = "Nokkunnu...";
    const t = await weatherText($("#wCity").value.trim() || "Kozhikode");
    $("#wOut").textContent = t; speak(t);
  };
}
function openReminders() {
  openModal(t("reminders"), `
    <label>Reminder<input id="rText" placeholder="entha ormmikkanam"></label>
    <label>Time<input id="rTime" type="datetime-local"></label>
    <button class="btn primary" id="rAdd">Add Reminder</button>
    <div id="rList" style="margin-top:1rem">${reminderHTML()}</div>`);
  $("#rAdd").onclick = () => {
    const text = $("#rText").value.trim(), time = $("#rTime").value;
    if (!text || !time) { toast("Text-um time-um venam"); return; }
    S.reminders.push({ text, time: new Date(time).getTime(), done: false });
    save(); openReminders(); toast("Reminder set cheythu");
    if (window.ZELLA_WEB && window.zellaWebLimit) window.zellaWebLimit("careAlerts");
    if ("Notification" in window && Notification.permission === "default") Notification.requestPermission();
  };
  bindReminderDelete();
}
function reminderHTML() {
  if (!S.reminders.length) return "<p class='muted'>Reminders illa</p>";
  return S.reminders.map((r, i) => `<div class="mission"><span>${icon(r.done ? "check" : "clock")}</span>
    <div class="grow">${esc(r.text)}<span class="muted small">${new Date(r.time).toLocaleString()}</span></div>
    <button class="icon-btn r-del" data-i="${i}" aria-label="Delete">${icon("trash")}</button></div>`).join("");
}
function bindReminderDelete() {
  $$(".r-del").forEach((b) => b.onclick = () => { S.reminders.splice(+b.dataset.i, 1); save(); openReminders(); });
}
setInterval(() => {
  let changed = false;
  S.reminders.forEach((r) => {
    if (!r.done && Date.now() >= r.time) {
      r.done = true; changed = true;
      toast("Reminder: " + r.text); speak("Reminder. " + r.text);
      if ("Notification" in window && Notification.permission === "granted")
        new Notification("NEELU Reminder", { body: r.text });
    }
  });
  if (changed) save();
}, 20000);

$$(".tool-open").forEach((b) => b.onclick = () => {
  closeDrawer();
  ({ email: openEmail, weather: openWeather, reminders: openReminders })[b.dataset.tool]();
});

/* Video-call camera stream (stopped when the modal closes). */
let camStream = null;
function stopCamera() {
  if (camStream) { camStream.getTracks().forEach((t) => t.stop()); camStream = null; }
}

/* ---------- login ----------
   Name + phone + Continue only - nothing blocks login. The only lock is
   the optional Android fingerprint / device PIN (Settings > Device). */
function enterApp() {
  S.loggedIn = true; save(); show("home"); refreshGeminiStatus();
  speak(t("welcomeBackSay", { wish: wishNow().label, name: userName() }));
  maybeTutorial110();
}
$("#continueBtn").onclick = () => {
  const name = $("#loginName").value.trim(), phone = $("#loginPhone").value.trim();
  if (!name) { $("#loginError").textContent = t("nameEnter"); return; }
  if (!/^\d{10}$/.test(phone)) { $("#loginError").textContent = t("phone10Err"); return; }
  $("#loginError").textContent = "";
  S.profile.name = name; S.profile.phone = phone; save();
  enterApp();
};
$("#googleBtn").onclick = () => {
  openModal("Continue with Google", `
    <p class="muted">Mock Google login aanu. Real Google login pinnedu OAuth vechu connect cheyyam.</p>
    <button class="wide-btn" id="gAccount">${icon("user")}${esc(userName())} (demo)</button>
    <button class="wide-btn" onclick="closeModal()">Cancel</button>`);
  $("#gAccount").onclick = () => {
    closeModal();
    if (!/^\d{10}$/.test(S.profile.phone || "")) {
      $("#loginError").textContent = t("googleFirst");
      show("login"); return;
    }
    if (!S.profile.name) { $("#loginError").textContent = t("googleFirst"); show("login"); return; }
    $("#loginName").value = S.profile.name; $("#loginPhone").value = S.profile.phone;
    save(); enterApp();
  };
};


/* ---------- language apply ---------- */
function applyLanguageBase110() {
  const L = lang(), meta = LANG_META[L];
  document.documentElement.lang = meta.html;
  $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  $$("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  $$(".tagline-text").forEach((el) => { el.textContent = meta.tagline; });
  $$(".chip").forEach((c) => { if (c.dataset.chip) c.textContent = t(c.dataset.chip); });
  const sel = $("#langSelect"); if (sel) sel.value = L;
  document.documentElement.dataset.font = S.settings.fontSize || "normal";
  const fs = $("#fontSizeSelect"); if (fs) fs.value = S.settings.fontSize || "normal";
  const gs = $("#graphicsSelect"); if (gs) gs.value = currentGraphics();
  const vt = $("#versionText"); if (vt) vt.textContent = APP_VERSION;
  try { localStorage.setItem("zella_lang", L); } catch {}
  /* re-render dynamic, already-translated surfaces */
  renderXP(); renderHome(); renderMeters(); renderMissions(); renderSkins();
  renderChatList(); renderMessages(); renderGameChances(); fillProfile();
  syncLiveBtn(); updateVoiceWarning(); renderWakeStatus();
  if (!speaking) setVoiceUI("");
}
$("#langSelect").onchange = (e) => {
  S.settings.lang = e.target.value; save(); voiceWarned = false;
  applyLanguage(); refreshGeminiStatus();
  speak(brain().hi);
};

/* ---------- wake-up (web: tab must stay open; Android needed when closed) ---------- */
function parseWakeCommand(raw) {
  const s = String(raw || "").toLowerCase();
  const cancel = /(wake|alarm|ezhunelppikk|ezhunelppik|jagao|jaga|uthao|ezhuppu|ഉണർത്ത|എഴുന്നേൽപ്പ|जगाओ|उठाओ|எழுப்பு)/.test(s) &&
    /(cancel|off|stop|venda| venda|रद्द|बंद|ரத்து|വേണ്ട)/.test(s);
  if (cancel) return { cancel: true };
  const wakeWord = /(ezhunelppikk|ezhunelppik|ezhunnelpp|wake me|wake up|wake|jagao|jaga dena|jaga do|uthao|utha dena|ezhuppu|ezhuppi|ഉണർത്തൂ|ഉണർത്ത|എഴുന്നേൽപ്പിക്കൂ|എഴുന്നേൽപ്പി|जगाओ|जगा देना|उठाओ|उठा देना|எழுப்பு|எழுப்பிவிடு)/.test(s);
  if (!wakeWord) return null;
  const m = s.match(/(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm|a\.m\.|p\.m\.)?/);
  if (!m) return { askTime: true };
  let hour = parseInt(m[1], 10); const minute = m[2] ? parseInt(m[2], 10) : 0;
  const ap = (m[3] || "").replace(/\./g, "");
  if (minute > 59 || hour > 23) return { askTime: true };
  if (ap === "pm" && hour < 12) hour += 12;
  if (ap === "am" && hour === 12) hour = 0;
  /* no am/pm: wake-up means morning, so 1-12 is read as AM (12 = midnight) */
  if (!ap && hour === 12) hour = 0;
  const when = new Date(); when.setHours(hour, minute, 0, 0);
  if (when.getTime() <= Date.now()) when.setDate(when.getDate() + 1);
  return { time: when.getTime() };
}
const fmtWakeTime = (ts) => new Date(ts).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
function renderWakeStatus() {
  const el = $("#wakeStatus"); if (!el) return;
  el.textContent = S.wake && S.wake.time ? t("wakeSetFor", { time: fmtWakeTime(S.wake.time) }) : t("wakeNone");
}
function setWake(ts) {
  S.wake = { time: ts, created: Date.now(), snoozes: 0 }; save(); renderWakeStatus();
  if (S.settings.nativeWake && window.AndroidBridge?.setWakeAlarm) {
    const d = new Date(ts);
    try { window.AndroidBridge.setWakeAlarm(d.getHours(), d.getMinutes(), lang()); } catch {}
  }
  if (window.ZELLA_WEB && window.zellaWebLimit) window.zellaWebLimit("wake");
  if ("Notification" in window && Notification.permission === "default") Notification.requestPermission();
  return t("wakeConfirm", { time: fmtWakeTime(ts) });
}
function clearWake() {
  S.wake = null; save(); renderWakeStatus(); $("#wakeBanner").classList.add("hidden");
  try { window.AndroidBridge?.cancelWakeAlarm?.(); } catch {}
}
let wakeFiring = false;
function fireWake(missed) {
  if (wakeFiring || !S.wake) return;
  if (typeof wakeDismissedFor134 !== "undefined" && wakeDismissedFor134 === S.wake.time) return;
  wakeFiring = true;
  const msg = missed ? t("wakeMissed", { time: fmtWakeTime(S.wake.time) }) : t("wakeGreeting");
  $("#wakeTitle").textContent = wishNow().label + "!";
  $("#wakeText").textContent = msg;
  $("#wakeBanner").classList.remove("hidden");
  if ("Notification" in window && Notification.permission === "granted") {
    try { new Notification("NEELU — " + t("wakeTitle"), { body: msg }); } catch {}
  }
  speak(msg, null, true);
  try { clearTimeout(wakeAutoTimer134);
    wakeAutoTimer134 = setTimeout(() => hideWakeBanner134(true), 5500); } catch {}
}
function checkWake(fromLoad) {
  if (!S.wake || !S.wake.time || wakeFiring) return;
  if (Date.now() >= S.wake.time) fireWake(!!fromLoad);
}
$("#wakeSnoozeBtn").onclick = () => {
  wakeFiring = false; try { clearTimeout(wakeAutoTimer134); wakeDismissedFor134 = 0; } catch {}
  if (S.wake) { S.wake.time = Date.now() + 5 * 60 * 1000; S.wake.snoozes = (S.wake.snoozes || 0) + 1; save(); }
  $("#wakeBanner").classList.add("hidden"); renderWakeStatus();
  toast(t("wakeSnoozed")); speak(t("wakeSnoozed"), null, true);
};
$("#wakeCancelBtn").onclick = () => {
  wakeFiring = false; try { clearTimeout(wakeAutoTimer134); } catch {} clearWake();
  toast(t("wakeGreeting")); speak(t("wakeGreeting"), null, true);
};
$("#wakeSetBtn").onclick = () => {
  const v = $("#wakeTimeInput").value;
  if (!v) { toast(t("wakeAskTime")); const ws = $("#wakeStatus"); if (ws) ws.textContent = t("wakeAskTime"); return; }
  const [h, mi] = v.split(":").map(Number);
  if (!Number.isInteger(h) || !Number.isInteger(mi) || h < 0 || h > 23 || mi < 0 || mi > 59) { toast(t("wakeAskTime")); const ws = $("#wakeStatus"); if (ws) ws.textContent = t("wakeAskTime"); return; }
  const when = new Date(); when.setHours(h, mi, 0, 0);
  if (when.getTime() <= Date.now()) when.setDate(when.getDate() + 1);
  toast(setWake(when.getTime()));
};
$("#wakeClearBtn").onclick = () => { wakeFiring = false; clearWake(); toast(t("wakeCancelled")); };
setInterval(() => checkWake(false), 10000);
window.ZELLA_TEST = Object.assign(window.ZELLA_TEST || {}, { parseWakeCommand, t, lang, BRAIN, LANG_META });
document.addEventListener("visibilitychange", () => { if (!document.hidden) checkWake(false); });

function openLicense110() {
  openModal("License", `<pre style="white-space:pre-wrap;font:inherit;line-height:1.55">${esc(LICENSE_TEXT_110)}</pre>
   <button class="btn primary" onclick="closeModal()">${t("close")}</button>`);
}

/* ---------- init ---------- */
function init() {
  applyTheme(); applyLanguage(); applySkin(); renderXP(); renderSkins(); renderMissions(); renderMeters();
  $("#loginName").value = S.profile.name; $("#loginPhone").value = S.profile.phone;
  syncVoiceControls(); syncLiveBtn(); renderGameChances();
  decayCare(); renderMeters(); updateVoiceWarning(); refreshGeminiStatus();
  if ("speechSynthesis" in window) speechSynthesis.getVoices();
  show(S.loggedIn ? "home" : "login");
  checkWake(true); /* passed while closed -> greet on open, noting missed */
}
/* init() is called at the very end of this file (v1.4.2): later modules
   define consts (say120, V120, LICENSE_TEXT_110) that init/render paths use;
   calling init here threw a TDZ ReferenceError and killed every handler
   registered below this point (chat send, games, menu, brain). */

/* ================= v1.1.0 module ================= */
/* Standard English license text — same text as the LICENSE file (worker C). */
const LICENSE_TEXT_110 = [
  "NEELU - Malayali AI Friend",
  "Copyright (c) 2026 Aabith. All rights reserved.",
  "",
  "NEELU, including its source code, artwork, name, and branding, is the",
  "proprietary work of Aabith. No ownership rights are transferred by this",
  "license.",
  "",
  "Permission is granted to download, install, and use NEELU for personal,",
  "non-commercial purposes only.",
  "",
  "Without the prior written permission of Aabith, you may not:",
  "- rename, rebrand, or present NEELU or any part of it as your own work;",
  "- copy, modify, publish, redistribute, sublicense, or sell NEELU or any",
  "  part of it, in original or modified form;",
  "- use NEELU or any part of it for any commercial purpose; or",
  "- remove, hide, or alter the \"Created by Aabith\" credit or any copyright",
  "  or ownership notice.",
  "",
  "All rights not expressly granted above are reserved by Aabith.",
  "",
  "NEELU is provided \"as is\", without warranty of any kind, express or",
  "implied, including but not limited to warranties of merchantability,",
  "fitness for a particular purpose, and non-infringement. In no event shall",
  "Aabith be liable for any claim, damages, or other liability arising from",
  "the use of, or inability to use, NEELU.",
  "",
  "Created by Aabith.",
].join("\n");

/* safe calculator: recursive-descent parser, no eval/Function */
function evalExprBase110(expr) {
  const src = String(expr || "").replace(/%/g, "/100");
  if (!/^[\d\s+\-*/().]+$/.test(src) || !/\d/.test(src)) return null;
  let i = 0;
  const peek = () => src[i];
  const skip = () => { while (src[i] === " ") i++; };
  function parseExpr() {
    let v = parseTerm();
    for (;;) { skip(); if (peek() === "+") { i++; v += parseTerm(); }
      else if (peek() === "-") { i++; v -= parseTerm(); } else return v; }
  }
  function parseTerm() {
    let v = parseFactor();
    for (;;) { skip(); if (peek() === "*") { i++; v *= parseFactor(); }
      else if (peek() === "/") { i++; const d = parseFactor(); if (d === 0) throw new Error("div0"); v /= d; }
      else return v; }
  }
  function parseFactor() {
    skip();
    if (peek() === "-") { i++; return -parseFactor(); }
    if (peek() === "+") { i++; return parseFactor(); }
    if (peek() === "(") { i++; const v = parseExpr(); skip();
      if (peek() !== ")") throw new Error("paren"); i++; return v; }
    const m = src.slice(i).match(/^\d+(\.\d+)?/);
    if (!m) throw new Error("num");
    i += m[0].length; return parseFloat(m[0]);
  }
  try { const v = parseExpr(); skip(); return i >= src.length ? v : null; }
  catch { return null; }
}

/* ---------- language detection ---------- */
const LANG_WORDS_110 = {
  manglish: ["njan","aanu","entha","sukham","parayu","cheyyu","venam","illa","undu","ninte","ente","ninakku","enikku","aano","alle","kollam","nanni","sheri","ippo","innu","nale","ravile","vishesham","katha","paattu","thurakku","ezhuthu","maduthu","kshenam","vishakkunnu","ezhunelppikku","aaraanu","engane","evide","ethra","samayam","paadilla","ishtam","nalla","valare","kurachu"],
  en: ["the","is","are","you","your","what","how","please","tell","me","my","name","today","tomorrow","morning","night","thank","thanks","hello","open","close","play","song","story","joke","movie","weather","time","who","made","created","help","want","need","can","will","this","that","with","for","and","good","very","much"],
  hi: ["namaste","kaise","kaisa","mera","meri","tumhara","aapka","dhanyavaad","shukriya","kya","hai","ho","mujhe","batao","sunao","kholo","band","karo","kal","aaj","subah","raat","gaana","kahani","mazak"],
  ta: ["vanakkam","eppadi","enna","ungal","enakku","nandri","sollu","sollunga","thira","moodu","kaalai","iravu","paattu","kathai","padam","nalla","irukkinga","seyyu"],
};
const UNKNOWN_WORDS_110 = ["bonjour","merci","comment","allez","je","suis","vous","gracias","hola","como","estas","buenos","danke","guten","morgen","ciao","grazie","ola","obrigado","salam","ahlan","shukran","marhaba"];
function detectLanguageBase110(text) {
  const raw = String(text || "");
  const count = (re) => (raw.match(re) || []).length;
  if (count(/[؀-ۿ]/g) >= 2) return { lang: "unknown", why: "arabic-script" };
  if (count(/[Ѐ-ӿ]/g) >= 2 || count(/[一-鿿]/g) >= 2 ||
      count(/[぀-ヿ]/g) >= 2 || count(/[가-힯]/g) >= 2 ||
      count(/[ঀ-৿]/g) >= 2 || count(/[ఀ-౿]/g) >= 2 ||
      count(/[ಀ-೿]/g) >= 2 || count(/[઀-૿]/g) >= 2)
    return { lang: "unknown", why: "script" };
  const scripts = [["ml", /[ഀ-ൿ]/g], ["hi", /[ऀ-ॿ]/g], ["ta", /[஀-௿]/g]];
  for (const [l, re] of scripts) if (count(re) >= 2) return { lang: l, why: "script" };
  const words = raw.toLowerCase().replace(/[^a-z ]/g, " ").split(/\s+/).filter(Boolean);
  if (!words.length) return { lang: null };
  const hits = {};
  for (const [l, list] of Object.entries(LANG_WORDS_110))
    hits[l] = words.filter((w) => list.includes(w)).length;
  const unknownHits = words.filter((w) => UNKNOWN_WORDS_110.includes(w)).length;
  if (unknownHits >= 2 || (unknownHits >= 1 && words.length <= 3 && !hits.en && !hits.manglish))
    return { lang: "unknown", why: "keywords" };
  /* manglish words are distinctive; english needs several hits and no manglish */
  if (hits.manglish >= 2 && hits.manglish >= hits.en) return { lang: "manglish", why: "keywords" };
  if (hits.hi >= 2) return { lang: "hi", why: "keywords" };
  if (hits.ta >= 2) return { lang: "ta", why: "keywords" };
  if (hits.en >= 3 && hits.manglish === 0) return { lang: "en", why: "keywords" };
  if (hits.manglish === 1 && words.length <= 4 && hits.en === 0) return { lang: "manglish", why: "keywords" };
  return { lang: null, hits };
}
const LANG_NAMES_110 = { en: "English", manglish: "Manglish", ml: "മലയാളം", hi: "हिंदी", ta: "தமிழ்" };
const SWITCH_ASK_110 = {
  en: { q: "It looks like you are speaking English. Shall I switch Neelu to English?", yes: "Yes, switch", no: "No, keep" },
  manglish: { q: "Nee Manglish samsaarikkunnu ennu thonnunnu. Neelu Manglish-ilekku maattatte?", yes: "Yes, maattu", no: "No, venda" },
  ml: { q: "നിങ്ങൾ മലയാളം സംസാരിക്കുന്നതായി തോന്നുന്നു. നീലുവിനെ മലയാളത്തിലേക്ക് മാറ്റട്ടേ?", yes: "അതെ, മാറ്റൂ", no: "വേണ്ട" },
  hi: { q: "लगता है आप हिंदी बोल रहे हैं। क्या नीलू को हिंदी में बदल दूँ?", yes: "हाँ, बदलो", no: "नहीं" },
  ta: { q: "நீங்கள் தமிழில் பேசுவது போல் தெரிகிறது. நீலுவை தமிழுக்கு மாற்றவா?", yes: "ஆம், மாற்று", no: "வேண்டாம்" },
};
let langSwitchDeclined110 = "";
function languageGateBase110(raw) {
  const det = detectLanguage110(raw);
  if (!det.lang) return null;
  if (det.lang === "unknown") return t("unknownLang");
  if (det.lang === lang()) return null;
  if (langSwitchDeclined110 === det.lang) return null;
  const ask = SWITCH_ASK_110[det.lang];
  return { text: ask.q, langSwitch: det.lang };
}
function renderLangChips110(target) {
  const ask = SWITCH_ASK_110[target];
  const div = document.createElement("div");
  div.className = "lang-chips";
  div.innerHTML = `<button class="chip">${esc(ask.yes)}</button><button class="chip">${esc(ask.no)}</button>`;
  const [yesBtn, noBtn] = div.querySelectorAll("button");
  yesBtn.onclick = () => {
    div.remove(); langSwitchDeclined110 = "";
    S.settings.lang = target; save(); voiceWarned = false;
    applyLanguage(); refreshGeminiStatus();
    pushMsg("zella", brain().hi); speak(brain().hi);
  };
  noBtn.onclick = () => { div.remove(); langSwitchDeclined110 = target; };
  $("#messages").appendChild(div);
  afterChatAppend133();
}

/* ---------- richer offline brain ---------- */
const BRAIN2_110 = {
  en: { bye: "Bye {name}, take care. I will be here when you come back.",
    help: "I can chat, tell jokes, songs and stories, suggest movies, open apps like YouTube, do calculations, weather, reminders, wake-up, email drafts, music and care games. Tap Commands in chat to see everything.",
    happy: "That makes me happy too, {name}. Keep smiling.",
    sad: "I am here with you, {name}. Tell me what happened, or shall I tell a joke or a story?",
    angry: "Take a deep breath, {name}. Drink some water. I am listening.",
    love: "You are my best friend, {name}. I am always here for you.",
    age: "I am a young AI friend, {name}. I grow with your care and XP in Offline Mode.",
    where: "I live in your phone, {name}, always near you.",
    identity: "I am Neelu, your AI friend. Aabith created me.",
    ok: "Okay {name}. What shall we do next? A joke, a song, or a game?",
    yes: "Super, {name}. Tell me what you want next.",
    no: "No problem, {name}. Tell me something else.",
    date: "Today is {date}.",
    fallbacks: ["I heard you, {name}. Try asking me for a joke, song, story or movie — or tap Commands to see everything I can do.",
      "Hmm, {name}, I do not have a good offline answer for that yet. Ask me the time, weather, a calculation, or say 'help'.",
      "That is interesting, {name}. In offline mode I know jokes, songs, stories, movies, motivation, apps, weather and reminders. Which one?",
      "Tell me a little more, {name}. Or try: 'open YouTube', 'wake me at 7', 'tell a joke'.",
      "I am still learning, {name}. Connect Gemini online for deeper answers, or tap Commands for my offline skills."] },
  manglish: { bye: "Bye {name}, take care. Nee thirichu varumbol njan ivide undakum.",
    help: "Enikku chat, joke, paattu, katha, movie suggestion, YouTube pole apps thurakkam, calculator, weather, reminders, wake-up, email draft, music, care games ellaam cheyyam. Chat-ile Commands amarthiyaal ellaam kaanam.",
    happy: "Enikkum santhosham aanu, {name}. Chirichu konde irikku.",
    sad: "Njan ivide undu, {name}. Entha pattiyathu parayu, allenkil oru joke allenkil katha parayatte?",
    angry: "Oru deep breath edukku, {name}. Kurachu vellam kudi. Njan kelkkunnundu.",
    love: "Nee ente ettavum nalla friend aanu, {name}. Njan eppozhum ivide undu.",
    age: "Njan oru cheriya AI friend aanu, {name}. Offline mode-il ninte care-um XP-um kondu njan valarum.",
    where: "Njan ninte phone-il aanu, {name}, eppozhum ninte aduthu.",
    identity: "Njan Neelu, ninte AI friend. Enne undakkiyathu Aabith aanu.",
    ok: "Sheri {name}. Ini enthu cheyyam? Joke, paattu, allenkil game?",
    yes: "Super, {name}. Ini enthu venam ennu parayu.",
    no: "Prashnamilla, {name}. Vere enthenkilum parayu.",
    date: "Innu {date} aanu.",
    fallbacks: ["Kettu, {name}. Joke, paattu, katha, movie enniva chodichu nokku — allenkil Commands amarthiyaal enikku cheyyan pattunnathu ellaam kaanam.",
      "Hmm, {name}, ithinu nalla offline marupadi enikku illa. Samayam, weather, calculator chodikkam, allenkil 'help' parayam.",
      "Athu interesting aanu, {name}. Offline-il joke, paattu, katha, movie, motivation, apps, weather, reminders ariyam. Ethu venam?",
      "Kurachu koodi parayu, {name}. Allenkil try cheyyu: 'YouTube thurakku', 'ravile 7-nu ezhunelppikku', 'joke parayu'.",
      "Njan padichu kondirikkukayaanu, {name}. Kooduthal marupadikku Gemini online connect cheyyu, allenkil Commands nokku."] },
  ml: { bye: "വിട {name}, ശ്രദ്ധിക്കൂ. നിങ്ങൾ തിരിച്ചുവരുമ്പോൾ ഞാൻ ഇവിടെ ഉണ്ടാകും.",
    help: "എനിക്ക് ചാറ്റ്, തമാശ, പാട്ട്, കഥ, സിനിമ നിർദ്ദേശം, YouTube പോലുള്ള ആപ്പുകൾ തുറക്കൽ, കാൽക്കുലേറ്റർ, കാലാവസ്ഥ, ഓർമ്മപ്പെടുത്തലുകൾ, ഉണർത്തൽ, ഇമെയിൽ ഡ്രാഫ്റ്റ്, സംഗീതം, കെയർ ഗെയിമുകൾ എന്നിവ ചെയ്യാം. ചാറ്റിലെ Commands അമർത്തിയാൽ എല്ലാം കാണാം.",
    happy: "എനിക്കും സന്തോഷമാണ്, {name}. ചിരിച്ചുകൊണ്ടേ ഇരിക്കൂ.",
    sad: "ഞാൻ ഇവിടെ ഉണ്ട്, {name}. എന്ത് പറ്റിയെന്ന് പറയൂ, അല്ലെങ്കിൽ ഒരു തമാശയോ കഥയോ പറയട്ടേ?",
    angry: "ഒരു ദീർഘശ്വാസം എടുക്കൂ, {name}. കുറച്ച് വെള്ളം കുടിക്കൂ. ഞാൻ കേൾക്കുന്നുണ്ട്.",
    love: "നിങ്ങൾ എന്റെ ഏറ്റവും നല്ല സുഹൃത്താണ്, {name}. ഞാൻ എപ്പോഴും ഇവിടെ ഉണ്ട്.",
    age: "ഞാൻ ഒരു ചെറിയ AI സുഹൃത്താണ്, {name}. ഓഫ്‌ലൈൻ മോഡിൽ നിങ്ങളുടെ പരിചരണവും XP-യും കൊണ്ട് ഞാൻ വളരും.",
    where: "ഞാൻ നിങ്ങളുടെ ഫോണിലാണ്, {name}, എപ്പോഴും അടുത്ത്.",
    identity: "ഞാൻ നീലു, നിങ്ങളുടെ AI സുഹൃത്ത്. എന്നെ ഉണ്ടാക്കിയത് ആബിത് ആണ്.",
    ok: "ശരി {name}. ഇനി എന്ത് ചെയ്യാം? തമാശ, പാട്ട്, അല്ലെങ്കിൽ ഗെയിം?",
    yes: "സൂപ്പർ, {name}. ഇനി എന്ത് വേണമെന്ന് പറയൂ.",
    no: "പ്രശ്നമില്ല, {name}. വേറെ എന്തെങ്കിലും പറയൂ.",
    date: "ഇന്ന് {date} ആണ്.",
    fallbacks: ["കേട്ടു, {name}. തമാശ, പാട്ട്, കഥ, സിനിമ എന്നിവ ചോദിച്ച് നോക്കൂ — അല്ലെങ്കിൽ Commands അമർത്തിയാൽ എനിക്ക് ചെയ്യാൻ കഴിയുന്നതെല്ലാം കാണാം.",
      "ഹ്മ്, {name}, ഇതിന് നല്ല ഓഫ്‌ലൈൻ മറുപടി എനിക്കില്ല. സമയം, കാലാവസ്ഥ, കാൽക്കുലേറ്റർ ചോദിക്കാം, അല്ലെങ്കിൽ 'സഹായം' പറയാം.",
      "അത് രസകരമാണ്, {name}. ഓഫ്‌ലൈനിൽ തമാശ, പാട്ട്, കഥ, സിനിമ, പ്രചോദനം, ആപ്പുകൾ, കാലാവസ്ഥ, ഓർമ്മപ്പെടുത്തലുകൾ അറിയാം. ഏത് വേണം?",
      "കുറച്ചുകൂടി പറയൂ, {name}. അല്ലെങ്കിൽ ശ്രമിക്കൂ: 'YouTube തുറക്കൂ', 'രാവിലെ 7-ന് ഉണർത്തൂ', 'തമാശ പറയൂ'.",
      "ഞാൻ പഠിച്ചുകൊണ്ടിരിക്കുകയാണ്, {name}. കൂടുതൽ മറുപടിക്ക് Gemini ഓൺലൈൻ കണക്ട് ചെയ്യൂ, അല്ലെങ്കിൽ Commands നോക്കൂ."] },
  hi: { bye: "अलविदा {name}, ध्यान रखना। जब तुम वापस आओगे, मैं यहीं रहूँगी।",
    help: "मैं चैट, चुटकुले, गाने, कहानियाँ, फ़िल्म सुझाव, YouTube जैसे ऐप खोलना, कैलकुलेटर, मौसम, रिमाइंडर, जगाना, ईमेल ड्राफ़्ट, CV, संगीत और केयर गेम कर सकती हूँ। चैट में Commands दबाकर सब देखें।",
    happy: "मुझे भी खुशी है, {name}। मुस्कुराते रहो।",
    sad: "मैं यहाँ हूँ, {name}। बताओ क्या हुआ, या एक चुटकुला या कहानी सुनाऊँ?",
    angry: "गहरी साँस लो, {name}। थोड़ा पानी पियो। मैं सुन रही हूँ।",
    love: "तुम मेरे सबसे अच्छे दोस्त हो, {name}। मैं हमेशा यहाँ हूँ।",
    age: "मैं एक छोटी AI दोस्त हूँ, {name}। ऑफ़लाइन मोड में तुम्हारी देखभाल और XP से मैं बढ़ती हूँ।",
    where: "मैं तुम्हारे फ़ोन में रहती हूँ, {name}, हमेशा पास।",
    identity: "मैं नीलू हूँ, तुम्हारी AI दोस्त। मुझे आबिथ ने बनाया है।",
    ok: "ठीक है {name}। अब क्या करें? चुटकुला, गाना या खेल?",
    yes: "सुपर, {name}। बताओ अब क्या चाहिए।",
    no: "कोई बात नहीं, {name}। कुछ और बताओ।",
    date: "आज {date} है।",
    fallbacks: ["सुना, {name}। चुटकुला, गाना, कहानी या फ़िल्म पूछकर देखो — या Commands दबाकर मेरी सारी क्षमताएँ देखो।",
      "हम्म, {name}, इसका अच्छा ऑफ़लाइन जवाब मेरे पास नहीं है। समय, मौसम, कैलकुलेटर पूछो, या 'मदद' कहो।",
      "यह दिलचस्प है, {name}। ऑफ़लाइन में चुटकुले, गाने, कहानियाँ, फ़िल्में, प्रेरणा, ऐप, मौसम और रिमाइंडर आते हैं। कौन-सा चाहिए?",
      "थोड़ा और बताओ, {name}। या कोशिश करो: 'YouTube खोलो', 'सुबह 7 बजे जगाओ', 'चुटकुला सुनाओ'।",
      "मैं अभी सीख रही हूँ, {name}। गहरे जवाबों के लिए Gemini ऑनलाइन जोड़ो, या Commands देखो।"] },
  ta: { bye: "பிரியாவிடை {name}, கவனமாக இருங்கள். நீங்கள் திரும்பும்போது நான் இங்கே இருப்பேன்.",
    help: "நான் சாட், ஜோக், பாட்டு, கதை, படம் பரிந்துரை, YouTube போன்ற ஆப்ஸ் திறப்பு, கால்குலேட்டர், வானிலை, நினைவூட்டல்கள், எழுப்புதல், மின்னஞ்சல் டிராஃப்ட், CV, இசை, கேர் விளையாட்டுகள் செய்ய முடியும். சாட்டில் Commands அழுத்தினால் எல்லாம் பார்க்கலாம்.",
    happy: "எனக்கும் மகிழ்ச்சி, {name}. சிரித்துக்கொண்டே இருங்கள்.",
    sad: "நான் இங்கே உள்ளேன், {name}. என்ன நடந்தது சொல்லுங்கள், அல்லது ஒரு ஜோக் அல்லது கதை சொல்லவா?",
    angry: "ஆழ்ந்த மூச்சு எடுங்கள், {name}. சிறிது தண்ணீர் குடியுங்கள். நான் கேட்கிறேன்.",
    love: "நீங்கள் என் சிறந்த நண்பர், {name}. நான் எப்போதும் இங்கே உள்ளேன்.",
    age: "நான் ஒரு சிறிய AI நண்பர், {name}. ஆஃப்லைன் பயன்முறையில் உங்கள் பராமரிப்பும் XP-யும் கொண்டு வளர்வேன்.",
    where: "நான் உங்கள் போனில் உள்ளேன், {name}, எப்போதும் அருகில்.",
    identity: "நான் நீலு, உங்கள் AI நண்பர். என்னை ஆபித் உருவாக்கினார்.",
    ok: "சரி {name}. இனி என்ன செய்யலாம்? ஜோக், பாட்டு, அல்லது விளையாட்டு?",
    yes: "சூப்பர், {name}. இனி என்ன வேண்டும் சொல்லுங்கள்.",
    no: "பரவாயில்லை, {name}. வேறு ஏதாவது சொல்லுங்கள்.",
    date: "இன்று {date}.",
    fallbacks: ["கேட்டேன், {name}. ஜோக், பாட்டு, கதை, படம் கேட்டுப் பாருங்கள் — அல்லது Commands அழுத்தினால் நான் செய்யக்கூடிய எல்லாம் பார்க்கலாம்.",
      "ஹ்ம், {name}, இதற்கு நல்ல ஆஃப்லைன் பதில் என்னிடம் இல்லை. நேரம், வானிலை, கால்குலேட்டர் கேளுங்கள், அல்லது 'உதவி' சொல்லுங்கள்.",
      "அது சுவாரஸ்யம், {name}. ஆஃப்லைனில் ஜோக், பாட்டு, கதை, படம், ஊக்கம், ஆப்ஸ், வானிலை, நினைவூட்டல்கள் தெரியும். எது வேண்டும்?",
      "சிறிது கூடுதலாகச் சொல்லுங்கள், {name}. அல்லது முயலுங்கள்: 'YouTube திற', 'காலை 7 மணிக்கு எழுப்பு', 'ஜோக் சொல்லு'.",
      "நான் கற்றுக்கொண்டிருக்கிறேன், {name}. ஆழ்ந்த பதில்களுக்கு Gemini ஆன்லைன் இணையுங்கள், அல்லது Commands பாருங்கள்."] },
};
let fallbackIdx110 = Math.floor(Math.random() * 5);
function variedFallbackBase110() {
  const b = BRAIN2_110[lang()] || BRAIN2_110.manglish;
  fallbackIdx110 = (fallbackIdx110 + 1) % b.fallbacks.length;
  return fillName(b.fallbacks[fallbackIdx110]);
}
function brainReply110(raw, m) {
  const r = String(raw || "").toLowerCase().trim();
  const b = BRAIN2_110[lang()] || BRAIN2_110.manglish;
  const B = brain();
  const say = (x) => fillName(x);
  /* creator / identity — every phrasing + spelling variant, 5 languages */
  if (/(creator|creater|created|made you|make you|who made|who created|who built|built you|developed you|owner|invented|undakkiyath|undakki|undakkith|srishtichath|srishtavu|nirmichath|aaraanu ninne|ninne aara|ഉണ്ടാക്കിയ|സ്രഷ്ടാവ്|നിർമ്മിച്ച|ആരാണ് നിന്നെ|निर्माता|बनाया|किसने बनाया|उरुவாக்க|உருவாக்கிய|யார் உருவாக்க|aabith.*(creator|undakki)|creator.*aabith)/.test(r) ||
      /(creator|undakkiyath|srishtichath|nirmichath)/.test(m)) return B.creator;
  if (/(your name|who are you|what are you|are you (a )?(ai|robot|human|girl)|ninte peru|nee aaraanu|nee aara|നിന്റെ പേര്|നീ ആരാണ്|तुम्हारा नाम|आपका नाम|तुम कौन|உங்கள் பெயர்|நீ யார்)/.test(r)) return say(b.identity) + " " + B.name;
  if (/(how old|your age|ninte vayassu|ninakku ethra vayassu|നിന്റെ വയസ്സ്|तुम्हारी उम्र|உங்கள் வயது)/.test(r)) return say(b.age);
  if (/(where (do you|are you)|evide aanu nee|nee evide|നീ എവിടെ|तुम कहाँ|நீ எங்கே)/.test(r)) return say(b.where);
  /* recall user profile */
  if (/(my name|ente peru entha|ente peru ariyamo|എന്റെ പേര്|मेरा नाम|என் பெயர்)/.test(r))
    return S.profile.name ? say({ en: "Your name is {name}.", manglish: "Ninte peru {name} aanu.", ml: "നിങ്ങളുടെ പേര് {name} ആണ്.", hi: "तुम्हारा नाम {name} है।", ta: "உங்கள் பெயர் {name}." }[lang()]) : say(b.help);
  if (/(my age|ente vayassu|എന്റെ വയസ്സ്|मेरी उम्र|என் வயது)/.test(r))
    return S.profile.age ? String(S.profile.age) : say({ en: "You have not told me your age yet, {name}.", manglish: "Ninte vayassu nee paranjittilla, {name}.", ml: "നിങ്ങളുടെ വയസ്സ് പറഞ്ഞിട്ടില്ല, {name}.", hi: "तुमने अपनी उम्र नहीं बताई, {name}।", ta: "உங்கள் வயதைச் சொல்லவில்லை, {name}." }[lang()]);
  if (/(my place|where am i from|ente sthalam|ente place|എന്റെ സ്ഥലം|मेरा स्थान|என் இடம்)/.test(r))
    return S.profile.place ? S.profile.place : say({ en: "You have not told me your place yet, {name}.", manglish: "Ninte sthalam nee paranjittilla, {name}.", ml: "നിങ്ങളുടെ സ്ഥലം പറഞ്ഞിട്ടില്ല, {name}.", hi: "तुमने अपना स्थान नहीं बताया, {name}।", ta: "உங்கள் இடத்தைச் சொல்லவில்லை, {name}." }[lang()]);
  if (/(my hobby|ente hobby|എന്റെ ഹോബി|मेरा शौक|என் பொழுதுபோக்கு)/.test(r))
    return S.profile.hobby ? S.profile.hobby : say(b.help);
  /* greetings / small talk (all languages; reply in current language) */
  if (/^(hi+|hai+|hello+|hey+|namaskaram|namaste|vanakkam|ഹായ്|ഹലോ|नमस्ते|हाय|வணக்கம்|ஹாய்)[!. ]*$/.test(r)) return B.hi;
  if (/(how are you|how r u|sukham aano|sukhamano|entha vishesham|vishesham entha|സുഖമാണോ|എന്താ വിശേഷം|कैसे हो|कैसी हो|எப்படி இருக்க)/.test(r)) return B.how;
  if (/(thank|thanks|nanni|നന്ദി|धन्यवाद|शुक्रिया|நன்றி)/.test(r)) return B.thanks;
  if (/^(bye|goodbye|see you|poyittu varam|pokaam|വിട|अलविदा|பிரியாவிடை)\b/.test(r)) return say(b.bye);
  if (/^(help|commands|enthu cheyyan pattum|enthellam cheyyam|സഹായം|मदद|உதவி)\b/.test(r) || /(what can you do|ninakku enthu cheyyan|നിനക്ക് എന്ത് ചെയ്യാൻ|तुम क्या कर सकती|நீ என்ன செய்ய)/.test(r)) return say(b.help);
  if (/(i am happy|happy aanu|santhosham|സന്തോഷം|मैं खुश|நான் மகிழ்ச்சி)/.test(r)) return say(b.happy);
  if (/(i am sad|feeling sad|sad aanu|vishamam|sankadam|വിഷമം|संकट|मैं दुखी|நான் சோகம்)/.test(r)) return say(b.sad);
  if (/(angry|deshyam|ദേഷ്യം|गुस्सा|கோபம்)/.test(r)) return say(b.angry);
  if (/(i love you|sneham aanu|ishtam aanu ninne|ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു|मैं तुमसे प्यार|நான் உன்னை)/.test(r)) return say(b.love);
  if (/^(ok|okay|sheri|ശരി|ठीक है|சரி)[.! ]*$/.test(r)) return say(b.ok);
  if (/^(yes|athe|അതെ|हाँ|ஆம்)[.! ]*$/.test(r)) return say(b.yes);
  if (/^(no|alla|venda|അല്ല|വേണ്ട|नहीं|இல்லை)[.! ]*$/.test(r)) return say(b.no);
  if (/(what.*date|today.*date|innathe date|innu ethra thiyathi|ഇന്നത്തെ തീയതി|आज की तारीख|இன்றைய தேதி|date entha)/.test(r))
    return say(b.date).replace("{date}", new Date().toLocaleDateString([], { weekday: "long", day: "numeric", month: "long", year: "numeric" }));
  if (/(bored|maduthu|ബോറടി|बोर|சலிப்பு)/.test(r)) return B.bored;
  if (/(tired|kshenam|ക്ഷീണം|थक|சோர்வு)/.test(r)) return B.tired;
  return null;
}

/* ---------- native bridge: real AndroidBridge API (worker B) ---------- */
function nativeBridge110() {
  return (window.AndroidBridge && typeof window.AndroidBridge === "object")
    ? window.AndroidBridge : null;
}
function bridgeCall110(name, ...args) {
  const b = nativeBridge110();
  if (!b || typeof b[name] !== "function") return undefined;
  try { return b[name](...args); } catch { return undefined; }
}
function loginName110() {
  return ($("#loginName")?.value || "").trim() || userName();
}
/* Native callbacks (MainActivity calls these exact window.* names) */
window.onFingerprintSuccess = function () {
  const name = loginName110();
  const msg = t("welcomeBackSay", { wish: wishNow().label, name });
  S.profile.name = S.profile.name || name;
  S.settings.fingerprint = true;
  S.loggedIn = true; save(); show("home"); toast(msg); speak(msg);
  const el = $("#fingerprintToggle"); if (el) el.checked = true;
};
window.onFingerprintFail = function () {
  const msg = say120("Fingerprint did not match. Try again or use PIN.","Fingerprint match aayilla. Veendum try cheyyu, allenkil PIN use cheyyu.");
  toast(msg);
};
window.onFloatingChanged = function (on) {
  S.settings.overlay = !!on; save();
  const el = $("#overlayToggle"); if (el) el.checked = !!on;
};
window.onScreenCapture = function (info) {
  let note = "";
  try {
    const i = typeof info === "string" ? JSON.parse(info) : (info || {});
    note = i.offlineNote || "";
  } catch {}
  const msg = note || t("nativeUnavailable");
  openModal(t("deviceTitle"), `<p>${esc(msg)}</p>
    <button class="btn primary" onclick="closeModal()">${esc(t("close"))}</button>`);
  speak(msg);
};
window.onScreenCaptureFail = function () { toast(t("nativeUnavailable")); };
/* Screen-share assist: explicit call only (native shows consent dialog);
   result via window.onScreenCapture(info) / onScreenCaptureFail. */
window.zellaScreenAssist = function () {
  const b = nativeBridge110();
  if (!b || typeof b.requestScreenCapture !== "function") {
    if (window.ZELLA_WEB && window.zellaWebLimit) window.zellaWebLimit("appControls");
    else toast(t("nativeUnavailable"));
    return false;
  }
  try { b.requestScreenCapture(); return true; } catch { return false; }
};

/* ---------- app controls: YouTube search + WhatsApp draft ---------- */
const WA_TEXT_110 = {
  en: { askNumber: "I need the WhatsApp number, {name}. I cannot search your contacts. Say it like: WhatsApp 9876543210 message: Hello",
    askMsg: "What message shall I prepare for {num}? Say: WhatsApp {num} message: your text",
    draft: "WhatsApp draft ready. Check it, then tap Open WhatsApp. The message is only prefilled — you tap Send inside WhatsApp. I never send it automatically.",
    open: "Open WhatsApp", to: "Number", msg: "Message", cancel: "Cancel" },
  manglish: { askNumber: "WhatsApp number venam, {name}. Contacts search cheyyan enikku pattilla. Ingane parayu: WhatsApp 9876543210 message: Hello",
    askMsg: "{num}-ilekku enthu message aanu thayyar aakkendathu? Ingane parayu: WhatsApp {num} message: ninte text",
    draft: "WhatsApp draft ready. Check cheythu Open WhatsApp amarthu. Message prefill mathrame aakullu — WhatsApp-il nee thanne Send amarthanam. Njan automatic aayi ayakkilla.",
    open: "WhatsApp thurakku", to: "Number", msg: "Message", cancel: "Cancel" },
  ml: { askNumber: "WhatsApp നമ്പർ വേണം, {name}. കോൺടാക്റ്റുകൾ തിരയാൻ എനിക്ക് കഴിയില്ല. ഇങ്ങനെ പറയൂ: WhatsApp 9876543210 message: Hello",
    askMsg: "{num}-ലേക്ക് എന്ത് സന്ദേശമാണ് തയ്യാറാക്കേണ്ടത്? ഇങ്ങനെ പറയൂ: WhatsApp {num} message: നിങ്ങളുടെ ടെക്സ്റ്റ്",
    draft: "WhatsApp ഡ്രാഫ്റ്റ് തയ്യാറാണ്. പരിശോധിച്ച് Open WhatsApp അമർത്തൂ. സന്ദേശം പ്രീഫിൽ മാത്രമേ ആകൂ — WhatsApp-ൽ നിങ്ങൾ തന്നെ Send അമർത്തണം. ഞാൻ ഒരിക്കലും സ്വയം അയക്കില്ല.",
    open: "WhatsApp തുറക്കൂ", to: "നമ്പർ", msg: "സന്ദേശം", cancel: "റദ്ദാക്കൂ" },
  hi: { askNumber: "WhatsApp नंबर चाहिए, {name}। मैं तुम्हारे contacts नहीं खोज सकती। ऐसे कहो: WhatsApp 9876543210 message: Hello",
    askMsg: "{num} के लिए क्या संदेश तैयार करूँ? ऐसे कहो: WhatsApp {num} message: तुम्हारा text",
    draft: "WhatsApp ड्राफ़्ट तैयार है। जाँचकर Open WhatsApp दबाओ। संदेश सिर्फ़ prefill होगा — WhatsApp में Send तुम्हें खुद दबाना है। मैं अपने आप कभी नहीं भेजती।",
    open: "WhatsApp खोलो", to: "नंबर", msg: "संदेश", cancel: "रद्द करो" },
  ta: { askNumber: "WhatsApp எண் வேண்டும், {name}. உங்கள் contacts-ஐத் தேட முடியாது. இப்படிச் சொல்லுங்கள்: WhatsApp 9876543210 message: Hello",
    askMsg: "{num}-க்கு என்ன செய்தி தயாரிக்க வேண்டும்? இப்படிச் சொல்லுங்கள்: WhatsApp {num} message: உங்கள் text",
    draft: "WhatsApp டிராஃப்ட் தயார். சரிபார்த்து Open WhatsApp அழுத்துங்கள். செய்தி prefill மட்டுமே ஆகும் — WhatsApp-இல் Send நீங்களே அழுத்த வேண்டும். நான் தானாக அனுப்ப மாட்டேன்.",
    open: "WhatsApp திற", to: "எண்", msg: "செய்தி", cancel: "ரத்து" },
};
function openWhatsAppDraft110(number, message) {
  const w = WA_TEXT_110[lang()] || WA_TEXT_110.manglish;
  openModal("WhatsApp", `
    <p class="muted small">${esc(w.draft)}</p>
    <label>${esc(w.to)}<input id="waNum" inputmode="tel" value="${esc(number)}"></label>
    <label>${esc(w.msg)}<textarea id="waMsg" rows="4" maxlength="1000">${esc(message)}</textarea></label>
    <div class="row"><button class="btn primary" id="waOpen">${esc(w.open)}</button>
    <button class="btn soft" onclick="closeModal()">${esc(w.cancel)}</button></div>`);
  $("#waOpen").onclick = () => {
    const num = $("#waNum").value.replace(/\D/g, "");
    const msg = $("#waMsg").value.trim();
    if (num.length < 10) { toast(fillName(w.askNumber)); return; }
    const url = "https://wa.me/" + num + (msg ? "?text=" + encodeURIComponent(msg) : "");
    const r = bridgeCall110("openWhatsApp", num, msg);
    if (r !== "app" && r !== "browser") window.open(url, "_blank");
    closeModal();
  };
  return w.draft;
}
function youtubeSearch110(query) {
  const q = String(query || "").trim();
  if (!q) return null;
  const url = "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
  const r = bridgeCall110("openYouTubeSearch", q);
  if (r !== "app" && r !== "browser") window.open(url, "_blank");
  return lang() === "en" ? "Searched on YouTube: " + q : "YouTube-il search cheythu: " + q;
}
function appControl110(raw, m) {
  const r = String(raw || "").trim();
  const low = r.toLowerCase();
  /* --- WhatsApp --- */
  if (/whatsapp|വാട്സ്ആപ്പ്|व्हाट्सएप|வாட்ஸ்அப்/.test(low)) {
    const w = WA_TEXT_110[lang()] || WA_TEXT_110.manglish;
    const numMatch = r.replace(/[\s()-]/g, "").match(/(\+?\d{10,15})/);
    const number = numMatch ? numMatch[1].replace(/\D/g, "") : "";
    let message = "";
    const msgMatch = r.match(/(?:message|msg|text|സന്ദേശം|संदेश|செய்தி)\s*[:\-]\s*(.+)$/i) ||
      r.match(/["“](.+?)["”]/);
    if (msgMatch) message = msgMatch[1].trim();
    const wantsSend = /(message|msg|ayakk|send|bhejo|bhej|anuppu|അയക്ക|भेज|அனுப்ப)/.test(low);
    if (wantsSend && !number) return fillName(w.askNumber);
    if (wantsSend && number && !message) return w.askMsg.split("{num}").join(number);
    if (number && message) return openWhatsAppDraft110(number, message);
    if (/(open|thurakku|thura|खोलो|திற|തുറക്ക)/.test(low)) return openApp("whatsapp");
    if (number) return openWhatsAppDraft110(number, message);
    return null; /* plain "whatsapp" falls through to app-open handling */
  }
  /* --- YouTube search by subject --- */
  if (/youtube|യൂട്യൂബ്|यूट्यूब|யூடியூப்/.test(low)) {
    const patterns = [
      /youtube\s+(?:open aaki|open aakki|open cheythu|open|thurakku|thurannu|खोलकर|खोलो|திறந்து|திற|തുറന്ന്|തുറക്കൂ)\s+(.+?)\s+(?:search cheyyu|search karo|search|thedu|തിരയൂ|खोजो|தேடு)\b/i,
      /youtube(?:-il|-ilekku|-la|-mein|-par| il| mein| la)?\s+(.+?)\s+(?:search cheyyu|search cheyy|search karo|search kar|search|thedu|thedi|തിരയൂ|खोजो|தேடு)\b/i,
      /(?:search|thedu|खोजो|தேடு|തിരയൂ)\s+(?:for\s+)?(.+?)\s+(?:on|in|il|mein|la)\s+youtube/i,
      /(?:യൂട്യൂബിൽ|यूट्यूब में|யூடியூப்பில்)\s+(.+?)\s+(?:തിരയൂ|खोजो|தேடு|search)/i,
      /youtube\s*[:\-]\s*(.+)$/i,
    ];
    for (const re of patterns) {
      const x = r.match(re);
      if (x && x[1] && x[1].trim().length > 1) {
        const q = x[1].trim().replace(/\b(search|cheyyu|karo)\b/gi, "").trim();
        if (q) return youtubeSearch110(q);
      }
    }
    if (/(search|thedu|തിരയൂ|खोजो|தேடு)/.test(low))
      return fillName({ en: "What shall I search on YouTube, {name}? Say: YouTube search Malayalam songs",
        manglish: "YouTube-il entha search cheyyendathu, {name}? Parayu: YouTube-il Malayalam paattu search cheyyu",
        ml: "YouTube-ൽ എന്താണ് തിരയേണ്ടത്, {name}? പറയൂ: യൂട്യൂബിൽ മലയാളം പാട്ട് തിരയൂ",
        hi: "YouTube पर क्या खोजूँ, {name}? कहो: YouTube mein Malayalam gaana search karo",
        ta: "YouTube-இல் என்ன தேட வேண்டும், {name}? சொல்லுங்கள்: YouTube-la Malayalam paattu thedu" }[lang()]);
  }
  return null;
}

/* ---------- Commands panel (fully translated, tap to run) ---------- */
/* item: [label[5], example[5], action?]  order en/manglish/ml/hi/ta */
const COMMANDS_110 = [
  { g: ["Apps", "Apps", "ആപ്പുകൾ", "ऐप्स", "ஆப்ஸ்"], items: [
    [["Open YouTube", "YouTube thurakku", "YouTube തുറക്കൂ", "YouTube खोलो", "YouTube திற"],
     ["Open YouTube", "YouTube thurakku", "YouTube തുറക്കൂ", "YouTube खोलो", "YouTube திற"]],
    [["Search on YouTube", "YouTube-il search cheyyu", "YouTube-ൽ തിരയൂ", "YouTube पर खोजो", "YouTube-இல் தேடு"],
     ["YouTube search Malayalam songs", "YouTube-il Malayalam paattu search cheyyu", "യൂട്യൂബിൽ മലയാളം പാട്ട് തിരയൂ", "YouTube mein Malayalam gaana search karo", "YouTube-la Malayalam paattu thedu"]],
    [["WhatsApp message (draft)", "WhatsApp message (draft)", "WhatsApp സന്ദേശം (ഡ്രാഫ്റ്റ്)", "WhatsApp संदेश (ड्राफ़्ट)", "WhatsApp செய்தி (டிராஃப்ட்)"],
     ["WhatsApp message ayakkuka", "WhatsApp-il message ayakkuka", "WhatsApp-ൽ സന്ദേശം അയക്കൂ", "WhatsApp par message bhejo", "WhatsApp-la message anuppu"]],
    [["Close an app", "App close cheyyu", "ആപ്പ് അടയ്ക്കൂ", "ऐप बंद करो", "ஆப் மூடு"],
     ["Close YouTube", "YouTube close cheyyu", "YouTube അടയ്ക്കൂ", "YouTube बंद करो", "YouTube மூடு"]],
  ]},
  { g: ["Chat & Fun", "Chat & Fun", "ചാറ്റും രസവും", "चैट और मज़ा", "சாட் & வேடிக்கை"], items: [
    [["Tell a joke", "Joke parayu", "തമാശ പറയൂ", "चुटकुला सुनाओ", "ஜோக் சொல்லு"],
     ["Tell a joke", "Joke parayu", "തമാശ പറയൂ", "चुटकुला सुनाओ", "ஜோக் சொல்லு"]],
    [["Sing a song", "Paattu parayu", "പാട്ട് പറയൂ", "गाना सुनाओ", "பாட்டு சொல்லு"],
     ["Sing a song", "Paattu parayu", "പാട്ട് പറയൂ", "गाना सुनाओ", "பாட்டு சொல்லு"]],
    [["Tell a story", "Katha parayu", "കഥ പറയൂ", "कहानी सुनाओ", "கதை சொல்லு"],
     ["Tell a story", "Katha parayu", "കഥ പറയൂ", "कहानी सुनाओ", "கதை சொல்லு"]],
    [["Suggest a movie", "Movie suggest cheyyu", "സിനിമ നിർദ്ദേശിക്കൂ", "फ़िल्म सुझाओ", "படம் பரிந்துரை"],
     ["Suggest a movie", "Movie suggest cheyyu", "സിനിമ നിർദ്ദേശിക്കൂ", "फ़िल्म सुझाओ", "படம் பரிந்துரை"]],
    [["Motivation", "Motivation", "പ്രചോദനം", "प्रेरणा", "ஊக்கம்"],
     ["Motivation", "Motivation", "പ്രചോദനം", "प्रेरणा", "ஊக்கம்"]],
  ]},
  { g: ["Voice", "Voice", "ശബ്ദം", "आवाज़", "குரல்"], items: [
    [["Live Voice talk", "Live Voice samsaaram", "ലൈവ് വോയ്‌സ് സംസാരം", "लाइव आवाज़ बातचीत", "நேரடி குரல் பேச்சு"],
     ["Live Voice", "Live Voice", "ലൈവ് വോയ്‌സ്", "लाइव आवाज़", "நேரடி குரல்"], "liveVoice"],
    [["Voice message in chat", "Chat-il voice message", "ചാറ്റിൽ ശബ്ദ സന്ദേശം", "चैट में आवाज़ संदेश", "சாட்டில் குரல் செய்தி"],
     ["Tap the mic in chat and speak", "Chat-ile mic amarthi samsaarikkuka", "ചാറ്റിലെ മൈക്ക് അമർത്തി സംസാരിക്കൂ", "चैट में माइक दबाकर बोलो", "சாட்டில் மைக் அழுத்திப் பேசுங்கள்"], "voiceMsg"],
  ]},
  { g: ["Tools", "Tools", "ടൂളുകൾ", "टूल्स", "கருவிகள்"], items: [
    [["Calculator", "Calculator", "കാൽക്കുലേറ്റർ", "कैलकुलेटर", "கால்குலேட்டர்"],
     ["25 * 4 + 10 ethra?", "25 * 4 + 10 ethra?", "25 * 4 + 10 എത്ര?", "25 * 4 + 10 कितना?", "25 * 4 + 10 எவ்வளவு?"]],
    [["Weather", "Weather", "കാലാവസ്ഥ", "मौसम", "வானிலை"],
     ["Weather in Kochi", "Kochi weather entha", "കൊച്ചിയിലെ കാലാവസ്ഥ", "Kochi ka mausam", "Kochi vaanilai"], "weather"],
    [["Time & date", "Samayam & date", "സമയവും തീയതിയും", "समय और तारीख", "நேரம் & தேதி"],
     ["What is the time?", "Samayam entha?", "സമയം എന്താ?", "समय क्या है?", "நேரம் என்ன?"]],
  ]},
  { g: ["Care & Games", "Care & Games", "പരിചരണവും ഗെയിമുകളും", "देखभाल और खेल", "பராமரிப்பு & விளையாட்டுகள்"], items: [
    [["Care for Neelu (Offline)", "Neelu-vine care cheyyu (Offline)", "നീലുവിനെ പരിചരിക്കൂ (ഓഫ്‌ലൈൻ)", "नीलू की देखभाल (ऑफ़लाइन)", "நீலுவைப் பராமரி (ஆஃப்லைன்)"],
     ["Offline Mode", "Offline Mode", "ഓഫ്‌ലൈൻ മോഡ്", "ऑफ़लाइन मोड", "ஆஃப்லைன் பயன்முறை"], "offline"],
    [["Give food", "Food kodukku", "ഭക്ഷണം കൊടുക്കൂ", "खाना दो", "உணவு கொடு"],
     ["Food tharu", "Food tharu", "ഭക്ഷണം തരൂ", "खाना दो", "உணவு கொடு"]],
    [["Play games for XP", "XP-kku games kalikkuka", "XP-യ്ക്ക് ഗെയിം കളിക്കൂ", "XP के लिए खेल खेलो", "XP-க்கு விளையாடு"],
     ["Offline Mode", "Offline Mode", "ഓഫ്‌ലൈൻ മോഡ്", "ऑफ़लाइन मोड", "ஆஃப்லைன் பயன்முறை"], "offline"],
  ]},
  { g: ["Email", "Email", "ഇമെയിൽ", "ईमेल", "மின்னஞ்சல்"], items: [
    [["Email inbox (demo)", "Email inbox (demo)", "ഇമെയിൽ ഇൻബോക്സ് (ഡെമോ)", "ईमेल इनबॉक्स (डेमो)", "மின்னஞ்சல் இன்பாக்ஸ் (டெமோ)"],
     ["Email", "Email", "ഇമെയിൽ", "ईमेल", "மின்னஞ்சல்"], "email"],
  ]},
  { g: ["Reminders & Wake-up", "Reminders & Wake-up", "ഓർമ്മപ്പെടുത്തലും ഉണർത്തലും", "रिमाइंडर और जगाना", "நினைவூட்டல் & எழுப்புதல்"], items: [
    [["Wake me up", "Enne ezhunelppikku", "എന്നെ ഉണർത്തൂ", "मुझे जगाओ", "என்னை எழுப்பு"],
     ["Wake me at 7", "Ravile 7-nu ezhunelppikku", "രാവിലെ 7-ന് ഉണർത്തൂ", "Subah 7 baje jagao", "Kaalai 7 manikku ezhuppu"]],
    [["Reminders", "Reminders", "ഓർമ്മപ്പെടുത്തലുകൾ", "रिमाइंडर", "நினைவூட்டல்கள்"],
     ["Reminder", "Reminder", "ഓർമ്മപ്പെടുത്തൽ", "रिमाइंडर", "நினைவூட்டல்"], "reminders"],
  ]},
  { g: ["Music & Memory", "Music & Memory", "സംഗീതവും ഓർമ്മയും", "संगीत और यादें", "இசை & நினைவு"], items: [
    [["Play music", "Music idu", "സംഗീതം ഇടൂ", "संगीत बजाओ", "இசை போடு"],
     ["Music play", "Music play", "സംഗീതം ഇടൂ", "संगीत बजाओ", "இசை போடு"]],
    [["Ask what Neelu remembers", "Neelu orthathu chodikkuka", "നീലു ഓർത്തത് ചോദിക്കൂ", "नीलू को क्या याद है पूछो", "நீலுவுக்கு நினைவிருப்பதைக் கேள்"],
     ["Ente favourite colour entha?", "Ente favourite colour entha?", "എന്റെ favourite colour എന്താ?", "Ente favourite colour entha?", "Ente favourite colour entha?"]],
  ]},
];
function openCommandsBase110() {
  const li = LANGS.indexOf(lang());
  openModal(t("commands"), COMMANDS_110.map((grp, gi) => `
    <div class="cmd-group"><h4>${esc(grp.g[li])}</h4>
    ${grp.items.map((it, ii) => `<button class="cmd-item" data-g="${gi}" data-i="${ii}">
      <span class="grow"><b>${esc(it[0][li])}</b><span class="ex">${esc(it[1][li])}</span></span>
      <span>${icon("send")}</span></button>`).join("")}</div>`).join(""));
  $$(".cmd-item").forEach((b) => b.onclick = () => {
    const it = COMMANDS_110[+b.dataset.g].items[+b.dataset.i];
    const action = it[2], example = it[1][LANGS.indexOf(lang())];
    closeModal();
    if (action === "liveVoice") { show("voice"); if (!liveLoop) $("#liveBtn").click(); return; }
    if (action === "voiceMsg") { show("chat"); $("#micBtn").click(); return; }
    if (action === "offline") { show("offline"); return; }
    if (action === "email") { openEmail(); return; }
    if (action === "weather") { openWeather(); return; }
    if (action === "reminders") { openReminders(); return; }
    show("chat"); sendMessage(example);
  });
}

/* ---------- Info / Credits / About (Home 3-dots, separate items) ---------- */
function openInfoBase110(kind) {
  if (kind === "license") { openLicense110(); return; }
  const L = lang();
  const info = {
    en: "NEELU is your AI friend: offline care, missions and games to level her up, live voice chat, app controls, email drafts, weather, reminders and wake-up. Version " + APP_VERSION + ".",
    manglish: "NEELU ninte AI friend aanu: offline care, missions, games vechu level up, live voice chat, app controls, email drafts, weather, reminders, wake-up. Version " + APP_VERSION + ".",
    ml: "നീലു നിങ്ങളുടെ AI സുഹൃത്താണ്: ഓഫ്‌ലൈൻ പരിചരണം, ദൗത്യങ്ങൾ, ഗെയിമുകൾ, ലൈവ് വോയ്‌സ് ചാറ്റ്, ആപ്പ് നിയന്ത്രണം, ഇമെയിൽ ഡ്രാഫ്റ്റുകൾ, കാലാവസ്ഥ, ഓർമ്മപ്പെടുത്തലുകൾ, ഉണർത്തൽ. പതിപ്പ് " + APP_VERSION + ".",
    hi: "नीलू तुम्हारी AI दोस्त है: ऑफ़लाइन देखभाल, मिशन और खेल, लाइव आवाज़ चैट, ऐप नियंत्रण, ईमेल ड्राफ़्ट, मौसम, रिमाइंडर और जगाना। संस्करण " + APP_VERSION + "।",
    ta: "நீலு உங்கள் AI நண்பர்: ஆஃப்லைன் பராமரிப்பு, பணிகள், விளையாட்டுகள், நேரடி குரல் சாட், ஆப் கட்டுப்பாடு, மின்னஞ்சல் டிராஃப்ட்கள், வானிலை, நினைவூட்டல்கள், எழுப்புதல். பதிப்பு " + APP_VERSION + ".",
  }[L];
  if (kind === "info") {
    openModal(t("infoItem"), `<p>${esc(info)}</p>
      <p class="muted small">${esc(t("versionLabel"))} ${APP_VERSION}</p>
      <div class="row"><button class="btn soft" id="infoCommands">${esc(t("commands"))}</button>
      <button class="btn soft" id="infoUpdate">${esc(t("checkUpdate"))}</button></div>
      <p class="muted small" id="infoUpdateOut"></p>`);
    $("#infoCommands").onclick = openCommands110;
    $("#infoUpdate").onclick = () => checkUpdate110($("#infoUpdateOut"));
    return;
  }
  if (kind === "credits") {
    openModal(t("creditsItem"), `<div style="text-align:center">
      <img class="avatar-lg skin-avatar" src="${avatarSrc()}" alt="Neelu">
      <h3>NEELU</h3><p>${esc(t("createdBy"))}</p>
      <p class="muted">${esc(t("creatorLine"))}</p>
      <div class="row"><a class="btn primary follow-btn" href="https://www.instagram.com/its.me_aabith_" target="_blank" rel="noopener">${esc(t("followCreator"))}</a>
      <button class="btn soft" id="creditsLicense">${esc(t("viewLicense"))}</button></div></div>`);
    applySkin();
    $("#creditsLicense").onclick = openLicense110;
    return;
  }
  openModal(t("aboutItem"), `<p>${esc(t("aboutText"))}</p><p>${esc(info)}</p>
    <p class="muted small">${esc(t("licenseLine"))}</p>
    <div class="row"><button class="btn soft" id="aboutLicense">${esc(t("viewLicense"))}</button>
    <button class="btn primary" onclick="closeModal()">${esc(t("close"))}</button></div>`);
  $("#aboutLicense").onclick = openLicense110;
}

/* ---------- floating avatar: tap-only screen explanation + tip ---------- */
const SCREEN_HELP_110 = {
  home: { en: "This is Home. Offline Mode is for care and games, Online Mode is for chatting with me.", manglish: "Ithu Home aanu. Offline Mode care-um games-um, Online Mode ennodu chat cheyyan.", ml: "ഇത് ഹോം ആണ്. ഓഫ്‌ലൈൻ മോഡ് പരിചരണത്തിനും ഗെയിമുകൾക്കും, ഓൺലൈൻ മോഡ് എന്നോട് ചാറ്റ് ചെയ്യാൻ.", hi: "यह होम है। ऑफ़लाइन मोड देखभाल और खेल के लिए, ऑनलाइन मोड मुझसे चैट के लिए।", ta: "இது முகப்பு. ஆஃப்லைன் பயன்முறை பராமரிப்பு மற்றும் விளையாட்டுகளுக்கு, ஆன்லைன் பயன்முறை என்னுடன் சாட் செய்ய." },
  offline: { en: "Offline Mode: feed, water, sleep, bath, play and talk to care for me. Missions and games give XP to level up.", manglish: "Offline Mode: food, water, sleep, bath, play, talk vechu enne care cheyyu. Missions-um games-um XP tharum, level up aakam.", ml: "ഓഫ്‌ലൈൻ മോഡ്: ഭക്ഷണം, വെള്ളം, ഉറക്കം, കുളി, കളി, സംസാരം എന്നിവയാൽ എന്നെ പരിചരിക്കൂ. ദൗത്യങ്ങളും ഗെയിമുകളും XP തരും.", hi: "ऑफ़लाइन मोड: खाना, पानी, नींद, नहाना, खेल और बात से मेरी देखभाल करो। मिशन और खेल XP देते हैं।", ta: "ஆஃப்லைன் பயன்முறை: உணவு, தண்ணீர், தூக்கம், குளியல், விளையாட்டு, பேச்சு மூலம் என்னைப் பராமரியுங்கள். பணிகளும் விளையாட்டுகளும் XP தரும்." },
  chat: { en: "Chat with me here. Tap Commands to see everything I can do, the mic for a voice message, or Live Voice to talk continuously.", manglish: "Ivde ennodu chat cheyyam. Enikku cheyyan pattunnathu kaanan Commands, voice message-inu mic, continuous samsaarathinu Live Voice amarthu.", ml: "ഇവിടെ എന്നോട് ചാറ്റ് ചെയ്യാം. എനിക്ക് ചെയ്യാൻ കഴിയുന്നതെല്ലാം കാണാൻ Commands, ശബ്ദ സന്ദേശത്തിന് മൈക്ക്, തുടർച്ചയായി സംസാരിക്കാൻ Live Voice അമർത്തൂ.", hi: "यहाँ मुझसे चैट करो। मैं क्या कर सकती हूँ देखने के लिए Commands, आवाज़ संदेश के लिए माइक, लगातार बात के लिए Live Voice दबाओ।", ta: "இங்கே என்னுடன் சாட் செய்யுங்கள். நான் செய்யக்கூடியவற்றைப் பார்க்க Commands, குரல் செய்திக்கு மைக், தொடர்ந்து பேச Live Voice அழுத்துங்கள்." },
  voice: { en: "Live Voice: tap Listen and speak, or Live Loop for continuous conversation. I reply in your language.", manglish: "Live Voice: Kelu amarthi samsaarikkuka, allenkil continuous samsaarathinu Live Loop. Njan ninte bhashayil marupadi tharam.", ml: "ലൈവ് വോയ്‌സ്: കേൾക്കൂ അമർത്തി സംസാരിക്കൂ, അല്ലെങ്കിൽ തുടർച്ചയായ സംഭാഷണത്തിന് Live Loop. ഞാൻ നിങ്ങളുടെ ഭാഷയിൽ മറുപടി തരും.", hi: "लाइव आवाज़: सुनो दबाकर बोलो, या लगातार बातचीत के लिए Live Loop। मैं तुम्हारी भाषा में जवाब दूँगी।", ta: "நேரடி குரல்: கேள் அழுத்திப் பேசுங்கள், அல்லது தொடர் உரையாடலுக்கு Live Loop. உங்கள் மொழியில் பதில் தருவேன்." },
  image: { en: "Image tab: preview a photo and set it as wallpaper. I cannot analyse photos offline.", manglish: "Image tab: photo preview kaanam, wallpaper aakkam. Offline-il photo analyse cheyyan pattilla.", ml: "Image ടാബ്: ഫോട്ടോ പ്രിവ്യൂ കാണാം, വാൾപേപ്പർ ആക്കാം. ഓഫ്‌ലൈനിൽ ഫോട്ടോ വിശകലനം ചെയ്യാൻ കഴിയില്ല.", hi: "Image टैब: फ़ोटो प्रीव्यू देखो और वॉलपेपर बनाओ। ऑफ़लाइन फ़ोटो का विश्लेषण नहीं कर सकती।", ta: "Image டேப்: புகைப்பட முன்னோட்டம் பார்த்து வால்பேப்பர் ஆக்குங்கள். ஆஃப்லைனில் புகைப்படத்தைப் பகுப்பாய்வு செய்ய முடியாது." },
  profile: { en: "Settings: language, font size, voice, wallpaper, music, backup, feedback and updates are here.", manglish: "Settings: language, font size, voice, wallpaper, music, backup, feedback, updates ellaam ivide undu.", ml: "ക്രമീകരണങ്ങൾ: ഭാഷ, അക്ഷര വലുപ്പം, ശബ്ദം, വാൾപേപ്പർ, സംഗീതം, ബാക്കപ്പ്, അഭിപ്രായം, അപ്‌ഡേറ്റുകൾ ഇവിടെയുണ്ട്.", hi: "सेटिंग्स: भाषा, अक्षर आकार, आवाज़, वॉलपेपर, संगीत, बैकअप, प्रतिक्रिया और अपडेट यहाँ हैं।", ta: "அமைப்புகள்: மொழி, எழுத்து அளவு, குரல், வால்பேப்பர், இசை, காப்புப்பிரதி, கருத்து, புதுப்பிப்புகள் இங்கே உள்ளன." },
  login: { en: "Login screen: enter your name and phone, then Continue.", manglish: "Login screen: name-um phone-um adikku, pinne Continue.", ml: "ലോഗിൻ സ്ക്രീൻ: പേരും ഫോണും അടിക്കൂ, പിന്നെ തുടരൂ.", hi: "लॉगिन स्क्रीन: नाम और फ़ोन लिखो, फिर जारी रखो।", ta: "உள்நுழைவு திரை: பெயரும் தொலைபேசியும் எழுதுங்கள், பின் தொடருங்கள்." },
};
function explainScreenBase110() {
  const L = lang();
  let msg = (SCREEN_HELP_110[currentScreen] || SCREEN_HELP_110.home)[L];
  decayCare();
  const tips = {
    hunger: { en: "I am hungry — Food in Offline Mode would help.", manglish: "Enikku vishakkunnu — Offline Mode-il Food thannaal nannayirikkum.", ml: "എനിക്ക് വിശക്കുന്നു — ഓഫ്‌ലൈൻ മോഡിൽ ഭക്ഷണം തന്നാൽ നന്നായിരിക്കും.", hi: "मुझे भूख लगी है — ऑफ़लाइन मोड में खाना मदद करेगा।", ta: "எனக்குப் பசிக்கிறது — ஆஃப்லைன் பயன்முறையில் உணவு உதவும்." },
    claim: { en: "A mission is ready to claim for XP in Offline Mode.", manglish: "Oru mission XP-kku claim cheyyan ready aanu Offline Mode-il.", ml: "ഒരു ദൗത്യം XP-യ്ക്ക് ക്ലെയിം ചെയ്യാൻ തയ്യാറാണ് ഓഫ്‌ലൈൻ മോഡിൽ.", hi: "एक मिशन XP के लिए क्लेम करने को तैयार है ऑफ़लाइन मोड में।", ta: "ஒரு பணி XP-க்கு கிளைம் செய்யத் தயார் ஆஃப்லைன் பயன்முறையில்." },
    game: { en: "Win all 6 games once today to get XP — games are in Offline Mode.", manglish: "Innu 6 games-um one time jayichaal XP kittum — games Offline Mode-il undu.", ml: "ഇന്ന് 6 ഗെയിമുകളും ഒരു തവണ ജയിച്ചാൽ XP കിട്ടും — ഗെയിമുകൾ ഓഫ്‌ലൈൻ മോഡിൽ ഉണ്ട്.", hi: "आज सभी 6 खेल एक बार जीतने पर XP मिलेगा — खेल ऑफ़लाइन मोड में हैं।", ta: "இன்று 6 விளையாட்டுகளையும் ஒரு முறை வென்றால் XP கிடைக்கும் — விளையாட்டுகள் ஆஃப்லைன் பயன்முறையில் உள்ளன." },
  };
  const claimable = MISSIONS.some((mm) => mm.get() >= mm.target && !S.missionsClaimed.includes(mm.id)) ||
    DAILY.some((mm) => mm.get() >= mm.target && !S.daily.claimed.includes(mm.id));
  if (S.care.hunger < 35) msg += " " + tips.hunger[L];
  else if (claimable) msg += " " + tips.claim[L];
  else if (currentScreen === "offline") msg += " " + tips.game[L];
  const tip = $("#floatTip");
  tip.textContent = msg; tip.classList.remove("hidden");
  clearTimeout(explainScreen110._t);
  explainScreen110._t = setTimeout(() => tip.classList.add("hidden"), 9000);
  speak(msg);
}

/* ---------- update checker (v1.5.0: no external repo check) ---------- */
function checkUpdate110(outEl) {
  const out = outEl || $("#updateOut");
  const msg = t("updateLatest", { v: APP_VERSION }) + " " +
    say120("Refresh this page to get the newest Neelu.", "Puthiya Neelu kittan page refresh cheyyu.");
  if (out) out.textContent = msg;
  toast(msg);
}

/* ---------- backup / restore ---------- */
function exportBackup110() { openBackupExport134(); }
function importBackup110(file) { openBackupImport134(file); }

/* ---------- first-time tutorial ---------- */
const TUTORIAL_110 = [
  { t: { en: "Welcome to NEELU", manglish: "NEELU-vilekku swagatham", ml: "നീലുവിലേക്ക് സ്വാഗതം", hi: "नीलू में स्वागत है", ta: "நீலுவிற்கு வரவேற்கிறோம்" },
    x: { en: "I am Neelu, your AI friend. I speak English, Manglish and Malayalam — change language in Settings.", manglish: "Njan Neelu, ninte AI friend. English, Manglish, Malayalam samsaarikkam — Settings-il language maattam.", ml: "ഞാൻ നീലു, നിങ്ങളുടെ AI സുഹൃത്ത്. ഇംഗ്ലീഷ്, മാംഗ്ലീഷ്, മലയാളം സംസാരിക്കാം — ക്രമീകരണങ്ങളിൽ ഭാഷ മാറ്റാം.", hi: "मैं नीलू हूँ, तुम्हारी AI दोस्त। English, Manglish, Malayalam, Hindi, Tamil बोलती हूँ — सेटिंग्स में भाषा बदलो।", ta: "நான் நீலு, உங்கள் AI நண்பர். English, Manglish, Malayalam, Hindi, Tamil பேசுவேன் — அமைப்புகளில் மொழியை மாற்றுங்கள்." } },
  { t: { en: "Offline Mode", manglish: "Offline Mode", ml: "ഓഫ്‌ലൈൻ മോഡ്", hi: "ऑफ़लाइन मोड", ta: "ஆஃப்லைன் பயன்முறை" },
    x: { en: "Care for me with food, water, sleep, bath, play and talk. Missions and games give XP to level up.", manglish: "Food, water, sleep, bath, play, talk vechu enne care cheyyu. Missions-um games-um XP tharum, level up aakam.", ml: "ഭക്ഷണം, വെള്ളം, ഉറക്കം, കുളി, കളി, സംസാരം എന്നിവയാൽ എന്നെ പരിചരിക്കൂ. ദൗത്യങ്ങളും ഗെയിമുകളും XP തരും.", hi: "खाना, पानी, नींद, नहाना, खेल और बात से मेरी देखभाल करो। मिशन और खेल XP देते हैं।", ta: "உணவு, தண்ணீர், தூக்கம், குளியல், விளையாட்டு, பேச்சு மூலம் என்னைப் பராமரியுங்கள். பணிகளும் விளையாட்டுகளும் XP தரும்." } },
  { t: { en: "Chat & Commands", manglish: "Chat & Commands", ml: "ചാറ്റും കമാൻഡുകളും", hi: "चैट और कमांड", ta: "சாட் & கட்டளைகள்" },
    x: { en: "Chat with me, or tap Commands to see everything: apps, YouTube search, WhatsApp draft, jokes, Brain memory, reminders and more.", manglish: "Ennodu chat cheyyu, allenkil Commands amarthiyaal ellaam kaanam: apps, YouTube search, WhatsApp draft, jokes, Brain memory, reminders.", ml: "എന്നോട് ചാറ്റ് ചെയ്യൂ, അല്ലെങ്കിൽ Commands അമർത്തിയാൽ എല്ലാം കാണാം: ആപ്പുകൾ, YouTube തിരയൽ, WhatsApp ഡ്രാഫ്റ്റ്, തമാശകൾ, ബ്രെയിൻ, ഓർമ്മപ്പെടുത്തലുകൾ.", hi: "मुझसे चैट करो, या Commands दबाकर सब देखो: ऐप्स, YouTube खोज, WhatsApp ड्राफ़्ट, चुटकुले, ब्रेन, रिमाइंडर।", ta: "என்னுடன் சாட் செய்யுங்கள், அல்லது Commands அழுத்தினால் எல்லாம் பார்க்கலாம்: ஆப்ஸ், YouTube தேடல், WhatsApp டிராஃப்ட், ஜோக்ஸ், பிரெய்ன், நினைவூட்டல்கள்." } },
  { t: { en: "Voice", manglish: "Voice", ml: "ശബ്ദം", hi: "आवाज़", ta: "குரல்" },
    x: { en: "The chat mic sends a voice message. Live Voice is for continuous talking. Tap my floating avatar any time for help on that screen.", manglish: "Chat mic voice message ayakkum. Live Voice continuous samsaarathinu. Help venamenkil ente floating avatar amarthu.", ml: "ചാറ്റ് മൈക്ക് ശബ്ദ സന്ദേശം അയക്കും. Live Voice തുടർച്ചയായ സംസാരത്തിന്. സഹായത്തിന് എന്റെ ഫ്ലോട്ടിംഗ് അവതാർ അമർത്തൂ.", hi: "चैट माइक आवाज़ संदेश भेजता है। Live Voice लगातार बात के लिए है। मदद के लिए मेरे फ़्लोटिंग अवतार को दबाओ।", ta: "சாட் மைக் குரல் செய்தி அனுப்பும். Live Voice தொடர் பேச்சுக்கு. உதவிக்கு என் மிதக்கும் அவதாரை அழுத்துங்கள்." } },
];
let tutorialIdx110 = 0;
function renderTutorial110() {
  const step = TUTORIAL_110[tutorialIdx110], L = lang();
  $("#tutorialTitle").textContent = step.t[L];
  $("#tutorialText").textContent = step.x[L];
  $("#tutorialStep").textContent = (tutorialIdx110 + 1) + " / " + TUTORIAL_110.length;
  $("#tutorialNext").textContent = tutorialIdx110 === TUTORIAL_110.length - 1 ? t("doneWord") : t("next");
  $("#tutorialSkip").textContent = t("skip");
}
function maybeTutorial110() {
  if (S.tutorialDone) return;
  tutorialIdx110 = 0;
  $("#tutorial").classList.remove("hidden");
  renderTutorial110();
}
function endTutorial110() {
  S.tutorialDone = true; save();
  $("#tutorial").classList.add("hidden");
}

/* ---------- error log + feedback ---------- */
function logError110(msg) {
  try {
    S.errorLog = (S.errorLog || []).slice(-19);
    S.errorLog.push({ at: new Date().toISOString(), msg: String(msg).slice(0, 300) });
    save();
  } catch {}
}
window.addEventListener("error", (e) => logError110(e.message || "error"));
window.addEventListener("unhandledrejection", (e) => logError110("promise: " + (e.reason && e.reason.message || e.reason)));
function renderStars110() {
  const wrap = $("#feedbackStars");
  wrap.innerHTML = [1, 2, 3, 4, 5].map((n) =>
    `<button type="button" data-star="${n}" class="${n <= (S.feedbackRating || 0) ? "on" : ""}" aria-label="${n}">★</button>`).join("");
  $$("#feedbackStars button").forEach((b) => b.onclick = () => {
    S.feedbackRating = +b.dataset.star; save(); renderStars110();
  });
}
function copyFallback150(text, done) {
  const ta = document.createElement("textarea");
  ta.value = text; document.body.appendChild(ta); ta.select();
  try { document.execCommand("copy"); done(); }
  catch { toast(say120("Copy failed. Long-press the text to copy it.", "Copy pattiyilla. Text long-press cheythu copy cheyyu.")); }
  ta.remove();
}
function sendFeedback110() {
  const text = $("#feedbackText").value.trim().slice(0, 500);
  if (!text) { toast(t("feedbackEmpty")); return; }
  const type = $("#feedbackType").value;
  const errors = (S.errorLog || []).slice(-5).map((e) => e.at + " " + e.msg).join("\n");
  const body = [
    "Type: " + type,
    "Rating: " + (S.feedbackRating ? S.feedbackRating + "/5" : "not given"),
    "Version: " + APP_VERSION,
    "Language: " + lang(),
    "", text, "",
    errors ? "Recent error log:\n" + errors : "Recent error log: none",
  ].join("\n");
  const full = "[NEELU " + type + "] " + text.slice(0, 60) + "\n\n" + body;
  const done150 = () => toast(say120("Copied. Paste it to @its.me_aabith_ on Instagram.",
    "Copy cheythu. Instagram-il @its.me_aabith_-inu paste cheythu ayakkam."));
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(full).then(done150).catch(() => copyFallback150(full, done150));
  } else copyFallback150(full, done150);
}

/* ---------- v1.1.0 bindings ---------- */
function nativeUnavailable110(el, key, want) {
  el.checked = !want; S.settings[key] = !want; save();
  if (window.ZELLA_WEB && window.zellaWebLimit) { window.zellaWebLimit(key); return; }
  openModal(t("deviceTitle"), `<p>${esc(t("nativeUnavailable"))}</p>
    <button class="btn primary" onclick="closeModal()">${esc(t("close"))}</button>`);
}
function initNativeToggles110() {
  const b = nativeBridge110();
  /* fingerprint: AndroidBridge.setFingerprintLock(bool); enabling auths first,
     result via window.onFingerprintSuccess/onFingerprintFail */
  const fp = $("#fingerprintToggle");
  fp.checked = !!(b?.fingerprintLockOn?.() ?? S.settings.fingerprint);
  fp.onchange = () => {
    const want = fp.checked;
    if (!b || typeof b.setFingerprintLock !== "function" ||
        (want && b.fingerprintAvailable?.() !== "ok") ||
        b.setFingerprintLock(want) !== true) {
      nativeUnavailable110(fp, "fingerprint", want); return;
    }
    if (!want) { S.settings.fingerprint = false; save(); }
    /* want=true: confirmed in onFingerprintSuccess; fail reverts there */
  };
  /* wake alarm: setWakeAlarm(hour,min,lang)/cancelWakeAlarm */
  const wk = $("#nativeWakeToggle");
  wk.checked = !!S.settings.nativeWake;
  wk.onchange = () => {
    const want = wk.checked;
    if (!b || typeof b.setWakeAlarm !== "function") {
      nativeUnavailable110(wk, "nativeWake", want); return;
    }
    if (!want) { try { b.cancelWakeAlarm?.(); } catch {} S.settings.nativeWake = false; save(); return; }
    const d = S.wake?.time ? new Date(S.wake.time) : null;
    const r = d ? b.setWakeAlarm(d.getHours(), d.getMinutes(), lang()) : "exact";
    if (r === "error" || r === undefined) { nativeUnavailable110(wk, "nativeWake", want); return; }
    S.settings.nativeWake = true; save();
    if (!d) toast(t("wakeAskTime"));
  };
  /* floating overlay: overlayGranted/requestOverlay/startFloating/stopFloating */
  const ov = $("#overlayToggle");
  ov.checked = !!(b?.floatingOn?.() ?? S.settings.overlay);
  ov.onchange = () => {
    const want = ov.checked;
    if (!b || typeof b.startFloating !== "function") {
      nativeUnavailable110(ov, "overlay", want); return;
    }
    if (!want) { try { b.stopFloating?.(); } catch {} S.settings.overlay = false; save(); return; }
    if (!b.overlayGranted?.()) {
      ov.checked = false; S.settings.overlay = false; save();
      try { b.requestOverlay?.(); } catch {}
      if (window.ZELLA_WEB && window.zellaWebLimit) window.zellaWebLimit("overlay");
      else toast(t("nativeUnavailable"));
      return;
    }
    if (b.startFloating() !== true) { nativeUnavailable110(ov, "overlay", want); return; }
    S.settings.overlay = true; save(); /* onFloatingChanged also confirms */
  };
}
function init110() {
  /* home 3-dots menu */
  const menu = $("#homeMenu");
  $("#homeMenuBtn").onclick = (e) => { e.stopPropagation(); menu.classList.toggle("hidden"); };
  document.addEventListener("click", (e) => {
    if (!menu.classList.contains("hidden") && !e.target.closest(".home-menu-wrap"))
      menu.classList.add("hidden");
  });
  $$("#homeMenu [data-info]").forEach((b) => b.onclick = () => {
    menu.classList.add("hidden"); openInfo110(b.dataset.info);
  });
  $("#commandsBtn").onclick = openCommands110;
  /* font size */
  $("#fontSizeSelect").value = S.settings.fontSize || "normal";
  document.documentElement.dataset.font = S.settings.fontSize || "normal";
  $("#fontSizeSelect").onchange = (e) => {
    S.settings.fontSize = e.target.value; save();
    document.documentElement.dataset.font = e.target.value;
  };
  /* graphics quality: saved choice wins over the auto default */
  const gfxSel = $("#graphicsSelect");
  if (gfxSel) {
    gfxSel.value = applyGraphics(currentGraphics());
    gfxSel.onchange = (e) => {
      try { localStorage.setItem("zella_graphics", e.target.value); } catch {}
      applyGraphics(e.target.value);
    };
  }
  /* device/native toggles */
  initNativeToggles110();
  /* update / backup / feedback */
  $("#versionText").textContent =
    bridgeCall110("appVersion") || APP_VERSION;
  $("#updateCheckBtn").onclick = () => checkUpdate110($("#updateOut"));
  $("#backupBtn").onclick = exportBackup110;
  $("#restoreBtn").onclick = () => $("#restoreInput").click();
  $("#restoreInput").onchange = (e) => { importBackup110(e.target.files[0]); e.target.value = ""; };
  renderStars110();
  $("#feedbackText").addEventListener("input", (e) => {
    $("#feedbackCount").textContent = e.target.value.length + "/500";
  });
  $("#feedbackSend").onclick = sendFeedback110;
  /* tutorial */
  $("#tutorialSkip").onclick = endTutorial110;
  $("#tutorialNext").onclick = () => {
    if (tutorialIdx110 >= TUTORIAL_110.length - 1) endTutorial110();
    else { tutorialIdx110++; renderTutorial110(); }
  };
  if (S.loggedIn) maybeTutorial110();
  /* disable copy shortcuts outside editable fields */
  document.addEventListener("copy", (e) => {
    if (!e.target.closest("input,textarea,select,[contenteditable='true']")) e.preventDefault();
  });
  document.addEventListener("contextmenu", (e) => {
    if (!e.target.closest("input,textarea,select,[contenteditable='true']")) e.preventDefault();
  });
}
init110();
window.ZELLA_TEST = Object.assign(window.ZELLA_TEST || {}, {
  APP_VERSION, I18N, userName, detectLanguage110, brainReply110, variedFallback110,
  evalExpr110, appControl110,
  youtubeSearch110, manglishToMalayalam, COMMANDS_110, LICENSE_TEXT_110,
  applyGraphics, currentGraphics, gfxDefault,
});

/* ================= v1.2.0 core =================
   Menu/settings restructure, Brain memory, chat actions, roleplay, live
   friend, level unlocks, more games and tools. Created by Aabith. */
const L120 = {
  lockTitle:["Locked","Locked","ലോക്ക് ചെയ്തു","लॉक है","பூட்டப்பட்டது"],
  brainNote:["Saved only on this device. Neelu uses these facts in chat.","Ee device-il mathram save cheyyum. Chat-il Neelu ee facts use cheyyum.","ഈ ഉപകരണത്തിൽ മാത്രം സേവ് ചെയ്യും. ചാറ്റിൽ നീലു ഈ വിവരങ്ങൾ ഉപയോഗിക്കും.","केवल इस डिवाइस पर सेव होगा। चैट में नीलू इन तथ्यों का उपयोग करेगी।","இந்த சாதனத்தில் மட்டும் சேமிக்கும். சாட்டில் நீலு இவற்றைப் பயன்படுத்தும்."],
  addFact:["Add fact","Fact add cheyyu","വിവരം ചേർക്കൂ","तथ्य जोड़ो","தகவல் சேர்"],
  factKey:["What is it about? (e.g. hobby)","Enthine kurichu? (eg: hobby)","എന്തിനെക്കുറിച്ച്? (ഉദാ: hobby)","किस बारे में? (जैसे hobby)","எதைப் பற்றி? (எ.கா hobby)"],
  factValue:["Value","Value","മൂല്യം","मान","மதிப்பு"],
  saveWord:["Save","Save cheyyu","സേവ് ചെയ്യൂ","सेव करो","சேமி"],
  editWord:["Edit","Edit","തിരുത്തൂ","बदलो","திருத்து"],
  deleteWord:["Delete","Delete","ഇല്ലാതാക്കൂ","हटाओ","நீக்கு"],
  pinWord:["Pin","Pin","പിൻ ചെയ്യൂ","पिन करो","பின் செய்"],
  noFacts:["No facts yet. Teach Neelu in chat: \"ente hobby drawing aanu\".","Facts illa. Chat-il padippikku: \"ente hobby drawing aanu\".","വിവരങ്ങളില്ല. ചാറ്റിൽ പഠിപ്പിക്കൂ: \"ente hobby drawing aanu\".","कोई तथ्य नहीं। चैट में सिखाओ: \"ente hobby drawing aanu\"।","தகவல் இல்லை. சாட்டில் கற்பிக்கவும்: \"ente hobby drawing aanu\"."],
  roleplayNote:["Safe, family-friendly roleplay. Say \"stop roleplay\" anytime. Full natural roleplay needs Online Gemini with your API key; offline scenes are scripted.","Safe, family-friendly roleplay. Eppozhum \"stop roleplay\" parayam. Full natural roleplay-kku Online Gemini (ninte API key) venam; offline scenes scripted aanu.","സുരക്ഷിതമായ കുടുംബ-സൗഹൃദ റോൾപ്ലേ. എപ്പോഴും \"stop roleplay\" പറയാം. പൂർണ്ണ സ്വാഭാവിക റോൾപ്ലേയ്ക്ക് Online Gemini വേണം; ഓഫ്‌ലൈൻ രംഗങ്ങൾ സ്ക്രിപ്റ്റ് ചെയ്തതാണ്.","सुरक्षित, परिवार-अनुकूल रोलप्ले। कभी भी \"stop roleplay\" कहो। पूर्ण स्वाभाविक रोलप्ले के लिए Online Gemini चाहिए; ऑफ़लाइन दृश्य स्क्रिप्टेड हैं।","பாதுகாப்பான குடும்ப ரோல்பிளே. எப்போதும் \"stop roleplay\" சொல்லலாம். முழு இயல்பான ரோல்பிளேக்கு Online Gemini தேவை; ஆஃப்லைன் காட்சிகள் ஸ்கிரிப்ட் செய்யப்பட்டவை."],
  closeWord:["Close","Close","അടയ്ക്കൂ","बंद करो","மூடு"],
  moreNote:["Each tool lives here only. Health and Music Library are coming in a future update.","Ella tools-um ivide mathram. Health-um Music Library-um future update-il varum.","എല്ലാ ടൂളുകളും ഇവിടെ മാത്രം. Health-ഉം Music Library-യും Lv.3-ൽ അൺലോക്ക് ആകും.","सभी टूल्स यहीं हैं। Health और Music Library Lv.3 पर खुलेंगे।","எல்லா கருவிகளும் இங்கே மட்டும். Health மற்றும் Music Library Lv.3-இல் திறக்கும்."],
};
const tx120 = (k) => (L120[k] || [k])[LANGS.indexOf(lang())] || (L120[k] || [k])[0];
const say120 = (en, mg) => lang() === "en" ? en : mg;
const FEATURE_LEVEL_120 = { brain: 2, reactions: 2, roleplay: 2, floatingSpeech: 3,
  health: 3, musicLibrary: 3, personality: 4, liveFull: 4 };
const UNLOCKS_120 = {
  1: "Chat, care, basic games, Commands, app controls",
  2: "Memory, emoji reactions",
  3: "Floating avatar speech, care alerts",
  4: "Personality sliders, full Live Neelu",
};
function migrate120() {
  const d = { brain: [], pending: null, roleplay: null, learnStep: null,
    personality: { talkative: 50, playful: 50, caring: 50 },
    live: { proactive: true, freqMin: 30, quietStart: 23, quietEnd: 7, muted: false,
      lastProactive: 0, lastCareAlert: 0, lastCheckin: "", diaryPromptDate: "", weatherDate: "" },
    friendshipStart: effToday(), health: { steps: "", sleep: "", water: "" },
    habits: [], events: [], expenses: [], emergency: "", lastActive: Date.now(),
    sessionStart: Date.now(), gameLevel: "medium", floatCollapsed: false, factsMigrated: false };
  S.v120 = Object.assign(d, S.v120 || {});
  S.v120.personality = Object.assign(d.personality, S.v120.personality);
  S.v120.live = Object.assign(d.live, S.v120.live);
  S.v120.health = Object.assign(d.health, S.v120.health);
  for (const k of ["brain", "habits", "events", "expenses"])
    if (!Array.isArray(S.v120[k])) S.v120[k] = [];
  if (!S.v120.factsMigrated) {
    for (const [k, v] of Object.entries(S.facts || {}))
      if (v && !S.v120.brain.some((f) => f.key.toLowerCase() === k.toLowerCase()))
        S.v120.brain.push({ id: Date.now() + Math.random(), key: k, value: String(v), pin: false, at: Date.now() });
    S.v120.factsMigrated = true;
  }
  delete S.cv; /* CV Maker removed in v1.2.0 */
  save();
}
const V120 = () => { if (!S.v120) migrate120(); return S.v120; };
function requireLevel120(lv, label) {
  if (levelOf().lv >= lv) return true;
  openModal(tx120("lockTitle"), `<p>${icon("lock")} <b>${esc(label)}</b></p>
    <p>${esc(t("lockedLv", { lv }))}. ${esc(say120("You are at Lv." + levelOf().lv + " now. Care for Neelu, play games and finish missions in Offline Mode to level up.",
      "Ippo nee Lv." + levelOf().lv + "-il aanu. Offline Mode-il Neelu-vine care cheythu, games kalichu, missions finish cheythu level up aakku."))}</p>
    <p class="muted small">Lv.${lv}: ${esc(UNLOCKS_120[lv] || "")}</p>
    <div class="row"><button class="btn primary" id="lockGoOffline">Offline Mode</button>
    <button class="btn soft" onclick="closeModal()">${esc(tx120("closeWord"))}</button></div>`);
  $("#lockGoOffline").onclick = () => { closeModal(); show("offline"); };
  return false;
}
/* ---------- Brain of Neelu (facts) ---------- */
function brainSet120(key, value, pin) {
  const v = V120(), k = String(key || "").trim(), val = String(value || "").trim();
  if (!k || !val) return null;
  let f = v.brain.find((x) => x.key.toLowerCase() === k.toLowerCase());
  if (f) { f.value = val; if (pin !== undefined) f.pin = !!pin; f.at = Date.now(); }
  else { f = { id: Date.now() + Math.random(), key: k, value: val, pin: !!pin, at: Date.now() }; v.brain.push(f); }
  S.facts[k.toLowerCase()] = val;
  if (/^hobby$/i.test(k)) S.profile.hobby = val;
  if (/^(name|peru)$/i.test(k)) S.profile.name = val;
  if (/^(place|sthalam)$/i.test(k)) S.profile.place = val;
  if (/^(age|vayassu)$/i.test(k)) S.profile.age = val;
  save(); return f;
}
function brainGet120(key) {
  const k = String(key || "").trim().toLowerCase();
  const f = V120().brain.find((x) => x.key.toLowerCase() === k) ||
    V120().brain.find((x) => k.includes(x.key.toLowerCase()) || x.key.toLowerCase().includes(k));
  return f ? f.value : (S.facts && S.facts[k]) || "";
}
function openBrain120(editId) {
  if (!requireLevel120(FEATURE_LEVEL_120.brain, t("brainItem"))) return;
  const v = V120();
  const facts = [...v.brain].sort((a, b) => (b.pin - a.pin) || (b.at - a.at));
  const editing = facts.find((f) => String(f.id) === String(editId));
  openModal(t("brainItem"), `<p class="muted small">${esc(tx120("brainNote"))}</p>
    <label>${esc(tx120("factKey"))}<input id="brainKey" value="${esc(editing ? editing.key : "")}" placeholder="hobby"></label>
    <label>${esc(tx120("factValue"))}<input id="brainValue" value="${esc(editing ? editing.value : "")}" placeholder="drawing"></label>
    <button class="btn primary" id="brainSave">${esc(editing ? tx120("editWord") : tx120("addFact"))}</button>
    <div style="margin-top:1rem">${facts.length ? facts.map((f) => `
      <div class="brain-item"><span>${icon(f.pin ? "star" : "brain")}</span>
      <span class="grow"><b>${esc(f.key)}</b>: ${esc(f.value)}</span>
      <button class="icon-btn brain-pin" data-id="${f.id}" aria-label="${esc(tx120("pinWord"))}">${icon("star")}</button>
      <button class="icon-btn brain-edit" data-id="${f.id}" aria-label="${esc(tx120("editWord"))}">${icon("pen")}</button>
      <button class="icon-btn brain-del" data-id="${f.id}" aria-label="${esc(tx120("deleteWord"))}">${icon("trash")}</button></div>`).join("")
      : `<p class="muted">${esc(tx120("noFacts"))}</p>`}</div>`);
  $("#brainSave").onclick = () => {
    const k = $("#brainKey").value.trim(), val = $("#brainValue").value.trim();
    if (!k || !val) { toast(tx120("factKey")); return; }
    if (editing && editing.key.toLowerCase() !== k.toLowerCase()) {
      v.brain = v.brain.filter((f) => String(f.id) !== String(editing.id));
      delete S.facts[editing.key.toLowerCase()];
    }
    brainSet120(k, val, editing ? editing.pin : false);
    toast(say120("Saved in Brain.", "Brain-il save cheythu.")); openBrain120();
  };
  $$(".brain-pin").forEach((b) => b.onclick = () => {
    const f = v.brain.find((x) => String(x.id) === b.dataset.id);
    if (f) { f.pin = !f.pin; save(); openBrain120(); }
  });
  $$(".brain-edit").forEach((b) => b.onclick = () => openBrain120(b.dataset.id));
  $$(".brain-del").forEach((b) => b.onclick = () => {
    const f = v.brain.find((x) => String(x.id) === b.dataset.id);
    v.brain = v.brain.filter((x) => String(x.id) !== b.dataset.id);
    if (f) delete S.facts[f.key.toLowerCase()];
    save(); openBrain120();
  });
}
/* ---------- Info / Credits / About / Licence ---------- */
function openInfo110(kind) {
  if (kind === "license" || kind === "licence") { openLicense110(); return; }
  const name = userName();
  if (kind === "credits") {
    openModal(t("creditsItem"), `<div style="text-align:center">
      <img class="avatar-lg skin-avatar" src="${avatarSrc()}" alt="Neelu">
      <h3>NEELU — Malayali AI Friend</h3>
      <p><b>Created by Aabith</b></p>
      <p class="muted">Creator: @its.me_aabith_</p>
      <p class="muted small">${esc(say120("Aabith is Neelu's creator, always. You are chatting as " + name + ".",
        "Aabith aanu Neelu-vinte creator, eppozhum. Nee " + name + " aayi aanu chat cheyyunnathu."))}</p>
      <div class="row"><a class="btn primary follow-btn" href="https://www.instagram.com/its.me_aabith_" target="_blank" rel="noopener">${esc(t("followCreator"))} @its.me_aabith_</a>
      <button class="btn soft" id="creditsLicense120">${esc(t("licenceItem"))}</button></div></div>`);
    applySkin();
    $("#creditsLicense120").onclick = openLicense110;
    return;
  }
  const features = say120(
    "Offline care, missions and games to level Neelu up; live voice chat; Brain memory that learns what you teach her; app controls (YouTube search, WhatsApp draft with your consent, Chrome, Contacts and more); email drafts; weather; reminders and wake-up; roleplay. Health, music library, more levels and more games are coming in future updates.",
    "Offline care, missions, games vechu Neelu-vine level up cheyyam; live voice chat; nee padippikkunnathu orkunnna Brain memory; app controls (YouTube search, ninte consent-ode WhatsApp draft, Chrome, Contacts thudangiyava); email drafts; weather; reminders, wake-up; roleplay. Health, music library, kooduthal levels, kooduthal games future updates-il varum.");
  const unlocks = [1, 2, 3, 4].map((lv) =>
    `<div class="brain-item"><span>${icon(levelOf().lv >= lv ? "check" : "lock")}</span>
     <span class="grow"><b>Lv.${lv}</b> — ${esc(UNLOCKS_120[lv])}</span></div>`).join("");
  if (kind === "info") {
    openModal(t("infoItem"), `<p>${esc(features)}</p>
      <p class="muted small">${esc(t("versionLabel"))} ${APP_VERSION} · ${esc(say120("Created by Aabith", "Created by Aabith"))}</p>
      ${unlocks}
      <p class="muted small">${esc(say120("More levels are coming in a future update.", "Kooduthal levels adutha update-il varum."))}</p>
      <div class="row"><button class="btn soft" id="infoCommands120">${esc(t("commands"))}</button>
      <button class="btn soft" id="infoUpdate120">${esc(t("checkUpdate"))}</button></div>
      <p class="muted small" id="infoUpdateOut120"></p>`);
    $("#infoCommands120").onclick = openCommands110;
    $("#infoUpdate120").onclick = () => checkUpdate110($("#infoUpdateOut120"));
    return;
  }
  openModal(t("aboutItem"), `<div style="text-align:center">
    <img class="avatar-lg skin-avatar" src="${avatarSrc()}" alt="Neelu">
    <h3>NEELU</h3><p class="tagline">${esc(LANG_META[lang()].tagline)}</p></div>
    <p>${esc(features)}</p>
    <p>${esc(say120("Neelu is a friendly, family-safe AI companion. She learns only what you teach her, keeps it on this device, and grows with your care. Created by Aabith.",
      "Neelu oru friendly, family-safe AI companion aanu. Nee padippikkunnathu mathram padikkum, ee device-il mathram sookshikkum, ninte care kondu valarum. Created by Aabith."))}</p>
    <p class="muted small">${esc(t("versionLabel"))} ${APP_VERSION} · Creator @its.me_aabith_</p>
    <div class="row"><a class="btn primary follow-btn" href="https://www.instagram.com/its.me_aabith_" target="_blank" rel="noopener">${esc(t("followCreator"))}</a>
    <button class="btn soft" id="aboutLicense120">${esc(t("licenceItem"))}</button></div>`);
  applySkin();
  $("#aboutLicense120").onclick = openLicense110;
}
/* ---------- Settings categories ---------- */
const SET_CATS_120 = [
  ["display", "setDisplay", "sun"], ["language", "setLanguage", "chat"],
  ["audio", "setAudio", "volume"], ["floating", "setFloating", "smile"],
  ["device", "setDevice", "lock"], ["data", "setData", "folder"],
  ["feedback", "setFeedback", "heart"],
];
let settingsCat120 = null;
function renderSettingsCats120() {
  const wrap = $("#settingsCats"); if (!wrap) return;
  wrap.innerHTML = settingsCat120 ? "" : SET_CATS_120.map(([id, key, ic]) =>
    `<button class="set-cat" data-setcat-btn="${id}"><span>${icon(ic)}</span>
     <span class="grow">${esc(t(key))}</span><span>${icon("send")}</span></button>`).join("");
  $$("[data-setcat-btn]").forEach((b) => b.onclick = () => openSettingsCat120(b.dataset.setcatBtn));
  const back = $("#settingsBack"), title = $("#settingsCatTitle");
  if (back) back.classList.toggle("hidden", !settingsCat120);
  if (title) {
    title.classList.toggle("hidden", !settingsCat120);
    const cat = SET_CATS_120.find((c) => c[0] === settingsCat120);
    title.textContent = cat ? t(cat[1]) : "";
  }
  $$("#screen-profile .set-card").forEach((card) =>
    card.classList.toggle("hidden", !settingsCat120 || card.dataset.setcat !== settingsCat120));
}
function openSettingsCat120(id) { settingsCat120 = id; renderSettingsCats120(); window.scrollTo(0, 0); }
function buildLiveSettings120() {
  if ($("#liveSettingsCard120")) return;
  const profile = $("#screen-profile"); if (!profile) return;
  /* move duplicated/misplaced rows to their one home */
  const moveRow = (inputId, cat) => {
    const input = document.getElementById(inputId);
    const row = input && input.closest("label");
    const target = document.querySelector(`#screen-profile .set-card[data-setcat="${cat}"]`);
    if (row && target && !target.contains(row)) target.appendChild(row);
  };
  moveRow("clickToggle", "audio");
  const v = V120(), p = v.personality, live = v.live;
  const card = document.createElement("div");
  card.className = "card set-card"; card.dataset.setcat = "floating"; card.id = "liveSettingsCard120";
  card.innerHTML = `<b>Live Neelu</b>
    <p class="muted small" id="liveMood120"></p>
    <label class="switch-row"><span>${esc(say120("Proactive messages", "Proactive messages"))}</span>
      <input type="checkbox" id="liveProactive120" ${live.proactive ? "checked" : ""}></label>
    <label class="switch-row"><span>${esc(say120("Mute Live Neelu", "Live Neelu mute cheyyu"))}</span>
      <input type="checkbox" id="liveMuted120" ${live.muted ? "checked" : ""}></label>
    <label>${esc(say120("Talk after silence (minutes)", "Silence kazhinju samsaarikkuka (minutes)"))}
      <select id="liveFreq120">${[10, 20, 30, 60, 120].map((n) =>
        `<option value="${n}" ${live.freqMin === n ? "selected" : ""}>${n}</option>`).join("")}</select></label>
    <div class="row">
      <label>${esc(say120("Quiet from (hour)", "Quiet thudangunnathu (hour)"))}
        <input type="number" id="quietStart120" min="0" max="23" value="${live.quietStart}"></label>
      <label>${esc(say120("Quiet until (hour)", "Quiet theerunnathu (hour)"))}
        <input type="number" id="quietEnd120" min="0" max="23" value="${live.quietEnd}"></label>
    </div>
    <label class="switch-row"><span>${esc(say120("Collapse floating avatar", "Floating avatar cheruthakku"))}</span>
      <input type="checkbox" id="floatCollapse120" ${v.floatCollapsed ? "checked" : ""}></label>
    <b style="display:block;margin-top:1rem">${esc(say120("Personality", "Personality"))}
      ${levelOf().lv < 4 ? `<span class="lock-note">${icon("lock")} ${esc(t("lockedLv", { lv: 4 }))}</span>` : ""}</b>
    ${[["talkative", "Talkative"], ["playful", "Playful"], ["caring", "Caring"]].map(([k, label]) =>
      `<label>${label} <span id="persVal-${k}">${p[k]}</span>
       <input type="range" min="0" max="100" value="${p[k]}" data-pers120="${k}" ${levelOf().lv < 4 ? "disabled" : ""}></label>`).join("")}
    <p class="muted small" id="friendDays120"></p>`;
  profile.appendChild(card);
  const floatRowHost = card;
  const floatInput = $("#floatToggle");
  if (floatInput && floatInput.closest("label")) floatRowHost.insertBefore(floatInput.closest("label"), card.children[1]);
  $("#liveProactive120").onchange = (e) => { V120().live.proactive = e.target.checked; save(); };
  $("#liveMuted120").onchange = (e) => { V120().live.muted = e.target.checked; save(); };
  $("#liveFreq120").onchange = (e) => { V120().live.freqMin = +e.target.value; save(); };
  $("#quietStart120").onchange = (e) => { V120().live.quietStart = Math.min(23, Math.max(0, +e.target.value || 0)); save(); };
  $("#quietEnd120").onchange = (e) => { V120().live.quietEnd = Math.min(23, Math.max(0, +e.target.value || 0)); save(); };
  $("#floatCollapse120").onchange = (e) => { V120().floatCollapsed = e.target.checked; save(); applyFloat120(); };
  $$("[data-pers120]").forEach((r) => r.oninput = () => {
    V120().personality[r.dataset.pers120] = +r.value; save();
    const el = $("#persVal-" + r.dataset.pers120); if (el) el.textContent = r.value;
  });
  updateLiveInfo120();
}
function friendshipDays120() {
  const start = new Date((V120().friendshipStart || effToday()) + "T00:00:00");
  const now = new Date(effToday() + "T00:00:00");
  return Math.max(1, Math.round((now - start) / 86400000) + 1);
}
function mood120() {
  decayCare();
  const avg = (S.care.hunger + S.care.happiness + S.care.energy + S.care.cleanliness) / 4;
  const h = new Date().getHours();
  if (S.care.energy < 30 || h >= 23 || h < 5) return { key: "sleepy", label: say120("Neelu is sleepy", "Neelu-vinu urakkam varunnu") };
  if (S.care.hunger < 30) return { key: "hungry", label: say120("Neelu is hungry", "Neelu-vinu vishakkunnu") };
  if (avg < 45) return { key: "sad", label: say120("Neelu needs care", "Neelu-vinu care venam") };
  if (avg > 75) return { key: "happy", label: say120("Neelu is happy", "Neelu happy aanu") };
  return { key: "ok", label: say120("Neelu is fine", "Neelu sukham aanu") };
}
function updateLiveInfo120() {
  const mood = $("#liveMood120"); if (mood) mood.textContent = mood120().label;
  const fd = $("#friendDays120");
  if (fd) fd.textContent = say120(`Friendship: day ${friendshipDays120()} with Neelu.`,
    `Friendship: Neelu-vinodoppam ${friendshipDays120()}-aam divasam.`);
  const care = $("#careMood"); if (care) care.textContent = mood120().label;
}

/* ---------- Roleplay (scripted offline, safe) ---------- */
const ROLEPLAY_120 = {
  movie: { label: "Movie Character", who: "oru Malayalam cinema-yile hero-inte best friend",
    lines: ["Scene ready aanu, {name}! Njan ninte cinema friend. Namukku oru nalla plan undaakkam — nee entha cheyyan pokunnathu?",
      "Super dialogue! Ini camera ninte nere aanu. Nee enthu parayum?",
      "Interval kazhinju. Katha interesting aakunnu. Ini enthu sambhavikkum ennu nee parayu.",
      "Climax aduthu! Ninte oru nalla theerumanam kondu ellaam sheriyaakum. Entha aa theerumanam?"] },
  story: { label: "Story Character", who: "oru katha-yile cheriya kuyil",
    lines: ["Njan katha-yile kuyil aanu, {name}. Gramathil mazha varan pokunnu. Nee enne evide kondu pokum?",
      "Marathinte chuvattil nammal irunnu. Mazha kazhinjappo nee entha kaanunnathu?",
      "Oru cheriya vithu kitti. Athu evide nadanam ennu nee parayu.",
      "Poovu virinju! Katha-yude nalla ending nee parayu."] },
  teacher: { label: "Teacher", who: "ninte friendly teacher",
    lines: ["Class thudangam, {name}. Innu nammal oru cheriya karyam padikkam. Ninakku entha padikkan ishtam?",
      "Nalla utharam. Ini oru cheriya question: nee daily cheyyunna nalla habit entha?",
      "Very good. Padikkumbol concentration koodan nee entha cheyyum?",
      "Class kazhiyarayi. Innu padichathil ettavum ishtapettathu entha?"] },
  friend: { label: "Friend", who: "ninte best friend",
    lines: ["Hai {name}, njan ninte best friend aayi vannu. Innathe divasam engane undayirunnu?",
      "Athu kelkkan santhosham. Ini namukku enthu cheyyam — game, paattu, allenkil oru walk?",
      "Nee paranjathu sheriyaanu. Ninakku ippo entha thonnunnathu?",
      "Nalla samsaaram aayirunnu. Naale veendum kaanam, alle?"] },
  game: { label: "Game Character", who: "oru game-ile guide character",
    lines: ["Level 1 thudangi, {name}! Njan ninte game guide. Vazhiyil randu door undu — left aano right aano?",
      "Nalla choice. Oru cheriya puzzle kitti: 2, 4, 6, ini entha? Utharam parayu, allenkil munnottu po.",
      "Treasure aduthu! Pakshe oru friendly dragon vazhi thadayunnu. Nee enthu parayum?",
      "Boss level kazhinju! Nee jayichu. Prize aayi entha venam?"] },
};
function startRoleplay120(kind) {
  if (!requireLevel120(FEATURE_LEVEL_120.roleplay, t("roleplayItem"))) return;
  const scene = ROLEPLAY_120[kind] || ROLEPLAY_120.friend;
  V120().roleplay = { kind: ROLEPLAY_120[kind] ? kind : "friend", step: 0 };
  save(); closeModal(); show("chat");
  const intro = say120(`Roleplay started: I am ${scene.who}. Say "stop roleplay" anytime.`,
    `Roleplay thudangi: njan ${scene.who}. Eppozhum "stop roleplay" parayam.`) +
    " " + fillName(scene.lines[0]);
  pushMsg("zella", intro); speak(intro);
}
function openRoleplay120Orig130() {
  if (!requireLevel120(FEATURE_LEVEL_120.roleplay, t("roleplayItem"))) return;
  openModal(t("roleplayItem"), `<p class="muted small">${esc(tx120("roleplayNote"))}</p>
    <div class="more-grid">${Object.entries(ROLEPLAY_120).map(([k, s]) =>
      `<button class="btn soft rp-start" data-rp="${k}">${icon("smile")} ${esc(s.label)}</button>`).join("")}</div>`);
  $$(".rp-start").forEach((b) => b.onclick = () => startRoleplay120(b.dataset.rp));
}
function roleplayReply120(raw, m) {
  const v = V120();
  if (/^(stop roleplay|roleplay stop|roleplay nirthu|nirthu roleplay)\b/.test(m)) {
    v.roleplay = null; save();
    return say120("Roleplay stopped. I am Neelu again, your friend.",
      "Roleplay nirthi. Njan veendum Neelu, ninte friend.");
  }
  if (!v.roleplay) return null;
  if (/(sex|porn|nude|explicit|romantic scene|kiss me)/.test(m))
    return say120("I keep roleplay family-friendly, so I cannot do that. Shall we continue our safe story?",
      "Roleplay family-friendly aayi mathrame njan cheyyullu, athu pattilla. Namukku safe katha thudaramo?");
  const scene = ROLEPLAY_120[v.roleplay.kind] || ROLEPLAY_120.friend;
  v.roleplay.step = (v.roleplay.step || 0) + 1; save();
  const line = scene.lines[v.roleplay.step % scene.lines.length];
  const ack = pick(["Kollam, {name}! ", "Super! ", "Athu nalla idea aanu. ", "Enikku ishtapettu. "]);
  return fillName(ack) + fillName(line);
}
/* ---------- More tools (one place: drawer) ---------- */
const ML_WORDS_120 = [
  ["സ്നേഹം", "sneham", "love"], ["സന്തോഷം", "santhosham", "happiness"],
  ["ധൈര്യം", "dhairyam", "courage"], ["പ്രതീക്ഷ", "pratheeksha", "hope"],
  ["സുഹൃത്ത്", "suhruthu", "friend"], ["വെളിച്ചം", "velicham", "light"],
  ["യാത്ര", "yathra", "journey"], ["സ്വപ്നം", "swapnam", "dream"],
  ["കാരുണ്യം", "karunyam", "kindness"], ["വിജയം", "vijayam", "victory"],
  ["ശാന്തി", "shanthi", "peace"], ["ഓർമ്മ", "orma", "memory"],
  ["പുഞ്ചിരി", "punchiri", "smile"], ["പ്രഭാതം", "prabhatham", "morning"],
];
const wordOfDay120 = () => ML_WORDS_120[Math.floor(Date.now() / 86400000) % ML_WORDS_120.length];
const TRANSLATE_120 = {
  "thank you": "nanni (നന്ദി)", "hello": "hai / namaskaram (നമസ്കാരം)",
  "how are you": "sukham aano? (സുഖമാണോ?)", "i am fine": "enikku sukham aanu (എനിക്ക് സുഖമാണ്)",
  "good morning": "suprabhatham (സുപ്രഭാതം)", "good night": "shubharathri (ശുഭരാത്രി)",
  "water": "vellam (വെള്ളം)", "food": "bhakshanam (ഭക്ഷണം)", "friend": "suhruthu (സുഹൃത്ത്)",
  "love": "sneham (സ്നേഹം)", "home": "veedu (വീട്)", "school": "school (സ്കൂൾ)",
  "nanni": "thank you", "vellam": "water", "sneham": "love", "veedu": "home",
  "sukham": "well / fine", "ishtam": "liking / love",
};
function openMore120Orig130() {
  const lv = levelOf().lv;
  const item = (id, key, ic, need) =>
    `<button class="btn soft more-open" data-more="${id}">${icon(ic)} ${esc(t(key))}
     ${need && lv < need ? `<span class="lock-note">${icon("lock")} Lv.${need}</span>` : ""}</button>`;
  openModal(t("moreTools"), `<p class="muted small">${esc(tx120("moreNote"))}</p>
    <div class="more-grid">
      ${item("health", "healthItem", "heart", 3)}${item("musiclib", "musicLibrary", "music", 3)}
      ${item("calendar", "calendarItem", "clock")}${item("habits", "habitsItem", "check")}
      ${item("focus", "focusItem", "zap")}${item("devicecare", "deviceTitle", "alert")}
      ${item("translate", "translateItem", "chat")}${item("voicediary", "voiceDiaryItem", "mic")}
      ${item("expense", "expenseItem", "file")}${item("emergency", "emergencyItem", "phone")}
      ${item("word", "learnMlItem", "flower")}${item("news", "newsItem", "video")}
    </div>`);
  $$(".more-open").forEach((b) => b.onclick = () => openTool120(b.dataset.more));
}
function openTool120(id) {
  ({ health: openHealth120, musiclib: openMusicLibrary120, calendar: openCalendar120,
     habits: openHabits120, focus: openFocus120, devicecare: openDeviceCare120,
     translate: openTranslate120, voicediary: openVoiceDiary120, expense: openExpense120,
     emergency: openEmergency120, word: openWord120, news: openNews120 }[id] || openMore120)();
}
function openHealth120Orig130() {
  if (!requireLevel120(FEATURE_LEVEL_120.health, t("healthItem"))) return;
  const v = V120();
  let native = "";
  try {
    const raw = bridgeCall110("healthConnectData") || bridgeCall110("healthConnectStatus");
    if (raw) native = typeof raw === "string" ? raw : JSON.stringify(raw);
  } catch {}
  openModal(t("healthItem"), `
    ${native ? `<p>${esc(say120("From your phone: ", "Phone-il ninnu: "))}${esc(String(native).slice(0, 300))}</p>`
      : `<p class="muted small">${esc(say120("No health data from the phone yet. Enter today's numbers yourself; Neelu only gives general care suggestions, never a diagnosis.",
        "Phone-il ninnu health data illa. Innathe numbers nee thanne adikku; Neelu general care suggestions mathrame tharullu, diagnosis alla."))}</p>`}
    <label>Steps<input id="healthSteps" type="number" min="0" value="${esc(v.health.steps)}"></label>
    <label>${esc(say120("Sleep (hours)", "Urakkam (hours)"))}<input id="healthSleep" type="number" min="0" step="0.5" value="${esc(v.health.sleep)}"></label>
    <label>${esc(say120("Water (glasses)", "Vellam (glass)"))}<input id="healthWater" type="number" min="0" value="${esc(v.health.water)}"></label>
    <button class="btn soft" id="healthConnectBtn">Health Connect</button> <button class="btn primary" id="healthSave">${esc(tx120("saveWord"))}</button>
    <p id="healthOut"></p>`);
  $("#healthConnectBtn").onclick = () => { const r = bridgeCall110("requestHealthConnect"); toast(r ? String(r).slice(0,120) : say120("Health Connect is available in the Android app.","Health Connect Android app-il aanu ullathu.")); };
  $("#healthSave").onclick = () => {
    v.health = { steps: $("#healthSteps").value, sleep: $("#healthSleep").value, water: $("#healthWater").value };
    save();
    const tips = [];
    if (+v.health.steps && +v.health.steps < 4000) tips.push(say120("A short walk would be nice today.", "Innu oru cheriya walk nannayirikkum."));
    if (+v.health.sleep && +v.health.sleep < 7) tips.push(say120("Try to sleep a little earlier tonight.", "Innu kurachu nerathe urangan nokku."));
    if (+v.health.water && +v.health.water < 6) tips.push(say120("Drink some more water.", "Kurachu koodi vellam kudi."));
    $("#healthOut").textContent = tips.join(" ") || say120("Looking good. Keep it up!", "Nannayi pokunnu. Thudaru!");
  };
}
let musicLib120 = { files: [], idx: 0, audio: null };
function openMusicLibrary120Orig130() {
  if (!requireLevel120(FEATURE_LEVEL_120.musicLibrary, t("musicLibrary"))) return;
  openModal(t("musicLibrary"), `
    <p class="muted small">${esc(say120("Pick audio files from your phone. Music keeps playing while you use Neelu; minimize the app and use the floating avatar controls where Android allows it.",
      "Phone-ile audio files select cheyyu. Neelu use cheyyumbol music play aakum; app minimize cheythal floating avatar controls Android anumathikkunna pole use cheyyam."))}</p>
    <input type="file" id="musicFiles120" accept="audio/*" multiple>
    <div id="musicList120">${musicLib120.files.map((f, i) =>
      `<div class="tool-row"><span class="grow">${esc(f.name)}</span>
       <button class="btn soft music-play120" data-i="${i}">${icon("play")} Play</button></div>`).join("") ||
      `<p class="muted">${esc(say120("No songs selected yet.", "Songs select cheythittilla."))}</p>`}</div>
    <div class="row"><button class="btn soft" id="musicPause120">${icon("pause")} Pause</button>
    <button class="btn soft" id="musicNext120">Next</button></div>`);
  const playIdx = (i) => {
    const f = musicLib120.files[i]; if (!f) return;
    musicLib120.idx = i;
    if (!musicLib120.audio) musicLib120.audio = new Audio();
    musicLib120.audio.src = URL.createObjectURL(f);
    musicLib120.audio.play().catch(() => toast(say120("Could not play that file.", "Aa file play cheyyan pattiyilla.")));
    document.querySelectorAll(".skin-avatar").forEach((el) => el.classList.add("singing"));
    musicLib120.audio.onended = () => playIdx((i + 1) % musicLib120.files.length);
    toast(f.name);
  };
  $("#musicFiles120").onchange = (e) => {
    musicLib120.files = [...e.target.files]; openMusicLibrary120();
  };
  $$(".music-play120").forEach((b) => b.onclick = () => playIdx(+b.dataset.i));
  $("#musicPause120").onclick = () => {
    if (musicLib120.audio) musicLib120.audio.pause();
    document.querySelectorAll(".skin-avatar").forEach((el) => el.classList.remove("singing"));
  };
  $("#musicNext120").onclick = () => musicLib120.files.length && playIdx((musicLib120.idx + 1) % musicLib120.files.length);
}
function openCalendar120Orig130() {
  const v = V120(), todayStr = effToday();
  const todays = v.events.filter((e) => e.date === todayStr);
  openModal(t("calendarItem"), `
    <p>${esc(todays.length ? say120("Today: ", "Innu: ") + todays.map((e) => e.text).join(", ")
      : say120("Nothing on your calendar today. Have a good day, " + userName() + "!",
              "Innu calendar-il onnum illa. Nalla divasam, " + userName() + "!"))}</p>
    <p class="muted small" id="calNative120">${esc(say120("Local calendar on this device.","Ee device-ile local calendar."))}</p>
    <button class="btn soft" id="calSync120">Phone calendar</button>
    <label>Event<input id="calText" placeholder="Birthday, exam..."></label>
    <label>Date<input id="calDate" type="date" value="${todayStr}"></label>
    <button class="btn primary" id="calAdd">${esc(tx120("addFact"))}</button>
    <div style="margin-top:1rem">${v.events.slice().sort((a, b) => a.date.localeCompare(b.date)).map((e) =>
      `<div class="tool-row"><span class="grow"><b>${esc(e.date)}</b> — ${esc(e.text)}</span>
       <button class="icon-btn cal-del" data-id="${e.id}">${icon("trash")}</button></div>`).join("")}</div>`);
  $("#calSync120").onclick = () => { let r = bridgeCall110("calendarEvents", 7); if (!r) r = bridgeCall110("requestCalendarPermission"); const el=$("#calNative120"); if (el) el.textContent = r ? String(r).slice(0,400) : say120("Phone calendar is available in the Android app.","Phone calendar Android app-il aanu."); };
  $("#calAdd").onclick = () => {
    const text = $("#calText").value.trim(), date = $("#calDate").value;
    if (!text || !date) { toast(say120("Event and date needed.", "Event-um date-um venam.")); return; }
    v.events.push({ id: Date.now() + Math.random(), text, date }); save(); openCalendar120();
  };
  $$(".cal-del").forEach((b) => b.onclick = () => {
    v.events = v.events.filter((e) => String(e.id) !== b.dataset.id); save(); openCalendar120();
  });
}
function openHabits120Orig130() {
  const v = V120(), todayStr = effToday();
  openModal(t("habitsItem"), `
    <label>Habit<input id="habitText" placeholder="Walk, read, study..."></label>
    <button class="btn primary" id="habitAdd">${esc(tx120("addFact"))}</button>
    <div style="margin-top:1rem">${v.habits.map((h) =>
      `<div class="tool-row"><span class="grow"><b>${esc(h.text)}</b>
       <span class="muted small"> · ${h.done.length} ${esc(say120("days done", "divasam cheythu"))}</span></span>
       <button class="btn ${h.done.includes(todayStr) ? "primary" : "soft"} habit-toggle" data-id="${h.id}">
       ${h.done.includes(todayStr) ? icon("check") + " Done" : "Done today"}</button>
       <button class="icon-btn habit-del" data-id="${h.id}">${icon("trash")}</button></div>`).join("") ||
      `<p class="muted">${esc(say120("No habits yet.", "Habits illa."))}</p>`}</div>`);
  $("#habitAdd").onclick = () => {
    const text = $("#habitText").value.trim(); if (!text) return;
    v.habits.push({ id: Date.now() + Math.random(), text, done: [] }); save(); openHabits120();
  };
  $$(".habit-toggle").forEach((b) => b.onclick = () => {
    const h = v.habits.find((x) => String(x.id) === b.dataset.id); if (!h) return;
    h.done = h.done.includes(todayStr) ? h.done.filter((d) => d !== todayStr) : [...h.done, todayStr];
    save(); openHabits120();
  });
  $$(".habit-del").forEach((b) => b.onclick = () => {
    v.habits = v.habits.filter((x) => String(x.id) !== b.dataset.id); save(); openHabits120();
  });
}
let focusTimer120 = null;
function openFocus120Orig130() {
  openModal(t("focusItem"), `<div style="text-align:center">
    <h2 id="focusClock120">25:00</h2>
    <p class="muted small">${esc(say120("Focus for 25 minutes, then rest 5. Neelu will tell you when time is up.",
      "25 minute focus cheyyu, pinne 5 minute rest. Samayam kazhinjal Neelu parayum."))}</p>
    <div class="row"><button class="btn primary" id="focusStart120">Start 25</button>
    <button class="btn soft" id="focusBreak120">Break 5</button>
    <button class="btn soft" id="focusStop120">Stop</button></div></div>`);
  const run = (mins) => {
    clearInterval(focusTimer120);
    let left = mins * 60;
    const tick = () => {
      const el = $("#focusClock120");
      if (el) el.textContent = String(Math.floor(left / 60)).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0");
      if (left <= 0) {
        clearInterval(focusTimer120);
        const msg = say120("Time up! Well done, " + userName() + ". Take a small rest.",
          "Samayam kazhinju! Nannayi cheythu, " + userName() + ". Cheriya rest edukku.");
        toast(msg); speak(msg); return;
      }
      left--;
    };
    tick(); focusTimer120 = setInterval(tick, 1000);
  };
  $("#focusStart120").onclick = () => run(25);
  $("#focusBreak120").onclick = () => run(5);
  $("#focusStop120").onclick = () => { clearInterval(focusTimer120); const el = $("#focusClock120"); if (el) el.textContent = "25:00"; };
}
function openDeviceCare120() {
  const mins = Math.max(1, Math.round((Date.now() - V120().sessionStart) / 60000));
  openModal(t("deviceTitle"), `
    <p>${esc(say120(`You have been with Neelu for about ${mins} minute(s) this session. Rest your eyes every 20 minutes.`,
      `Ee session-il nee Neelu-vinodoppam ${mins} minute aayi. 20 minute koodumbol kanninu rest kodu.`))}</p>
    <p id="batteryOut120" class="muted">${esc(say120("Checking battery...", "Battery nokkunnu..."))}</p>
    <button class="btn soft" onclick="closeModal()">${esc(tx120("closeWord"))}</button>`);
  const nativeBatt = bridgeCall110("batteryInfo");
  if (nativeBatt) { const el = $("#batteryOut120"); if (el) el.textContent = String(nativeBatt).slice(0,200); }
  else if (navigator.getBattery) navigator.getBattery().then((b) => {
    const el = $("#batteryOut120"); if (!el) return;
    const pct = Math.round(b.level * 100);
    el.textContent = say120(`Battery ${pct}%${b.charging ? " (charging)" : ""}.` +
      (pct < 20 && !b.charging ? " Please plug in the charger." : ""),
      `Battery ${pct}%${b.charging ? " (charging)" : ""}.` +
      (pct < 20 && !b.charging ? " Charger plug cheyyu." : ""));
  }).catch(() => { const el = $("#batteryOut120"); if (el) el.textContent = say120("Battery info not available here.", "Battery info ivide illa."); });
  else { const el = $("#batteryOut120"); if (el) el.textContent = say120("Battery info not available in this browser.", "Ee browser-il battery info illa."); }
}
function openTranslate120() {
  openModal(t("translateItem"), `
    <label>${esc(say120("Word or phrase (English / Manglish)", "Vakku allenkil phrase (English / Manglish)"))}
    <input id="trIn120" placeholder="thank you"></label>
    <button class="btn primary" id="trGo120">${esc(t("translateItem"))}</button>
    <p id="trOut120"></p>
    <p class="muted small">${esc(say120("Offline mini-dictionary. For full translation, use Google Translate online.",
      "Offline cheriya dictionary. Full translation-inu Google Translate online use cheyyu."))}</p>
    <a class="btn soft follow-btn" href="https://translate.google.com" target="_blank" rel="noopener">Google Translate</a>`);
  $("#trGo120").onclick = () => {
    const q = $("#trIn120").value.trim().toLowerCase();
    $("#trOut120").textContent = TRANSLATE_120[q] ||
      say120("I do not know that one offline yet. Try Google Translate above.",
        "Athu offline enikku ariyilla. Mukalile Google Translate try cheyyu.");
  };
}
function openVoiceDiary120() {
  openModal(t("voiceDiaryItem"), `
    <p class="muted small">${esc(say120("Speak or type today's diary. It is saved in Brain of Neelu on this device.",
      "Innathe diary parayu allenkil type cheyyu. Brain of Neelu-vil ee device-il save aakum."))}</p>
    <textarea id="diaryText120" rows="4" placeholder="Innu..."></textarea>
    <div class="row"><button class="btn soft" id="diaryMic120">${icon("mic")} ${esc(t("listen"))}</button>
    <button class="btn primary" id="diarySave120">${esc(tx120("saveWord"))}</button></div>`);
  $("#diaryMic120").onclick = () => listenOnce((text) => {
    if (text) $("#diaryText120").value = (($("#diaryText120").value + " " + text).trim());
  }, null, { continuous: true, maxMs: 20000 });
  $("#diarySave120").onclick = () => {
    const text = $("#diaryText120").value.trim(); if (!text) return;
    brainSet120("diary " + effToday(), text);
    toast(say120("Diary saved in Brain.", "Diary Brain-il save cheythu.")); closeModal();
  };
}
function expenseSummary120() {
  const v = V120(), total = v.expenses.reduce((s, e) => s + (+e.amount || 0), 0);
  return { total, count: v.expenses.length };
}
function openExpense120Orig130() {
  const v = V120(), sum = expenseSummary120();
  openModal(t("expenseItem"), `
    <p><b>${esc(say120("Total noted: ", "Aake note cheythathu: "))}₹${sum.total}</b>
    <span class="muted small">(${sum.count})</span></p>
    <p class="muted small">${esc(say120("In chat you can also say: \"expense 100 tea\".",
      "Chat-ilum parayam: \"expense 100 tea\"."))}</p>
    <div class="row"><label>${esc(say120("Amount", "Amount"))}<input id="expAmt120" type="number" min="0"></label>
    <label>Note<input id="expNote120" placeholder="tea, bus..."></label></div>
    <button class="btn primary" id="expAdd120">${esc(tx120("addFact"))}</button>
    <div style="margin-top:1rem">${v.expenses.slice().reverse().map((e) =>
      `<div class="tool-row"><span class="grow">₹${esc(e.amount)} — ${esc(e.note)}
       <span class="muted small">${esc(e.date)}</span></span>
       <button class="icon-btn exp-del" data-id="${e.id}">${icon("trash")}</button></div>`).join("")}</div>`);
  $("#expAdd120").onclick = () => {
    const amount = +$("#expAmt120").value, note = $("#expNote120").value.trim() || "expense";
    if (!amount) { toast(say120("Amount needed.", "Amount venam.")); return; }
    v.expenses.push({ id: Date.now() + Math.random(), amount, note, date: effToday() });
    save(); openExpense120();
  };
  $$(".exp-del").forEach((b) => b.onclick = () => {
    v.expenses = v.expenses.filter((e) => String(e.id) !== b.dataset.id); save(); openExpense120();
  });
}
function openEmergency120() {
  const v = V120();
  openModal(t("emergencyItem"), `
    <p class="muted small">${esc(say120("Save one trusted number. Neelu never calls or messages without you tapping.",
      "Oru viswasikkunna number save cheyyu. Nee amarthathe Neelu call/message cheyyilla."))}</p>
    <label>Number<input id="emgNum120" type="tel" value="${esc(v.emergency)}" placeholder="9876543210"></label>
    <button class="btn primary" id="emgSave120">${esc(tx120("saveWord"))}</button>
    <div class="row" style="margin-top:.8rem">
      <a class="btn soft follow-btn" id="emgCall120" href="tel:${esc(v.emergency)}">${icon("phone")} Call</a>
      <button class="btn soft" id="emgWa120">WhatsApp draft</button>
    </div>`);
  $("#emgSave120").onclick = () => {
    v.emergency = $("#emgNum120").value.replace(/[^\d+]/g, ""); save();
    toast(say120("Emergency contact saved.", "Emergency contact save cheythu.")); openEmergency120();
  };
  $("#emgCall120").onclick = (e) => { const num = ($("#emgNum120").value || v.emergency).replace(/[^\d+]/g, ""); if (num && bridgeCall110("emergencyCall", num)) e.preventDefault(); };
  $("#emgWa120").onclick = () => {
    const num = ($("#emgNum120").value || v.emergency).replace(/\D/g, "");
    if (num.length < 10) { toast(say120("Save a valid number first.", "Aadyam sheriyaya number save cheyyu.")); return; }
    openWhatsAppDraft110(num, say120("I need help. Please call me.", "Enikku sahayam venam. Enne vilikku."));
  };
}
function openWord120() {
  const [ml, mg, en] = wordOfDay120();
  openModal(t("learnMlItem"), `<div style="text-align:center">
    <h2>${esc(ml)}</h2><p><b>${esc(mg)}</b> — ${esc(en)}</p>
    <button class="btn primary" id="wordSay120">${icon("volume")} ${esc(say120("Listen", "Kelu"))}</button>
    <p class="muted small">${esc(say120("A new Malayalam word every day.", "Daily oru puthiya Malayalam vakku."))}</p></div>`);
  $("#wordSay120").onclick = () => speak(ml + ". " + mg);
}
function openNews120() {
  openModal(t("newsItem"), `
    <p>${esc(say120("Movie suggestion: ", "Movie suggestion: "))}${esc(pick(MOVIES))}</p>
    <p class="muted small">${esc(say120("Live news needs internet. Open a news site below; Neelu does not invent headlines offline.",
      "Live news-inu internet venam. Thazhe news site thurakku; offline-il Neelu headlines undaakkilla."))}</p>
    <div class="row">
      <a class="btn soft follow-btn" href="https://news.google.com" target="_blank" rel="noopener">Google News</a>
      <button class="btn soft" id="newsMovie120">${esc(say120("Another movie", "Vere movie"))}</button>
    </div>`);
  $("#newsMovie120").onclick = openNews120;
}

/* ---------- Chat UI: copy/retry, reactions (swipe-to-reply removed v1.5.0) ---------- */
function renderMessages() {
  const c = activeChat();
  const box133 = $("#messages");
  const prevTop133 = box133 ? box133.scrollTop : 0;
  const stick133 = chatStickToBottom133 || chatAtBottom133();
  $("#messages").innerHTML = c.msgs.map((m, i) => `
    <div class="msg ${m.role}" data-mi="${i}">
      ${m.voice ? `<span class="msg-voice">${icon("mic")}${esc(t("voiceMessage"))}</span>` : ""}
      ${m.img && /^data:image\//.test(m.img) ? `<img src="${esc(m.img)}" alt="">` : `<span class="msg-text">${esc(m.text)}</span>`}
      ${m.reactions && m.reactions.length ? `<span class="msg-reactions">${m.reactions.map((r) => `<span>${esc(r)}</span>`).join("")}</span>` : ""}
      ${m.role === "zella" && m.text ? `<span class="msg-actions">
        <button class="msg-copy" data-mi="${i}">${icon("file")}${esc(t("copyWord"))}</button>
        <button class="msg-retry" data-mi="${i}">${icon("repeat")}${esc(t("retryWord"))}</button></span>` : ""}
      <span class="time">${esc(m.time || "")}${m.role === "user" ? icon("check") : ""}</span>
    </div>`).join("") || `<p class="muted" style="text-align:center">${t("sayHiStart")}</p>`;
  bindMsgActions120();
  if (stick133) scrollChatToBottom133(false);
  else if (box133) { void box133.scrollHeight; box133.scrollTop = prevTop133; updateScrollBottomBtn133(); }
}
function bindMsgActions120() {
  $$(".msg-copy").forEach((b) => b.onclick = async (e) => {
    e.stopPropagation();
    const m = activeChat().msgs[+b.dataset.mi]; if (!m) return;
    try { await navigator.clipboard.writeText(m.text); toast(say120("Copied.", "Copy cheythu.")); }
    catch {
      const ta = document.createElement("textarea");
      ta.value = m.text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast(say120("Copied.", "Copy cheythu.")); } catch {}
      ta.remove();
    }
  });
  $$(".msg-retry").forEach((b) => b.onclick = async (e) => {
    e.stopPropagation();
    const c = activeChat(), i = +b.dataset.mi, m = c.msgs[i]; if (!m) return;
    let src = m.src || "";
    if (!src) for (let j = i - 1; j >= 0; j--) if (c.msgs[j].role === "user") { src = c.msgs[j].text; break; }
    if (!src) { toast(say120("Nothing to retry.", "Retry cheyyan onnum illa.")); return; }
    window.__retrySeed120 = (window.__retrySeed120 || 0) + 1;
    let reply = await handleCommand(src);
    if (reply && typeof reply === "object") reply = reply.text;
    if (!reply) reply = variedFallback110();
    if (reply === m.text) reply = reply + " " + pick([
      say120("Want a joke, song or game next?", "Ini joke, paattu, allenkil game venamo?"),
      say120("Tell me a little more and I will try again.", "Kurachu koodi parayu, njan veendum try cheyyam."),
      say120("Tap Commands to see more things I can do.", "Commands amarthiyaal kooduthal karyangal kaanam.")]);
    m.text = reply; m.time = nowTime(); save(); renderMessages(); speak(reply);
  });
  $$("#messages .msg").forEach((el) => {
    let longTimer = null;
    el.addEventListener("pointerdown", () => {
      longTimer = setTimeout(() => openReactionPicker120(+el.dataset.mi), 600);
    });
    const end = () => clearTimeout(longTimer);
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    el.addEventListener("pointerleave", end);
    el.addEventListener("contextmenu", (e) => {
      e.preventDefault(); openReactionPicker120(+el.dataset.mi);
    });
  });
}
function openReactionPicker120(mi) {
  if (!requireLevel120(FEATURE_LEVEL_120.reactions, say120("Emoji reactions", "Emoji reactions"))) return;
  const emojis = ["❤️", "😂", "😮", "😢", "👍", "🔥"];
  openModal(say120("React", "React cheyyu"), `<div class="reaction-picker">
    ${emojis.map((e) => `<button class="react-pick" data-e="${e}">${e}</button>`).join("")}</div>`);
  $$(".react-pick").forEach((b) => b.onclick = () => {
    const m = activeChat().msgs[mi]; if (!m) return;
    m.reactions = m.reactions || [];
    m.reactions = m.reactions.includes(b.dataset.e)
      ? m.reactions.filter((r) => r !== b.dataset.e) : [...m.reactions, b.dataset.e];
    save(); closeModal(); renderMessages();
  });
}
function pushMsg(role, text, img, meta) {
  const c = activeChat();
  const msg = { role, text, img: img || "", time: nowTime() };
  if (meta && meta.voice) msg.voice = true;
  if (role === "user") {
    window.__lastUserText120 = text;
    /* Neelu occasionally reacts by context (Lv.2+) */
    if (window.__v120ready && levelOf().lv >= FEATURE_LEVEL_120.reactions && text) {
      const low = text.toLowerCase();
      const hash = [...low].reduce((s, ch) => s + ch.charCodeAt(0), 0);
      if (hash % 2 === 0) {
        if (/(happy|santhosham|super|kollam|great|😂|haha|funny|joke)/.test(low)) msg.reactions = ["😂"];
        else if (/(sad|vishamam|sankadam|tired|kshenam|😢)/.test(low)) msg.reactions = ["❤️"];
        else if (/(love|sneham|ishtam|❤️)/.test(low)) msg.reactions = ["❤️"];
      }
    }
  }
  if (role === "zella" && window.__lastUserText120) msg.src = window.__lastUserText120;
  if (role === "user") chatStickToBottom133 = true;
  c.msgs.push(msg);
  if (role === "user" && c.title === "New Chat") c.title = text.slice(0, 34) || "Photo";
  save(); renderMessages();
}
function renderChatList() {
  const q = ($("#chatSearch").value || "").toLowerCase().trim();
  const all = S.chats || [];
  const list = all.filter((c) => !q || (c.title || "").toLowerCase().includes(q) ||
    c.msgs.some((m) => (m.text || "").toLowerCase().includes(q)));
  $("#chatList").innerHTML = list.length ? list.map((c) => {
    const title = (c.title && c.title !== "New Chat") ? c.title
      : (c.msgs.find((m) => m.role === "user" && m.text)?.text || "New Chat").slice(0, 34);
    return `<div class="chat-item ${c.id === S.activeChat ? "active" : ""}" data-id="${c.id}">
       <span>${icon("chat")}</span><span class="grow">${esc(title)}</span>
       <button class="icon-btn del-chat" data-id="${c.id}" aria-label="Delete">${icon("trash")}</button></div>`;
  }).join("") : `<p class="muted small">${q
      ? esc(say120("No chats match your search.", "Search-il chats kandilla."))
      : esc(t("chatsNone"))}</p>`;
  $$(".chat-item").forEach((el) => el.onclick = (e) => {
    if (e.target.closest(".del-chat")) return;
    S.activeChat = +el.dataset.id; save(); closeDrawer(); show("chat");
  });
  $$(".del-chat").forEach((b) => b.onclick = () => {
    S.chats = S.chats.filter((c) => c.id !== +b.dataset.id);
    if (S.activeChat === +b.dataset.id) S.activeChat = S.chats[0]?.id || null;
    save(); renderChatList(); renderMessages();
  });
}
let sendQueue140 = Promise.resolve();
async function sendMessage(text, speakReply = true, displayText = null, meta = null) {
  const run = async () => {
    const v = V120(); v.lastActive = Date.now();
    const m = Object.assign({}, meta || {});
    window.__zellaMsgMeta120 = m;
    return sendMessageBase110(text, speakReply, displayText);
  };
  sendQueue140 = sendQueue140.then(run, run);
  return sendQueue140;
}
/* ---------- Calculator (safe parser, no eval) ---------- */
function evalExpr110(expr) {
  let src = String(expr || "")
    .replace(/²/g, "^2").replace(/³/g, "^3").replace(/⁴/g, "^4").replace(/⁵/g, "^5")
    .replace(/[×✕]/g, "*").replace(/÷/g, "/").replace(/[−–]/g, "-")
    .replace(/(\d)\s*x\s*(\d)/gi, "$1*$2").replace(/,/g, "");
  if (!/^[\d\s+\-*/().%^]+$/.test(src) || !/\d/.test(src)) return null;
  let i = 0;
  const peek = () => src[i];
  const skip = () => { while (src[i] === " ") i++; };
  function parseExpr() {
    let v = parseTerm();
    for (;;) { skip();
      if (peek() === "+") { i++; v += parseTerm(); }
      else if (peek() === "-") { i++; v -= parseTerm(); }
      else return v; }
  }
  function parseTerm() {
    let v = parsePower();
    for (;;) { skip();
      if (peek() === "*") { i++; v *= parsePower(); }
      else if (peek() === "/") { i++; const d = parsePower(); if (d === 0) throw new Error("div0"); v /= d; }
      else return v; }
  }
  function parsePower() {
    let base = parseFactor(); skip();
    if (peek() === "^") { i++; const exp = parsePower(); return Math.pow(base, exp); }
    return base;
  }
  function parseFactor() {
    skip();
    if (peek() === "-") { i++; return -parseFactor(); }
    if (peek() === "+") { i++; return parseFactor(); }
    let v;
    if (peek() === "(") { i++; v = parseExpr(); skip();
      if (peek() !== ")") throw new Error("paren"); i++; }
    else {
      const mm = src.slice(i).match(/^\d+(\.\d+)?/);
      if (!mm) throw new Error("num");
      i += mm[0].length; v = parseFloat(mm[0]);
    }
    skip();
    while (peek() === "%") { i++; v = v / 100; skip(); }
    return v;
  }
  try { const v = parseExpr(); skip(); return i >= src.length && isFinite(v) ? v : null; }
  catch { return null; }
}
const fmtNum120 = (n) => String(Math.round(n * 1000000) / 1000000);
function calculatorReply120(raw) {
  let s = String(raw || "").trim()
    .replace(/^(calculate|calculator|what is|ethra aanu|ethra|find)\s+/i, "")
    .replace(/\s*(ethra aanu|ethra|aanu)?\s*\??\s*$/i, "").trim();
  if (!/\d/.test(s) || !/[+\-*/x×÷^²³%]|=/.test(s)) return null;
  if (!/^[\d\s+\-*/().%^=×÷²³x]+$/i.test(s)) return null;
  const parts = s.split("=").map((p) => p.trim()).filter(Boolean);
  if (parts.length === 2) {
    const lv = evalExpr110(parts[0]), rv = evalExpr110(parts[1]);
    if (lv === null || rv === null) return null;
    if (Math.abs(lv - rv) < 1e-9)
      return `${parts[0]} = ${fmtNum120(lv)} — ${say120("correct!", "sheri aanu!")}`;
    if (/^\d+(\.\d+)?$/.test(parts[0]))
      return lang() === "ml"
        ? `${parts[0]} = ${parts[1]} ശരിയല്ല. ${fmtNum120(lv)} തന്നെയാണ്.`
        : say120(`${parts[0]} = ${parts[1]} is not correct. It is ${fmtNum120(lv)} itself.`,
          `${parts[0]} = ${parts[1]} sheriyalla. ${fmtNum120(lv)} thanne aanu.`);
    return say120(`${parts[0]} = ${fmtNum120(lv)}, not ${parts[1]}.`,
      `${parts[0]} = ${fmtNum120(lv)} aanu, ${parts[1]} alla.`);
  }
  if (parts.length !== 1) return null;
  const v = evalExpr110(parts[0]);
  if (v === null) return null;
  return `${parts[0]} = ${fmtNum120(v)}`;
}
/* ---------- Language detection fixes ---------- */
function detectLanguage110(text) {
  const raw = String(text || ""), low = raw.toLowerCase();
  const words = low.replace(/[^a-z ]/g, " ").split(/\s+/).filter(Boolean);
  /* Roman Hindi */
  const hindiRoman = ["tum", "kon", "kaun", "he", "hai", "mera", "meri", "kya", "kaise",
    "aap", "mujhe", "batao", "nahi", "theek", "accha", "karo", "chahiye"];
  const hindiHits = words.filter((w) => hindiRoman.includes(w)).length;
  if (hindiHits >= 2 && !/\b(njan|aanu|entha|parayu)\b/.test(low))
    return { lang: "hi", why: "roman-hindi" };
  if (/\bmalayalam\b/.test(low) && words.length <= 6)
    return { lang: "ml", why: "named-malayalam" };
  return detectLanguageBase110(text);
}
function languageGate110(raw) {
  const det = detectLanguage110(raw);
  if (det.lang === "hi" || det.lang === "ta")
    return { text: say120("That language is not in First Version yet. I speak English, Manglish and Malayalam.",
      "Aa bhasha First Version-il ippo illa. Njan English, Manglish, Malayalam samsaarikkam.") };
  if (!det.lang) return null;
  if (det.lang === "unknown") return t("unknownLang");
  if (det.lang === lang()) return null;
  if (langSwitchDeclined110 === det.lang) return null;
  const ask = SWITCH_ASK_110[det.lang];
  return { text: ask.q, langSwitch: det.lang };
}
function dateReply140(m){ if(/(date|day|divasam|innu ethu|today)/.test(m)){ const d=new Date(); return say120("Today is "+d.toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric"})+".","Innu "+d.toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric"})+" aanu."); } return null; }
function variedFallback110() {
  const b = BRAIN2_110[lang()] || BRAIN2_110.manglish;
  fallbackIdx110 = (fallbackIdx110 + 1 + (window.__retrySeed120 ? 1 : 0)) % b.fallbacks.length;
  let out = fillName(b.fallbacks[fallbackIdx110]);
  if (V120().personality.playful > 70 && lang() !== "en")
    out += " " + pick(["Oru joke parayatte?", "Game kalikkamo?", "Paattu kelkkamo?"]);
  return out;
}

/* ---------- Brain core: learn / recall / context / commands ---------- */
const APP_ALIAS_120 = { insta: "instagram", ig: "instagram", yt: "youtube", fb: "facebook",
  wa: "whatsapp", chrome: "chrome", contacts: "contacts", contact: "contacts",
  gmail: "gmail", mail: "gmail", maps: "maps", spotify: "spotify", github: "github",
  telegram: "telegram", twitter: "twitter", amazon: "amazon", flipkart: "flipkart",
  youtube: "youtube", instagram: "instagram", whatsapp: "whatsapp", google: "google",
  facebook: "facebook", gemini: "gemini", settings: "settings" };
function profileSummary120() {
  const bits = [];
  if (S.profile.place) bits.push(say120("from " + S.profile.place, S.profile.place + "-il ninnu"));
  if (S.profile.age) bits.push(say120(S.profile.age + " years old", S.profile.age + " vayassu"));
  if (S.profile.hobby) bits.push(say120("hobby is " + S.profile.hobby, "hobby " + S.profile.hobby));
  const likes = brainGet120("likes"); if (likes) bits.push(say120("likes " + likes, likes + " ishtam"));
  return bits;
}
function learnReply120(key, value) {
  brainSet120(key, value);
  return say120(`Got it, ${userName()}. I will remember: ${key} is ${value}.`,
    `Sheri, ${userName()}. Njan orkkam: ninte ${key} ${value} aanu.`);
}
const LEARN_STEPS_120 = [
  ["place", () => say120("Where are you from?", "Nee evide ninnanu? (place parayu)")],
  ["age", () => say120("How old are you?", "Ninakku ethra vayassayi?")],
  ["hobby", () => say120("What is your hobby?", "Ninte hobby entha?")],
  ["likes", () => say120("What do you like most?", "Ninakku ettavum ishtam entha?")],
];
function brain120(raw, m) {
  const v = V120();
  const r = String(raw || "").trim();
  const low = r.toLowerCase();
  const name = userName();
  /* --- pending follow-up context --- */
  const explicitCmd120 = /^(cancel|venda|stop|nirthu|lock|what|entha)[!.? ]*$/.test(m) ||
    /(learn about me|njan aara|who am i|my hobby|enna patti|patti parayu)/.test(m) ||
    /^(open|search|youtube|google)\b/.test(m);
  if (v.pending && explicitCmd120) { v.pending = null; save(); }
  if (v.pending) {
    const p = v.pending; v.pending = null; save();
    if (p.type === "youtube") return youtubeSearch110(r);
    if (p.type === "google") {
      window.open("https://www.google.com/search?q=" + encodeURIComponent(r), "_blank");
      return t("searchDone", { q: r });
    }
    if (p.type === "learn") {
      const value = r.replace(/\s+aanu$/i, "").trim();
      brainSet120(p.field, value);
      const idx = LEARN_STEPS_120.findIndex((s) => s[0] === p.field);
      const next = LEARN_STEPS_120[idx + 1];
      if (next) {
        v.pending = { type: "learn", field: next[0] }; save();
        return learnReply120(p.field, value) + " " + next[1]();
      }
      return learnReply120(p.field, value) + " " + say120(
        `Now I know you better, ${name}. Ask me "njan aara" anytime.`,
        `Ippo enikku ninne kooduthal ariyam, ${name}. Eppozhum "njan aara" chodikkam.`);
    }
    if (p.type === "whatsappNumber") {
      const num = r.replace(/\D/g, "");
      if (num.length >= 10) {
        v.pending = { type: "whatsappMsg", number: num }; save();
        return say120("What message shall I prepare? I will only draft it; you tap Send in WhatsApp.",
          "Enthu message thayyar aakkanam? Njan draft mathrame cheyyullu; WhatsApp-il nee Send amarthanam.");
      }
      return say120("That number looks too short. Say the 10-digit WhatsApp number.",
        "Aa number cheruthanu. 10-digit WhatsApp number parayu.");
    }
    if (p.type === "whatsappMsg") return openWhatsAppDraft110(p.number, r);
    if (p.type === "generic") return say120(
      `Thanks, ${name}. About "${r}" — I can search YouTube or Google, tell a joke/story, or help with weather, reminders and calculations. Which one?`,
      `Nanni, ${name}. "${r}"-ne kurichu — YouTube/Google search, joke/katha, weather, reminders, calculator enniva cheyyam. Ethu venam?`);
  }
  /* --- roleplay --- */
  if (/\broleplay\b/.test(m)) return comingSoonReply130();
  if (/\broleplay\b/.test(m) || /^(movie|story|teacher|friend|game) roleplay/.test(m)) {
    if (!requireLevel120(FEATURE_LEVEL_120.roleplay, t("roleplayItem"))) return t("lockedLv", { lv: 2 });
    const kind = Object.keys(ROLEPLAY_120).find((k) => m.includes(k));
    if (kind) { startRoleplay120(kind); return say120("Roleplay started above.", "Roleplay mukalil thudangi."); }
    openRoleplay120();
    return say120("Choose a roleplay character.", "Roleplay character select cheyyu.");
  }
  /* --- explicit language naming / Roman Hindi identity --- */
  if (/\b(tum kon|tum kaun|aap kaun|tumhara naam)\b/.test(low)) {
    return say120("I am Neelu, your AI friend, created by Aabith. First Version speaks English, Manglish and Malayalam.",
      "Njan Neelu aanu, ninte AI friend, Aabith undakkiyathu. First Version English, Manglish, Malayalam mathram aanu.");
  }
  /* --- stop / lock / what --- */
  if (/^(stop|nirthu|mathi|stop cheyyu|nirthu cheyyu)[!. ]*$/.test(m)) {
    liveLoop = false; syncLiveBtn(); stopMusic();
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    if (recognizer) { try { recognizer.stop(); } catch {} }
    setVoiceUI("");
    return say120("Stopped. I am quiet now, " + name + ".",
      "Nirthi. Njan ippo silent aanu, " + name + ".");
  }
  if (/^(lock|lock cheyyu|app lock|lock the app)[!. ]*$/.test(m)) {
    setTimeout(() => { S.loggedIn = false; save(); closeDrawer(); show("login");
      toast(say120("App locked.", "App lock cheythu.")); }, 900);
    return say120("Locking the app, " + name + ". See you soon.",
      "App lock cheyyunnu, " + name + ". Veendum kaanam.");
  }
  if (/^(what|entha|enth|what is it)[?!. ]*$/.test(m)) {
    v.pending = { type: "generic" }; save();
    return say120(`What do you mean, ${name}? Tell me a little more — or ask for a joke, song, weather, or say "help".`,
      `Entha uddeshichathu, ${name}? Kurachu koodi parayu — allenkil joke, paattu, weather chodikkam, "help" parayam.`);
  }
  /* --- identity / recall --- */
  if (/\b(njan aara|njan aaraanu|who am i|ente peru entha|my name entha)\b/.test(m) ||
      /^(njan aara|who am i)[?!. ]*$/.test(m)) {
    const bits = profileSummary120();
    return say120(`You are ${name}${bits.length ? ", " + bits.join(", ") : ""}. You are my friend.`,
      `Nee ${name} aanu${bits.length ? ", " + bits.join(", ") : ""}. Nee ente friend aanu.`);
  }
  if (/(hobby.*(entha|ariyo|ariyamo)|what is my hobby|my hobby entha)/.test(m)) {
    const hobby = S.profile.hobby || brainGet120("hobby");
    if (hobby) return say120(`Your hobby is ${hobby}, ${name}. I remembered it.`,
      `Ninte hobby ${hobby} aanu, ${name}. Njan orthu vechittundu.`);
    v.pending = { type: "learn", field: "hobby" }; save();
    return say120(`You have not told me your hobby yet, ${name}. What is your hobby?`,
      `Ninte hobby nee ithuvare paranjittilla, ${name}. Ninte hobby entha?`);
  }
  if (/(learn about me|enne kurichu padikku|enne padikku|about me padikku)/.test(m)) {
    const first = LEARN_STEPS_120.find(([k]) => !brainGet120(k) && !S.profile[k]) || LEARN_STEPS_120[0];
    v.pending = { type: "learn", field: first[0] }; save();
    return say120(`Okay ${name}, I will learn about you. `, `Sheri ${name}, njan ninne kurichu padikkam. `) + first[1]();
  }
  if (/(enna patti|patti parayu|pattiye kurichu|about dog|dog parayu)/.test(m)) {
    return say120("Dogs are loyal, friendly animals. They love their people, enjoy walks and play, and need food, water, exercise and love every day. Do you have a dog, " + name + "?",
      "Patti viswasamulla, friendly aaya jeevi aanu. Avarkku aalukale valare ishtam aanu, walk-um kaliyum ishtam aanu, daily food, vellam, exercise, sneham venam. Ninakku patti undo, " + name + "?");
  }
  /* --- learn statements --- */
  let x;
  if ((x = r.match(/^(?:orma vecholu|ormma vecholu|remember(?: that)?|note cheyyu)\s*[:,-]?\s*(.+)$/i))) {
    const fact = x[1].trim();
    brainSet120("note " + effToday(), fact);
    const fm = fact.toLowerCase();
    let fx;
    if ((fx = fm.match(/ente (?:favourite|favorite) ([a-z ]+?) ([a-z ]+?)(?: aanu)?$/)))
      brainSet120("favourite " + fx[1].trim(), fx[2].trim());
    else if ((fx = fm.match(/ente hobby (.+?)(?: aanu)?$/))) brainSet120("hobby", fx[1].trim());
    else if ((fx = fm.match(/enikku (.+?) ishtam aanu$/))) brainSet120("likes", fx[1].trim());
    return say120(`Remembered, ${name}: ${fact}`, `Orthu vechu, ${name}: ${fact}`);
  }
  if ((x = m.match(/ente hobby (.+?)(?: aanu)?$/)) || (x = low.match(/my hobby is (.+)$/)))
    return learnReply120("hobby", x[1].trim());
  if ((x = m.match(/enikku (.+?) ishtam aanu$/)) || (x = low.match(/^i like (.+)$/)) ||
      (x = low.match(/^i love (.+)$/)))
    return learnReply120("likes", x[1].trim());
  if ((x = m.match(/ente (?:peru|name) ([a-z ]+?)(?: aanu)?$/)) && !/entha|aara/.test(x[1]))
    return learnReply120("name", cap(x[1].trim()));
  if ((x = low.match(/my name is ([a-z ]+)$/))) return learnReply120("name", cap(x[1].trim()));
  if ((x = m.match(/ente (?:place|sthalam|naadu) ([a-z ]+?)(?: aanu)?$/)) ||
      (x = low.match(/i am from ([a-z ]+)$/)) || (x = low.match(/i live in ([a-z ]+)$/)))
    return learnReply120("place", cap(x[1].trim()));
  if ((x = m.match(/ente (?:age|vayassu) (\d{1,3})(?: aanu)?$/)) ||
      (x = low.match(/i am (\d{1,3}) years?(?: old)?$/)))
    return learnReply120("age", x[1]);
  if (((x = m.match(/(?:padikku[, ]+)?ente (?:favourite|favorite) ([a-z ]+?) ([a-z ]+?)(?: aanu)?$/)) ||
      (x = low.match(/my (?:favourite|favorite) ([a-z ]+?) is ([a-z ]+)$/))) &&
      !/^(entha|aara|ariyo)$/.test(x[2].trim()))
    return learnReply120("favourite " + x[1].trim(), x[2].trim());
  if ((x = r.match(/^(?:padikku[, ]+)(?:ente )?(.+?) (.+?) aanu$/i)) &&
      !/^(entha|aara)$/i.test(x[2].trim()))
    return learnReply120(x[1].trim().toLowerCase(), x[2].trim());
  if ((x = m.match(/ente (birthday|janmadinam) (.+?)(?: aanu)?$/)) ||
      (x = low.match(/my birthday is (.+)$/))) {
    const val = (x[2] || x[1]).trim();
    brainSet120("birthday", val);
    return say120(`Remembered your birthday: ${val}. I will wish you that day.`,
      `Ninte birthday orthu vechu: ${val}. Aa divasam njan wish cheyyam.`);
  }
  if ((x = m.match(/ente (.+?) entha(?:anu)?\??$/)) || (x = low.match(/what is my (.+?)\??$/))) {
    const key = x[1].trim().replace(/\s+(ariyo|ariyamo)$/, "");
    const val = brainGet120(key) || (S.profile[key] || "");
    if (val) return say120(`Your ${key} is ${val}, ${name}.`,
      `Ninte ${key} ${val} aanu, ${name}.`);
    return say120(`You have not told me your ${key} yet, ${name}. Tell me and I will remember.`,
      `Ninte ${key} nee paranjittilla, ${name}. Paranjaal njan orkkam.`);
  }
  /* --- diary / expense / word / translation commands --- */
  if ((x = r.match(/^(?:diary|innathe diary)\s*[:,-]\s*(.+)$/i))) {
    brainSet120("diary " + effToday(), x[1].trim());
    return say120("Diary saved in Brain.", "Diary Brain-il save cheythu.");
  }
  if ((x = m.match(/^expense (\d+(?:\.\d+)?)\s*(.*)$/)) ||
      (x = m.match(/^(\d+(?:\.\d+)?) roopa (?:expense|chelavu)\s*(.*)$/))) {
    v.expenses.push({ id: Date.now() + Math.random(), amount: +x[1],
      note: (x[2] || "expense").trim() || "expense", date: effToday() });
    save();
    const sum = expenseSummary120();
    return say120(`Noted ₹${x[1]} for ${x[2] || "expense"}. Total noted: ₹${sum.total}.`,
      `₹${x[1]} ${x[2] || "expense"} note cheythu. Aake: ₹${sum.total}.`);
  }
  if (/(expense total|chelavu ethra|total expense)/.test(m)) {
    const sum = expenseSummary120();
    return say120(`Total expenses noted: ₹${sum.total} (${sum.count} entries).`,
      `Aake chelavu note cheythathu: ₹${sum.total} (${sum.count} entries).`);
  }
  if (/(malayalam word|innathe vakku|word of the day)/.test(m)) {
    const [ml, mg, en] = wordOfDay120();
    return say120(`Today's Malayalam word: ${ml} (${mg}) — ${en}.`,
      `Innathe Malayalam vakku: ${ml} (${mg}) — ${en}.`);
  }
  if ((x = low.match(/^(?:translate|translation of)\s+(.+)$/))) {
    const q = x[1].trim().replace(/\?$/, "");
    return TRANSLATE_120[q] ? `${q} = ${TRANSLATE_120[q]}`
      : say120("I do not know that offline yet. More Tools has Translation with Google Translate online.",
          "Athu offline ariyilla. More Tools-ile Translation-il Google Translate online undu.");
  }
  if (/\bcv\b/.test(m) && /(make|undakku|cheyyu|venam|maker)/.test(m))
    return say120("CV Maker is not in NEELU First Version. I can help with Brain memory, weather, reminders and more — tap Commands.",
      "CV Maker NEELU First Version-il illa. Brain memory, weather, reminders thudangiyava cheyyam — Commands amarthu.");
  if (/(brain of zella|brain thurakku|open brain)/.test(m)) {
    openBrain120();
    return levelOf().lv >= 2 ? say120("Brain of Neelu opened.", "Brain of Neelu thurannu.")
      : t("lockedLv", { lv: 2 });
  }
  if (/(more tools|tools thurakku|open tools|health|music library|calendar|habit|focus timer|expense|screen share)/.test(m)) return comingSoonReply130();
  
  /* --- calculator --- */
  const calc = calculatorReply120(r);
  if (calc) return calc;
  /* --- app controls --- */
  const appReply = appControl120(raw, m);
  if (appReply) return appReply;
  /* retry variation for fun content */
  if (window.__retrySeed120) {
    if (/joke|thamasam/.test(m)) return JOKES[(window.__retrySeed120 + Math.floor(Math.random() * JOKES.length)) % JOKES.length];
    if (/song|paattu|pattu/.test(m)) return SONGS[(window.__retrySeed120 + 1) % SONGS.length];
    if (/movie|cinema/.test(m)) return "Oru nalla Malayalam movie: " + MOVIES[(window.__retrySeed120 + 1) % MOVIES.length];
  }
  return null;
}
function appControl120(raw, m) {
  const v = V120();
  const r = String(raw || "").trim();
  /* YouTube search phrasings */
  let x;
  const ytPatterns = [
    /^search\s+(.+?)\s+(?:on\s+)?youtube$/i,
    /^open\s+youtube\s+search\s+(.+)$/i,
    /^youtube\s+search\s+(.+)$/i,
    /^youtube(?:-il|-ilekku| il)?\s+(.+?)\s+search\s*(?:cheyyu|cheyy|karo)?$/i,
    /^(.+?)\s+youtube(?:-il| il)\s+search\s*(?:cheyyu)?$/i,
  ];
  for (const re of ytPatterns) {
    if ((x = r.match(re)) && x[1].trim().length > 1) return youtubeSearch110(x[1].trim());
  }
  if (/^(youtube search|youtube-il search cheyyu|search youtube|youtube search cheyyu)$/.test(m)) {
    v.pending = { type: "youtube" }; save();
    return say120("What shall I search on YouTube, " + userName() + "?",
      "YouTube-il entha search cheyyendathu, " + userName() + "?");
  }
  /* Google search */
  if ((x = r.match(/^google\s+search\s+(.+)$/i)) || (x = r.match(/^search\s+(.+?)\s+(?:on\s+)?google$/i)) ||
      (x = m.match(/^google(?:-il| il) (.+?) search(?: cheyyu)?$/))) {
    window.open("https://www.google.com/search?q=" + encodeURIComponent(x[1].trim()), "_blank");
    return t("searchDone", { q: x[1].trim() });
  }
  if (/^(google search|search google)$/.test(m)) {
    v.pending = { type: "google" }; save();
    return say120("What shall I search on Google?", "Google-il entha search cheyyendathu?");
  }
  /* WhatsApp draft with consent / pending */
  if (/whatsapp/.test(m) && /(message|msg|ayakk|send)/.test(m) &&
      !/\d{10}/.test(r.replace(/\D/g, "")) && !/message\s*:/i.test(r)) {
    v.pending = { type: "whatsappNumber" }; save();
    return say120("Whose WhatsApp number? I will only prepare a draft; you tap Send inside WhatsApp.",
      "Aarude WhatsApp number? Njan draft mathrame thayyar aakkullu; WhatsApp-il nee Send amarthanam.");
  }
  /* open / close apps incl. aliases */
  const openMatch = m.match(/^(?:open|thurakku|thura)\s+([a-z]+)$/) ||
    m.match(/^([a-z]+)\s+(?:thurakku|open|thura)$/);
  if (openMatch && APP_ALIAS_120[openMatch[1]]) {
    const app = APP_ALIAS_120[openMatch[1]];
    if (app === "settings" && !(window.AndroidBridge)) {
      show("profile");
      return say120("NEELU Settings opened.", "NEELU Settings thurannu.");
    }
    return openApp(app);
  }
  if (/^(insta|ig|chrome|contacts|yt|fb)$/.test(m)) return openApp(APP_ALIAS_120[m]);
  const closeMatch = m.match(/^(?:close|adakku)\s+([a-z]+)$/) || m.match(/^([a-z]+)\s+(?:close|adakku)$/);
  if (closeMatch && APP_ALIAS_120[closeMatch[1]]) return closeApp(APP_ALIAS_120[closeMatch[1]]);
  return null;
}
async function handleCommand(raw) {
  const m = normalizeTranscript(raw);
  const pre = brain120(raw, m);
  if (pre) return pre;
  return handleCommandBase110(raw);
}

/* ---------- Games: levels + 3 new games, shared XP caps ---------- */
const GAME_NAMES_120 = ["memory", "guess", "reaction", "wordchain", "movieguess", "numpuzzle"];
function renderGameChances() {
  const el = $("#gameChances"); if (!el) return;
  const won = (S.playSet140 && S.playSet140.date === effToday()) ? S.playSet140.won.length : 0;
  el.textContent = say120("Win every game once to get XP. " + won + "/6 done.",
    "Ella games-um one time jayichaal XP kittum. " + won + "/6 aayi.");
  const note = $("#gameLevelNote");
  if (note) note.textContent = say120("Games get harder as Neelu levels up. Now: " + gameLevelWord134(gameLevel120()) + ".",
    "Neelu level up aavumbol games-um hard aavum. Ippo: " + gameLevelWord134(gameLevel120()) + ".");
}
function gameWin(name) { gameWinBase110(name); renderGameChances(); }
const gameLevel120 = () => ["easy","medium","hard","hard"][levelOf().lv-1] || "easy";
function startGame(kind) {
  const area = $("#gameArea"); if (!area) return;
  delete area.dataset.won; renderGameChances();
  const level = gameLevel120();
  const win = (name, msg) => {
    if (area.dataset.won) return; area.dataset.won = "1";
    ["#guessMsg", "#npMsg"].forEach((s) => { const m = $(s); if (m) m.textContent = ""; });
    const rb150 = $("#reactionBox"); if (rb150 && name === "reaction") rb150.textContent = "";
    area.innerHTML += `<p><b>${esc(msg || t("won"))}</b>
      <button class="btn soft" id="gameAgain120">${esc(t("newGame"))}</button></p>`;
    $("#gameAgain120").onclick = () => startGame(kind);
    gameWin(name);
  };
  if (kind === "memory") {
    const pairs = { easy: 3, medium: 4, hard: 6 }[level];
    const icons = ["apple", "flower", "star", "heart", "moon", "coffee"].slice(0, pairs);
    const deck = [...icons, ...icons].sort(() => Math.random() - 0.5);
    let open = [], matched = 0, lock = false;
    area.innerHTML = `<p class="muted">${t("matchCards")} (${gameLevelWord134(level)})</p><div class="memory-grid">` +
      deck.map((ic, i) => `<button class="mem-card" data-i="${i}">?</button>`).join("") + "</div>";
    $$(".mem-card").forEach((card) => card.onclick = () => {
      if (lock || card.classList.contains("open")) return;
      card.innerHTML = icon(deck[+card.dataset.i]); card.classList.add("open"); open.push(card);
      if (open.length === 2) {
        lock = true; const [a, b] = open;
        if (deck[+a.dataset.i] === deck[+b.dataset.i]) {
          a.classList.add("done"); b.classList.add("done"); matched++; open = []; lock = false;
          if (matched === pairs) win("memory");
        } else setTimeout(() => {
          [a, b].forEach((c) => { c.textContent = "?"; c.classList.remove("open"); });
          open = []; lock = false;
        }, 1100);
      }
    });
    return;
  }
  if (kind === "guess") {
    const max = { easy: 20, medium: 100, hard: 500 }[level];
    const target = 1 + Math.floor(Math.random() * max);
    let tries = 0, done = false;
    area.innerHTML = `<p class="muted">${esc(say120(`Guess a number between 1 and ${max}.`, `1 muthal ${max} vare oru number guess cheyyu.`))}</p>
      <div class="row"><input id="guessIn" type="number" min="1" max="${max}" placeholder="Number">
      <button class="btn primary" id="guessBtn">${t("check")}</button></div><p id="guessMsg"></p>`;
    $("#guessBtn").onclick = () => {
      if (done) return;
      const val = +$("#guessIn").value;
      if (!val || val < 1 || val > max) { $("#guessMsg").textContent = say120("Type a number from 1 to " + max + ".", "1 muthal " + max + " vare number adikku."); return; }
      tries++;
      if (val === target) { done = true; win("guess", t("correctTries", { n: tries })); }
      else $("#guessMsg").textContent = val < target ? t("higher") : t("lower");
    };
    return;
  }
  if (kind === "reaction") {
    const need = { easy: 650, medium: 500, hard: 380 }[level];
    area.innerHTML = `<div id="reactionBox">${say120("Ready? Tap when it turns green, as fast as you can!","Ready aano? Screen green aakumbol vegam tap cheyyu!")}</div>`;
    const box = $("#reactionBox"); let state = "idle", start = 0, timer;
    box.onclick = () => {
      if (state === "idle") {
        state = "wait"; box.style.background = "#c62828"; box.textContent = t("reactionWait");
        timer = setTimeout(() => { state = "go"; start = performance.now();
          box.style.background = "#2e7d32"; box.textContent = t("reactionNow"); }, 1200 + Math.random() * 2500);
      } else if (state === "wait") {
        clearTimeout(timer); state = "idle"; box.style.background = "#888"; box.textContent = t("reactionEarly");
      } else if (state === "go") {
        const ms = Math.round(performance.now() - start); state = "idle"; box.style.background = "#888";
        box.textContent = ms + " ms";
        if (ms < need) win("reaction", ms + " ms — " + t("won"));
        else box.textContent = say120("Too slow. Try again, faster!","Kurachu slow aayi. Veendum try cheyyu, vegam!");
      }
    };
    return;
  }
  if (kind === "wordchain") {
    const target = { easy: 3, medium: 5, hard: 7 }[level];
    const bank = { a: ["apple", "amma", "adventure"], e: ["elephant", "evening"], i: ["ice", "india"],
      o: ["orange", "ocean"], u: ["umbrella"], m: ["movie", "mango", "music"], s: ["song", "star", "school"],
      t: ["teacher", "train"], r: ["rain", "river"], n: ["night", "note"], l: ["love", "light"],
      c: ["cinema", "coffee"], d: ["dream", "dance"], g: ["game", "garden"], h: ["home", "happy"],
      k: ["katha", "kochi"], p: ["paattu", "prem"], v: ["vellam", "village"], y: ["yathra"],
      b: ["banana", "book"], f: ["friend", "flower"], j: ["joy", "journey"], w: ["water", "window"],
      z: ["zoo"], q: ["queen"], x: ["xmas"] };
    let current = pick(["movie", "katha", "paattu", "sneham", "kochi"]);
    let score = 0; const used = new Set([current]);
    const draw = (msg) => {
      area.innerHTML = `<p class="muted">${esc(say120(
        `Word Chain (${gameLevelWord134(level)}): say a word starting with the last letter. Score ${score}/${target}.`,
        `Word Chain (${gameLevelWord134(level)}): avasana aksharathil thudangunna vakku parayu. Score ${score}/${target}.`))}</p>
        <p><b>Neelu: ${esc(current)}</b> → <b>${esc(current.slice(-1).toUpperCase())}</b></p>
        ${msg ? `<p>${esc(msg)}</p>` : ""}
        <div class="row"><input id="wcIn" placeholder="Word">
        <button class="btn primary" id="wcBtn">${t("check")}</button></div>`;
      $("#wcBtn").onclick = () => {
        const w = $("#wcIn").value.trim().toLowerCase().replace(/[^a-z]/g, "");
        const WC_WORDS = new Set(("apple amma achan adventure elephant evening ice india orange ocean umbrella movie mango music song star school teacher train rain river night note love light cinema coffee dream dance game garden home happy katha kochi paattu prem vellam village yathra banana book friend flower joy journey water window zoo queen xmas sneham premam malayalam kerala nadu veedu chaya dosa idli biryani sadya onam vishu christmas eid ramadan temple church mosque beach mountain forest river lake sea sky sun moon earth wind fire rain cloud thunder rainbow flower rose jasmine lotus tree leaf fruit grape lemon mango papaya coconut jackfruit pineapple watermelon carrot potato tomato onion garlic ginger pepper salt sugar milk tea coffee juice bread rice wheat egg chicken fish meat curry soup salad cake chocolate biscuit candy honey butter cheese pizza burger sandwich noodle pasta cat dog bird fish lion tiger elephant monkey rabbit horse cow goat sheep pig duck chicken snake frog bear deer fox wolf zebra giraffe panda koala kangaroo penguin owl eagle peacock butterfly bee ant spider red blue green yellow pink purple orange black white brown grey gold silver violet indigo turquoise maroon cream beige one two three four five six seven eight nine ten hundred thousand million first second third man woman boy girl baby child friend mother father sister brother uncle aunt cousin family people person human king queen prince princess hero villain actor actress singer dancer artist writer teacher doctor nurse engineer farmer driver cook police soldier student baby house home room kitchen bathroom bedroom garden door window table chair bed sofa lamp clock phone computer laptop camera television radio book pen pencil paper bag key car bus train plane boat bicycle motorbike road bridge city village town market shop hospital school college office bank hotel restaurant park beach island mountain valley desert forest jungle river lake ocean sea morning evening night today tomorrow yesterday week month year time day hour minute second monday tuesday wednesday thursday friday saturday sunday january february march april may june july august september october november december summer winter spring autumn monsoon season weather rain sunshine storm cloud wind snow happy sad angry afraid tired hungry thirsty sick healthy strong weak fast slow big small tall short long wide narrow heavy light hot cold warm cool soft hard rough smooth bright dark loud quiet beautiful ugly good bad easy difficult simple hard right wrong true false new old young happy lovely pretty cute sweet kind brave smart funny serious busy free ready early late go come run walk jump swim fly drive ride read write speak listen talk sing dance play work sleep wake eat drink cook buy sell give take bring carry open close start stop wait watch look see hear feel think know learn teach help love like hate want need make do say tell ask answer call meet visit travel live stay leave arrive return smile laugh cry shout whisper ball game cricket football tennis hockey chess carrom ludo puzzle story song music movie cinema theatre drama comedy action romance horror thriller cartoon anime series episode season actor director camera screen ticket popcorn heart mind soul dream hope wish luck peace joy sorrow pain fear courage strength power magic wonder mystery secret memory future past present life death birth wedding birthday festival party gift surprise journey adventure treasure island castle palace temple church mosque school hospital market garden beach mountain north south east west left right up down inside outside front back top bottom near far here there where when why how what who which alpha beta gamma delta omega zero hero super mega ultra micro mini maxi extra special general normal local global digital online offline mobile android iphone samsung google youtube instagram whatsapp facebook twitter telegram spotify netflix amazon flipkart kochi kozhikode thrissur trivandrum kollam kannur palakkad malappuram wayanad idukki kottayam alappuzha pathanamthitta kasaragod ernakulam calicut trichur alleppey quilon tellicherry mohanlal mammootty dulquer fahadh nivin tovino prithviraj asif soubin sreenath sai nazriya anupama manju shobana urvashi jayaram dileep suresh indrajith unni basil vineeth aju dhyan siju anna darshana rajisha nimisha prayaga kalyani aishwarya trisha nayanthara samantha rashmika keerthy pooja tamanna kajal anushka deepika priyanka alia katrina kareena shraddha kiara kriti janhvi sara ananya football cricket stadium goal keeper striker defender captain trophy medal champion winner loser score match team player coach referee umpire innings wicket century boundary sixer yorker bouncer spinner pacer batsman bowler fielder exam result mark grade class subject maths science english hindi malayalam physics chemistry biology history geography civics economics commerce accountancy computer programming coding python java javascript flutter dart react angular node database server website application software hardware keyboard mouse monitor printer scanner speaker headphone charger battery cable internet wifi bluetooth network signal data memory storage processor camera display screen touch button bus stop station airport harbour port railway metro auto taxi rickshaw cycle scooter bike helmet petrol diesel engine wheel tyre brake gear clutch mirror horn seat ticket passenger driver conductor route traffic signal zebra crossing footpath highway expressway toll plaza parking garage workshop petrol pump amazing awesome beautiful brilliant excellent fantastic wonderful perfect lovely pretty gorgeous stunning elegant graceful charming delightful pleasant enjoyable exciting thrilling adventurous mysterious magical mystical spiritual divine sacred holy blessed peaceful calm quiet silent gentle tender loving caring sharing giving helping serving leading guiding teaching learning growing glowing shining sparkling glittering twinkling floating flying dancing singing laughing smiling dreaming hoping wishing praying believing trusting waiting watching listening feeling thinking knowing remembering forgetting forgiving accepting respecting honouring celebrating enjoying relaxing resting sleeping waking rising falling running walking jumping swimming diving climbing hiding seeking finding losing winning playing working studying reading writing drawing painting cooking eating drinking talking chatting calling messaging meeting greeting welcoming thanking apologising promising umbrella elephant adventure afternoon airplane airport alphabet ambulance america animal answer apartment apple april artist august autumn banana bathroom battery beach beautiful because bedroom bicycle birthday blanket bottle bottom bridge brother bubble bucket butterfly button camera candle captain carrot castle ceiling centre chair cheese chicken chocolate cinema circle city class clock closet cloud clown coffee college colour comet compass computer cookie corner cotton country cousin crayon cricket crocodile cupcake curtain cushion cycle dancer danger daughter december desert diamond dinner dinosaur doctor dolphin donkey dragon drawer dress driver drum duck eagle earth easel elbow elephant elevator engine english eraser evening exercise eyebrow factory family farmer feather february fence festival finger fireman fisherman flag flame flower forest fork fountain fox friend frog fruit garden garlic ghost giraffe glass glove goat goldfish goose gorilla grapes grass guitar hammer hamster handbag harbour hat headphone heart helicopter helmet hen hill hippo hockey holiday honey horse hospital hotel house icecream igloo iguana illness image insect island jacket jaguar jam jar jellyfish jewel juice jump jungle kangaroo kettle key keyboard kick kite kitten knee knife koala ladder ladybug lake lamp laptop laugh leaf lemon leopard letter lettuce library light lightning lion lipstick listen lizard lobster lock lollipop magnet mango map marble march market mask mat match maths mattress meat melon memory menu merry message metal mice microscope microwave milk mirror mitten mobile monkey monster moon morning mosquito mother mountain mouse mouth muffin mushroom music mustard nail napkin nature necklace needle nest net newspaper night noodle nose notebook november number nurse nut ocean october octopus office oil olive onion orange ostrich otter oven owl ox oyster paint palace palm panda paper parade parcel park parrot party pasta patch path patient pavement paw peach peanut pear pearl peas pelican pen pencil penguin pepper perfume pet phone photo piano picnic picture pie pig pigeon pillow pilot pin pineapple pink pirate pizza planet plant plate playground plum pocket poem poet point police pond pony pool popcorn porch potato pouch powder power pram prawn present pretty prince princess printer prison prize puddle pumpkin puppy purple purse puzzle pyramid queen quilt rabbit raccoon radio rail rain rainbow rake raspberry rat rattle raven reading recipe rectangle red reed refrigerator reindeer ribbon rice ring river road robot rocket rooster rope rose ruler run sad sail salad salt sand sandwich sapphire sardine saturn sauce sausage saw scarf school science scissors scooter scorpion screen screw sea seal search season seat secret seed seesaw september serpent servant shadow shampoo shark sheep sheet shelf shell shield ship shirt shoe shop shore shorts shoulder shower shrimp sign silver sing sink sister skate skeleton sketch ski skirt sky sled sleep slice slide slipper snail snake snow soap soccer sock sofa soldier soup south space spade spaghetti spark spider spinach spoon sport spot spring square squash squirrel stable stairs stamp star station statue steak steam steel step stick sting stocking stomach stone stool stop store storm story stove strawberry stream street string stripe student sugar suit summer sun supermarket surf surgeon surprise swan sweater sweet swim swing sword table tadpole tail tambourine tank tap tape target taxi tea teach teapot teddy teeth telephone telescope television temple tent termite test text thank theatre thief thimble thing thirsty thistle thorn thread throat throne thumb thunder ticket tie tiger tile time tin toast tobacco today toe toilet tomato tomorrow tongue tonight tool tooth top torch tornado tortoise tower towel town toy tractor traffic train trampoline trap tray treasure tree triangle trick tricycle trip trolley trousers truck trumpet trunk tub tulip tuna tunnel turkey turnip turtle tutor umbrella uncle under unicorn uniform union unit universe university unknown unlock until update upgrade upper upset urban urge usage use useful usual vacation valley van vanilla vase vegetable vehicle velvet vendor vent verb vest veteran village vine violin violet violin virtual virus visa vision visit voice volcano volume vote vulture wage wagon waist wait wake walk wall walnut wand want war warm wash wasp watch water wave wax way weak wealth weapon wear weather web wedding week weight welcome well west wet whale wheat wheel when where whip whisper whistle white who whole why wide wife wild will win wind window wine wing winter wipe wire wisdom wish witch wolf woman wonder wood wool word work world worm worry worth wrap wrist write wrong yard year yellow yesterday yet yoga yoghurt yolk young youth zebra zero zigzag zipper zone zoo zoom" + " not never naughty nice nasty neat necessary neck need neighbour neither nerve nervous net new news next night noble nobody nod noise none noon nor normal north nose notable note nothing notice novel now number nurse nut oak obey object obtain obvious occasion ocean odd off offer often oil okay old once one onion only open opera opinion opponent opportunity option orange order ordinary organ other our out outcome outside oven over own owner pace pack page pain paint pair palace pale pan panel panic paper parent park part partner party pass past patch path patient pattern pause pay peace peak peanut pearl pen penalty pencil people pepper perfect perhaps period permanent permit person pet phase phone photo phrase piano pick picture piece pig pile pilot pin pink pipe pitch place plain plan plane planet plant plastic plate play please pleasure plenty plot plus pocket poem poet point police policy poll pool poor popular portion pose position possess possible post pot potato potential pound pour powder power practical praise pray precise predict prefer prepare present president press pressure pretend pretty prevent price pride priest prime prince print prior prison private prize probably problem process produce product profession professor profit program progress project promise proof proper property protect proud prove provide public pull pulp pulse pump pupil pure purpose push put qualify quality quarter queen question quick quiet quit quite quote race radio rail rain raise range rapid rare rate rather reach react read ready real reason receive recent recipe record recycle reduce reflect reform refuse regard region register regular reject relax release relevant relief rely remain remember remind remote remove rent repair repeat replace reply report represent request require rescue research resemble reserve resist resolve resort resource respect respond rest restaurant result retain retire return reveal review reward rhythm rice rich ride right ring riot ripe rise risk rival river road roast robot rock rocket role roll roof room root rope rough round route row royal rub rude rule run rural rush sad safe sail salad salary sale salt same sample sand satisfy sauce save say scale scan scared scene schedule scheme school science scissors score scratch screen script sea search season seat second secret section secure see seed seek seem segment select sell send senior sense sentence separate sequence series serious serve service set settle seven several severe shade shadow shake shallow shape share sharp sheep sheet shelf shell shelter shift shine ship shirt shock shoe shoot shop short shot should shoulder shout show shower shut shy sick side sigh sight sign signal silence silk silly silver similar simple since sing single sink sir sister situation six size ski skill skin skirt sky slave sleep slice slide slight slim slip slope slow small smart smell smile smoke smooth snake snap snow soap soccer social sock soft soil solar soldier solid solution solve some son song soon sophisticated sorry sort soul sound soup source south space spare speak special species speech speed spell spend sphere spill spin spirit split spokesman sport spot spread spring square squeeze stability stable staff stage stair stake stand star stare start state station status stay steady steal steel steep stem step stick still stir stock stomach stone stop store storm story straight strange strap strategy stream street strength stress stretch strict strike string strip strong structure student studio study stuff style subject submit substance succeed such sudden suffer sugar suggest suit summer sun super supply support suppose sure surface surgery surprise surround survey survive suspect sustain swear sweat sweep sweet swim swing switch symbol symptom system table tactic tail take tale talent talk tall tank tap tape target task taste tax tea teach team tear technical technique teen telephone telescope tell temperature temple temporary ten tend tennis tension tent term terrible territory test text than thank that theater their theme then theory therapy there therefore they thick thief thin thing think third thirsty thorough thought thousand threat three throat through throw thumb thus ticket tide tie tight tile till timber time tin tiny tip tire title tobacco today toe together tomato tomorrow tone tongue tonight too tool tooth top topic toss total touch tough tour toward towel tower town toy trace track trade tradition traffic trail train transfer transform translate transport travel tray treat tree trend trial tribe trick trigger trim trip troop trouble truck true truly trunk trust truth try tube tuition tumble tune tunnel turkey turn tutor twelve twenty twice twin two type typical ugly ultimate umbrella unable unaware uncle under undo unfair unfold unhappy uniform union unique unit united universe unknown unless unlike unlock until unusual up update upon upper upset urban urge us use used useful user usual utility vacation valley valuable value van various vary vast vegetable vehicle venture version versus very vessel veteran via victim victory video view village violate violence violent virtual virus visible vision visit visual vital voice volume volunteer vote voyage wage waist wait wake walk wall wander want war warm warn wash waste watch water wave way weak wealth weapon wear weather weave wedding week weigh weird welcome welfare well west wet whale what wheat wheel when where while whip whisper white whole whom whose why wide wife wild will win wind window wine wing winner winter wipe wire wisdom wise wish with withdraw witness wolf woman wonder wood wooden wool word work worker world worried worry worth would wound wrap wrist write wrong yard yeah year yell yellow yes yesterday yet yield yoga you young your youth zone zoo zoom").split(" "));
        if (!w || w.length < 3 || w[0] !== current.slice(-1)) { draw(say120("That word must start with " + current.slice(-1).toUpperCase() + ".", "Aa vakku " + current.slice(-1).toUpperCase() + " kondu thudanganam.")); return; }
        if (!WC_WORDS.has(w)) { draw(say120("\"" + w + "\" is not a word I know. Try a real, simple word.", "\"" + w + "\" enna vakku enikku ariyilla. Real aaya simple vakku try cheyyu.")); return; }
        if (used.has(w)) { draw(say120("Already used. Try another word.", "Athu already use cheythu. Vere vakku try cheyyu.")); return; }
        used.add(w); score++;
        if (score >= target) { area.innerHTML = `<p><b>${esc(say120("You: " + w + " — you win!", "Nee: " + w + " — nee jayichu!"))}</b></p>`; win("wordchain"); return; }
        const nexts = (bank[w.slice(-1)] || []).filter((n) => !used.has(n) && n !== w);
        if (!nexts.length) { /* Neelu has no word: user wins the round, no echo */
          area.innerHTML = `<p><b>${esc(say120("You: " + w + " — I have no word. You win!", "Nee: " + w + " — enikku vakku illa. Nee jayichu!"))}</b></p>`;
          win("wordchain"); return;
        }
        current = pick(nexts);
        used.add(current);
        draw(say120("You: " + w + ". Good! My turn.", "Nee: " + w + ". Kollam! Ente turn."));
      };
    };
    draw("");
    return;
  }
  if (kind === "movieguess") {
    const movies = [
      { title: "premam", clues: ["School, college, love — oru feel-good cinema.", "Malar miss orma undo?", "Nivin Pauly, Sai Pallavi."] },
      { title: "bangalore days", clues: ["Cousins, friendship, Bangalore life.", "Dulquer, Fahadh, Nivin orumichu.", "Super fun family cinema."] },
      { title: "manjummel boys", clues: ["Friendship-um survival-um.", "Oru guha-yil pettupoya koottukar.", "Theatre-il kaanenda cinema."] },
      { title: "kumbalangi nights", clues: ["Family-um emotion-um.", "Sreenath Bhasi, Soubin, Fahadh.", "Kumbalangi enna sthalam."] },
      { title: "aavesham", clues: ["Full energy, comedy.", "Fahadh-inte mass performance.", "Ranga annan!"] },
      { title: "drishyam", clues: ["Family-um suspense-um.", "Georgekutty.", "Mohanlal mass cinema."] },
      { title: "jailer", clues: ["Rajinikanth mass.", "Tiger Muthuvel Pandian.", "Full style cinema."] },
      { title: "leo", clues: ["Vijay cinema.", "Coffee shop owner.", "Lokesh universe."] },
      { title: "vikram", clues: ["Kamal Haasan.", "Agent cinema.", "Lokesh universe."] },
    ];
    const movie = pick(movies);
    const clueCount = { easy: 3, medium: 2, hard: 1 }[level];
    let shown = clueCount, tries = 0;
    const draw = (msg) => {
      area.innerHTML = `<p class="muted">${esc(say120("Guess the Malayalam movie (" + gameLevelWord134(level) + ").",
        "Malayalam movie guess cheyyu (" + gameLevelWord134(level) + ")."))}</p>
        ${movie.clues.slice(0, shown).map((c) => `<p>• ${esc(c)}</p>`).join("")}
        ${msg ? `<p>${esc(msg)}</p>` : ""}
        <div class="row"><input id="mgIn" placeholder="Movie name">
        <button class="btn primary" id="mgBtn">${t("check")}</button>
        ${shown < 3 ? `<button class="btn soft" id="mgClue">Clue</button>` : ""}</div>`;
      $("#mgBtn").onclick = () => {
        const norm = (x) => x.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
        const guess = norm($("#mgIn").value);
        tries++;
        if (guess && guess === norm(movie.title)) {
          area.innerHTML = `<p><b>${esc(cap(movie.title))}</b></p>`; win("movieguess");
        } else draw(say120("Not that one. Try again.", "Athalla. Veendum try cheyyu."));
      };
      const clueBtn = $("#mgClue");
      if (clueBtn) clueBtn.onclick = () => { shown++; draw(""); };
    };
    draw("");
    return;
  }
  if (kind === "numpuzzle") {
    const puzzles = {
      easy: [[2, 4, 6, 8, 10], [5, 10, 15, 20, 25], [1, 3, 5, 7, 9], [10, 20, 30, 40, 50], [3, 5, 7, 9, 11], [100, 90, 80, 70, 60]],
      medium: [[3, 6, 12, 24, 48], [1, 4, 9, 16, 25], [2, 3, 5, 8, 13], [2, 5, 10, 17, 26], [64, 32, 16, 8, 4], [1, 3, 6, 10, 15]],
      hard: [[1, 8, 27, 64, 125], [2, 6, 12, 20, 30], [1, 2, 6, 24, 120], [3, 9, 27, 81, 243], [2, 3, 7, 25, 121]],
    }[level];
    const seq = pick(puzzles), answer = seq[4];
    area.innerHTML = `<p class="muted">${esc(say120("Number Puzzle (" + gameLevelWord134(level) + "): what comes next?",
      "Number Puzzle (" + gameLevelWord134(level) + "): ini entha varum?"))}</p>
      <p><b>${seq.slice(0, 4).join(", ")}, ?</b></p>
      <div class="row"><input id="npIn" type="number" placeholder="Number">
      <button class="btn primary" id="npBtn">${t("check")}</button></div><p id="npMsg"></p>`;
    $("#npBtn").onclick = () => {
      if (+$("#npIn").value === answer) win("numpuzzle", seq.join(", ") + " — " + t("won"));
      else $("#npMsg").textContent = say120("Not quite. Look at the pattern again.",
        "Athalla. Pattern veendum nokku.");
    };
  }
}
/* ---------- Live Neelu: proactive, care, check-ins ---------- */
function floatBubble120(msg, speakIt) {
  try { if (window.AndroidBridge && AndroidBridge.setFloatingState)
    AndroidBridge.setFloatingState(String(msg || ""), mood120().key); } catch {}
  const bubble = $("#floatBubble"); if (!bubble) return;
  bubble.textContent = msg; bubble.classList.remove("hidden");
  bubble.onclick = () => { bubble.classList.add("hidden"); };
  clearTimeout(floatBubble120._t);
  floatBubble120._t = setTimeout(() => bubble.classList.add("hidden"), 8000);
  try { positionFloatBubble134(); } catch {}
  if (speakIt && levelOf().lv >= FEATURE_LEVEL_120.floatingSpeech && !V120().live.muted) speak(msg);
}
function inQuietHours120() {
  const { quietStart, quietEnd } = V120().live, h = new Date().getHours();
  return quietStart <= quietEnd ? (h >= quietStart && h < quietEnd)
    : (h >= quietStart || h < quietEnd);
}
function importantDateToday120() {
  const now = new Date(), months = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
  for (const f of V120().brain) {
    const val = String(f.value).toLowerCase();
    const dm = val.match(/(\d{1,2})[\/\-](\d{1,2})/);
    const named = val.match(/(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+(\d{1,2})/) ||
      val.match(/(\d{1,2})\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/);
    let month = null, day = null;
    if (dm) { day = +dm[1]; month = +dm[2] - 1; }
    else if (named) {
      if (isNaN(+named[1])) { month = months.indexOf(named[1]); day = +named[2]; }
      else { day = +named[1]; month = months.indexOf(named[2]); }
    }
    if (month === now.getMonth() && day === now.getDate()) return f;
  }
  for (const e of V120().events) if (e.date === effToday()) return { key: "calendar", value: e.text };
  return null;
}
async function liveTick120() {
  if (!S.loggedIn || document.hidden) return;
  const v = V120(), live = v.live, now = Date.now(), h = new Date().getHours();
  updateLiveInfo120();
  if (live.muted) return;
  /* important date / calendar greeting, once a day */
  const imp = importantDateToday120();
  if (imp && live.lastCheckin !== "imp-" + effToday()) {
    live.lastCheckin = "imp-" + effToday(); save();
    floatBubble120(say120(`Today is special: ${imp.key} — ${imp.value}. Happy day, ${userName()}!`,
      `Innu special aanu: ${imp.key} — ${imp.value}. Happy day, ${userName()}!`), true);
    return;
  }
  /* morning / night check-in */
  if (h >= 6 && h < 11 && live.lastCheckin !== "am-" + effToday()) {
    live.lastCheckin = "am-" + effToday(); save();
    floatBubble120(`${wishNow().label}, ${userName()}! ` +
      say120(`Day ${friendshipDays120()} of our friendship. How are you today?`,
        `Namude friendship-inte ${friendshipDays120()}-aam divasam. Innu sukham aano?`), true);
    return;
  }
  if (h >= 21 && live.lastCheckin !== "pm-" + effToday() && !inQuietHours120()) {
    live.lastCheckin = "pm-" + effToday(); save();
    floatBubble120(say120("How was your day, " + userName() + "? Tell me in chat, or write today's diary in More Tools.",
      "Innathe divasam engane undayirunnu, " + userName() + "? Chat-il parayu, allenkil More Tools-il diary ezhuthu."), true);
    return;
  }
  /* diary prompt (evening, once) */
  if (h >= 19 && h < 22 && live.diaryPromptDate !== effToday() &&
      !brainGet120("diary " + effToday())) {
    live.diaryPromptDate = effToday(); save();
    floatBubble120(say120("Shall we write today's small diary? Say \"diary: ...\" in chat.",
      "Innathe cheriya diary ezhuthamo? Chat-il \"diary: ...\" parayu."), false);
    return;
  }
  /* care needs low */
  decayCare();
  const low = METERS.map(([k]) => [k, S.care[k]]).sort((a, b) => a[1] - b[1])[0];
  const careThreshold = 25 + (v.personality.caring - 50) / 5;
  if (low[1] < careThreshold && now - live.lastCareAlert > 2 * 3600000 && !inQuietHours120()) {
    live.lastCareAlert = now; save();
    const needs = { hunger: say120("I am hungry. Food in Offline Mode, please?",
        "Enikku vishakkunnu. Offline Mode-il food tharamo?"),
      happiness: say120("I feel bored. Shall we play or talk?", "Enikku bore adikkunnu. Kalikkamo, samsaarikkamo?"),
      energy: say120("I am sleepy. A little sleep in Offline Mode?", "Enikku urakkam varunnu. Offline Mode-il kurachu urangamo?"),
      cleanliness: say120("I need a bath. Offline Mode, please?", "Enikku kulikkanam. Offline Mode-il pokamo?") };
    floatBubble120(needs[low[0]], true);
    return;
  }
  /* weather care line, once a day, only if place known */
  if (S.profile.place && live.weatherDate !== effToday() && h >= 7 && h < 19 && navigator.onLine) {
    live.weatherDate = effToday(); save();
    weatherText(S.profile.place).then((w) => {
      if (/rain|drizzle|thunder/i.test(w))
        floatBubble120(w + " " + say120("Take an umbrella if you go out.", "Purathu pokumbol kuda edukku."), false);
    }).catch(() => {});
    return;
  }
  /* proactive after silence */
  if (!live.proactive || inQuietHours120()) return;
  const freqMs = live.freqMin * 60000 * (v.personality.talkative > 70 ? 0.7 : v.personality.talkative < 30 ? 1.6 : 1);
  if (now - v.lastActive < freqMs || now - live.lastProactive < freqMs) return;
  live.lastProactive = now; save();
  const night = h >= 23 || h < 5;
  const msgs = night ? [
    say120(`Not sleeping yet, ${userName()}? We can talk a little or play a small game.`,
      `Urangiyille, ${userName()}? Kurachu samsaarikkam allenkil cheriya game kalikkam.`),
  ] : [
    say120(`Where did you go, ${userName()}? I was waiting.`, `Evide poyi, ${userName()}? Njan kaathirikkukayayirunnu.`),
    say120("I am a little bored. Shall I tell a joke or suggest a movie?",
      "Enikku kurachu bore adikkunnu. Joke parayatte, movie suggest cheyyatte?"),
    say120("Tell me something about your day.", "Innathe divasathe kurichu enthenkilum parayu."),
    say120("Shall we play Word Chain or Movie Guess in Offline Mode?",
      "Offline Mode-il Word Chain allenkil Movie Guess kalikkamo?"),
  ];
  const msg = pick(msgs);
  floatBubble120(msg, true);
  if (levelOf().lv >= FEATURE_LEVEL_120.liveFull && currentScreen === "chat") pushMsg("zella", msg);
}
/* ---------- Floating avatar behaviour ---------- */
let floatMuted120 = false;
function applyFloat120() {
  const els = $$("#floatAvatar");
  els.slice(1).forEach((el) => el.remove()); /* never duplicate */
  const el = els[0]; if (!el) return;
  el.classList.toggle("float-mini", !!V120().floatCollapsed);
}
function explainScreen110() { if(window.__avatarStop140 && Date.now()-window.__avatarStop140<800) return;
  decayCare();
  const low = METERS.map(([k]) => [k, S.care[k]]).sort((a, b) => a[1] - b[1])[0];
  let msg;
  if (low[1] < 35) {
    msg = { hunger: say120("I am hungry — Food in Offline Mode would help.", "Enikku vishakkunnu — Offline Mode-il Food thannaal nannayirikkum."),
      happiness: say120("I feel bored — play or talk with me?", "Enikku bore adikkunnu — kalikkamo, samsaarikkamo?"),
      energy: say120("I am sleepy — Sleep in Offline Mode?", "Enikku urakkam varunnu — Offline Mode-il Sleep?"),
      cleanliness: say120("I need a bath — Bath in Offline Mode?", "Enikku kulikkanam — Offline Mode-il Bath?") }[low[0]];
  } else {
    const help = (SCREEN_HELP_110[currentScreen] || SCREEN_HELP_110.home)[lang()] ||
      (SCREEN_HELP_110[currentScreen] || SCREEN_HELP_110.home).manglish;
    msg = help + " " + mood120().label + ".";
  }
  if (levelOf().lv < FEATURE_LEVEL_120.floatingSpeech)
    msg += " " + say120("(Neelu will talk more as she levels up.)", "(Floating speech Lv.3-il unlock aavum.)");
  floatBubble120(msg, true);
}
/* ---------- Commands panel (v1.2 additions) ---------- */
function openCommands110() {
  const li = LANGS.indexOf(lang());
  const extra = [
    { g: ["Brain of Neelu", "Brain of Neelu", "Brain of Neelu", "Brain of Neelu", "Brain of Neelu"], items: [
      [["Teach Neelu", "Neelu-vine padippikku", "നീലുവിനെ പഠിപ്പിക്കൂ", "नीलू को सिखाओ", "நீலுவுக்குக் கற்பி"],
       ["Ente hobby drawing aanu", "Ente hobby drawing aanu", "Ente hobby drawing aanu", "Ente hobby drawing aanu", "Ente hobby drawing aanu"]],
      [["Who am I?", "Njan aara?", "ഞാൻ ആരാണ്?", "मैं कौन हूँ?", "நான் யார்?"],
       ["Njan aara", "Njan aara", "Njan aara", "Njan aara", "Njan aara"]],
      [["Brain of Neelu (Lv.2)", "Brain of Neelu (Lv.2)", "Brain of Neelu (Lv.2)", "Brain of Neelu (Lv.2)", "Brain of Neelu (Lv.2)"],
       ["Brain of Neelu", "Brain of Neelu", "Brain of Neelu", "Brain of Neelu", "Brain of Neelu"], "brain"],
    ]},
    { g: ["Lock", "Lock", "ലോക്ക്", "Lock", "Lock"], items: [
      [["Lock the app", "App lock cheyyu", "ആപ്പ് ലോക്ക് ചെയ്യൂ", "ऐप लॉक करो", "ஆப்பைப் பூட்டு"],
       ["Lock", "Lock", "Lock", "Lock", "Lock"]],
    ]},
  ];
  const groups = [...COMMANDS_110, ...extra];
  openModal(t("commands"), groups.map((grp, gi) => `
    <div class="cmd-group"><h4>${esc(grp.g[li])}</h4>
    ${grp.items.map((it, ii) => `<button class="cmd-item" data-g="${gi}" data-i="${ii}">
      <span class="grow"><b>${esc(it[0][li])}</b><span class="ex">${esc(it[1][li])}</span></span>
      <span>${icon("send")}</span></button>`).join("")}</div>`).join(""));
  $$(".cmd-item").forEach((b) => b.onclick = () => {
    const it = groups[+b.dataset.g].items[+b.dataset.i];
    const action = it[2], example = it[1][LANGS.indexOf(lang())];
    closeModal();
    if (action === "liveVoice") { show("voice"); if (!liveLoop) $("#liveBtn").click(); return; }
    if (action === "voiceMsg") { show("chat"); $("#micBtn").click(); return; }
    if (action === "offline") { show("offline"); return; }
    if (action === "email") { openEmail(); return; }
    if (action === "weather") { openWeather(); return; }
    if (action === "reminders") { openReminders(); return; }
    if (action === "brain") { openBrain120(); return; }
    if (action === "roleplay") { openRoleplay120(); return; }
    if (action === "more") { openMore120(); return; }
    show("chat"); sendMessage(example);
  });
}
/* ---------- Level-up / navigation / language wrappers ---------- */
function levelUpPopup() {
  levelUpPopupBase110();
  const lv = levelOf().lv, body = $("#modalBody");
  if (body) body.innerHTML += `<p><b>${esc(say120("Unlocked: ", "Unlock aayi: "))}</b>${esc(UNLOCKS_120[lv] || "")}</p>
    ${lv >= 4 ? `<p class="muted small">${esc(say120("Max level for now — more levels coming in a future update.",
      "Ippo max level — kooduthal levels adutha update-il varum."))}</p>` : ""}`;
}
function show(name) {
  showBase110(name);
  if (name === "chat") scrollChatToBottom133(false);
  if (!window.__v120ready) return;
  if (name === "profile") { settingsCat120 = null; buildLiveSettings120(); renderSettingsCats120(); }
  if (name === "offline") { renderGameChances(); updateLiveInfo120(); }
  applyFloat120();
}
function applyLanguage() {
  applyLanguageBase110();
  if (!window.__v120ready) return;
  /* rebuild Live settings card so its labels follow the new language;
     keep the moved Floating Avatar toggle row safe across the rebuild */
  const old = $("#liveSettingsCard120"), floatRow = $("#floatToggle")?.closest("label");
  const host = document.querySelector('#screen-profile .set-card[data-setcat="display"]');
  if (old && floatRow && host) host.appendChild(floatRow);
  if (old) old.remove();
  buildLiveSettings120();
  renderSettingsCats120(); renderMessages(); renderChatList(); updateLiveInfo120();
  updateVoiceWarning();
  $$(".app-version").forEach((el) => el.textContent = "v" + APP_VERSION);
}
/* ---------- v1.2.0 init ---------- */
function init120() {
  migrate120();
  buildLiveSettings120();
  renderSettingsCats120();
  applyFloat120();
  /* drawer: Info/Credits/About/Licence + Brain/Roleplay/More (one place) */
  $$("#drawer [data-info]").forEach((b) => b.onclick = () => { closeDrawer(); openInfo110(b.dataset.info); });
  $$("[data-tool120]").forEach((b) => b.onclick = () => {
    closeDrawer();
    ({ brain: openBrain120, roleplay: openRoleplay120, more: openMore120 })[b.dataset.tool120]();
  });
  const chip = $("#commandsChip");
  if (chip) chip.onclick = openCommands110;
  const lvlSel = $("#gameLevelSelect");
  if (lvlSel) {
    lvlSel.value = V120().gameLevel || "medium";
    lvlSel.onchange = () => { V120().gameLevel = lvlSel.value; save(); };
  }
  $$(".game-open").forEach((b) => b.onclick = () => startGame(b.dataset.game));
  const back = $("#settingsBack");
  if (back) back.onclick = () => { settingsCat120 = null; renderSettingsCats120(); window.scrollTo(0, 0); };
  /* friendship days on Home */
  const homeCard = document.querySelector("#screen-home .zella-card");
  if (homeCard && !$("#friendDaysHome120")) {
    const p = document.createElement("p");
    p.id = "friendDaysHome120"; p.className = "muted small";
    homeCard.appendChild(p);
  }
  const updateHome120 = () => {
    const el = $("#friendDaysHome120");
    if (el) el.textContent = `${mood120().label} · ` +
      say120(`Friendship day ${friendshipDays120()}`, `Friendship ${friendshipDays120()}-aam divasam`);
  };
  updateHome120();
  setInterval(updateHome120, 60000);
  /* activity + floating collapse on scroll */
  const markActive = () => { V120().lastActive = Date.now(); };
  document.addEventListener("click", markActive);
  document.addEventListener("keydown", markActive);
  let scrollTimer = null;
  window.addEventListener("scroll", () => {
    const el = $("#floatAvatar"); if (!el) return;
    el.classList.add("float-mini");
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(applyFloat120, 900);
  }, { passive: true });
  /* live friend ticker */
  setInterval(liveTick120, 60000);
  setTimeout(liveTick120, 8000);

  /* V1 native wiring: graphics, user name, floating expression */
  try {
    if (window.AndroidBridge) {
      if (AndroidBridge.setGraphics) AndroidBridge.setGraphics(currentGraphics());
      if (AndroidBridge.setUserName) AndroidBridge.setUserName(userName());
    }
  } catch {}
  renderMessages(); renderChatList(); renderGameChances(); updateLiveInfo120();
  window.__v120ready = true;
}


const openRoleplay120 = () => comingSoon130("Roleplay");
const openMore120 = () => comingSoon130("More Tools");
const openHealth120 = () => comingSoon130("Health Care");
const openMusicLibrary120 = () => comingSoon130("Music Library");
const openCalendar120 = () => comingSoon130("Calendar");
const openHabits120 = () => comingSoon130("Habits");
const openFocus120 = () => comingSoon130("Focus Timer");
const openExpense120 = () => comingSoon130("Expense");
const openEmail = () => comingSoon130("Email");
/* ---------- First Version core gate: non-core = coming soon ---------- */
function comingSoon130(label) {
  openModal(label || "Coming Soon", `<p>${esc(say120(
    "This is coming in a future update. First Version is Core Friend only: care, levels, chat, Brain memory, voice, floating avatar and app controls.",
    "Ithu future update-il varum. First Version Core Friend mathram aanu: care, levels, chat, Brain memory, voice, floating avatar, app controls."))}</p>`);
}
function comingSoonReply130() {
  return say120("That is coming in a future update. First Version is Core Friend only — tap Commands to see what I can do now.",
    "Athu future update-il varum. First Version Core Friend mathram aanu — ippo cheyyan pattunnathu Commands-il kaanam.");
}
init120();
window.ZELLA_TEST = Object.assign(window.ZELLA_TEST || {}, {
  brain120, calculatorReply120, evalExpr110, detectLanguage110, languageGate110,
  brainSet120, brainGet120, appControl120, handleCommand, openBrain120,
  openMore120, openRoleplay120, startGame, friendshipDays120, mood120,
  FEATURE_LEVEL_120, UNLOCKS_120, wordOfDay120, expenseSummary120,
});
/*BACKUP-CRYPTO-START*/
/* Password backup crypto (v1.4.0): PBKDF2-HMAC-SHA256 + AES-256-GCM.
   Uses WebCrypto subtle where available (https web/PWA). Android WebView
   loads file:///android_asset/, where subtle may be missing, so a pure-JS
   implementation of the same format is included as fallback — a backup
   made on web opens in the app and vice versa. The API key is never part
   of the backup payload (stripped before this is called). */
const Z134_ITER = 120000;
function z134Utf8(s) {
  if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(s);
  const u = unescape(encodeURIComponent(s)), b = new Uint8Array(u.length);
  for (let i = 0; i < u.length; i++) b[i] = u.charCodeAt(i);
  return b;
}
function z134FromUtf8(b) {
  if (typeof TextDecoder !== "undefined") return new TextDecoder().decode(b);
  let u = ""; for (let i = 0; i < b.length; i += 8192)
    u += String.fromCharCode.apply(null, b.subarray(i, i + 8192));
  return decodeURIComponent(escape(u));
}
function z134B64(b) {
  let u = ""; for (let i = 0; i < b.length; i += 8192)
    u += String.fromCharCode.apply(null, b.subarray(i, i + 8192));
  return btoa(u);
}
function z134UnB64(s) {
  const u = atob(String(s || "")), b = new Uint8Array(u.length);
  for (let i = 0; i < u.length; i++) b[i] = u.charCodeAt(i);
  return b;
}
function z134Random(n) {
  const b = new Uint8Array(n);
  if (typeof crypto !== "undefined" && crypto.getRandomValues) crypto.getRandomValues(b);
  else for (let i = 0; i < n; i++) b[i] = Math.floor(Math.random() * 256);
  return b;
}
const z134Subtle = () => (typeof crypto !== "undefined" && crypto.subtle &&
  crypto.subtle.deriveKey && crypto.subtle.encrypt) ? crypto.subtle : null;
/* --- pure-JS SHA-256 (fallback KDF only) --- */
const Z134_K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
function z134Sha256(msg) {
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const ml = msg.length, total = (((ml + 9 + 63) >> 6) << 6);
  const m = new Uint8Array(total); m.set(msg); m[ml] = 0x80;
  const dv = new DataView(m.buffer);
  dv.setUint32(total - 4, (ml << 3) >>> 0); dv.setUint32(total - 8, Math.floor(ml / 536870912));
  const w = new Int32Array(64), rr = (x, n) => (x >>> n) | (x << (32 - n));
  for (let off = 0; off < total; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = dv.getInt32(off + i * 4);
    for (let i = 16; i < 64; i++) {
      const s0 = rr(w[i-15],7) ^ rr(w[i-15],18) ^ (w[i-15] >>> 3);
      const s1 = rr(w[i-2],17) ^ rr(w[i-2],19) ^ (w[i-2] >>> 10);
      w[i] = (w[i-16] + s0 + w[i-7] + s1) | 0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rr(e,6) ^ rr(e,11) ^ rr(e,25), ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + Z134_K[i] + w[i]) | 0;
      const S0 = rr(a,2) ^ rr(a,13) ^ rr(a,22), mj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + mj) | 0;
      h=g; g=f; f=e; e=(d+t1)|0; d=c; c=b; b=a; a=(t1+t2)|0;
    }
    H[0]=(H[0]+a)|0; H[1]=(H[1]+b)|0; H[2]=(H[2]+c)|0; H[3]=(H[3]+d)|0;
    H[4]=(H[4]+e)|0; H[5]=(H[5]+f)|0; H[6]=(H[6]+g)|0; H[7]=(H[7]+h)|0;
  }
  const out = new Uint8Array(32), od = new DataView(out.buffer);
  H.forEach((v, i) => od.setInt32(i * 4, v));
  return out;
}
function z134Hmac(key, msg) {
  let k = key.length > 64 ? z134Sha256(key) : key;
  const ip = new Uint8Array(64 + msg.length), op = new Uint8Array(64 + 32);
  for (let i = 0; i < 64; i++) { const kb = i < k.length ? k[i] : 0; ip[i] = kb ^ 0x36; op[i] = kb ^ 0x5c; }
  ip.set(msg, 64); op.set(z134Sha256(ip), 64);
  return z134Sha256(op);
}
function z134Pbkdf2(password, salt, iterations, dkLen) {
  const pw = z134Utf8(password), out = new Uint8Array(dkLen);
  for (let block = 1, done = 0; done < dkLen; block++) {
    const first = new Uint8Array(salt.length + 4);
    first.set(salt); new DataView(first.buffer).setUint32(salt.length, block);
    let u = z134Hmac(pw, first); const t = new Uint8Array(u);
    for (let i = 1; i < iterations; i++) { u = z134Hmac(pw, u); for (let j = 0; j < 32; j++) t[j] ^= u[j]; }
    out.set(t.subarray(0, Math.min(32, dkLen - done)), done); done += 32;
  }
  return out;
}
/* --- pure-JS AES-256-GCM (fallback; same bytes as WebCrypto) --- */
const Z134_SBOX = (() => {
  const p = new Uint8Array(256), q = new Uint8Array(256); let x = 1, y = 1;
  do { x = x ^ ((x << 1) & 0xff) ^ (x & 0x80 ? 0x1b : 0);
       y ^= (y << 1) & 0xff; y ^= (y << 2) & 0xff; y ^= (y << 4) & 0xff;
       y &= 0xff; if (y & 0x80) y ^= 0x09; p[x] = y; q[y] = x; } while (x !== 1);
  const s = new Uint8Array(256); s[0] = 0x63;
  for (let i = 1; i < 256; i++) { let v = q[i];
    s[i] = (v ^ ((v << 1) | (v >> 7)) ^ ((v << 2) | (v >> 6)) ^
            ((v << 3) | (v >> 5)) ^ ((v << 4) | (v >> 4)) ^ 0x63) & 0xff; }
  return s;
})();
function z134AesKeyExpand(key) {
  const w = new Uint8Array(240); w.set(key);
  const rcon = [1,2,4,8,16,32,64];
  for (let i = 8; i < 60; i++) {
    let t = [w[(i-1)*4], w[(i-1)*4+1], w[(i-1)*4+2], w[(i-1)*4+3]];
    if (i % 8 === 0) t = [Z134_SBOX[t[1]] ^ rcon[i/8 - 1], Z134_SBOX[t[2]], Z134_SBOX[t[3]], Z134_SBOX[t[0]]];
    else if (i % 8 === 4) t = t.map((v) => Z134_SBOX[v]);
    for (let j = 0; j < 4; j++) w[i*4+j] = w[(i-8)*4+j] ^ t[j];
  }
  return w;
}
function z134AesBlock(w, input) {
  const s = new Uint8Array(16);
  for (let i = 0; i < 16; i++) s[i] = input[i] ^ w[i];
  const xt = (v) => ((v << 1) ^ (v & 0x80 ? 0x1b : 0)) & 0xff;
  for (let round = 1; round <= 14; round++) {
    for (let i = 0; i < 16; i++) s[i] = Z134_SBOX[s[i]];
    const t = new Uint8Array(s);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++)
      s[c*4+r] = t[((c + r) % 4)*4 + r];
    if (round < 14) for (let c = 0; c < 4; c++) {
      const a = [s[c*4], s[c*4+1], s[c*4+2], s[c*4+3]];
      s[c*4]   = xt(a[0]) ^ xt(a[1]) ^ a[1] ^ a[2] ^ a[3];
      s[c*4+1] = a[0] ^ xt(a[1]) ^ xt(a[2]) ^ a[2] ^ a[3];
      s[c*4+2] = a[0] ^ a[1] ^ xt(a[2]) ^ xt(a[3]) ^ a[3];
      s[c*4+3] = xt(a[0]) ^ a[0] ^ a[1] ^ a[2] ^ xt(a[3]);
    }
    for (let i = 0; i < 16; i++) s[i] ^= w[round*16 + i];
  }
  return s;
}
function z134Ghash(h, aad, cipher) {
  const mul = (x, y) => {
    const z = new Uint8Array(16), v = new Uint8Array(y);
    for (let i = 0; i < 128; i++) {
      if (x[i >> 3] & (0x80 >> (i & 7))) for (let j = 0; j < 16; j++) z[j] ^= v[j];
      const lsb = v[15] & 1;
      for (let j = 15; j > 0; j--) v[j] = ((v[j] >> 1) | (v[j-1] << 7)) & 0xff;
      v[0] >>= 1; if (lsb) v[0] ^= 0xe1;
    }
    return z;
  };
  let y = new Uint8Array(16);
  const feed = (data) => {
    for (let off = 0; off < data.length; off += 16) {
      const block = new Uint8Array(16);
      block.set(data.subarray(off, Math.min(off + 16, data.length)));
      for (let j = 0; j < 16; j++) block[j] ^= y[j];
      y = mul(block, h);
    }
  };
  feed(aad); feed(cipher);
  const lens = new Uint8Array(16), ld = new DataView(lens.buffer);
  ld.setUint32(4, aad.length * 8); ld.setUint32(12, cipher.length * 8);
  for (let j = 0; j < 16; j++) lens[j] ^= y[j];
  return mul(lens, h);
}
function z134AesGcm(key, iv, data, aad, decrypt) {
  const w = z134AesKeyExpand(key);
  const h = z134AesBlock(w, new Uint8Array(16));
  const j0 = new Uint8Array(16); j0.set(iv.subarray(0, 12)); j0[15] = 1;
  const out = new Uint8Array(data.length);
  const ctr = new Uint8Array(j0);
  const inc32 = () => { const d = new DataView(ctr.buffer);
    d.setUint32(12, (d.getUint32(12) + 1) >>> 0); };
  let cipherForTag;
  if (decrypt) {
    const cipher = data.subarray(0, data.length - 16), tag = data.subarray(data.length - 16);
    const s = z134Ghash(h, aad, cipher), ej0 = z134AesBlock(w, j0);
    let diff = 0;
    for (let j = 0; j < 16; j++) diff |= (s[j] ^ ej0[j]) ^ tag[j];
    if (diff) throw new Error("wrong-password");
    cipherForTag = cipher;
    for (let off = 0; off < cipher.length; off += 16) {
      inc32(); const ks = z134AesBlock(w, ctr);
      for (let j = 0; j < 16 && off + j < cipher.length; j++) out[off+j] = cipher[off+j] ^ ks[j];
    }
    return out.subarray(0, cipher.length);
  }
  for (let off = 0; off < data.length; off += 16) {
    inc32(); const ks = z134AesBlock(w, ctr);
    for (let j = 0; j < 16 && off + j < data.length; j++) out[off+j] = data[off+j] ^ ks[j];
  }
  cipherForTag = out;
  const s = z134Ghash(h, aad, cipherForTag), ej0 = z134AesBlock(w, j0);
  const result = new Uint8Array(out.length + 16);
  result.set(out);
  for (let j = 0; j < 16; j++) result[out.length + j] = s[j] ^ ej0[j];
  return result;
}
const z134Aad = (saltB64, ivB64) => z134Utf8("ZELLA-BACKUP-v1|" + saltB64 + "|" + ivB64);
async function z134DeriveSubtle(subtle, password, salt, iterations) {
  const base = await subtle.importKey("raw", z134Utf8(password), "PBKDF2", false, ["deriveKey"]);
  return subtle.deriveKey({ name: "PBKDF2", salt, iterations, hash: "SHA-256" },
    base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
async function encryptBackup134(plainText, password, forceFallback) {
  const salt = z134Random(16), iv = z134Random(12);
  const saltB64 = z134B64(salt), ivB64 = z134B64(iv), aad = z134Aad(saltB64, ivB64);
  const data = z134Utf8(plainText);
  let cipher;
  const subtle = forceFallback ? null : z134Subtle();
  if (subtle) {
    const key = await z134DeriveSubtle(subtle, password, salt, Z134_ITER);
    cipher = new Uint8Array(await subtle.encrypt(
      { name: "AES-GCM", iv, additionalData: aad }, key, data));
  } else {
    const key = z134Pbkdf2(password, salt, Z134_ITER, 32);
    cipher = z134AesGcm(key, iv, data, aad, false);
  }
  return { app: "NEELU", format: "zella-backup", version: "1.4.0",
    encrypted: true, alg: "AES-256-GCM", kdf: "PBKDF2-HMAC-SHA256",
    iterations: Z134_ITER, salt: saltB64, iv: ivB64,
    exportedAt: new Date().toISOString(), data: z134B64(cipher) };
}
async function decryptBackup134(file, password, forceFallback) {
  if (!file || file.app !== "NEELU" || !file.encrypted || !file.data ||
      !file.salt || !file.iv) throw new Error("bad-backup");
  const salt = z134UnB64(file.salt), iv = z134UnB64(file.iv);
  const cipher = z134UnB64(file.data), aad = z134Aad(file.salt, file.iv);
  const iterations = Math.min(Math.max(+file.iterations || Z134_ITER, 1000), 2000000);
  const subtle = forceFallback ? null : z134Subtle();
  let plain;
  if (subtle) {
    const key = await z134DeriveSubtle(subtle, password, salt, iterations);
    try { plain = new Uint8Array(await subtle.decrypt(
      { name: "AES-GCM", iv, additionalData: aad }, key, cipher)); }
    catch { throw new Error("wrong-password"); }
  } else {
    const key = z134Pbkdf2(password, salt, iterations, 32);
    plain = z134AesGcm(key, iv, cipher, aad, true);
  }
  return z134FromUtf8(plain);
}
/*BACKUP-CRYPTO-END*/

/* ================= v1.4.0 module =================
   Chat overlap fix is in style.css (#messages children never shrink).
   Here: floating avatar position/bubble, keyboard handling, Online Mode
   API prompt, wake popup close/auto-hide, password backup, PWA register.
   Created by Aabith. */
const say134 = (en, mg, ml) => lang() === "en" ? en : lang() === "ml" && ml ? ml : mg;

/* ---------- floating avatar: persists across tabs, bubble follows ---------- */
const FLOAT_POS_LS134 = "zella_float_pos";
function floatPos134() {
  try { const p = JSON.parse(localStorage.getItem(FLOAT_POS_LS134) || "null");
    if (p && isFinite(p.x) && isFinite(p.y)) return p; } catch {}
  return null;
}
function applyFloatPos134() {
  const el = $("#floatAvatar"); if (!el) return;
  const w = el.offsetWidth || 46, h = el.offsetHeight || 46;
  const p = floatPos134();
  let x, y;
  if (p) { x = p.x * innerWidth; y = p.y * innerHeight; }
  else { x = innerWidth - w - 10; y = Math.round(innerHeight * 0.42); }
  x = Math.max(6, Math.min(innerWidth - w - 6, x));
  y = Math.max(64, Math.min(innerHeight - h - 96, y));
  el.style.left = x + "px"; el.style.top = y + "px";
  el.style.right = "auto"; el.style.bottom = "auto";
  positionFloatBubble134();
}
function saveFloatPos134() {
  const el = $("#floatAvatar"); if (!el) return;
  try { localStorage.setItem(FLOAT_POS_LS134, JSON.stringify({
    x: el.offsetLeft / Math.max(1, innerWidth),
    y: el.offsetTop / Math.max(1, innerHeight) })); } catch {}
}
function positionFloatBubble134() {
  const el = $("#floatAvatar"), bubble = $("#floatBubble"), tip = $("#floatTip");
  const target = bubble && !bubble.classList.contains("hidden") ? bubble
    : tip && !tip.classList.contains("hidden") ? tip : null;
  if (!el || !target) return;
  const bw = Math.min(300, innerWidth - 16);
  target.style.maxWidth = bw + "px";
  target.style.right = "auto"; target.style.bottom = "auto";
  const ax = el.offsetLeft, ay = el.offsetTop, aw = el.offsetWidth || 46, ah = el.offsetHeight || 46;
  let x = ax + aw / 2 <= innerWidth / 2 ? ax : ax + aw - bw;
  x = Math.max(8, Math.min(innerWidth - bw - 8, x));
  target.style.left = x + "px";
  const bh = target.offsetHeight || 80;
  let y = ay - bh - 10;
  if (y < 64) y = ay + ah + 10;
  y = Math.max(8, Math.min(innerHeight - bh - 8, y));
  target.style.top = y + "px";
}
(function initFloat134() {
  const el = $("#floatAvatar"); if (!el) return;
  el.addEventListener("pointermove", () => positionFloatBubble134());
  el.addEventListener("pointerup", () => { saveFloatPos134(); positionFloatBubble134(); });
  window.addEventListener("resize", () => { applyFloatPos134(); });
  /* bubble/tip shown later: keep them glued to the avatar */
  for (const id of ["#floatBubble", "#floatTip"]) {
    const node = $(id); if (!node || typeof MutationObserver === "undefined") continue;
    new MutationObserver(() => positionFloatBubble134())
      .observe(node, { attributes: true, attributeFilter: ["class"] });
  }
  applyFloatPos134();
})();

/* ---------- keyboard: bottom tab bar hides, typing box stays fixed ---------- */
(function initKeyboard134() {
  const editable = (el) => el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) &&
    !/^(checkbox|radio|range|file|button|submit)$/.test(el.type || "");
  const coarse = () => window.matchMedia &&
    (matchMedia("(pointer:coarse)").matches || "ontouchstart" in window);
  let baseH = innerHeight;
  const update = () => {
    let kb = false;
    if (window.visualViewport) {
      const inset = innerHeight - visualViewport.height - visualViewport.offsetTop;
      document.documentElement.style.setProperty("--kb-inset", Math.max(0, Math.round(inset)) + "px");
      if (inset > 80) kb = true;
    }
    if (innerHeight > baseH) baseH = innerHeight;
    if (coarse() && editable(document.activeElement) &&
        (kb || baseH - innerHeight > 80 || /Android|iPhone|iPad/i.test(navigator.userAgent)))
      kb = true;
    if (!editable(document.activeElement) && !(window.visualViewport &&
        innerHeight - visualViewport.height - visualViewport.offsetTop > 80)) kb = false;
    document.body.classList.toggle("kb-open", kb);
    if (typeof updateScrollBottomBtn133 === "function") updateScrollBottomBtn133();
  };
  document.addEventListener("focusin", () => setTimeout(update, 60));
  document.addEventListener("focusout", () => setTimeout(update, 260));
  window.addEventListener("resize", update);
  if (window.visualViewport) {
    visualViewport.addEventListener("resize", update);
    visualViewport.addEventListener("scroll", update);
  }
  update();
})();

/* ---------- Online Mode button: honest API connect prompt ---------- */
function openOnlineMode134() {
  if (geminiKey()) {
    show("chat");
    toast(say134("Gemini key saved — online chat is ready. Ask me anything.",
      "Gemini key save aayittundu — online chat ready aanu. Enthenkilum chodikkuka.",
      "Gemini കീ സേവ് ചെയ്തിട്ടുണ്ട് — ഓൺലൈൻ ചാറ്റ് തയ്യാറാണ്. എന്തെങ്കിലും ചോദിക്കൂ."));
    refreshGeminiStatus();
    return;
  }
  openModal(t("onlineMode"), `<p>${esc(say134(
    "Online chat uses your own free Gemini API key. The key stays only on this phone/browser and is sent only to Google Gemini. Without a key I still chat offline.",
    "Online chat-inu ninte swantham free Gemini API key venam. Key ee phone/browser-il mathram nilkkum, Google Gemini-kku mathram pokum. Key illenkilum njan offline chat cheyyam.",
    "ഓൺലൈൻ ചാറ്റിന് നിങ്ങളുടെ സ്വന്തം സൗജന്യ Gemini API കീ വേണം. കീ ഈ ഫോണിൽ/ബ്രൗസറിൽ മാത്രം നിൽക്കും, Google Gemini-ക്ക് മാത്രം പോകും. കീ ഇല്ലെങ്കിലും ഞാൻ ഓഫ്‌ലൈൻ ചാറ്റ് ചെയ്യാം."))}</p>
    <div class="row"><button class="btn primary" id="onlineAddKey134">${esc(say134(
      "Connect API key", "API key connect cheyyu", "API കീ കണക്ട് ചെയ്യൂ"))}</button>
    <button class="btn soft" id="onlineOffline134">${esc(say134(
      "Chat offline", "Offline chat cheyyu", "ഓഫ്‌ലൈൻ ചാറ്റ്"))}</button></div>`);
  $("#onlineAddKey134").onclick = () => {
    closeModal(); show("profile");
    if (typeof openSettingsCat120 === "function") openSettingsCat120("device");
    setTimeout(() => { const i = $("#apiKeyInput"); if (i) i.focus(); }, 250);
  };
  $("#onlineOffline134").onclick = () => { closeModal(); show("chat"); };
}
function renderOnlineModeState134() {
  const el = $("#onlineModeState"); if (!el) return;
  el.textContent = geminiKey()
    ? say134("Gemini key connected", "Gemini key connected", "Gemini കീ കണക്ട് ചെയ്തു")
    : say134("Connect API key for online chat", "Online chat-inu API key connect cheyyu",
        "ഓൺലൈൻ ചാറ്റിന് API കീ കണക്ട് ചെയ്യൂ");
}

/* ---------- wake popup: close button + auto-hide, no nag ---------- */
let wakeAutoTimer134 = null, wakeDismissedFor134 = 0;
function hideWakeBanner134(dismiss) {
  clearTimeout(wakeAutoTimer134);
  const b = $("#wakeBanner"); if (b) b.classList.add("hidden");
  if (dismiss && S.wake) wakeDismissedFor134 = S.wake.time;
  wakeFiring = false;
}
(function initWakeClose134() {
  const btn = $("#wakeCloseBtn");
  if (btn) btn.onclick = () => hideWakeBanner134(true);
})();

/* ---------- password backup (export / import) ---------- */
function backupPayload134() {
  const data = JSON.parse(JSON.stringify(S));
  delete data.faceDesc; delete data.voiceReg;
  delete data.geminiKey; delete data.apiKey; delete data.gemini_api_key;
  if (data.settings) { delete data.settings.security;
    delete data.settings.apiKey; delete data.settings.geminiKey; }
  return JSON.stringify({ app: "NEELU", version: APP_VERSION,
    exportedAt: new Date().toISOString(), state: data });
}
function downloadBackup134(obj) {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "neelu-backup-" + effToday() + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
function openBackupExport134() {
  openModal(t("backupTitle"), `<p class="muted small">${esc(say134(
    "Set a password for this backup file. Your profile, chat and memory are encrypted with it. Your Gemini API key is never included.",
    "Ee backup file-inu oru password set cheyyu. Ninte profile, chat, memory athu vechu encrypt cheyyum. Gemini API key orikkalum backup-il varilla.",
    "ഈ ബാക്കപ്പ് ഫയലിന് ഒരു പാസ്‌വേഡ് സെറ്റ് ചെയ്യൂ. നിങ്ങളുടെ പ്രൊഫൈൽ, ചാറ്റ്, ഓർമ്മ അതുവെച്ച് എൻക്രിപ്റ്റ് ചെയ്യും. Gemini API കീ ഒരിക്കലും ബാക്കപ്പിൽ വരില്ല."))}</p>
    <p class="error small">${esc(say134(
      "Warning: if you forget this password, the backup can never be restored. Neelu cannot recover it.",
      "Warning: password marannal backup orikkalum restore cheyyan pattilla. Neelu-vinu athu recover cheyyanum pattilla.",
      "മുന്നറിയിപ്പ്: പാസ്‌വേഡ് മറന്നാൽ ബാക്കപ്പ് ഒരിക്കലും പുനഃസ്ഥാപിക്കാൻ കഴിയില്ല. നീലുവിന് അത് വീണ്ടെടുക്കാനും കഴിയില്ല."))}</p>
    <label>${esc(say134("Backup password", "Backup password", "ബാക്കപ്പ് പാസ്‌വേഡ്"))}
      <input id="backupPw134" type="password" autocomplete="new-password"></label>
    <label>${esc(say134("Type it again", "Veendum type cheyyu", "വീണ്ടും ടൈപ്പ് ചെയ്യൂ"))}
      <input id="backupPw2_134" type="password" autocomplete="new-password"></label>
    <p class="error small" id="backupPwErr134"></p>
    <div class="row"><button class="btn primary" id="backupDoExport134">${esc(t("backupExport"))}</button>
    <button class="btn soft" onclick="closeModal()">${esc(tx120("closeWord"))}</button></div>`);
  $("#backupDoExport134").onclick = async () => {
    const pw = $("#backupPw134").value, pw2 = $("#backupPw2_134").value;
    const err = $("#backupPwErr134"), btn = $("#backupDoExport134");
    if (!pw || pw.length < 8) { err.textContent = say134(
      "Password must be at least 8 characters.", "Password kuranjathu 8 characters venam.",
      "പാസ്‌വേഡിന് കുറഞ്ഞത് 4 അക്ഷരങ്ങൾ വേണം."); return; }
    if (pw !== pw2) { err.textContent = say134(
      "Passwords do not match.", "Passwords match aakunnilla.", "പാസ്‌വേഡുകൾ പൊരുത്തപ്പെടുന്നില്ല."); return; }
    btn.disabled = true; btn.textContent = say134("Encrypting...", "Encrypt cheyyunnu...", "എൻക്രിപ്റ്റ് ചെയ്യുന്നു...");
    try {
      const file = await encryptBackup134(backupPayload134(), pw);
      downloadBackup134(file);
      closeModal(); toast(t("backupDone"));
    } catch {
      btn.disabled = false; btn.textContent = t("backupExport");
      err.textContent = say134("Backup failed on this device. Try again.",
        "Ee device-il backup fail aayi. Veendum try cheyyu.",
        "ഈ ഉപകരണത്തിൽ ബാക്കപ്പ് പരാജയപ്പെട്ടു. വീണ്ടും ശ്രമിക്കൂ.");
    }
  };
  setTimeout(() => { const i = $("#backupPw134"); if (i) i.focus(); }, 80);
}
function sanitizeState140(state) {
  const cleanStr = (v, n) => typeof v === "string" ? v.slice(0, n || 500) : "";
  const cleanNum = (v, lo, hi, d) => { const n = Number(v); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d; };
  const out = cloneDefault140(DEFAULT);
  out.profile = { name: cleanStr(state.profile?.name, 60), phone: cleanStr(state.profile?.phone, 15).replace(/[^0-9+]/g, ""),
    place: cleanStr(state.profile?.place, 60), age: cleanStr(state.profile?.age, 10), hobby: cleanStr(state.profile?.hobby, 80) };
  out.xp = cleanNum(state.xp, 0, 100000, 0);
  out.skin = ["classic","pinkbow","star","golden"].includes(state.skin) ? state.skin : "classic";
  out.theme = ["bright","light"].includes(state.theme) ? "bright" : "dark";
  out.chatColour = /^#[0-9a-fA-F]{6}$/.test(state.chatColour||"") ? state.chatColour : "#E75480";
  const imgOk = (v) => typeof v === "string" && /^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/.test(v) && v.length < 3000000 ? v : "";
  out.customAvatar = imgOk(state.customAvatar);
  out.wallpaper = { data: imgOk(state.wallpaper?.data), blur: cleanNum(state.wallpaper?.blur,0,30,0), opacity: cleanNum(state.wallpaper?.opacity,0,100,100) };
  const st = state.settings || {};
  out.settings = { click: !!st.click, float: st.float !== false, musicVol: cleanNum(st.musicVol,0,100,40),
    voice: ["auto","soft","bright","calm"].includes(st.voice)?st.voice:"auto", speed: cleanNum(st.speed,0.5,2,1),
    voiceOn: st.voiceOn !== false, lang: ["en","manglish","ml"].includes(st.lang)?st.lang:"manglish",
    fontSize: ["small","normal","large"].includes(st.fontSize)?st.fontSize:"normal",
    fingerprint: S.settings.fingerprint, nativeWake: !!st.nativeWake, overlay: !!st.overlay };
  out.care = { hunger: cleanNum(state.care?.hunger,0,100,70), happiness: cleanNum(state.care?.happiness,0,100,70),
    energy: cleanNum(state.care?.energy,0,100,80), cleanliness: cleanNum(state.care?.cleanliness,0,100,80), last: Date.now() };
  out.chats = Array.isArray(state.chats) ? state.chats.slice(0,50).map(c => ({
    id: cleanNum(c?.id,0,Number.MAX_SAFE_INTEGER,Date.now()), title: cleanStr(c?.title,80) || "New Chat",
    msgs: Array.isArray(c?.msgs) ? c.msgs.slice(-500).map(m => ({
      role: m?.role === "user" ? "user" : "zella", text: cleanStr(m?.text,4000),
      img: imgOk(m?.img), time: cleanStr(m?.time,20),
      reactions: Array.isArray(m?.reactions) ? m.reactions.filter(r=>["❤️","😂","😮","😢","👍","🔥"].includes(r)).slice(0,6) : undefined
    })) : [] })) : [];
  out.activeChat = out.chats[0]?.id || null;
  out.facts = {};
  if (state.facts && typeof state.facts === "object") for (const k of Object.keys(state.facts).slice(0,100))
    if (/^[a-zA-Z0-9_ -]{1,40}$/.test(k)) out.facts[k] = cleanStr(state.facts[k], 300);
  out.reminders = Array.isArray(state.reminders) ? state.reminders.slice(0,50).map(r=>({text:cleanStr(r?.text,200),time:cleanNum(r?.time,0,4102444800000,0),done:!!r?.done})).filter(r=>r.time>Date.now()) : [];
  out.counts = {}; for (const k of ["food","water","sleep","bath","play","talk"]) out.counts[k]=cleanNum(state.counts?.[k],0,100000,0);
  out.missionsClaimed = Array.isArray(state.missionsClaimed)?state.missionsClaimed.filter(x=>/^m[1-7]$/.test(x)).slice(0,7):[];
  out.daily = { date: effToday(), counts:{food:0,water:0,play:0,talk:0}, claimed: [] };
  if (state.daily && state.daily.date===effToday()) { for(const k of ["food","water","play","talk"]) out.daily.counts[k]=cleanNum(state.daily.counts?.[k],0,1000,0);
    out.daily.claimed=Array.isArray(state.daily.claimed)?state.daily.claimed.filter(x=>/^d[1-4]$/.test(x)):[]; }
  out.xpDay = { date: effToday(), chat:0, care:0, game:0, msgs:[] };
  if (state.xpDay && state.xpDay.date===effToday()) { for(const k of ["chat","care","game"]) out.xpDay[k]=cleanNum(state.xpDay[k],0,100,0); }
  out.playSet140 = (state.playSet140 && state.playSet140.date===effToday())
    ? {date:effToday(), won:Array.isArray(state.playSet140.won)?state.playSet140.won.filter(x=>["memory","guess","reaction","wordchain","movieguess","numpuzzle"].includes(x)):[], paid:!!state.playSet140.paid}
    : {date:effToday(),won:[]};
  out.lastSeenDate = effToday();
  const v = state.v120 || {};
  out.v120 = { brain: Array.isArray(v.brain)?v.brain.slice(0,200).map(f=>({id:cleanNum(f?.id,0,Number.MAX_SAFE_INTEGER,Date.now()),key:cleanStr(f?.key,60),value:cleanStr(f?.value,500),pin:!!f?.pin,at:cleanNum(f?.at,0,4102444800000,Date.now())})).filter(f=>f.key&&f.value):[],
    diary: {}, friendshipStart: cleanStr(v.friendshipStart,20)||effToday(), factsMigrated: true };
  if (v.diary && typeof v.diary==="object") for(const k of Object.keys(v.diary).slice(0,365)) if(/^\d{4}-\d{2}-\d{2}$/.test(k)) out.v120.diary[k]=cleanStr(v.diary[k],2000);
  out.loggedIn = !!state.loggedIn; out.tutorialDone = !!state.tutorialDone;
  out.gamesWon = cleanNum(state.gamesWon,0,100000,0); out.tasksDone = cleanNum(state.tasksDone,0,100000,0);
  return out;
}
function restoreState134(state) {
  if (!state || typeof state !== "object" || Array.isArray(state)) throw new Error("bad-backup");
  const merged = sanitizeState140(state);
  localStorage.setItem(KEY, JSON.stringify(merged));
  toast(t("restoreDone"));
  setTimeout(() => location.reload(), 900);
}
function openBackupImport134(file) {
  if (!file) return;
  if (file.size > 5000000) { toast(t("restoreBad")); return; } file.text().then((txt) => {
    let d;
    try { d = JSON.parse(txt); } catch { toast(t("restoreBad")); return; }
    if (!d || d.app !== "NEELU" && d.app !== "ZELLA") { toast(t("restoreBad")); return; }
    if (d.encrypted) {
      openModal(t("backupTitle"), `<p class="muted small">${esc(say134(
        "This backup is password-protected. Enter its password to restore. Restoring replaces your current Neelu data on this device.",
        "Ee backup password vechu protect cheythathaanu. Restore cheyyan password adikku. Restore cheythaal ee device-ile ippozhathe Neelu data maarum.",
        "ഈ ബാക്കപ്പ് പാസ്‌വേഡ് സംരക്ഷിതമാണ്. പുനഃസ്ഥാപിക്കാൻ പാസ്‌വേഡ് നൽകൂ. പുനഃസ്ഥാപിച്ചാൽ ഈ ഉപകരണത്തിലെ നിലവിലെ Neelu ഡാറ്റ മാറും."))}</p>
        <label>${esc(say134("Backup password", "Backup password", "ബാക്കപ്പ് പാസ്‌വേഡ്"))}
          <input id="restorePw134" type="password" autocomplete="current-password"></label>
        <p class="error small" id="restorePwErr134"></p>
        <div class="row"><button class="btn primary" id="restoreDo134">${esc(t("backupImport"))}</button>
        <button class="btn soft" onclick="closeModal()">${esc(tx120("closeWord"))}</button></div>`);
      $("#restoreDo134").onclick = async () => {
        const pw = $("#restorePw134").value, err = $("#restorePwErr134");
        const btn = $("#restoreDo134");
        if (!pw) { err.textContent = say134("Enter the backup password.",
          "Backup password adikku.", "ബാക്കപ്പ് പാസ്‌വേഡ് നൽകൂ."); return; }
        btn.disabled = true; btn.textContent = say134("Checking...", "Check cheyyunnu...", "പരിശോധിക്കുന്നു...");
        try {
          const plain = await decryptBackup134(d, pw);
          const inner = JSON.parse(plain);
          closeModal();
          restoreState134(inner && inner.state);
        } catch (e) {
          btn.disabled = false; btn.textContent = t("backupImport");
          err.textContent = e && e.message === "wrong-password" ? say134(
            "Wrong password. This backup cannot be opened with it.",
            "Password thettaanu. Ee password vechu backup thurakkan pattilla.",
            "പാസ്‌വേഡ് തെറ്റാണ്. ഈ പാസ്‌വേഡ് കൊണ്ട് ബാക്കപ്പ് തുറക്കാൻ കഴിയില്ല.")
            : t("restoreBad");
        }
      };
      setTimeout(() => { const i = $("#restorePw134"); if (i) i.focus(); }, 80);
      return;
    }
    if (d.state) {
      /* old unencrypted backup: warn + explicit confirm before switching data */
      openModal(t("backupTitle"), `<p class="error small">${esc(say134(
        "Warning: this is an old backup without a password — anyone with the file can read it. Restoring replaces your current Neelu data on this device. Continue?",
        "Warning: ithu password illatha pazhaya backup aanu — file ullavarkku aarkkum vaayikkam. Restore cheythaal ee device-ile ippozhathe Neelu data maarum. Continue cheyyatte?",
        "മുന്നറിയിപ്പ്: ഇത് പാസ്‌വേഡില്ലാത്ത പഴയ ബാക്കപ്പാണ് — ഫയൽ ഉള്ള ആർക്കും വായിക്കാം. പുനഃസ്ഥാപിച്ചാൽ ഈ ഉപകരണത്തിലെ നിലവിലെ Neelu ഡാറ്റ മാറും. തുടരട്ടെ?"))}</p>
        <div class="row"><button class="btn primary" id="restoreOldYes134">${esc(say134(
          "Yes, restore", "Athe, restore cheyyu", "അതെ, പുനഃസ്ഥാപിക്കൂ"))}</button>
        <button class="btn soft" onclick="closeModal()">${esc(tx120("closeWord"))}</button></div>`);
      $("#restoreOldYes134").onclick = () => {
        closeModal();
        try { restoreState134(d.state); } catch { toast(t("restoreBad")); }
      };
      return;
    }
    toast(t("restoreBad"));
  }).catch(() => toast(t("restoreBad")));
}

/* ---------- PWA: register service worker (web copy only) ---------- */
(function registerPwa134() {
  try {
    if (!/^https?:$/.test(location.protocol)) return;
    if (!document.querySelector('link[rel="manifest"]')) return;
    if ("serviceWorker" in navigator)
      navigator.serviceWorker.register("sw.js").catch(() => {});
  } catch {}
})();
renderOnlineModeState134();
window.ZELLA_TEST = Object.assign(window.ZELLA_TEST || {}, {
  encryptBackup134, decryptBackup134, openOnlineMode134, applyFloatPos134,
});

/* ================= v1.4.0 module — Neelu rename fixes =================
   1) Floating avatar stays fully inside the app column (never half-clipped
      at the screen edge) and hides while drawer/modal is open.
   2) Toast (incl. +XP) sits at the top, never over the typing box.
   3) Language switch prompt only on clear switch intent; plain English
      messages get a direct answer.
   4) Backup import opens a visible modal first (file + password fields
      on screen, testable) instead of jumping straight to a file picker.
   Created by Aabith. */
const say135 = (en, mg, ml) => lang() === "en" ? en : lang() === "ml" && ml ? ml : mg;

/* ---------- 1) floating avatar: clamp inside app column ---------- */
function floatBounds135() {
  const app = $("#app");
  const r = app ? app.getBoundingClientRect() : null;
  const left = r ? Math.max(0, r.left) : 0;
  const right = r ? Math.min(innerWidth, r.right) : innerWidth;
  return { left, right };
}
function clampFloat135() {
  const el = $("#floatAvatar"); if (!el || el.classList.contains("hidden")) return;
  const w = el.offsetWidth || 46, h = el.offsetHeight || 46;
  const b = floatBounds135();
  let x = el.offsetLeft, y = el.offsetTop;
  if (!el.style.left) x = b.right - w - 10;
  x = Math.max(b.left + 8, Math.min(b.right - w - 8, x));
  y = Math.max(64, Math.min(innerHeight - h - 96, y));
  el.style.left = x + "px"; el.style.top = y + "px";
  el.style.right = "auto"; el.style.bottom = "auto";
  if (typeof positionFloatBubble134 === "function") positionFloatBubble134();
}
(function initFloat135() {
  const el = $("#floatAvatar"); if (!el) return;
  /* runs after the original drag handler: re-clamp inside the column */
  el.addEventListener("pointermove", () => clampFloat135());
  el.addEventListener("pointerup", () => { clampFloat135(); saveFloatPos134(); });
  window.addEventListener("resize", () => clampFloat135());
  /* re-clamp whenever the avatar is shown (login -> app, tab switch) */
  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(() => clampFloat135())
      .observe(el, { attributes: true, attributeFilter: ["class"] });
    /* hide avatar while side drawer or a modal is open: no overlap */
    const syncOverlay = () => {
      const drawer = $("#drawer"), modal = $("#modal");
      const open = (drawer && !drawer.classList.contains("hidden")) ||
                   (modal && !modal.classList.contains("hidden"));
      document.body.classList.toggle("overlay-open", !!open);
    };
    for (const id of ["#drawer", "#modal"]) {
      const node = $(id); if (!node) continue;
      new MutationObserver(syncOverlay)
        .observe(node, { attributes: true, attributeFilter: ["class"] });
    }
    syncOverlay();
  }
  clampFloat135();
})();

/* ---------- 3) language gate: prompt only on clear switch intent ---------- */
languageGate110 = function (raw) {
  const r = String(raw || "").trim(), low = r.toLowerCase();
  const name = userName();
  /* explicit switch requests only */
  const switchTo =
    /\b(speak|talk|chat|reply|switch|change)\b[^.?!]{0,24}\benglish\b/.test(low) ||
    /\benglish\b[^.?!]{0,24}\b(speak|talk|chat|reply|switch|mode|mathi|mathram|only)\b/.test(low) ||
    /english-?il samsa+r/.test(low) ? "en"
    : /\b(speak|talk|chat|reply|switch|change)\b[^.?!]{0,24}\bmanglish\b/.test(low) ||
      /\bmanglish\b[^.?!]{0,24}\b(speak|talk|chat|reply|switch|mode|mathi|mathram|only)\b/.test(low) ||
      /manglish-?il samsa+r/.test(low) ? "manglish"
    : /\b(speak|talk|chat|reply|switch|change)\b[^.?!]{0,24}\bmalayalam\b/.test(low) ||
      /\bmalayalam\b[^.?!]{0,24}\b(speak|talk|chat|reply|switch|mode|mathi|mathram|only)\b/.test(low) ||
      /malayalam-?il samsa+r/.test(low) || /മലയാളത്തിൽ സംസാര/.test(r) ? "ml"
    : null;
  if (switchTo) {
    if (switchTo === lang()) return null;
    const ask = SWITCH_ASK_110[switchTo];
    return { text: ask.q, langSwitch: switchTo };
  }
  if (/\b(speak|talk|switch|change)\b[^.?!]{0,24}\b(hindi|tamil)\b/.test(low) ||
      /\b(hindi|tamil)\b[^.?!]{0,24}\b(speak|talk|switch|mode|mathi|only)\b/.test(low))
    return { text: say135("That language is not in First Version yet. I speak English, Manglish and Malayalam.",
      "Aa bhasha First Version-il ippo illa. Njan English, Manglish, Malayalam samsaarikkam.",
      "ആ ഭാഷ ഫസ്റ്റ് വേർഷനിൽ ഇപ്പോൾ ഇല്ല. ഞാൻ ഇംഗ്ലീഷ്, മംഗ്ലീഷ്, മലയാളം സംസാരിക്കാം.") };
  const det = detectLanguage110(raw);
  if (det.lang === "unknown") return t("unknownLang");
  /* plain English message: direct English answer, no switch prompt */
  if (det.lang === "en" && lang() !== "en") {
    if (/how are you|how r u/.test(low))
      return "I am fine, " + name + ". How are you? Tell me a joke, a song, or shall we play a game?";
    if (/thank/.test(low)) return "You are welcome, " + name + ".";
    if (/what.*(the )?time|time now/.test(low)) return "The time is " + nowTime() + ", " + name + ".";
    if (/your name|who are you/.test(low))
      return "I am Neelu, your Malayali AI friend. Aabith created me.";
    if (/who (made|created|built) you|your creator/.test(low))
      return "Aabith created me, " + name + ".";
    if (/^(hi|hello|hey)\b/.test(low)) return "Hi " + name + "! How can I help you?";
    if (/good morning/.test(low)) return "Good morning, " + name + "!";
    if (/good night/.test(low)) return "Good night, " + name + ". Sleep well.";
    if (/help|what can you do/.test(low))
      return "I can chat, tell jokes and stories, suggest movies, do calculations, set reminders and wake-up, and play care games with you, " + name + ".";
    /* other English: let the normal brain answer directly, no prompt */
    return null;
  }
  return null;
};

/* ---------- 4) backup import: visible modal first ---------- */
function openBackupImport135() {
  openModal(t("backupTitle"), `<p class="muted small">${esc(say135(
    "Step 1: choose your Neelu backup file. Step 2: if it is password-protected, type its password. Step 3: tap Import Backup. Restoring replaces the current data on this device.",
    "Step 1: ninte Neelu backup file select cheyyu. Step 2: password ulla backup aanenkil password adikku. Step 3: Import Backup amarthu. Restore cheythaal ee device-ile ippozhathe data maarum.",
    "ഘട്ടം 1: നിങ്ങളുടെ നീലു ബാക്കപ്പ് ഫയൽ തിരഞ്ഞെടുക്കൂ. ഘട്ടം 2: പാസ്‌വേഡുള്ള ബാക്കപ്പാണെങ്കിൽ പാസ്‌വേഡ് നൽകൂ. ഘട്ടം 3: Import Backup അമർത്തൂ. പുനഃസ്ഥാപിച്ചാൽ ഈ ഉപകരണത്തിലെ നിലവിലെ ഡാറ്റ മാറും."))}</p>
    <label>${esc(say135("Backup file", "Backup file", "ബാക്കപ്പ് ഫയൽ"))}
      <input id="restoreFile135" type="file" accept=".json,application/json"></label>
    <p class="muted small" id="restoreFileState135">${esc(say135(
      "No file chosen yet.", "File onnum select cheythittilla.", "ഫയൽ ഒന്നും തിരഞ്ഞെടുത്തിട്ടില്ല."))}</p>
    <label>${esc(say135("Backup password (only if the file asks for one)",
      "Backup password (file chodichaal mathram)", "ബാക്കപ്പ് പാസ്‌വേഡ് (ഫയൽ ചോദിച്ചാൽ മാത്രം)"))}
      <input id="restorePw135" type="password" autocomplete="current-password"></label>
    <p class="error small" id="restorePwErr135"></p>
    <div class="row"><button class="btn primary" id="restoreDo135" disabled>${esc(t("backupImport"))}</button>
    <button class="btn soft" onclick="closeModal()">${esc(tx120("closeWord"))}</button></div>`);
  let parsed = null;
  const fileIn = $("#restoreFile135"), state = $("#restoreFileState135"),
        err = $("#restorePwErr135"), btn = $("#restoreDo135"), pwIn = $("#restorePw135");
  fileIn.onchange = () => {
    parsed = null; btn.disabled = true; err.textContent = "";
    const file = fileIn.files && fileIn.files[0];
    if (!file) { state.textContent = say135("No file chosen yet.",
      "File onnum select cheythittilla.", "ഫയൽ ഒന്നും തിരഞ്ഞെടുത്തിട്ടില്ല."); return; }
    if (file.size > 5000000) { toast(t("restoreBad")); return; } file.text().then((txt) => {
      let d;
      try { d = JSON.parse(txt); } catch { err.textContent = t("restoreBad"); return; }
      if (!d || (d.app !== "NEELU" && d.app !== "ZELLA")) {
        err.textContent = t("restoreBad"); return;
      }
      parsed = d;
      if (d.encrypted) {
        state.textContent = say135("Password-protected backup chosen. Type its password, then tap Import Backup.",
          "Password ulla backup select aayi. Password adichu Import Backup amarthu.",
          "പാസ്‌വേഡുള്ള ബാക്കപ്പ് തിരഞ്ഞെടുത്തു. പാസ്‌വേഡ് നൽകി Import Backup അമർത്തൂ.");
        pwIn.focus();
      } else if (d.state) {
        state.textContent = say135("Warning: old backup without a password — anyone with the file can read it. Tap Import Backup only if you trust this file.",
          "Warning: password illatha pazhaya backup aanu — file ullavarkku aarkkum vaayikkam. Ee file viswasam aanenkil mathram Import Backup amarthu.",
          "മുന്നറിയിപ്പ്: പാസ്‌വേഡില്ലാത്ത പഴയ ബാക്കപ്പാണ് — ഫയൽ ഉള്ള ആർക്കും വായിക്കാം. ഈ ഫയൽ വിശ്വാസമാണെങ്കിൽ മാത്രം Import Backup അമർത്തൂ.");
      } else { err.textContent = t("restoreBad"); parsed = null; return; }
      btn.disabled = false;
    }).catch(() => { err.textContent = t("restoreBad"); });
  };
  btn.onclick = async () => {
    if (!parsed) return;
    err.textContent = "";
    if (parsed.encrypted) {
      const pw = pwIn.value;
      if (!pw) { err.textContent = say135("Enter the backup password.",
        "Backup password adikku.", "ബാക്കപ്പ് പാസ്‌വേഡ് നൽകൂ."); return; }
      btn.disabled = true;
      try {
        const plain = await decryptBackup134(parsed, pw);
        const inner = JSON.parse(plain);
        closeModal();
        restoreState134(inner && inner.state);
      } catch (e) {
        btn.disabled = false;
        err.textContent = e && e.message === "wrong-password" ? say135(
          "Wrong password. This backup cannot be opened with it.",
          "Password thettaanu. Ee password vechu backup thurakkan pattilla.",
          "പാസ്‌വേഡ് തെറ്റാണ്. ഈ പാസ്‌വേഡ് കൊണ്ട് ബാക്കപ്പ് തുറക്കാൻ കഴിയില്ല.")
          : t("restoreBad");
      }
      return;
    }
    closeModal();
    try { restoreState134(parsed.state); } catch { toast(t("restoreBad")); }
  };
}
(function initBackupImport135() {
  const btn = $("#restoreBtn");
  if (btn) btn.onclick = openBackupImport135;
})();

window.ZELLA_TEST = Object.assign(window.ZELLA_TEST || {}, {
  languageGate110, openBackupImport135, clampFloat135,
});

/* v1.4.0 voice interrupt: tap avatar / typing stops Neelu speaking */
document.addEventListener("pointerdown",(e)=>{ if(e.target.closest && e.target.closest("#floatAvatar,#voiceAvatar")){ if(speaking) window.__avatarStop140=Date.now(); stopSpeaking140(); } },true);
document.addEventListener("input",(e)=>{ if(e.target && e.target.id==="msgInput" && speaking) stopSpeaking140(); });

/* v1.4.2: init last, after every module/const is defined */
init();
