---
title: "How NetCage’s local VPN tunnel works"
sidebar_label: How it works
description: "How NetCage routes chosen apps into a local VpnService tunnel, reads only the header fields a refusal needs, and won’t open a tunnel with an empty allow-list."
sidebar_position: 2
tags: [mechanism, vpnservice, architecture]
---

Android does not let an ordinary app revoke another app’s `INTERNET` permission or write firewall
rules. What it *does* allow is a `VpnService` with **app-based routing**, and that is the lever
NetCage uses.

## How does the local tunnel refuse a connection? {/* #how-does-the-local-tunnel-refuse-a-connection */}

NetCage builds a VPN tunnel that goes nowhere:

1. A private address and a default route (`0.0.0.0/0`, `::/0`).
2. `addAllowedApplication()` for **caged apps only**. With a non-empty allow-list, Android routes
   only those apps through the tunnel; every other app uses the network as if no VPN existed.
3. NetCage refuses each connection on this phone. It examines IP and transport headers in memory to
   address a TCP reset or ICMP port-unreachable response. It does not inspect the packet payload, resolve
   a hostname, keep a DNS, URL or traffic log, or forward the packet to a VPN server.

Android defines the VPN lifecycle in the [`VpnService` reference](https://developer.android.com/reference/android/net/VpnService)
and the per-app routing controls in the
[`VpnService.Builder` reference](https://developer.android.com/reference/android/net/VpnService.Builder).

A caged app’s traffic therefore ends on the device, and the app is told so at once rather than
waiting out its own timeout. That is the difference between an app that says "no internet" and one
that sits on a spinner. It is not slowed, redirected or filtered — it is refused.

Apps outside a caged Android UID do not enter NetCage’s tunnel, so NetCage does not process their traffic.
The app does not promise an exact zero cost for the phone as a whole: Android still runs the VPN foreground
service while at least one app needs the tunnel.

Because there is no server at the far end, Android’s own connectivity probe reports that the VPN
has no internet access. That report is correct, and it is cosmetic — see
[Limitations](./limitations.md).

## Why must the allow-list contain an app? {/* #why-must-the-allow-list-contain-an-app */}

**An empty allow-list is not "cage nothing" — it is "route the entire phone into the sinkhole".**

Android’s rule is simple: with no allowed applications, the default route applies to everything. A
tunnel established with an empty allow-list would take the whole device offline.

So NetCage never reaches `establish()` unless at least one non-self package was **successfully
added**. Counting successes rather than inputs is the point: five caged apps that have all since
been uninstalled would pass a naive emptiness check, and then take the device offline.

When the effective set is empty, the service is torn down instead — the cage goes inactive and the
app says why.

:::note
NetCage’s own package is never added to the allow-list, and the tunnel never uses `allowBypass()`.
:::

## How does NetCage choose the caged set? {/* #how-does-netcage-choose-the-caged-set */}

Which packages the tunnel should route is decided by a single pure function. The order of its
stages is deliberate, because each one produces a different reason for an empty result, and the app
shows you that reason rather than a blank screen:

1. **Master switch**, then **global pause**. Both leave your selections intact rather than clearing
   them.
2. **Eligibility** — an app is eligible if you caged it by hand, or if a schedule is contributing it
   right now.
3. **Day passes** — an active pass removes an otherwise-eligible app from the set.
4. **Transport** — a rule only applies on the transports it was configured for, evaluated against
   the device’s current default network.
5. **Defensive filtering** — blanks, duplicates, and NetCage itself.

If the result is empty at any stage, the cage goes inactive. It is never handed to `establish()`.

A change to your rules does not restart the service. The tunnel is re-established in place, after a
short debounce, so a run of quick toggles produces one re-establish rather than a dozen.

## What happens before the phone is unlocked? {/* #what-happens-before-the-phone-is-unlocked */}

After a reboot, and before the device has been unlocked for the first time, the app’s own database
is unreadable — Android’s file-based encryption has not been opened yet. NetCage still needs to
know what to cage.

It plans that first tunnel from a device-protected snapshot instead, and feeds that snapshot
through **the same** decision function described above. The locked-boot path and the ordinary path
therefore cannot disagree about what is caged.

The locked-boot path starts no network SDK. Account, backup, support, telemetry, announcements, update and
Cage Pack connections wait until Android reports that the user has unlocked the phone.

## Which engine should I use? {/* #which-engine-should-i-use */}

The supported mechanism is the VPN described above, and it is the default.

There is also an opt-in **root engine**, which writes firewall rules directly instead of holding
the VPN slot. It is labelled experimental in the app because it has never run on rooted hardware.
Read [Limitations](./limitations.md#what-does-experimental-root-mode-mean) before enabling it.

Nothing above the engine layer knows which engine it got. The set of caged apps is computed the
same way either way.
