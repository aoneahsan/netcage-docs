---
title: "Coming from InviZible Pro"
description: "InviZible Pro routes traffic through Tor, DNSCrypt and I2P. NetCage routes nothing. Read this before you switch: your Tor traffic will go direct."
sidebar_label: "From InviZible Pro"
sidebar_position: 5
tags: [comparison]
last_update:
  date: 2026-12-20
---

If you want Tor, encrypted DNS and I2P routing, with a firewall as one part of the package, InviZible Pro is built for that. NetCage is for not routing your traffic anywhere: caged connections end on this phone, and everything else takes its normal path.

## Does NetCage do any of InviZible Pro’s routing? {/* #does-netcage-do-any-of-invizible-pros-routing */}

None of it. InviZible Pro sends traffic through Tor, DNSCrypt and I2P; NetCage routes nothing anywhere. A caged app’s connection ends on the phone and every other app goes out as usual, so NetCage gives you no anonymity and no encrypted DNS.

And if InviZible Pro is using Android’s VPN slot, NetCage can’t take it too; Android allows one VPN at a time.

## Who needs InviZible Pro and not NetCage? {/* #who-needs-invizible-pro-and-not-netcage */}

Anyone who uses it to hide where they connect from. NetCage can’t stand in for Tor, DNSCrypt or I2P, and nothing in
these docs should be read as a privacy network.

NetCage suits the opposite wish: an app that shouldn’t connect at all. A game that only needs to run offline, or a
keyboard that has no reason to reach the internet, doesn’t need a route through Tor. It needs no route.

## What changes the moment I switch? {/* #what-changes-the-moment-i-switch */}

Read this before you tap anything. If InviZible Pro runs as Android’s VPN on your phone, letting NetCage take that slot
ends it. Every app you leave uncaged then connects directly, over your ordinary connection, including any that went
through Tor a minute earlier.

1. Close the apps you only ever use over Tor.
2. Grant NetCage the VPN slot and cage whatever should stay offline.
3. Cage the Tor-only apps as well, until you’ve decided what to do with them. Caged is safer than direct.

InviZible Pro can also work through root instead of the VPN slot. We haven’t tested NetCage beside it in that mode, so
we can’t tell you they get along.

## What should an InviZible Pro user read here? {/* #what-should-an-invizible-pro-user-read-here */}

Nothing transfers from InviZible Pro, so you’d choose your apps again. Read these with the routing question in mind:

- [How it works](../how-it-works.md): why no traffic leaves through NetCage.
- [Caging apps](../caging-apps.md): the switch and how to find an app quickly.
- [Limitations](../limitations.md): what NetCage won’t do for your other apps’ traffic.

## What does each one state? {/* #what-does-each-one-state */}

Read on 20 December 2026: F-Droid and Google Play for InviZible Pro, the app’s own code for NetCage. The table covers the firewall alone; routing has no row because NetCage has none.

| Feature | InviZible Pro | NetCage |
|---|---|---|
| Blocks one chosen app’s internet | Yes ([f-droid.org](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)) | Yes |
| Keeps blocking while the app is in the background | Not stated on the pages we checked | Yes |
| Needs no root | Yes ([f-droid.org](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)) | Yes |
| Open source | Yes ([f-droid.org](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)) | No |
| Shows ads | No ([play.google.com](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp)) | Partly. Promotions for the developer’s own apps only, no ad network |
| In-app purchases | Yes ([play.google.com](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp)) | No |

## What does InviZible Pro cost? {/* #what-does-invizible-pro-cost */}

| Plan | Price | As stated | Source | Checked |
|---|---|---|---|---|
| App | Free | Free install on Google Play; the current accessible listing marks in-app purchases but does not expose item prices | [play.google.com](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp) | 20 December 2026 |

NetCage sells no routing and no premium firewall; [what its plans add](../plans-and-family.md#what-do-plus-and-family-add) is room for backups, icons and shared packs.

## Where can I check this? {/* #where-can-i-check-this */}

- [InviZible Pro’s own page](https://invizible.net/en/)
- [InviZible Pro on F-Droid](https://f-droid.org/en/packages/pan.alexander.tordnscrypt.stable/)
- [InviZible Pro on Google Play](https://play.google.com/store/apps/details?id=pan.alexander.tordnscrypt.gp)
- [The comparison on the NetCage website](https://netcage.aoneahsan.com/compare/invizible-pro)
- [All comparisons](./index.md)
