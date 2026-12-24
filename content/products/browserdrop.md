---
title: "BrowserDrop"
date: "2026-09-11"
status: "released"
category: "mobile"
icon: "/images/products/browserdrop/icon_256.png"
platforms: ["Android"]
tags: ["Android", "file transfer", "LAN", "HTTP", "Java", "no cloud"]
description: "Your Android files, in any browser. Pick a folder on your phone, open a link on your computer — browse, download, upload over your local Wi-Fi. No cloud, no account, no PC client. Now live on Google Play."
link: "https://browserdrop.xiaoniubuniu.com"
image: "/images/products/browserdrop/feature_graphic.png"
cta_label: "Get it on Google Play"
cta_url: "https://play.google.com/store/apps/details?id=com.xiaoniubuniu.browserdrop&referrer=utm_source%3Dxiaoniubuniu%26utm_medium%3Dreferral%26utm_campaign%3Dproduct_page"
download_link: "/downloads/BrowserDrop_1.3.5.apk"
subline: "Android · No account needed · Ad-supported, one-tap ad removal"
highlights: ["No cloud", "No account", "No PC client"]
pricing: "free"
app_category: "UtilitiesApplication"
screenshots:
  - "/images/products/browserdrop/shot-1.jpg"
  - "/images/products/browserdrop/shot-2.jpg"
  - "/images/products/browserdrop/shot-3.jpg"
  - "/images/products/browserdrop/shot-4.jpg"
---

![BrowserDrop](/images/products/browserdrop/feature_graphic.png)

## Move Files Between Phone and Computer Without a Middleman

Every file-transfer tool I tried had the same problem: a middleman. Chat apps re-compress your photos and cap file size. Cloud drives upload to a server you don't control — then the "fast" download crawls at 1 MB/s behind a bandwidth paywall. Dedicated apps need a client installed on both ends.

None of that is necessary. Your phone and your computer are already on the same Wi-Fi, talking to each other all the time. BrowserDrop just exposes the file channel directly: **your phone becomes the server, your browser becomes the client.**

## How It Works

1. Open BrowserDrop on your Android phone, pick one folder to share (SAF picker — the app never asks for all-storage permission).
2. Tap **Start Sharing**. A QR code and a 6-digit pairing code appear.
3. On your computer, open the shown `http://192.168.x.x:8080` address in any browser and enter the code. That's it.

The web workspace shows the folder tree, previews photos and videos inline, downloads single files or entire directories as ZIP, and accepts uploads back to the phone. It works from laptops, desktops, even a second phone's browser — anything with Wi-Fi and a browser, including locked-down machines where you can't install software.

Everything happens over plain local HTTP inside your network. **Files never touch a server owned by me or anyone else.** There is no account, no sign-in, and the app's only network permission is talking to devices on your own LAN.

| Traditional way | BrowserDrop |
|---|---|
| Upload to cloud → wait → download | Direct LAN transfer at Wi-Fi speed |
| Re-compresses photos | Bytes arrive untouched |
| Account + app on both devices | One app, browser on the other end |
| Transfer history kept on servers | Stop sharing and the server is simply gone |

## The Details That Matter

**Approval, not open access.** A pairing code that expires with the session, an optional approve-each-connection gate, and session expiry. Anyone who closes the sharing page has closed the door — there is no port left forwarded, no background sync reaching out anywhere.

**One folder, exactly one.** BrowserDrop shares only what you picked through Android's Storage Access Framework. It cannot see the rest of your storage even if asked.

**Works while the phone sleeps.** A foreground service keeps the server alive with a persistent notification and a one-tap Stop — so you can close the lid of your laptop... and your phone's screen, without the transfer dying.

## Now on Google Play

BrowserDrop has left beta and is **live on Google Play** (Android 7.0+) — no opt-in, no test group, just install:

**[play.google.com/store/apps/details?id=com.xiaoniubuniu.browserdrop&referrer=utm_source%3Dxiaoniubuniu%26utm_medium%3Dreferral%26utm_campaign%3Dproduct_page](https://play.google.com/store/apps/details?id=com.xiaoniubuniu.browserdrop&referrer=utm_source%3Dxiaoniubuniu%26utm_medium%3Dreferral%26utm_campaign%3Dproduct_page)** · **[Direct APK download →](/downloads/BrowserDrop_1.3.5.apk)** (v1.3.5, 4.5 MB — the same signed release build, for sideloading where Play isn't available)

The public release (1.2.0) carries Google AdMob ads plus a one-time Remove Ads purchase: ads use only your device's resettable advertising ID, your shared files are never involved, and the privacy policy spells all of this out. Beyond the ads, it is the same app the beta testers ran — no account, no cloud, nothing leaving your Wi-Fi.

Thanks to the testers who stress-ran it against aggressive OEM battery killers and flaky home networks; that beta shook out more real-world bugs than any emulator session ever could.

Product site with full documentation: **[browserdrop.xiaoniubuniu.com](https://browserdrop.xiaoniubuniu.com)**

## Version history

### 1.3.5 (December 2026)
- **Oops-proof uploads.** Sent the wrong file? The browser upload panel now has a **Remove** button next to each file you sent in this session — deletes it from your phone without you walking over to it. Only files uploaded during the current sharing session can be removed this way; whatever already lives on your phone stays untouchable from the web side, and if you move or rename the file on the phone, the web loses that privilege automatically.
- A quick 3-step guide shows the first time sharing starts (pick folder → scan → transfer). Skippable, never repeats.
- Reliability groundwork: transfer funnel analytics (bucketed counts only, same privacy line as 1.3.4) and cache fixes so the browser list updates instantly after a delete.

### 1.3.4 (December 2026)
- Internal analytics groundwork: Firebase event counts for the share flow — bucketed counters only (file-size ranges, session durations, success/failure codes). No filenames, no paths, no file contents, no IP addresses are ever uploaded.

## What's Next

Post-release work is driven by user feedback — multi-folder sharing and faster bulk downloads are the two most requested items so far. I'll update this page as they ship.

## FAQ

### Is BrowserDrop free?
Yes. The full app is free on Google Play, supported by ads, with a one-time Remove Ads purchase — no subscription.

### Does it need internet or a server account?
No. Transfers run entirely over your local Wi-Fi/LAN. Your phone's hotspot counts as a local network too; no account, no sign-in, and no file ever leaves your network.

### Do I need to install anything on my computer?
Nothing. The computer side is a plain browser page — works on Windows, macOS, Linux, ChromeOS, even another phone's browser. Great for locked-down machines where you can't install software.

### Which folders can a visitor see?
Exactly one: the folder you picked through Android's Storage Access Framework when starting a share. Everything else on the device is invisible to the web side, and closing the sharing screen ends access immediately.
