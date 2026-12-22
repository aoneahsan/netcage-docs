---
title: "Install and set up NetCage"
sidebar_label: Install and setup
description: First launch, the VPN consent, the Finish setup card, Always-on VPN, battery, notifications, optional Usage Access and why schedules need no timing permission.
sidebar_position: 3
tags: [setup, permissions, always-on-vpn]
---

NetCage needs **Android 8.0 or newer**. It does not need root, and it does not need a computer.

## How do I install NetCage? {/* #how-do-i-install-netcage */}

Download the signed Android APK from the [NetCage website](https://netcage.aoneahsan.com/download). Check the file’s SHA-256 against the value on the home page before opening it. Android may ask you to allow installations from the browser or file manager you used. NetCage needs Android 8.0 or newer.

## How do I set up NetCage for the first time? {/* #how-do-i-set-up-netcage-for-the-first-time */}

To set up NetCage, choose an app, read the VPN disclosure, grant Android’s VPN consent, and keep the
foreground notification available while the cage is active.

The app list is the first screen. It is also the home screen, where a notice titled
**NetCage counts how it’s used** says once that usage analytics and crash reporting are on from the
first launch. Before granting anything, you can browse enabled, currently installed
apps that can use the internet, including background and non-launcher packages. System apps appear only
when **Show system apps** is on.

At the top sits a card reading **One tap to start** — *NetCage needs Android’s VPN slot* — with a
**Grant permission** button. Tapping it shows NetCage’s own disclosure first:

> NetCage uses Android’s VPN slot
>
> Only apps in a caged Android UID enter NetCage’s tunnel; apps outside those UIDs connect. NetCage
> examines IP and transport-header fields to address a local refusal, without inspecting payloads or
> hostnames. That traffic is neither logged nor forwarded. Without Android’s VPN consent, the cage cannot
> start.

Choose **Continue** and Android’s own VPN consent dialog appears. That dialog is the system’s, not
NetCage’s; it is where Android tells you the app can monitor network traffic, which is the warning
it shows for every VPN app. Choose **Not now** and nothing is requested — you can come back to the
card whenever you like.

The disclosure is shown once. After you have accepted it, the consent dialog opens directly.

## What setup is still required? {/* #what-setup-is-still-required */}

Once the VPN permission is granted, a **Finish setup** card appears at the top of the list whenever
a useful grant is still missing. It lists only the steps that are actually open, and offers:

- **All steps** — opens the full setup screen.
- **Not now** — snoozes the card. It remembers which steps were open when you dismissed it.

The full screen is **Settings › Advanced › Setup & permissions**, and it re-reads every grant
from the system each time you open it, so changing something in Android’s settings and coming back
shows the truth rather than a cached answer.

## Which setup steps should I complete? {/* #which-setup-steps-should-i-complete */}

The screen lists them in this order. Steps that do not apply to your Android version are not shown.

### Why does NetCage need VPN permission? {/* #why-does-netcage-need-vpn-permission */}

Only apps in a caged Android UID enter NetCage’s tunnel; apps outside those UIDs connect. NetCage examines
IP and transport-header fields to address a local refusal, without inspecting payloads or hostnames. That
traffic is neither logged nor forwarded. Without Android’s VPN consent, the cage cannot start.

Android documents the consent and app-based routing flow in its
[VPN developer guide](https://developer.android.com/develop/connectivity/vpn).

Required. Nothing can be caged without it.

### How do I keep the cage active in the background? {/* #how-do-i-keep-the-cage-active-in-the-background */}

*Give NetCage unrestricted battery use, so Android is less likely to stop the cage in the background.*

Strongly recommended. Without it, Android can stop the service and the cage silently drops. **Open app settings**
opens NetCage’s App info: choose **Battery**, then **Unrestricted**. On Xiaomi the choice is called
**No restrictions**. Android’s separate Doze exemption is optional.

### Why does Android show an ongoing VPN notification? {/* #why-does-android-show-an-ongoing-vpn-notification */}

Android requires NetCage’s VPN to run as a foreground service while the cage is active. The release
declares `systemExempted`, the eligible foreground-service type for that configured `VpnService`; it does
not declare `specialUse`. The type declaration does not by itself keep the service running or make its
notice visible.

On Android 13 and newer, allow notifications so the active VPN notice and its **Pause 15m** and **Stop**
actions remain visible. After you pause the cage, the paused notice offers **Resume** and **Stop**. If
Android stops the foreground service, every selected app regains its normal network route until you start
the cage again, provided Android’s **Block connections without VPN** setting remains off.

Android lists `systemExempted` and its eligibility conditions in the
[foreground-service type reference](https://developer.android.com/develop/background-work/services/fgs/service-types#system-exempted).

### How do I turn on Always-on VPN? {/* #how-do-i-turn-on-always-on-vpn */}

This is the persistence mechanism worth setting up: it brings the cage up at boot, before your apps
start.

```text
Settings › Network & internet › VPN › ⚙ next to NetCage › Always-on VPN
```

The setup screen has an **Open VPN settings** button that takes you there.

:::warning[Leave "Block connections without VPN" off]
That switch tells Android to drop all traffic that is not going through the VPN. NetCage’s tunnel
carries **only caged Android UIDs**, so turning it on would cut off every app outside those UIDs — the
exact opposite of what NetCage is for.
:::

Android exposes no way for an app to read whether Always-on is enabled, so NetCage never marks this
step as done and never nags you about it.

## Do schedules need a timing permission? {/* #do-schedules-need-a-timing-permission */}

No. NetCage holds no exact-alarm permission, so Setup has no timing step and there is nothing to grant.

A few minutes before a schedule or day pass changes the cage, an alarm wakes NetCage and a short
foreground service makes the change with its own timer. Without the battery exemption above, Android may
refuse to start that service from the background. A regular alarm then makes the change instead, possibly
later than the minute you chose.

[What happens at a boundary](./schedules-and-day-passes.md#what-happens-at-a-boundary) walks through the
whole sequence.

## How do I show on-device data totals? {/* #how-do-i-show-on-device-data-totals */}

**Settings › Advanced › Grant Usage Access for data totals.**

This unlocks the per-app **Data used** figures in the detail view, and the "Data used (7 days)" sort
order. It is granted in Android’s own settings, as an app op, so there is no in-app dialog for it.

Caging never depends on it. Denying it changes nothing except that the totals are not shown.

## How do I start the cage with the phone? {/* #how-do-i-start-the-cage-with-the-phone */}

**Settings › Behaviour › Auto-start on boot** restores the cage after a restart. Combined with
Always-on VPN, the cage is up before your apps get a chance to reach the network.

## What should I set up next? {/* #what-should-i-set-up-next */}

- [Caging apps](./caging-apps.md) — the list, filters, bulk actions and icons.
- [Widgets and the Quick Settings tile](./widgets-and-tile.md) — control it without opening the app.
