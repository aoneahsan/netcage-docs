---
title: Set up NetCage and know its limits
description: First setup for the NetCage Android firewall, the guides people open most, how to keep a cage running overnight, and what a per-app cage can't do.
slug: /
sidebar_position: 1
sidebar_label: Overview
tags: [overview, android, firewall]
last_update:
  date: 2026-12-20
---

<head>
  <script type="application/ld+json">
    {JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Which version do these pages describe?","acceptedAnswer":{"@type":"Answer","text":"NetCage 1.6.0, released on 7 December 2026. The changelog lists what each version added, so you can tell whether a screen described here is on your phone yet."}},{"@type":"Question","name":"Is NetCage on Google Play?","acceptedAnswer":{"@type":"Answer","text":"Not yet. It's a signed APK from the NetCage website. Android may ask you to allow installs from the browser or file manager you used, and NetCage tells you itself when a new version is out."}},{"@type":"Question","name":"The cage was off this morning. Where do I look?","acceptedAnswer":{"@type":"Answer","text":"Check three things: whether another VPN took the slot, whether battery settings stopped NetCage in the background, and whether every app you chose is released or on a day pass. The event log in Settings says which one it was."}},{"@type":"Question","name":"Where are my rules kept?","acceptedAnswer":{"@type":"Answer","text":"On the phone. Without an account they go nowhere else. You can export them to a file, or sign in with Google and keep versioned backups. Importing a file replaces your setup; it doesn't merge the two."}},{"@type":"Question","name":"Can I try it on one app and undo everything?","acceptedAnswer":{"@type":"Answer","text":"Yes. Releasing the app gives it its normal connection back straight away, and nothing inside the app was changed. If you uninstall NetCage, every app is online again."}},{"@type":"Question","name":"What if my question isn't answered here?","acceptedAnswer":{"@type":"Answer","text":"Ask NetCage, on the Help screen, searches these pages for you. If they don't cover it, write to us from Settings ▸ About ▸ Get help, or use the contact page on the website. A person on the team answers."}}]})}
  </script>
</head>

You have an app on your phone that shouldn't be online. These pages cover what happens after that thought: installing
NetCage, taking the app off the network, keeping it off, and knowing when something can still get through.

NetCage works by holding Android's VPN slot, and most questions people bring here start from that one fact. It's why
Android asks you about a VPN when you only wanted to block a game. It's why the phone may say the VPN has no internet
access, which is true and harmless. And it's why your work VPN and NetCage can't run at the same time.
[How it works](./how-it-works.md) explains the tunnel, and [Limitations](./limitations.md) says what it can't reach.

The rest is mostly your phone's doing. Battery settings decide whether the cage is still up tomorrow morning, and one
Android switch, **Block connections without VPN**, would cut off every app you didn't cage.
[Install and setup](./install-and-setup.md) takes both in the order the phone asks.

Still deciding? [The NetCage website](https://netcage.aoneahsan.com) shows the app itself. If you already use another
firewall, read [what you'd gain and lose by moving](./compare/index.md) first. Some people should stay where they are.

**Get the app:** [download the signed APK](https://netcage.aoneahsan.com/download) for Android 8.0 or newer. No root, no
account. [Plans and prices](https://netcage.aoneahsan.com/pricing) are on the website, and [Get NetCage](/apps) lists
every place it's released.

## Start here

1. [Install the APK](./install-and-setup.md#how-do-i-install-netcage). Compare its SHA-256 with the value on the
   website's home page before you open it.
2. [Give NetCage the VPN slot](./install-and-setup.md#why-does-netcage-need-vpn-permission). It explains itself first,
   then Android asks. Nothing can be caged until you agree.
3. [Cage one app](./caging-apps.md#how-do-i-cage-one-app) with the switch on its row, then open that app. It should say
   it has no internet.
4. [Exempt NetCage from battery optimisation](./install-and-setup.md#how-do-i-keep-the-cage-active-in-the-background),
   so Android is less likely to stop the cage while you sleep.
5. [Turn on Always-on VPN](./install-and-setup.md#how-do-i-turn-on-always-on-vpn) if the cage should come back by itself
   after a restart. Leave the switch beneath it off.

## Popular guides

- [Block an app on mobile data but not Wi-Fi](./caging-apps.md#how-do-i-change-one-apps-rule): one rule per network, set
  from the app's detail view.
- [Cage every browser or game at once](./caging-apps.md#how-do-i-cage-or-release-several-apps): filter the list, then cage
  what's shown, with an undo.
- [Cage by the clock](./schedules-and-day-passes.md): evenings, school hours or overnight, and what happens when the
  clocks change.
- [Let one app out for ten minutes](./schedules-and-day-passes.md#how-do-i-grant-a-day-pass): a day pass that ends by
  itself.
- [Save a set of apps as a profile](./profiles.md): work, travel or study, switched on in one go.
- [Switch the cage from the notification shade](./widgets-and-tile.md): the Quick Settings tile and the home-screen
  widget.
- [Send your setup to someone](./cage-packs.md): a Cage Pack arrives switched off, so they can look before using it.
- [Move to a new phone](./account-and-sync.md#how-does-backup-work): optional backup with Google sign-in, or a file you
  carry yourself.
- [Install an update](./app-updates.md): no store does it for you, so here's how, and why Android may refuse a file.
- [See what Plus and Family add](./plans-and-family.md): limits and prices side by side. The firewall is the same on
  all three.
- [Read what leaves your phone](./privacy.md): every provider, what it receives and what starts it.

## Questions people ask first

### Which version do these pages describe?

NetCage 1.6.0, released on 7 December 2026. The changelog lists what each version added, so you can tell whether a
screen described here is on your phone yet.

### Is NetCage on Google Play?

Not yet. It's a signed APK from the NetCage website. Android may ask you to allow installs from the browser or file
manager you used, and NetCage tells you itself when a new version is out.

### The cage was off this morning. Where do I look?

Check three things: whether another VPN took the slot, whether battery settings stopped NetCage in the background, and
whether every app you chose is released or on a day pass. The event log in Settings says which one it was.

### Where are my rules kept?

On the phone. Without an account they go nowhere else. You can export them to a file, or sign in with Google and keep
versioned backups. Importing a file replaces your setup; it doesn't merge the two.

### Can I try it on one app and undo everything?

Yes. Releasing the app gives it its normal connection back straight away, and nothing inside the app was changed. If you
uninstall NetCage, every app is online again.

### What if my question isn't answered here?

Ask NetCage, on the Help screen, searches these pages for you. If they don't cover it, write to us from Settings ▸ About
▸ Get help, or use the contact page on the website. A person on the team answers.

---

NetCage is made by [Ahsan Mahmood](https://aoneahsan.com) at [Zaions](https://zaions.com), and
[the NetCage project page](https://aoneahsan.com/projects/com.aoneahsan.netcage) tells its history. We make [other things too](/ecosystem). Every page here is
on the [sitemap](/sitemap). This page last changed on <time dateTime="2026-12-20">20 December 2026</time>.
