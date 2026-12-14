# ZELLA Android (Offline APK)

Created by Aabith. Version 1.0 · package `com.aabith.zella` · min Android 8.0 (API 26).

Direct APK download from the website — no Play Store:
https://its-me-aabith.github.io/neelu-malayali-ai-friend/

## What works offline in the APK
Login, home, care game (food/water/sleep/bath/play/talk), XP/levels, skins,
mini games, friend profile, Settings, 5 languages (English / Manglish /
Malayalam / Hindi / Tamil), offline brain chat, native voice reply +
speech recognition bridges, wake-up reminder while the app is open,
feedback + 5-star rating (Settings), and the floating avatar overlay
(Settings → Floating Avatar, needs "Display over other apps" permission;
tap = open ZELLA, long-press = Open / Talk / Mute / Hide / Close).

## Online features
No Gemini key or server is inside the APK. Tap **Switch to Website Mode**
in the app: it opens the website, where the GitHub install steps let you
run the online version with your own free Gemini key.

## Install
Download `ZELLA.apk` from the website, open it, allow "Install unknown
apps" for your browser if Android asks, then Install. Updates are manual:
download the new APK from the website. Screen-share assist is planned for
a next version and is not faked in this build.

## Build
`./build.sh` — syncs web assets from `../zella-app/`, compiles with
aapt2/javac/d8, zipaligns and signs. The release keystore lives outside
this folder (`../.keys/`, never committed); losing it means future APKs
cannot update over this one, so back it up privately.
