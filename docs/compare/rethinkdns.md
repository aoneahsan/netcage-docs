---
title: "Coming from Rethink DNS + Firewall"
description: "Rethink is a DNS resolver, firewall and WireGuard client in one app. NetCage replaces only the firewall. What happens to your DNS and tunnels if you switch."
sidebar_label: "From Rethink"
sidebar_position: 3
tags: [comparison]
last_update:
  date: 2026-12-20
---

Rethink suits you if you want encrypted DNS, blocklists and WireGuard in the same app, and you’re happy to configure them. NetCage suits you if you only want to take the internet away from chosen apps and leave DNS, VPN servers and blocklists out of it.

## What would NetCage replace in Rethink? {/* #what-would-netcage-replace-in-rethink */}

One of its three parts. Rethink combines an encrypted DNS resolver, a firewall and WireGuard connections; NetCage is a per-app firewall only, and a narrower one than Rethink’s. It sets no DNS server, connects to no VPN server and has no block lists. If you use Rethink for DNS or WireGuard, nothing here takes that over.

Running both may not work either. Android allows one VPN at a time, so while Rethink holds that slot, NetCage can’t.

## Which parts of Rethink would you miss? {/* #which-parts-of-rethink-would-you-miss */}

- **Encrypted DNS and blocklists.** If you chose a resolver in Rethink, keep Rethink. NetCage sets no DNS server, so
  your online apps go back to whatever your network gives them.
- **WireGuard.** NetCage connects to no server. A WireGuard user who moves loses the tunnel.
- **A rule for background use only.** Rethink’s F-Droid page says it uses Android’s Accessibility Service to tell which
  apps are in the background. NetCage doesn’t look: a caged app is refused whether it’s on screen or not.

The person who gains is the one who opened Rethink’s settings once, blocked three apps and never went back.

## What happens when NetCage takes over? {/* #what-happens-when-netcage-takes-over */}

1. Write down the apps Rethink blocks, then disconnect any WireGuard tunnel you still need elsewhere.
2. Accept Android’s VPN request in NetCage. Rethink loses the slot, and with it all three of its jobs stop, not just
   the firewall. This is the step to think about first.
3. Open a browser and check that the web still loads. You’re now on your network’s own DNS.
4. [Cage your apps](../caging-apps.md#how-do-i-cage-one-app). Their DNS requests are
   [refused along with everything else](../limitations.md#what-happens-to-dns), so there’s nothing to set.

If you want Rethink back, connect it again. NetCage reports that another VPN took over and keeps your selection.

## Which pages answer a Rethink user’s questions? {/* #which-pages-answer-a-rethink-users-questions */}

Rethink settings don’t carry over, so you’d choose your apps again. Start with DNS, because that’s the habit that changes most:

- [What happens to DNS?](../limitations.md#what-happens-to-dns): the first question if you’re used to choosing a resolver.
- [Caging apps](../caging-apps.md): the per-app switch, which is all NetCage has.
- [How it works](../how-it-works.md): why the tunnel has nothing at the far end.

## What does each one state? {/* #what-does-each-one-state */}

Rethink’s answers were read on F-Droid and Google Play on 20 December 2026, and NetCage’s in its code. One row is blank on Rethink’s side because neither page says whether it needs root.

| Feature | Rethink: DNS + Firewall + VPN | NetCage |
|---|---|---|
| Blocks one chosen app’s internet | Yes ([f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)) | Yes |
| Keeps blocking while the app is in the background | Yes ([f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)) | Yes |
| Needs no root | Not stated on the pages we checked | Yes |
| Open source | Yes ([f-droid.org](https://f-droid.org/en/packages/com.celzero.bravedns/)) | No |
| Shows ads | No ([play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns)) | Partly. Promotions for the developer’s own apps only, no ad network |
| In-app purchases | Yes ([play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns)) | No |

## What does Rethink cost? {/* #what-does-rethink-cost */}

| Plan | Price | As stated | Source | Checked |
|---|---|---|---|---|
| App | Free | Free install on Google Play; the current accessible listing marks in-app purchases but does not expose item prices. The official site describes the Android app as free and open source | [play.google.com](https://play.google.com/store/apps/details?id=com.celzero.bravedns) | 20 December 2026 |

Rethink’s website also mentions a paid tier for its cloud DNS, which is separate from the app. NetCage has [plans of its own](https://netcage.aoneahsan.com/pricing), and no plan changes what the firewall does.

## Where can I check this? {/* #where-can-i-check-this */}

- [Rethink: DNS + Firewall + VPN’s own page](https://rethinkdns.com/)
- [Rethink on F-Droid](https://f-droid.org/en/packages/com.celzero.bravedns/)
- [Rethink on Google Play](https://play.google.com/store/apps/details?id=com.celzero.bravedns)
- [The comparison on the NetCage website](https://netcage.aoneahsan.com/compare/rethinkdns)
- [All comparisons](./index.md)
