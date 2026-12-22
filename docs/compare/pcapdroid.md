---
title: "Coming from PCAPdroid"
description: "PCAPdroid captures and decrypts app traffic. NetCage records nothing and only refuses. How to investigate with one, then block with the other."
sidebar_label: "From PCAPdroid"
sidebar_position: 11
tags: [comparison]
last_update:
  date: 2026-12-20
---

PCAPdroid is the tool for seeing packets: captures, TLS decryption and PCAP exports, with app blocking as a paid extra on top. NetCage is for people who don’t want to inspect anything. It reads only the header it needs to send a refusal and never records your traffic.

## What does NetCage look at, compared with PCAPdroid? {/* #what-does-netcage-look-at-compared-with-pcapdroid */}

Almost nothing. It reads only the header fields it needs to address a refusal, in memory, and has no capture, no log and no export of traffic. If you open PCAPdroid to understand what an app is doing, NetCage won’t tell you.

There’s one VPN slot on Android. With PCAPdroid in it, NetCage stays off.

## Are you investigating or finished? {/* #are-you-investigating-or-finished */}

PCAPdroid answers “what is this app sending, and where?”. It captures packets, decrypts TLS and exports PCAP files, and
its paid firewall can block by app, domain or IP address. Developers, testers and the curious should stay with it.

NetCage answers nothing. It’s for after the investigation, when you’ve seen enough and want the app cut off without
another tool to look after.

## Can I use both, one after the other? {/* #can-i-use-both-one-after-the-other */}

Yes, and that’s the sensible way round. Both simulate a VPN, so they take turns.

1. Capture in PCAPdroid until you know which app is the problem. Export the file if you’ll need it later.
2. Stop the capture, then start the cage in NetCage and
   [switch that app off](../caging-apps.md#how-do-i-cage-one-app).
3. When you want to capture again, expect your cages to lapse. Starting PCAPdroid takes the slot,
   [NetCage stops and says so](../limitations.md#why-can-only-one-vpn-run), and caged apps are online until you go back.

That third step also spoils one experiment: you can’t watch a caged app being refused from PCAPdroid on the same phone.
NetCage’s [explanation of the tunnel](../how-it-works.md#how-does-the-local-tunnel-refuse-a-connection) says what the
app receives instead: a TCP reset or an ICMP port-unreachable reply.

## Which pages matter to a PCAPdroid user? {/* #which-pages-matter-to-a-pcapdroid-user */}

No capture settings carry over; NetCage imports nothing from PCAPdroid. You’ll want the precise answers first:

- [How it works](../how-it-works.md): exactly which header fields the tunnel reads.
- [Limitations](../limitations.md): the system networking and shared user ID cases.
- [Caging apps](../caging-apps.md): the switch itself.

## What does each one state? {/* #what-does-each-one-state */}

PCAPdroid’s column was read on GitHub, F-Droid and Google Play on 20 December 2026. The first row says “Partly” because its app blocking is a paid feature.

| Feature | PCAPdroid | NetCage |
|---|---|---|
| Blocks one chosen app’s internet | Partly ([github.com](https://github.com/emanuele-f/PCAPdroid)) | Yes |
| Keeps blocking while the app is in the background | Not stated on the pages we checked | Yes |
| Needs no root | Yes ([github.com](https://github.com/emanuele-f/PCAPdroid)) | Yes |
| Open source | Yes ([f-droid.org](https://f-droid.org/en/packages/com.emanuelef.remote_capture/)) | No |
| Shows ads | No ([play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)) | Partly. Promotions for the developer’s own apps only, no ad network |
| In-app purchases | Yes ([play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)) | No |

## What does PCAPdroid cost? {/* #what-does-pcapdroid-cost */}

| Plan | Price | As stated | Source | Checked |
|---|---|---|---|---|
| App | Free | Free install on Google Play; the current accessible listing marks in-app purchases but does not expose item prices. The firewall is listed as a paid feature | [play.google.com](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture) | 20 December 2026 |

In NetCage the order is reversed: blocking is the free part, and [the paid part](../plans-and-family.md) is online storage.

## Where can I check this? {/* #where-can-i-check-this */}

- [PCAPdroid’s own page](https://github.com/emanuele-f/PCAPdroid)
- [PCAPdroid on F-Droid](https://f-droid.org/en/packages/com.emanuelef.remote_capture/)
- [PCAPdroid on Google Play](https://play.google.com/store/apps/details?id=com.emanuelef.remote_capture)
- [The comparison on the NetCage website](https://netcage.aoneahsan.com/compare/pcapdroid)
- [All comparisons](./index.md)
