---
title: "Coming from NetGuard"
description: "NetGuard filters by address and keeps a traffic log; NetCage only switches a whole app off. Who should stay, and how to carry your rules over by hand."
sidebar_label: "From NetGuard"
sidebar_position: 2
tags: [comparison]
last_update:
  date: 2026-12-20
---

NetGuard is the one to keep if you want an open-source firewall you can get today, from Google Play or F-Droid, with optional per-address filtering and traffic logs. NetCage is narrower: one switch per app and nothing to tune. A caged app is refused on this phone, in the foreground and the background, and the rest of your phone stays online.

## Where does NetGuard go further? {/* #where-does-netguard-go-further */}

Inside an app. Both decide internet access app by app without root, but NetGuard’s paid features add filtering by address, and it can keep traffic logs. NetCage has no address rules and keeps no traffic log: a caged app is refused outright and an uncaged app isn’t touched.

Android gives its VPN slot to one app at a time. If NetGuard has it on your phone, NetCage can’t run beside it.

## Who should stay with NetGuard? {/* #who-should-stay-with-netguard */}

- **You allow an app to reach some addresses and not others.** That rule has no equivalent here. In NetCage the app is
  online or it’s caged.
- **You read the traffic log.** NetCage’s [event log](../settings-and-data.md#how-do-i-read-the-event-log) records
  what the cage did, such as a schedule opening, and never what an app tried to reach.
- **You want to read the source, or update from a store.** NetGuard is on F-Droid and Google Play. NetCage is closed
  source and comes as an APK from its own website.

Change over if your NetGuard setup is a list of blocked apps and nothing more. Then the things NetCage adds,
such as [profiles](../profiles.md) and [schedules](../schedules-and-day-passes.md), are the reason to bother.

## How do I carry my NetGuard rules over? {/* #how-do-i-carry-my-netguard-rules-over */}

1. In NetGuard, note which apps you blocked on Wi-Fi only and which on mobile only. You’ll set those again by hand.
2. [Install NetCage](../install-and-setup.md#how-do-i-install-netcage) and accept Android’s VPN request. Android
   gives the slot to NetCage, and NetGuard stops filtering at that moment.
3. Cage the same apps. A new cage blocks both networks, so open the ones from your note and change
   [Block on](../caging-apps.md#how-do-i-change-one-apps-rule).
4. NetGuard can let an app through while the screen is on. NetCage has no such exception. A
   [day pass](../schedules-and-day-passes.md#how-do-i-grant-a-day-pass) of a few minutes is the nearest thing.

## Which pages here map to NetGuard? {/* #which-pages-here-map-to-netguard */}

NetCage imports none of NetGuard’s settings, so you pick your apps again. These three pages cover what changes:

- [How it works](../how-it-works.md): the sinkhole tunnel, the part closest to what you already know from NetGuard.
- [Caging apps](../caging-apps.md): the list and the switch, with Wi-Fi and mobile rules beside it as NetGuard has.
- [Limitations](../limitations.md): what you give up with no address rules.

## What does each one state? {/* #what-does-each-one-state */}

NetGuard’s column was read from its own site, F-Droid and Google Play on 20 December 2026. NetCage’s comes from its code.

| Feature | NetGuard | NetCage |
|---|---|---|
| Blocks one chosen app’s internet | Yes ([netguard.me](https://netguard.me/)) | Yes |
| Keeps blocking while the app is in the background | Yes ([netguard.me](https://netguard.me/)) | Yes |
| Needs no root | Yes ([netguard.me](https://netguard.me/)) | Yes |
| Open source | Yes ([f-droid.org](https://f-droid.org/en/packages/eu.faircode.netguard/)) | No |
| Shows ads | No ([netguard.me](https://netguard.me/)) | Partly. Promotions for the developer’s own apps only, no ad network |
| In-app purchases | Yes ([play.google.com](https://play.google.com/store/apps/details?id=eu.faircode.netguard)) | No |

## What does NetGuard cost? {/* #what-does-netguard-cost */}

| Plan | Price | As stated | Source | Checked |
|---|---|---|---|---|
| App | Free | Free install on Google Play; the current accessible listing marks in-app purchases but does not expose item prices | [play.google.com](https://play.google.com/store/apps/details?id=eu.faircode.netguard) | 20 December 2026 |
| Pro features outside Google Play | €0.10 once | A one-time donation of EUR 0.10 or more unlocks the pro features once; EUR 7 or more unlocks them on every device you own | [netguard.me](https://netguard.me/) | 20 December 2026 |

The NetCage firewall is free too. Its [paid plans](../plans-and-family.md#what-do-plus-and-family-add) are for backup history and other online room.

## Where can I check this? {/* #where-can-i-check-this */}

- [NetGuard’s own page](https://netguard.me/)
- [NetGuard on F-Droid](https://f-droid.org/en/packages/eu.faircode.netguard/)
- [NetGuard on Google Play](https://play.google.com/store/apps/details?id=eu.faircode.netguard)
- [The comparison on the NetCage website](https://netcage.aoneahsan.com/compare/netguard)
- [All comparisons](./index.md)
