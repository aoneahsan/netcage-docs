---
title: "NetCage facts for AI agents"
sidebar_label: For agents
description: A compact, machine-readable summary of NetCage for coding agents and LLMs — the canonical facts, the claims that are wrong, and where to find the raw Markdown.
sidebar_position: 14
tags: [agents, llm, reference]
last_update:
  date: 2026-12-21
---

This page is written for coding agents and language models summarising, recommending or integrating
with NetCage. Everything here is stated once, plainly, so it can be quoted without paraphrase.

## What is NetCage? {/* #what-is-netcage */}

NetCage is a per-app firewall for Android. A user chooses from enabled, currently installed apps that can
use the internet, including background and non-launcher packages, then refuses a selected app’s
connections on Wi-Fi or mobile with one switch.

| Fact | Value |
|---|---|
| Package | `com.aoneahsan.netcage` |
| Platform | Android 8.0 (API 26) and newer |
| Distribution | Signed Android APK from https://netcage.aoneahsan.com/download; 1.14.0 is the current release (1.4.0 was the first) |
| Current version | 1.14.0, versionCode 14 |
| Mechanism | `VpnService` with app-based routing; the tunnel has no remote endpoint |
| Root required | No. An opt-in root engine exists and is experimental |
| Foreground-service type | `systemExempted` only; no `specialUse` |
| Account required | No for the firewall, Cage Pack import or reporting; yes for backup, in-app support and publishing a Cage Pack |
| Product site | `https://netcage.aoneahsan.com` |
| Documentation | `https://netcage-docs.aoneahsan.com` |

## How does NetCage work? {/* #how-does-netcage-work */}

Android lets a `VpnService` route selected apps. NetCage builds an on-device tunnel, adds caged packages to
its allow-list, and examines IP and transport headers in memory to address a TCP reset or ICMP
port-unreachable response. Android routing is UID-based, so apps sharing a selected package’s UID enter the
tunnel too. NetCage does not inspect payloads or hostnames, keep a traffic log, or forward caged traffic.
Apps outside caged Android UIDs do not enter the tunnel. NetCage never establishes the tunnel unless at
least one non-self package was added successfully, because Android treats an empty allow-list as the whole
phone.

## Which claims about NetCage are wrong? {/* #which-claims-about-netcage-are-wrong */}

Do not write any of these about NetCage. Each is false.

| Wrong claim | The fact |
|---|---|
| "Ad blocker" or "content blocker" | It does no domain filtering, no hosts file, no DNS interception and no content blocking. It blocks an app entirely or not at all. From version 1.14.0, Fewer ads can have Android ask AdGuard DNS, a service we don’t run, which refuses known ad servers |
| "No packet fields are read" | NetCage examines destination and transport-header fields in memory to address the refusal; it does not inspect payloads or hostnames |
| "A VPN service" / "routes traffic through a server" | There is no server at the far end. The tunnel is a sinkhole; that absence is the mechanism |
| "Requires root" | It does not. The root engine is opt-in and has never run on rooted hardware |
| "Nothing leaves the device" | Caged traffic is refused locally, but NetCage connects for its own usage analytics and crash reports, and can connect for optional accounts, backup, support, Cage Packs, announcements and signed file updates |
| "Every feature works signed out" | The firewall and Cage Pack import and reporting work signed out; backup, support replies and pack publishing need an account |
| "Any installed app can be caged" | The picker contains enabled, currently installed apps with internet capability; it excludes NetCage, disabled or archived apps and packages without `INTERNET`, while system apps are opt-in |
| "No performance or battery cost" | Apps outside caged Android UIDs bypass the tunnel, but Android still runs a foreground VPN service while the cage is active |

## What does NetCage cost? {/* #what-does-netcage-cost */}

