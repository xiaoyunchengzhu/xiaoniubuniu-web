---
title: "Launching AR 3D Distance Meter: Measuring the Room with Sight Lines"
date: "2026-11-30"
category: "build-in-public"
image: "/images/products/ar-3d-distance-meter/measure-rays.jpg"
tags: ["Android", "AR", "launch", "ARCore", "indie dev", "build in public"]
description: "How and why I built an Android app that measures real 3D distances by triangulating your camera sight lines — no tape, no LiDAR — and the product decisions behind launching it."
---

The fifth product from this workshop is live on Google Play: [AR 3D Distance Meter](/products/ar-3d-distance-meter) — an Android app that measures the real distance between two points in a room by photographing each point from a few positions. No tape measure, no laser gadget, no LiDAR requirement. Here's the story of why I built it and the decisions that shaped it.

## The Problem It Started From

Every "AR measure" app I tried did the same thing: it stamped a flat virtual floor onto the world and let you draw on it. Fine for "how wide is this wall" — useless for the cases that actually made me reach for a phone in the first place. How high is that ceiling fan hook? What's the straight-line distance from my desk to the corner across the cluttered living room? A ground plane can't answer those because the answer isn't on the ground.

The geometric truth is simple: **a photo loses depth, but your phone knows where it was standing when you took it.** Aim at one point from two or more different spots and each sighting is a 3D ray; the point where the rays cross is the answer. Least squares does the rest. A tape needs a clear walking path; a sight line just needs eyes on the target.

![Helper lines show captured rays crossing — the solved point converges on the target](/images/products/ar-3d-distance-meter/measure-rays.jpg)

And when the app says "mm-to-cm, depending on your geometry," I want receipts in the product too — so the standard dev test is solving a dimension, then verifying it against the tape itself:

![A solved dimension checked against the tape measure — the honesty test every reading should pass](/images/products/ar-3d-distance-meter/verify-laptop-tape.jpg)

## Decision 1: Show the Error Bar, Not Just the Number

The feature I'm most pleased with isn't the math — it's the honesty. Every reading ships with a ± confidence and a quality grade, computed from how well your rays actually crossed (fit residual) and how well-spread your positions were. If you shot the same target from three spots two steps apart, the app tells you that geometry adds nothing and asks you to move, instead of confidently printing garbage.

Most measuring apps hide this because admitting uncertainty feels like admitting failure. I'd rather you learn to trust the number the honest way: room-scale measurements typically land between millimetres and a centimetre, and the app tells you *this time* which one you got.

## Decision 2: On-Device Again, Offline by Default

Same architecture as everything else I ship: ARCore's tracking stays in RAM, frames are discarded after solving, and your measurement history lives on the phone with notes. No account, no cloud, nothing to sync. Works in a dead-zone basement — the one place you might be measuring for a reason. The network is used by exactly two things: crash diagnostics and banner ads.

## Decision 3: Free + One-Time Unlock, No Feature Gates

Ad-supported free tier gets everything: chained measurement up to 10 points, confidence estimates, history, mm/cm/inch, three languages (EN / 中文 / 日本語). A single one-time purchase removes the ads forever. No subscriptions, no "Pro unlocks accuracy" nonsense — the math works identically for everyone. Same deal as [BrowserDrop](/products/browserdrop) and [PixTally](/products/pixtally), because I think that's the only honest shape for utility apps.

## Where This Fits in the Catalog

This workshop now ships four Android utilities and a macOS tool, each aimed at a small everyday friction: [moving files without a cable](/products/browserdrop), [grabbing media a page won't hand over](/products/webmedia-video-downloader), [batch-processing photos offline](/products/pixtally), and now [measuring what a tape can't reach](/products/ar-3d-distance-meter). The throughline is local-first software with visible receipts — I keep documenting the engineering calls in public, including when I think the honest answer is "this is where my tool's limits are."

Want the practical version of this post — workflows, geometry tips, and what to do when the app says your angles are bad? That's a separate write-up: [How to Measure Distance Between Two Points with Your Phone Camera](/blog/measure-distance-phone-camera).

---

*Get it on [Google Play](https://play.google.com/store/apps/details?id=com.xiaoniubuniu.thirddpointmeature&referrer=utm_source%3Dxiaoniubuniu%26utm_medium%3Dreferral%26utm_campaign%3Dblog_article) or grab the [direct APK](/downloads/AR3DDistanceMeter_1.2.0.apk) (v1.2.0, same signed release build) — free, Android 8.0+ on any ARCore-compatible device.*
