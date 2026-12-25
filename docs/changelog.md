---
title: "NetCage changelog, release by release"
sidebar_label: Changelog
description: "What changed in each release of the NetCage Android app, latest first, from the first public release to the current version, with dates from 1.4.0 on."
sidebar_position: 13
tags: [changelog, releases]
---

Latest first. Version 1.14.0, versionCode 14, is the current release, available as a signed APK from the [NetCage website](https://netcage.aoneahsan.com/download). It uses the same signing certificate as 1.13.0. The 1.0.0/code 1 and 1.2.0/code 2 store candidates were built and superseded before
upload, so both codes are spent. Earlier sideloaded builds remain recorded under the numbers they used at
the time.

## 1.14.0 — @@DATE_1_14_0@@ {/* #1140--@@DATE_1_14_0@@ */}

- Copy your SMS to your NetCage account and read them on the website, codes included. You need NetCage Messages, a separate app.
- Each message is locked on your phone first. Only you can open it.
- Guide: [Messages](./messages.md).

## 1.13.0 — @@DATE_1_13_0@@ {/* #1130--@@DATE_1_13_0@@ */}

- Keep the screen on for an hour, for four, while it charges, or until you turn it off.
- Add the “Keep screen on” tile to your quick settings.
- Guide: [Keep the screen on](./keep-the-screen-on.md).

## 1.12.0 — @@DATE_1_12_0@@ {/* #1120--@@DATE_1_12_0@@ */}

- Stop new apps from being installed until you turn it off with your PIN.
- See fewer ads in apps and on websites, through AdGuard DNS.
- Seeing fewer ads needs Android 9 or newer.
- Guide: [Fewer ads, no new apps](./fewer-ads-and-no-new-apps.md).

## 1.11.0 — @@DATE_1_11_0@@ {/* #1110--@@DATE_1_11_0@@ */}

- Switch off or remove apps your phone came with. NetCage only touches the ones we’ve checked.
- Bring any of them back later from the same page.
- Needs Android 12 or newer.
- Guide: [Preinstalled apps](./preinstalled-apps.md).

## 1.10.0 — @@DATE_1_10_0@@ {/* #1100--@@DATE_1_10_0@@ */}

- Lock any app with a PIN or your fingerprint.
- Hide an app from your home screen, app list and search, and bring it back whenever you like.
- Hiding needs Android 12 or newer.
- Guide: [App lock and hidden apps](./app-lock-and-hidden-apps.md).

## 1.9.0 — @@DATE_1_9_0@@ {/* #190--@@DATE_1_9_0@@ */}

- Block spam calls: a number, everything that starts the same way, or whole countries. Saved contacts always ring.
- Report a spam number, and it can be blocked for everyone once enough people agree.
- Needs Android 10 or newer.
- Guide: [Spam calls](./spam-calls.md).

## 1.8.0 — @@DATE@@ {/* #180--@@DATE@@ */}

- Cages come back by themselves after a restart and after a day pass. In 1.7.0 the cage could stay off until you turned it on again.
- Your caged apps stay listed as caged when you turn the main switch off, so you can see that nothing was lost.
- Clear all cages and Clear event log ask before they do it, and say when it’s done.
- Opening the same link to an app’s page twice works. In 1.7.0 the second one kept loading.

## 1.7.0 — 2026-12-24 {/* #170--2026-12-24 */}

- NetCage now speaks ten languages. Choose yours in Settings.
- Pages can show you around now: tap the route icon at the top of the app list, an app’s page, Profiles, Schedules, Settings or Help.
- A link to an app’s page opens every time, even for a system app you’ve hidden from the list.
- Backup now starts for an account that has never had one, and dates in your account read correctly on older Android versions.
- Leaving a Family plan asks you first.

## 1.6.0 — 2026-12-07 {/* #160--2026-12-07 */}

- Choose Uncaged to see apps with no active cage, including apps released by a day pass.
- Turn on caged-app reminders in Settings if you want a named notification when you open an app you caged.
- Setup now remembers your permission choices and shows where to change them in Android settings.

## 1.5.0 — 2026-11-23 {/* #150--2026-11-23 */}

Turn on [two-step sign-in](./two-step-sign-in.md) under Settings › Account › Security: an authenticator code after
Google sign-in, plus recovery codes that each work once. Settings › About › Get NetCage lists this app, the website
and the documentation. Wording fixes now arrive as signed files when you open NetCage and apply from the next
start; new features and permissions still need a new APK.

## 1.4.0 — 2026-11-17 {/* #140 */}

Account now shows your plan, your backup versions (restore any of them) and the Cage Packs you published (delete
any of them). Family invitations go out from Settings › Account › Family. Ask NetCage answers from the
documentation on the Help screen. NetCage tells you when a new version is required, and Update opens the signed APK download on the NetCage website. The launcher icon now draws the cage bars.

## 1.3.0 {/* #130 */}

**A superseded release candidate.** It includes the firewall, profiles, schedules, day passes, backup, in-app
support and Cage Packs. Before submission, Cage Packs gained versioned publishing terms, report, block,
unblock, immediate quarantine and publisher-suspension controls. Importing still creates an inactive,
editable profile.

- Close an enabled, installed app’s internet route on Wi-Fi and mobile
- Use profiles, schedules, day passes and a global pause
- Restore your setup on another phone with optional account backup
- Publish or import editable Cage Packs; imports stay inactive
- Contact support in the app and read the reply there

The release removes the redundant `specialUse` foreground-service type and keeps `systemExempted`,
Android’s documented type for the configured VPN service. Usage analytics and crash reporting are on from
the first launch, with no switch to turn them off, and NetCage says so once. Announcements start off.
Clarity records only approved replay-safe screens; Settings, app lists, app details, support and Cage Pack
moderation remain excluded.

In more detail:

- The app list is the first screen. Setup is a dismissible **Finish setup** card at the top of that
  list, and a disclosure sheet explains what the tunnel does — and does not do — before Android’s
  own VPN consent dialog appears.
- Category detection with filter chips, and one-tap cage or release for everything currently shown,
  with undo.
- Real app icons, generic category glyphs as the fallback, and a custom icon per app. Archived and
  disabled apps no longer clutter the list, and any app can be hidden outright.
- Optional Google sign-in with cross-device sync of rules, profiles, schedules, preferences, hidden
  apps and custom icons — which also means a broken or replaced phone gets its whole setup back by
  signing in once.
- **In-app support.** Write in from inside the app and read the answer there. A message carries the
  app version, Android version and device model so a report is actionable — never the names of
  caged apps. An optional phone number can be attached from Google’s own picker; NetCage holds no
  phone permission of any kind.
- **Cage Packs.** Publish a profile as a link; anyone opening it adds the same set in one tap.
  Publishing needs an account, importing does not. Nothing is applied on arrival: the link opens a
  preview, and the import creates an inert profile rather than an active cage.
- Sync failures name their own cause. A refusal says it is a refusal and that retrying will not
  help, and a failure can be copied as a diagnostics block.
- A promotion for another app by the same developer on the list and detail screens. It is bundled
  in the app, so it makes no network request and reads no advertising identifier.
- Usage analytics and crash reporting on from the first launch, with no switch; announcements off by
  default, behind their own switch in **Settings › Privacy**.

The root engine remains opt-in and labelled experimental. It has never run on rooted hardware.

## 1.2.0 {/* #120 */}

Built and signed, then superseded before upload. Its account backup, in-app support and first Cage Pack
implementation ship in 1.3.0 with the moderation controls required for public release.

## 1.0.0 {/* #100 */}

Built and signed for the store, then superseded before it was ever uploaded — never published.
Everything it contained ships in 1.3.0, so no device ever ran a public 1.0.0.

## Pre-Play builds — sideloaded only, never published {/* #pre-play-builds--sideloaded-only-never-published */}

These ran on the developer’s own device before the version reset and reused the numbers 1.0.0,
1.2.0 and 2.0.0. They are not store releases.

### "2.0.0" (sideloaded) {/* #200-sideloaded */}

The build that became the foundation of the later store candidates: sign-in and sync, category filters
with one-tap bulk caging, real app icons, the cleaner list and in-app updates.

### "1.2.0" (sideloaded) {/* #120-sideloaded */}

Offline-only; held no `INTERNET` permission and made no network call of any kind.

- Schedule evaluation moved to instants, so daylight-saving gaps and repeated hours resolve
  correctly.
- Direct Boot restores the cage from a device-protected snapshot carrying the engine mode.
- Timed grants now expire while the phone is still locked.
- The root engine became transactional.
- Import validation became version-specific, behind a reclosable consistency gate.

### "1.0.0" (sideloaded) {/* #100-sideloaded */}

The first working build: per-app caging over the sinkhole `VpnService`, profiles, schedules, day
passes, the Quick Settings tile and home-screen widgets.