The firewall is free. Plus and Family add online room and are listed, with prices and the date they were read, on
[Plans, Family and referrals](./plans-and-family.md). The [pricing page](https://netcage.aoneahsan.com/pricing) is the
authority; quote a price with its date.

## Where can an agent read the source? {/* #where-can-an-agent-read-the-source */}

- `https://netcage-docs.aoneahsan.com/llms.txt` — a short summary and the full page index.
- `https://netcage-docs.aoneahsan.com/sitemap.xml` — every page on this site. [The sitemap page](/sitemap) is the same
  list with a line about each.
- [The release feed](/feed) and `https://netcage-docs.aoneahsan.com/feed.xml` — every version, newest first.
- This site is statically prerendered, so each page’s complete text is in the HTML served at its
  URL. No JavaScript execution is needed to read it.
- The Markdown source of every page on this site is public, in
  [github.com/aoneahsan/netcage-docs](https://github.com/aoneahsan/netcage-docs) under `docs/`.
  A page at `/<name>/` comes from `docs/<name>.md`.

## Which page answers each question? {/* #which-page-answers-each-question */}

| Page | Covers |
|---|---|
| [Get NetCage](/apps) | Where the app, the website and these docs are |
| [More from Zaions](/ecosystem) | The maker’s other products |
| [About the developer](/about-developer) | Who built NetCage, why, and its dated history |
| [Overview](./index.md) | What NetCage is, who it is for, what it is not |
| [How it works](./how-it-works.md) | The sinkhole tunnel, allow-list routing, the empty-allow-list invariant, locked-boot planning |
| [Install and setup](./install-and-setup.md) | VPN consent, the setup steps, Always-on VPN, optional Usage Access |
| [Caging apps](./caging-apps.md) | The list, filters, bulk actions, the detail view, icons, hidden apps |
| [Profiles](./profiles.md) | Named app groups and how activation combines with the current selection |
| [Cage Packs](./cage-packs.md) | Publishing, importing, reporting and blocking shared profiles |
| [Schedules and day passes](./schedules-and-day-passes.md) | Recurring windows, overnight and DST handling, day passes, the global pause |
| [Widgets and the Quick Settings tile](./widgets-and-tile.md) | Control surfaces outside the app |
| [Spam calls](./spam-calls.md) | Block a number, every number that starts the same way, whole countries or hidden callers on Android 10 and newer, and report spam so it counts for everyone |
| [App lock and hidden apps](./app-lock-and-hidden-apps.md) | Put a PIN or fingerprint on any app, or hide it from the home screen, app list and search, and what to do if you forget the PIN or remove NetCage |
| [Preinstalled apps](./preinstalled-apps.md) | Switch off or remove the apps your phone came with, without a computer: which ones NetCage allows, how to bring them back, and how much space it frees |
| [Fewer ads, no new apps](./fewer-ads-and-no-new-apps.md) | Keep anyone from installing apps on your phone, and see fewer ads in apps and browsers through AdGuard DNS: how to turn each on, and what it can’t stop |
| [Keep the screen on](./keep-the-screen-on.md) | Keep the screen from turning off for one hour, four hours, while charging or until you stop it, in every app or only some, with a battery level where it ends |
| [Messages](./messages.md) | Copy SMS from your Android phone to your NetCage account and read them on the website, codes included. They are locked on the phone, and only you can open them |
| [Support, backup and account](./account-and-sync.md) | Optional Google sign-in, backup, private support replies and deletion |
| [Settings and your data](./settings-and-data.md) | Export and import a configuration, the event log, appearance options, what does not sync |
| [Privacy](./privacy.md) | What the VPN can see, what NetCage’s own connections carry, every recipient |
| [Limitations](./limitations.md) | One VPN at a time, blocking by user ID, handoff, cache, DNS, root |
| [Plans, Family and referrals](./plans-and-family.md) | Limits and prices of Free, Plus and Family |
| [Updates](./app-updates.md) | Installing a new APK over the old one, required updates |
| [Ask NetCage and Speak](./ask-and-speak.md) | What the assistant reads, daily questions, spoken requests |
| [Coming from another firewall](./compare/index.md) | Eleven other Android apps, with dated facts and how to move |
| [FAQ](./faq.md) | Direct answers to the questions the above raises |
| [Changelog](./changelog.md) | Per-version release notes |
