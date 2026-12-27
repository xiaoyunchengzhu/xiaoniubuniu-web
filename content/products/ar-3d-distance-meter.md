---
title: "AR 3D Distance Meter"
date: "2026-11-28"
status: "released"
category: "mobile"
featured: true
tagline: "Plane-free distance measurement — no tape, no LiDAR, no virtual floor."
pricing_model: "ads_one_time_unlock"
updated_at: "2026-12-25"
icon: "/images/products/ar-3d-distance-meter/icon_256.png"
image: "/images/products/ar-3d-distance-meter/feature_graphic.jpg"
platforms: ["Android"]
tags: ["Android", "AR", "distance measurement", "ARCore", "triangulation", "offline"]
description: "Android AR app that measures real 3D distance between two points by camera triangulation — plane-free: no tape, no laser, no LiDAR, no flat surface needed. ± confidence on every reading, works offline."
link: "https://thirddpointmeature.xiaoniubuniu.com"
cta_label: "Get it on Google Play"
cta_url: "https://play.google.com/store/apps/details?id=com.xiaoniubuniu.thirddpointmeature&referrer=utm_source%3Dxiaoniubuniu%26utm_medium%3Dreferral%26utm_campaign%3Dproduct_page"
download_link: "/downloads/AR3DDistanceMeter_1.3.1.apk"
subline: "Android 8.0+ (ARCore) · No account needed · Ad-supported, one-tap ad removal"
highlights: ["Plane-free 3D", "± confidence on every reading", "Works fully offline"]
pricing: "free"
app_category: "UtilitiesApplication"
screenshots:
  - "/images/products/ar-3d-distance-meter/home.jpg"
  - "/images/products/ar-3d-distance-meter/measure-aim.jpg"
  - "/images/products/ar-3d-distance-meter/measure-speaker.jpg"
  - "/images/products/ar-3d-distance-meter/measure-rays.jpg"
  - "/images/products/ar-3d-distance-meter/measure-chain.jpg"
  - "/images/products/ar-3d-distance-meter/verify-laptop-tape.jpg"
---

A photo can't tell you how far away something is — depth is lost the moment the shutter fires. **AR 3D Distance Meter** gets it back without a tape, a laser, or a LiDAR sensor: you photograph the same point from a few different spots, and the geometry of your sightings solves its real 3D coordinates.

That makes this **plane-free distance measurement** — the one-question test that separates it from nearly every "AR ruler" on the store: *can it measure point-to-point when neither point touches the floor?* Plane-based apps can't; they're a tape measure painted onto the ground. This one solves free-space coordinates from your camera positions alone.

The whole app is built around one insight — *a single line of sight tells you almost nothing; crossing several tells you everything.*

## How the Measurement Actually Works

Each time you aim the reticle at a target and tap, the app records where your phone was (tracked by ARCore) and where it was looking. That sighting is a **3D ray**. One ray can't fix a point — but two or more rays that genuinely come from different angles can, and least squares finds the crossing point closest to all of them. Two solved points give you the distance between them, in millimetres or inches.

![Aiming at a target — helper lines show the captured rays reprojected into your view](/images/products/ar-3d-distance-meter/measure-aim.jpg)

The white helper lines drawn on screen are your earlier rays reprojected into the current view. You literally watch the solved point converge on the real target as you move — which also tells you *where the missing angle is*: if your shots all came from one side, the app says so instead of pretending.

## Plane-Free: Not Another "AR Ruler" That Slides a Ground Plane Around

Most phone measuring apps drag a flat ground plane into your camera view and let you draw on it. That works for distances along a floor — and fails everywhere else: up to a ceiling, across a cluttered room, between two points at different heights, around a corner you can see from two doorways.

Ray triangulation solves true 3D coordinates from your real camera positions, so:

- **One person, no second pair of hands.** Measure across the room to a high mount point without holding a tape end at arm's height.
- **The far end doesn't need to be flat** — or exist. Aim at a pipe, a corner, a lamp hook; a laser meter needs a surface to bounce off, a sight line needs nothing.
- **Obstacles don't matter.** Distance around a couch is a straight spatial line even when the tape can't follow it.

![Chaining points: every segment plus the path total](/images/products/ar-3d-distance-meter/measure-chain.jpg)

Chain up to **10 points in one run** — perimeter of a room, a fence line, a piece of furniture from corner to corner — and read every segment plus the total path.

## Honest Numbers: ± Confidence on Every Reading

