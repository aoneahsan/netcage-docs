---
title: "Coming from TrackerControl"
description: "TrackerControl blocks trackers inside an app that stays online. NetCage takes the whole app offline. Why it’s a choice for the phone, not app by app."
sidebar_label: "From TrackerControl"
sidebar_position: 6
tags: [comparison]
last_update:
  date: 2026-12-20
---

TrackerControl is for watching which companies an app talks to and blocking the trackers while the app stays online. NetCage is for taking the whole app offline instead. It doesn’t filter inside an app you leave online.

## What would you stop seeing? {/* #what-would-you-stop-seeing */}

Everything TrackerControl shows you. It looks inside an app’s traffic to name the companies it contacts; NetCage doesn’t resolve a hostname or keep a record of what an app tried to reach. An app is either caged and offline, or left alone.

TrackerControl runs as a local VPN too, so the two would compete for Android’s single VPN slot.

## Do you still want to use the app online? {/* #do-you-still-want-to-use-the-app-online */}

Ask that about each app on your TrackerControl list.

- **Yes, but without the trackers.** TrackerControl is made for this, and caging would break the app. A shopping app
  with no internet shows you nothing.
- **No, it never needed the internet.** Cage it. There’s no list of companies to review and nothing to keep current.

You can’t mix the two approaches. Both apps need the one VPN slot, so whichever you pick answers for the whole phone.
If most of your list is a “yes”, stay where you are.

## How do I change over without losing track? {/* #how-do-i-change-over-without-losing-track */}

1. Look through TrackerControl one last time and note the apps whose contacts worried you. NetCage will never show you
   that list.
2. Install NetCage and let it take the VPN slot. Tracker blocking ends for every app on the phone.
3. Cage the apps you noted. For one you need online now and then, such as a travel app, use a
   [day pass](../schedules-and-day-passes.md#how-do-i-grant-a-day-pass) and let it re-cage itself.
4. Expect old content to stay visible. A caged app can still show
   [what it downloaded earlier](../limitations.md#why-does-cached-content-remain).

## Which pages explain the difference? {/* #which-pages-explain-the-difference */}

There’s no tracker list to bring over; NetCage imports nothing from TrackerControl, and you’d pick whole apps again. Read these in order:

- [How it works](../how-it-works.md): what the tunnel reads, which is much less than you may be used to.
- [Caging apps](../caging-apps.md): choosing an app and closing its gate.
- [Limitations](../limitations.md): why a caged app can still show content it fetched earlier.

## What does each one state? {/* #what-does-each-one-state */}

TrackerControl’s side was read on its website, F-Droid and Google Play on 20 December 2026. Its pages describe blocking trackers and never a switch for a whole app, which is why two rows say so.

| Feature | TrackerControl | NetCage |
|---|---|---|
| Blocks one chosen app’s internet | Not stated on the pages we checked | Yes |
| Keeps blocking while the app is in the background | Not stated on the pages we checked | Yes |
| Needs no root | Yes ([trackercontrol.org](https://trackercontrol.org/)) | Yes |
| Open source | Yes ([f-droid.org](https://f-droid.org/en/packages/net.kollnig.missioncontrol.fdroid/)) | No |
| Shows ads | No ([play.google.com](https://play.google.com/store/apps/details?id=net.kollnig.missioncontrol.play)) | Partly. Promotions for the developer’s own apps only, no ad network |
| In-app purchases | No ([play.google.com](https://play.google.com/store/apps/details?id=net.kollnig.missioncontrol.play)) | No |

## What does TrackerControl cost? {/* #what-does-trackercontrol-cost */}

| Plan | Price | As stated | Source | Checked |
|---|---|---|---|---|
| App | Free | F-Droid says it will always be free and open source; the Google Play edition is TrackerControl Slim, free install with no ads or in-app purchase label | [f-droid.org](https://f-droid.org/en/packages/net.kollnig.missioncontrol.fdroid/) | 20 December 2026 |

NetCage’s firewall costs nothing either. It isn’t open source, and it shows promotions for its developer’s own apps.

## Where can I check this? {/* #where-can-i-check-this */}

- [TrackerControl’s own page](https://trackercontrol.org/)
- [TrackerControl on F-Droid](https://f-droid.org/en/packages/net.kollnig.missioncontrol.fdroid/)
- [TrackerControl on Google Play](https://play.google.com/store/apps/details?id=net.kollnig.missioncontrol.play)
- [The comparison on the NetCage website](https://netcage.aoneahsan.com/compare/trackercontrol)
- [All comparisons](./index.md)
