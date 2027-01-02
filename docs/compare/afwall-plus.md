---
title: "Coming from AFWall+ to a no-root cage"
description: "AFWall+ needs root and leaves the VPN slot free. NetCage needs no root and takes the slot. When each trade makes sense, and how to move off iptables."
sidebar_label: "From AFWall+"
sidebar_position: 4
tags: [comparison]
last_update:
  date: 2027-01-02
---

AFWall+ is the right tool on a rooted phone: iptables rules, profiles and Tasker hooks, without taking Android’s VPN slot; NetCage is for a phone that isn’t rooted. Its supported engine uses the VPN slot and asks for nothing more.

## What do you give up by leaving iptables? {/* #what-do-you-give-up-by-leaving-iptables */}

The free VPN slot. AFWall+ writes iptables rules on a rooted phone and leaves that slot alone; NetCage’s supported engine takes it and needs no root. With NetCage up you can’t run any other VPN, and AFWall+ never asked you to make that choice.

NetCage does carry a root engine, but it’s opt-in, experimental and has never run on rooted hardware. Don’t plan a move around it.

## Is your phone still rooted? {/* #is-your-phone-still-rooted */}

That decides most of it.

- **Rooted, and you use a VPN:** stay with AFWall+. It works below the VPN slot, so your VPN keeps running. With NetCage
  you’d have to pick one or the other.
- **Rooted, with rules for roaming, LAN or VPN traffic:** stay too. NetCage knows two networks, Wi-Fi and mobile data.
- **No longer rooted,** because the phone is new or an update took root away: AFWall+ can’t run there. NetCage can, on
  Android 8.0 or newer.

## How do I move from iptables to the VPN slot? {/* #how-do-i-move-from-iptables-to-the-vpn-slot */}

1. Turn the firewall off inside AFWall+ while the phone still has root. Two sets of rules on one app make it hard to
   tell which one refused a connection.
2. Disconnect your VPN, if you use one, and decide whether you can live without it. NetCage needs that slot.
3. Cage the apps, then rebuild each AFWall+ profile as a [NetCage profile](../profiles.md#how-do-i-create-a-profile).
4. Where a Tasker task switched AFWall+ profiles, use a [schedule](../schedules-and-day-passes.md#how-do-i-create-a-repeating-schedule).
   Schedules go by day and time only. NetCage has no Tasker hook.

## Where do your AFWall+ habits land? {/* #where-do-your-afwall-habits-land */}

Your rules stay in AFWall+, since NetCage has no importer for them. These pages show what you’d set up in their place:

- [Why can only one VPN run?](../limitations.md#why-can-only-one-vpn-run): the trade you’d be making for not needing root.
- [How it works](../how-it-works.md): what replaces iptables here.
- [Schedules and day passes](../schedules-and-day-passes.md): the nearest thing NetCage has to AFWall+ profiles and Tasker hooks.

## What does each one state? {/* #what-does-each-one-state */}

AFWall+’s answers come from its F-Droid and Google Play pages, read on 2 January 2027; NetCage’s come from its code. The root row is the one to read first.

| Feature | AFWall+ | NetCage |
|---|---|---|
| Blocks one chosen app’s internet | Yes ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | Yes |
| Keeps blocking while the app is in the background | Not stated on the pages we checked | Yes |
| Needs no root | No ([f-droid.org](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)) | Yes |
| Open source | Yes ([f-droid.org](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)) | No |
| Shows ads | No ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | Partly. Promotions for the developer’s own apps only, no ad network |
| In-app purchases | No ([play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)) | No |

## What does AFWall+ cost? {/* #what-does-afwall-cost */}

| Plan | Price | As stated | Source | Checked |
|---|---|---|---|---|
| App | Free | Free install on Google Play with no ads or in-app purchase label | [play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall) | 2 January 2027 |
| AFWall+ (Donate) | US$9.99 once | The paid edition on Google Play in the United States. The GitHub README links it as the unlocker key; importing AFWall+ preferences and log statistics are its extras | [play.google.com](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall.donate) | 2 January 2027 |

On NetCage’s side there is no unlocker. Every firewall feature is in the free app, and [Plus and Family](../plans-and-family.md) are for the online account.

## Where can I check this? {/* #where-can-i-check-this */}

- [AFWall+’s own page](https://github.com/ukanth/afwall)
- [AFWall+ on F-Droid](https://f-droid.org/en/packages/dev.ukanth.ufirewall/)
- [AFWall+ on Google Play](https://play.google.com/store/apps/details?id=dev.ukanth.ufirewall)
- [The comparison on the NetCage website](https://netcage.aoneahsan.com/compare/afwall-plus)
- [All comparisons](./index.md)
