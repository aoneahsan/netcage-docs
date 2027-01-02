---
title: Settings and your data
description: "NetCage settings for cage behaviour and appearance, exporting and importing your setup, reading the event log, hidden apps, and the settings that do not sync."
sidebar_position: 9
tags: [settings, backup, export, import, event-log, appearance]
---

Everything on this page lives under **Settings**, reached from the icon in the top bar of the app
list. The groups below match the group headings in the app.

## How do I set cage behaviour? {/* #how-do-i-set-cage-behaviour */}

| Setting | What it does |
| --- | --- |
| **Auto-start on boot** | Brings the cage back up after a restart. Pair it with Always-on VPN so caged apps never get a window of connectivity before you unlock — see [Install and setup](/install-and-setup). |
| **Show app count in notification** | Puts the number of caged apps in the ongoing VPN notification. The notification itself is required by Android and cannot be hidden. |
| **Default day pass duration** | The length the **Custom** day pass opens with: 5, 15, 30 or 60 minutes. |

## How do I choose the appearance? {/* #how-do-i-choose-the-appearance */}

**Theme** (System, Light, Dark), **Dynamic colour** (Android 12+ takes its accent from your
wallpaper), **AMOLED black** (a true-black dark theme, which saves power on OLED screens) and
**Haptics** (the small vibration when a cage toggles).

These preferences are part of the configuration. Export and import carry them, and optional account
backup can restore them on another phone.

**Language**, from version 1.7.0, picks one of the ten languages NetCage speaks: English, Simplified Chinese,
Hindi, Spanish, Arabic, French, Brazilian Portuguese, Russian, Japanese and Urdu. The globe at the top of
every screen opens the same list. Until you pick one, NetCage follows the phone. Earlier versions are in
English. The choice isn’t in an exported file. Signed in, it’s kept with your account instead.

## How do I manage my data? {/* #how-do-i-manage-my-data */}

### How do I export a configuration? {/* #how-do-i-export-a-configuration */}

Writes your whole setup to a single JSON file: every rule and its transports, your profiles and
their members, your schedules, your hidden apps, your pinned widgets and your preferences. You
choose where it goes with the system file picker, so it can land in Drive, on the device, or
anywhere else your phone can save to.

Nothing personal beyond your own configuration is in the file. It contains package names — which is
to say it contains the list of apps you have caged — so treat it the way you would treat that list.

### How do I import a configuration? {/* #how-do-i-import-a-configuration */}

Reads a file written by **Export configuration** and **replaces** your current setup with it. It is
not a merge: importing is how you move a setup to a new phone or roll back to a known-good one.

Two things are worth knowing:

- **It is validated first.** A file from a newer version of NetCage, or one that has been edited into
  an invalid shape, is rejected whole. A partial import never happens.
- **It is safe to interrupt.** If the app is killed mid-import, NetCage notices on the next launch
  and finishes the job before anything else reads your rules. You may briefly see a recovery screen
  while that happens; it resolves on its own.

### How do I clear every cage? {/* #how-do-i-clear-every-cage */}

Releases every app at once. It clears the **rules**, not your profiles or schedules — so a schedule
that cages something this evening still will. Use it when you want to start the list again from
nothing.

### How do I read the event log? {/* #how-do-i-read-the-event-log */}

A local, plain-language record of what the engine has done: caged, released, day pass granted,
schedule opened or closed, boot restore, app uninstalled, engine errors. It answers "why did that
app get internet back?" without guesswork.

The log is on the device only. It is never synced and never uploaded — not to an account, not to
crash reporting, not to anything. **Clear event log** empties it. From version 1.14.0 it asks first.

### How do I restore hidden apps or remove missing-app rules? {/* #how-do-i-restore-hidden-apps-or-remove-missing-app-rules */}

**Hidden apps** lists everything you have hidden from the main list, so you can bring one back. **Rules for
apps not on this device** lists rules that came with a backup or an imported setup, for apps this phone
doesn’t have. They’re kept rather than deleted because the same backup may serve another phone. Both are
covered in [Caging apps](/caging-apps).

### Blocked Cage Pack publishers {/* #blocked-cage-pack-publishers */}

**Blocked publishers** lists opaque publisher IDs stored on this phone. **Unblock** removes the local
choice. It does not restore a pack that its author removed or that moderation made unavailable.

## How do I choose advanced controls? {/* #how-do-i-choose-advanced-controls */}

The **root engine** has its own section, right below **Advanced**. It is opt-in and clearly labelled
experimental. It has never run on rooted hardware — see [Limitations](/limitations) for exactly what that means.

## How do I choose privacy controls? {/* #how-do-i-choose-privacy-controls */}

**Announcements** is the one privacy switch in Settings, and it starts off. Usage analytics and crash
reporting are on from the first launch, with no switch to turn them off.

The home screen says so once at first launch, before you reach Settings, in a notice titled
**NetCage counts how it’s used**. It names Google Analytics for Firebase, Amplitude, Microsoft Clarity and
Sentry, then explains the replay-safe screen boundary. **Okay** closes it.

Announcements gives OneSignal consent and opts this installation in only after you turn the switch on.
Turning it off opts out and revokes SDK consent. Read [Privacy](./privacy.md) for the exact data and
provider boundaries.

The firewall works signed out. Google sign-in owns the features that need a private record: cloud backup,
in-app support replies and Cage Pack publishing. Importing and reporting a Cage Pack remain available
signed out. **Delete account** removes cloud records only after every referenced custom icon is confirmed
deleted or already absent; a storage failure preserves the account and lets you retry.

## Where do I find the version and public links? {/* #where-do-i-find-the-version-and-public-links */}

Under **About**: the version, links to the website and this documentation, the privacy policy and terms, and
**More from Zaions**.