A measurement without an error bar is a guess wearing decimals. The panel reports the **fit residual** (how well your rays actually cross) and the **crossing angle** live, and every confirmed reading ships with a ± confidence and a quality grade. Shooting from five positions two steps apart? The app will tell you the geometry adds nothing — move, and the error bar tightens. At room scale, accuracy is typically millimetres to a centimetre, depending on how well-spread your sighting positions are; the app always tells you which one you got.

![History with notes — measurements stay on the phone](/images/products/ar-3d-distance-meter/history.jpg)

## Private by Architecture, Offline by Design

Like everything I ship: **no account, no cloud, no uploads.** Camera frames and AR poses are processed on-device and discarded; your measurement history lives in local storage with notes you can attach. Crash diagnostics go to Firebase Crashlytics and ad delivery uses the standard AdMob identifiers — that's the entire list of what leaves the phone. There is nothing to sync because nothing was collected.

Works fully offline once installed. Any ARCore-compatible Android phone on Android 8.0+ — LiDAR-equipped phones are not required, and won't be used differently.

## Free, with an Honest Upgrade Path

The app is free and ad-supported (banner + occasional interstitial). A single one-time in-app purchase removes ads permanently — no subscription, no feature paywall: chains, confidence estimates, history and units (mm / cm / inch) are in the free version. Interface in English, 中文 and 日本語.

## Get AR 3D Distance Meter

Step-by-step workflows and the geometry habits that keep error bars small are in [How to Measure the Distance Between Two Points Using Only Your Phone Camera](/blog/measure-distance-phone-camera); for how this method stacks up against physical tools, see [Phone AR vs Tape vs Laser](/blog/phone-ar-vs-tape-vs-laser).

**[Get it on Google Play →](https://play.google.com/store/apps/details?id=com.xiaoniubuniu.thirddpointmeature&referrer=utm_source%3Dxiaoniubuniu%26utm_medium%3Dreferral%26utm_campaign%3Dproduct_page)** · **[Direct APK download →](/downloads/AR3DDistanceMeter_1.3.1.apk)** (v1.3.1, 8.8 MB — the same signed release build, for sideloading where Play isn't available) · [Product site](https://thirddpointmeature.xiaoniubuniu.com) · [Privacy policy](https://thirddpointmeature.xiaoniubuniu.com/privacy-policy)

## Version history

- **1.3.1** — Crash fix: tapping Undo (or confirming a reset) during the brief window before AR tracking was ready could crash the app; such taps are now ignored until the session is live.
- **1.3.0** — Privacy-preserving flow analytics: anonymous counts of where measurement sessions stall or lose AR tracking (event names and counters only — no coordinates, notes, images or device identifiers are ever uploaded). Measurement, history and UI are unchanged.
- **1.2.0** — Renamed to AR 3D Distance Meter.
- **1.1.0** — Locked points are anchored in space, so they stop drifting when ARCore re-refines tracking after you move; sighting rays drawn longer for clearer aiming feedback; "Contact email" in Settings now opens your mail app directly.
- **1.0.0** — First release: plane-free point-to-point measurement by multi-view ray triangulation, chained mode up to 10 points, ± confidence and quality grade on every reading, on-device history, mm / cm / m, EN / 中文 / 日本語.

## FAQ

### How accurate is phone camera distance measurement?
At room scale, typically millimetre to centimetre depending on your sighting geometry — and unlike a bare number from an AR ruler, every reading here carries a ± confidence computed from the actual ray crossing quality, so you know when to trust it and when to take one more shot from a different angle.

### Does it need a flat surface to measure against, like other AR rulers?
No — that's the entire point. Sight-line triangulation works in free space: both endpoints can be in mid-air, off the floor, or on different walls. Plane-based "AR rulers" need a virtual surface to draw on; here there is no surface to stamp down and nothing for it to drift with.

### Do I need LiDAR or any extra hardware?
No. The app solves depth from ARCore's tracked camera positions and your sight lines, so any ARCore-compatible Android phone (Android 8.0+) works. Phones with LiDAR don't behave differently.

### Can it measure a distance I can't walk — like around a corner?
Yes, as long as you can see the target from two or more different positions. The straight-line distance is solved in 3D space even when the tape route doesn't exist; blocked walking paths are irrelevant to sight lines.

### Does it work without internet?
Fully offline. All solving happens on your device. Only crash diagnostics and ads use the network, and both are unrelated to your measurements.

### Are my measurements uploaded anywhere?
Never. History and notes stay in on-device storage, deletable item by item, gone with uninstall. The app collects no account, no location history, and no measurement data.
