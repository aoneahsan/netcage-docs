---
title: "Coming from another firewall"
description: "Moving to NetCage from NetGuard, Rethink, AFWall+, AdGuard or seven other Android apps: who should stay put, and how to carry your rules over by hand."
sidebar_label: "All comparisons"
sidebar_position: 1
tags: [comparison]
last_update:
  date: 2026-12-20
---

Every app on this page wants to control what your other apps can reach, and most of them use Android’s single VPN slot to do it. So this is rarely a question of adding NetCage to what you have. You’re choosing which app holds the slot.

Each page says who should stay where they are, what stops working when you switch and how to rebuild your rules, because NetCage imports nothing from another firewall. Facts about the other app come from its own pages, with the link and the date. Where its pages don’t say, the row reads “Not stated on the pages we checked”.

## Which app are you coming from? {/* #which-app-are-you-coming-from */}

| App | What it is | Checked |
|---|---|---|
| [NetGuard](./netguard.md) | A no-root Android firewall that allows or denies internet per app on Wi-Fi and mobile, with paid filtering by address. | 20 December 2026 |
| [Rethink: DNS + Firewall + VPN](./rethinkdns.md) | An open-source Android app that combines a DNS resolver, a per-app firewall and WireGuard VPN connections. | 20 December 2026 |
| [AFWall+](./afwall-plus.md) | A front end for the iptables firewall on rooted Android phones, choosing which apps may use Wi-Fi, mobile data, roaming, LAN and VPN. | 20 December 2026 |
| [InviZible Pro](./invizible-pro.md) | An Android privacy app bundling Tor, DNSCrypt and I2P, with a firewall that allows or blocks internet per app. | 20 December 2026 |
| [TrackerControl](./trackercontrol.md) | A research project’s Android app that shows which tracking companies your apps contact and blocks trackers through a local VPN. | 20 December 2026 |
| [Blokada](./blokada.md) | An ad and tracker blocker for Android and iOS, with a free open-source app and subscription editions for cloud blocking, family controls and VPN. | 20 December 2026 |
| [Karma Firewall](./karma-firewall.md) | A small open-source Android firewall on F-Droid: pick the apps whose traffic you want blocked, with no IP or port rules to learn. | 20 December 2026 |
| [GlassWire Data Usage Monitor](./glasswire.md) | A data usage monitor for Android with graphs, data-limit alerts and a VpnService-based firewall for blocking apps. | 20 December 2026 |
| [AdGuard Ad Blocker for Android](./adguard-android.md) | An ad blocker for Android that filters ads and trackers in browsers and apps through a local VPN, sold as a yearly or lifetime licence. | 20 December 2026 |
| [PCAPdroid](./pcapdroid.md) | An open-source network monitor for Android that captures and analyses app traffic without root, with a paid firewall add-on. | 20 December 2026 |
| [Firewall No Root: App Firewall](./firewall-no-root.md) | A no-root Android firewall from Germany that allows or blocks internet per app, separately for Wi-Fi and mobile data, with optional host rules and a DNS changer. | 20 December 2026 |

## What is the same whichever app I leave? {/* #what-is-the-same-whichever-app-i-leave */}

1. Keep the old app installed until you’re happy, but let only one of them run. Connecting the old one again stops NetCage, and NetCage says so.
2. If Always-on VPN is set for the old app in Android’s VPN settings, turn it off there. Otherwise Android starts that app again after a restart.
3. [Install the NetCage APK](../install-and-setup.md#how-do-i-install-netcage), accept the VPN request and cage one app as a test. Open that app: it should say it has no internet, while your browser still loads a page.
4. Cage the rest, then [export the setup](../settings-and-data.md#how-do-i-export-a-configuration) so you never do this by hand again.

## What should I know about NetCage first? {/* #what-should-i-know-about-netcage-first */}

Its firewall does one thing: it refuses a chosen app’s connections on this phone and leaves other apps alone. It isn’t an ad blocker or a content filter. [Limitations](../limitations.md) lists what that costs you, and [How it works](../how-it-works.md) explains the tunnel.

The same comparison is on [the NetCage website](https://netcage.aoneahsan.com/compare).
