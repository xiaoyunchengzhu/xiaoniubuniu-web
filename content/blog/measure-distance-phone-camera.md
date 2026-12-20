---
title: "How to Measure the Distance Between Two Points Using Only Your Phone Camera"
date: "2026-12-13"
category: "toolbox"
image: "/images/products/ar-3d-distance-meter/measure-aim.jpg"
tags: ["distance measurement", "AR", "Android", "how-to", "ARCore"]
description: "A practical method for measuring real distance between two points with a phone camera — triangulating sight lines from different positions — with the geometry rules that make the number trustworthy."
---

You can get a trustworthy point-to-point distance from nothing but a phone camera and a few steps sideways — for most rooms, close enough to hang a shelf or order a rug. Here's the method itself, then the exact workflow in [AR 3D Distance Meter](/products/ar-3d-distance-meter), and where the approach honestly fails.

## Quick Answers

### Can a phone camera measure real distance?
Yes — not from one photo (depth is lost), but from *several photos of the same point taken from different positions*. Each sighting defines a 3D line; where the lines cross is the point's real location. Two located points give a straight-line distance in true 3D, including up/down.

### Do I need LiDAR for this?
No. The math uses your camera positions (tracked by ARCore's visual-inertial odometry), not a depth sensor. Any ARCore-compatible Android phone on Android 8.0+ works; LiDAR phones use exactly the same method here.

### How accurate is it?
Room scale: typically millimetres to one centimetre when your sighting positions are well spread. Accuracy depends on geometry, not the sensor — which is why a good tool shows a ± confidence on every reading instead of a bare number.

## The Geometry, in One Paragraph

Imagine pinning a string to the target and holding the other end at your eye — that's one sight line. Your phone knows where it stood and where it looked for every shot, so each tap plants a string in 3D space. One string contains infinite points; two strings from *different angles* pin one. The wider the angle between your positions as seen from the target, the sharper the crossing — and the smaller your error bar. This is the same principle surveyors have used for centuries; the phone just draws the strings.

![Sighting a target — the helper line is the ray you already captured](/images/products/ar-3d-distance-meter/measure-aim.jpg)

## The Workflow, Step by Step

1. **Stand back enough to see the target clearly.** Point your camera at the first endpoint, align the reticle, and tap to capture.
2. **Move — then capture again.** Two or three steps sideways, or crouch/stand, or approach from another side of the room. Each new position adds a ray. The on-screen helper lines show previous rays reprojected into your view: watch the solved dot converge onto the real target as you add angles.
3. **Watch the quality readout.** The app reports the fit residual and crossing angle live. Flat angles (10°) or repeated positions add nearly nothing — a near-right angle crossing is what you want, and the app will prompt you to move if the geometry is weak.
4. **Confirm the point, then chain.** Lock the first endpoint and repeat on the second — you can chain up to 10 points in one run and get every segment plus the total path (room perimeters, fence lines, furniture from corner to corner).
5. **Keep the record.** Each reading stores with its ± confidence and a note field; everything stays on-device, deletable line by line.

Watch the crossing happen rather than hoping it did:

![Three sight rays from different positions converging on one solved point](/images/products/ar-3d-distance-meter/measure-rays.jpg)

And the payoff — a real reading from a real room, both endpoints floating off the floor:

![Finished measurement: a 303 mm vertical span on a wall-mounted screen, total shown with undo](/images/products/ar-3d-distance-meter/measure-speaker.jpg)

Two habits that separate good numbers from garbage: *spread your positions around the target, not along one line toward it*, and *don't shoot a target closer than about arm's length from where ARCore first locked on* — near points are fine, but the crossing angle collapses when you can only stand in one spot.

## What This Beats a Tape Measure At

- **The path is blocked.** Sofa in the middle, planters on the floor — sight lines go straight through.
- **The endpoints are awkward.** Ceiling hooks, pipe centers, the far corner of a shelf — no flat surface, no second hand holding the tape end.
- **The distance isn't on the floor.** Diagonal room corners at different heights are pure 3D; a ground-plane "AR ruler" literally can't represent them.

## Where It Honestly Loses

Long distances are hard: your walking range (the baseline) is a few metres, so at 30 m the crossing angles go skinny and error grows fast — a laser rangefinder wins outdoors. Fast, coarse jobs on clear flat floors ("is this desk 1.2 m wide?") — a tape is faster. And the far point must be *visible from at least two positions*; truly around-the-corner distances that no sight line reaches are out of physics, not out of the app.

For the full accuracy-vs-tool breakdown see [Phone AR vs Tape vs Laser: Which Measurement to Use When](/blog/phone-ar-vs-tape-vs-laser).

---

*Method implemented in [AR 3D Distance Meter](/products/ar-3d-distance-meter) — free on [Google Play](https://play.google.com/store/apps/details?id=com.xiaoniubuniu.thirddpointmeature&referrer=utm_source%3Dxiaoniubuniu%26utm_medium%3Dreferral%26utm_campaign%3Dblog_article) or via the [direct APK](/downloads/AR3DDistanceMeter_1.2.0.apk) (v1.2.0, same signed release build), works offline, no account.*
