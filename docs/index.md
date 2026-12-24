---
title: Set up NetCage and know its limits
description: First setup for the NetCage Android firewall, the guides people open most, how to keep a cage running overnight, and what a per-app cage can’t do.
slug: /
sidebar_position: 1
sidebar_label: Overview
tags: [overview, android, firewall]
last_update:
  date: 2026-12-22
---

<head>
  <script type="application/ld+json">
    {JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Which version do these pages describe?","acceptedAnswer":{"@type":"Answer","text":"NetCage 1.14.0, released on @@DATE_LONG_1_14_0@@. The changelog lists what each version added, so you can tell whether a screen described here is on your phone yet."}},{"@type":"Question","name":"Is NetCage on Google Play?","acceptedAnswer":{"@type":"Answer","text":"No. It’s a signed APK from the NetCage website. Android may ask you to allow installs from the browser or file manager you used, and NetCage tells you itself when a new version is out."}},{"@type":"Question","name":"The cage was off this morning. Where do I look?","acceptedAnswer":{"@type":"Answer","text":"Check three things: whether another VPN took the slot, whether battery settings stopped NetCage in the background, and whether every app you chose is released or on a day pass. The event log in Settings says which one it was."}},{"@type":"Question","name":"Where are my rules kept?","acceptedAnswer":{"@type":"Answer","text":"On the phone. Without an account they go nowhere else. You can export them to a file, or sign in with Google and keep versioned backups. Importing a file replaces your setup; it doesn’t merge the two."}},{"@type":"Question","name":"Can I try it on one app and undo everything?","acceptedAnswer":{"@type":"Answer","text":"Yes. Releasing the app gives it its normal connection back straight away, and nothing inside the app was changed. If you uninstall NetCage, every app is online again."}},{"@type":"Question","name":"What if my question isn’t answered here?","acceptedAnswer":{"@type":"Answer","text":"Ask NetCage, on the Help screen, searches these pages for you. If they don’t cover it, write to us from Settings › About › Get help, or use the contact page on the website. A person on the team answers."}}]})}
  </script>
</head>

NetCage is a per-app firewall for Android that refuses the Wi-Fi and mobile connections of the apps you choose, while
the rest of the phone stays online. This site is its manual.

**Get the app:** [download the signed APK](https://netcage.aoneahsan.com/download) for Android 8.0 or newer. No root, no
account. [Plans and prices](https://netcage.aoneahsan.com/pricing) are on the website, and [Get NetCage](/apps) lists
every place it’s released.

You have an app on your phone that shouldn’t be online. These pages cover what happens after that thought: installing
NetCage, taking the app off the network, keeping it off, and knowing when something can still get through.

NetCage works by holding Android’s VPN slot, and most questions people bring here start from that one fact. It’s why
Android asks you about a VPN when you only wanted to block a game. It’s why the phone may say the VPN has no internet
access, which is true and harmless. And it’s why your work VPN and NetCage can’t run at the same time.
[How it works](./how-it-works.md) explains the tunnel, and [Limitations](./limitations.md) says what it can’t reach.

The rest is mostly your phone’s doing. Battery settings decide whether the cage is still up tomorrow morning, and one
Android switch, **Block connections without VPN**, would cut off every app you didn’t cage.
[Install and setup](./install-and-setup.md) takes both in the order the phone asks.

Still deciding? [The NetCage website](https://netcage.aoneahsan.com) shows the app itself. If you already use another
firewall, read [what you’d gain and lose by moving](./compare/index.md) first. Some people should stay where they are.

## What your phone needs first {/* #what-your-phone-needs-first */}

NetCage asks for very little, and nothing it asks for is a trade you can’t undo.

- **Android 8.0 or newer.** No root and no computer. The APK comes from the website, so Android will ask once whether
  the browser or file manager you used may install apps.
- **Android’s VPN consent.** This is the one grant the cage can’t run without. Android shows the same warning for every
  VPN app; NetCage explains its own use of the slot first.
- **Notifications, on Android 13 and newer.** Android requires an ongoing notice while the cage runs. With notifications
  allowed, that notice carries **Pause 15m** and **Stop**; without them, the service still shows in Android’s list of
  active apps.
- **The battery exemption.** Not required, but it’s what keeps the cage up overnight on most phones.
- **Usage access, if you want data totals.** It turns on the per-app **Data used** figures and nothing else. Caging
  never depends on it.

Schedules need no timing permission. NetCage holds no exact-alarm permission at all, so there’s no step for it, and the
[setup guide](./install-and-setup.md#do-schedules-need-a-timing-permission) explains how it keeps time without one.

## Start here {/* #start-here */}

1. [Install the APK](./install-and-setup.md#how-do-i-install-netcage). Compare its SHA-256 with the value on the
   website’s home page before you open it.
2. [Give NetCage the VPN slot](./install-and-setup.md#why-does-netcage-need-vpn-permission). It explains itself first,
   then Android asks. Nothing can be caged until you agree.
3. [Cage one app](./caging-apps.md#how-do-i-cage-one-app) with the switch on its row, then open that app. It should say
   it has no internet.
4. [Exempt NetCage from battery optimisation](./install-and-setup.md#how-do-i-keep-the-cage-active-in-the-background),
   so Android is less likely to stop the cage while you sleep.
5. [Turn on Always-on VPN](./install-and-setup.md#how-do-i-turn-on-always-on-vpn) if the cage should come back by itself
   after a restart. Leave the switch beneath it off.

## Popular guides {/* #popular-guides */}

- [Block an app on mobile data but not Wi-Fi](./caging-apps.md#how-do-i-change-one-apps-rule): one rule per network, set
  from the app’s detail view.
- [Cage every browser or game at once](./caging-apps.md#how-do-i-cage-or-release-several-apps): filter the list, then cage
  what’s shown, with an undo.
- [Cage by the clock](./schedules-and-day-passes.md): evenings, school hours or overnight, and what happens when the
  clocks change.
- [Let one app out for ten minutes](./schedules-and-day-passes.md#how-do-i-grant-a-day-pass): a day pass that ends by
  itself.
- [Save a set of apps as a profile](./profiles.md): work, travel or study, switched on in one go.
- [Switch the cage from the notification shade](./widgets-and-tile.md): the Quick Settings tile and the home-screen
  widget.
- [Spam calls](./spam-calls.md): Block a number, every number that starts the same way, whole countries or hidden callers on Android 10 and newer, and report spam so it counts for everyone.
- [App lock and hidden apps](./app-lock-and-hidden-apps.md): Put a PIN or fingerprint on any app, or hide it from the home screen, app list and search, and what to do if you forget the PIN or remove NetCage.
- [Preinstalled apps](./preinstalled-apps.md): Switch off or remove the apps your phone came with, without a computer: which ones NetCage allows, how to bring them back, and how much space it frees.
- [Fewer ads, no new apps](./fewer-ads-and-no-new-apps.md): Keep anyone from installing apps on your phone, and see fewer ads in apps and browsers through AdGuard DNS: how to turn each on, and what it can’t stop.
- [Keep the screen on](./keep-the-screen-on.md): Keep the screen from turning off for one hour, four hours, while charging or until you stop it, in every app or only some, with a battery level where it ends.
- [Messages](./messages.md): Copy SMS from your Android phone to your NetCage account and read them on the website, codes included. They are locked on the phone, and only you can open them.
- [Send your setup to someone](./cage-packs.md): a Cage Pack arrives switched off, so they can look before using it.
- [Move to a new phone](./account-and-sync.md#how-does-backup-work): optional backup with Google sign-in, or a file you
  carry yourself.
- [Install an update](./app-updates.md): no store does it for you, so here’s how, and why Android may refuse a file.
- [See what Plus and Family add](./plans-and-family.md): limits and prices side by side. The firewall is the same on
  all three.
- [Read what leaves your phone](./privacy.md): every provider, what it receives and what starts it.

## Four ideas that explain most of NetCage {/* #four-ideas-that-explain-most-of-netcage */}

Nearly every surprise people report comes back to one of these. Read them once and the rest of the manual reads faster.

### The cage is a tunnel that goes nowhere {/* #the-cage-is-a-tunnel-that-goes-nowhere */}

NetCage holds Android’s VPN slot and builds a tunnel that ends on the phone. Android routes the apps you caged into it,
and NetCage answers each connection attempt with a refusal: a TCP reset or an ICMP "port unreachable" where it can
address one, and silence where it can’t. Nothing is forwarded, so there is no server, no speed test to run and no
country to choose. Apps you didn’t cage never enter the tunnel. Even a caged app’s DNS lookup goes into the same tunnel
and gets the same refusal; NetCage sets no DNS server of its own.
[How it works](./how-it-works.md#how-does-the-local-tunnel-refuse-a-connection) has the detail.

### Android sorts apps by UID, not by name {/* #android-sorts-apps-by-uid-not-by-name */}

Android gives each app a user ID, and VPN routing works on those IDs. Most apps have one to themselves. A few share one,
usually because the same company built them, and Android can’t route those apart. Cage one and its siblings are caged
with it. [Why are some apps caged together?](./caging-apps.md#why-are-some-apps-caged-together) shows how to tell.

### Schedules only ever add {/* #schedules-only-ever-add */}

You can cage an app by hand, through a profile, or on a schedule. Those add up. Two schedules that overlap keep the app
caged for the whole of both, and a schedule closing never releases an app you caged by hand. Only three things let a
caged app out: you release it, a [day pass](./schedules-and-day-passes.md#how-do-i-grant-a-day-pass) runs, or you
pause everything with **Pause 15m** or the master switch. A pause leaves every selection exactly as it was.
[How do schedules combine?](./schedules-and-day-passes.md#how-do-schedules-combine) walks through an example.

### A network rule follows the phone’s default network {/* #a-network-rule-follows-the-phones-default-network */}

"Block on mobile only" is checked against the network Android is using as its default right now. An app can’t see which
network each of another app’s connections uses, so the rule changes when the phone moves from Wi-Fi to mobile data, not
connection by connection. [Limitations](./limitations.md#why-do-transport-rules-follow-the-default-network) explains
why.

## Your first week, a step a day {/* #your-first-week-a-step-a-day */}

Setup gets the cage running. This is the order we’d learn the rest in, one small thing each day, so each control has a
day to prove itself before the next.

1. **Cage one app and watch the log.** Cage something you rarely use, open it, then open the
   [event log](./settings-and-data.md#how-do-i-read-the-event-log). You’ll see the cage go up and the app caged. The log
   stays on the phone and is never uploaded.
2. **Split one app by network.** Open an app’s detail view and close only its mobile route. Turn Wi-Fi off and on and
   see the rule follow the default network.
3. **Make a profile.** Group the apps that belong together, such as everything you don’t want at work, and
   [apply them in one go](./profiles.md#how-do-i-activate-a-profile).
4. **Put the profile on a schedule.** Add the days and times. Shortly before a boundary, Android may show a silent
   notification reading *Tap to manage*: that’s NetCage waking up early so the change lands on time.
   [What happens at a boundary](./schedules-and-day-passes.md#what-happens-at-a-boundary) explains the wake-ups.
5. **Hand out a day pass.** From a caged app’s detail view, choose 5m, 15m, 1h or a custom length up to 720 minutes.
   The row shows when it re-cages, and **Cancel** ends it early.
6. **Put the switch within reach.** Add the [Quick Settings tile](./widgets-and-tile.md#how-do-i-add-the-quick-settings-tile)
   for the master switch, or pin a few apps to the home-screen widget.
7. **Keep a copy.** [Export your configuration](./settings-and-data.md#how-do-i-export-a-configuration) to a file, or
   sign in with Google and let [backup](./account-and-sync.md#how-does-backup-work) keep versions for you.

## When something isn’t right {/* #when-something-isnt-right */}

Start from what you can see. Each row points at the page that deals with it.

| What you see | The usual cause | Read |
| --- | --- | --- |
| Android says the VPN has no internet access | That’s the tunnel working: it has no remote network on purpose | [Limitations](./limitations.md#why-does-android-say-the-vpn-has-no-internet) |
| The cage was off in the morning | Battery settings stopped the service, or the phone restarted without Auto-start on boot | [Keep the cage active](./install-and-setup.md#how-do-i-keep-the-cage-active-in-the-background) |
| NetCage reports the cage as revoked | Another VPN took the slot | [One VPN at a time](./limitations.md#why-can-only-one-vpn-run) |
| A caged app still shows its feed | It’s showing what it saved earlier | [Cached content](./limitations.md#why-does-cached-content-remain) |
| A link from a caged app opened anyway | The browser fetched it on its own route | [Handoffs](./limitations.md#why-can-a-handoff-still-connect) |
| Two apps went offline when you caged one | They share an Android UID | [Caged together](./caging-apps.md#why-are-some-apps-caged-together) |
| An app isn’t in the list | It’s a system app, disabled, archived or never asks for internet | [What appears in the list](./caging-apps.md#what-appears-in-the-list) |
| Every app lost its connection | Android’s **Block connections without VPN** is on | [Leave it off](./limitations.md#why-should-block-connections-without-vpn-stay-off) |
| Android won’t install the new version | The file wasn’t signed with NetCage’s key | [Updates](./app-updates.md#why-does-android-refuse-the-new-version) |
| A Cage Pack link says it’s unavailable | Removed by its publisher, under review, or its publisher’s account is gone | [Cage Packs](./cage-packs.md#why-is-a-cage-pack-unavailable) |
| You lost the phone that holds your authenticator | Use a recovery code | [Two-step sign-in](./two-step-sign-in.md#what-if-i-lose-my-phone) |

If none of these fits, [Limitations](./limitations.md#what-should-i-do-if-the-cage-stops) lists the three checks to make
whenever the cage stops.

## Where things live in the app {/* #where-things-live-in-the-app */}

Menu names here are the ones the app shows. Android’s own settings differ a little from one phone maker to another.

| To do this | Open |
| --- | --- |
| Finish the permissions setup asked for | **Settings › Advanced › Setup & permissions** |
| Show system apps in the list | **Settings › Behaviour › Show system apps** |
| Bring the cage back after a restart | **Settings › Behaviour › Auto-start on boot** |
| Change how long a custom day pass starts at | **Settings › Behaviour › Default day pass duration** |
| Bring back an app you hid | **Settings › Data › Hidden apps** |
| Remove rules for apps this phone no longer has | **Settings › Data › Rules for apps not on this device** |
| Unblock a Cage Pack publisher | **Settings › Data › Blocked publishers** |
| Choose how app icons look | **Settings › Appearance › App icons** |
| Sign in, or restore an older backup | **Settings › Account**, then **Backup versions** |
| See the Cage Packs you published | **Settings › Account › Your Cage Packs** |
| Invite someone to Family | **Settings › Account › Family** |
| Turn on two-step sign-in | **Settings › Account › Security** |
| Delete the cloud account | **Settings › Account › Delete account** |
| Write to the team | **Settings › About › Get help** |
| Try the experimental root engine | **Settings › Root engine** |

Android’s Always-on VPN switch is in the phone’s own settings, usually under **Network & internet › VPN**, behind the gear
next to NetCage. [Install and setup](./install-and-setup.md#how-do-i-turn-on-always-on-vpn) has the full path.

## Moving to a new phone {/* #moving-to-a-new-phone */}

There are two ways to carry a setup across, and they suit different people.

**A file you carry yourself.** On the old phone, [export the configuration](./settings-and-data.md#how-do-i-export-a-configuration).
On the new one, install NetCage, grant the VPN slot, then [import the file](./settings-and-data.md#how-do-i-import-a-configuration).
No account is involved. The import replaces whatever the new phone had, and it is checked first: a file from a newer
NetCage, or one edited into a broken shape, is turned away whole rather than half-applied. If the app is closed in the
middle, it finishes the job on its next launch before anything reads your rules.

**Backup with Google sign-in.** Turn on **Sync this device** and NetCage keeps versions of your rules, profiles,
schedules, preferences, hidden and pinned apps, and custom-icon references. Sign in on the new phone and it asks which
setup to keep, **Use account setup** or **Use this phone**, and replaces nothing until you choose.
[Backup versions](./account-and-sync.md#how-do-i-restore-an-earlier-backup) lets you go back to an older copy.

Either way, two things stay behind: a day pass that is running and a pause in progress. Both are deadlines tied to the
old phone’s clock, so they don’t travel. And an app the new phone doesn’t have keeps its rule under
**Settings › Data › Rules for apps not on this device** until you install it or remove the rule.

## What stays on the phone {/* #what-stays-on-the-phone */}

Your rules, profiles, schedules and the event log live on the phone. Signed out, none of them goes anywhere unless you
export a file yourself. Signing in with Google adds versioned backups, support replies, stored custom icons and the
ability to publish a Cage Pack; each of those stores what it needs and no more. The cage itself reads only the header
fields it needs to build a refusal, keeps no record of what a caged app tried to reach, and never sees the apps you
left online.

One thing runs whether you sign in or not: usage analytics and crash reports are on from the first launch, and NetCage
says so once. They get no package names, profile names or search text. [Privacy](./privacy.md#which-providers-can-receive-data)
names every provider and what it receives.

## Plans, briefly {/* #plans-briefly */}

Free, Plus and Family run the same firewall. The cage, profiles, schedules, day passes, the widget, the tile and the
event log need no plan and no account. What changes is the room your account has online: how many backup versions it
keeps, how many custom icons and published Cage Packs it holds, and how many Ask NetCage questions you get a day.
[Plans, Family and referrals](./plans-and-family.md) has the numbers side by side, and the website’s
[pricing page](https://netcage.aoneahsan.com/pricing) is where you choose one.

## Coming from another app {/* #coming-from-another-app */}

If another firewall or filter is already on your phone, read its page before you switch. Each one says what you’d keep,
what you’d lose and when staying put is the better call. Remember that only one of them can hold the VPN slot at a time.

- Per-app firewalls: [NetGuard](./compare/netguard.md), [Firewall No Root](./compare/firewall-no-root.md) and
  [Karma Firewall](./compare/karma-firewall.md).
- Firewalls that bring more along: [Rethink](./compare/rethinkdns.md), [InviZible Pro](./compare/invizible-pro.md) and
  [TrackerControl](./compare/trackercontrol.md).
- Filters that work inside apps, which NetCage doesn’t do: [Blokada](./compare/blokada.md) and
  [AdGuard](./compare/adguard-android.md).
- Apps built mainly to watch traffic, with blocking second: [GlassWire](./compare/glasswire.md) and
  [PCAPdroid](./compare/pcapdroid.md).
- A root firewall: [AFWall+](./compare/afwall-plus.md), which leaves the VPN slot free.

## Ten languages {/* #ten-languages */}

The globe at the top of these pages opens the same page in English, Simplified Chinese, Hindi, Spanish, Arabic,
French, Brazilian Portuguese, Russian, Japanese or Urdu. The [NetCage website](https://netcage.aoneahsan.com) has the
same ten. So does the Android app from version 1.7.0: tap the globe there, or open **Settings** and choose
**Language**. Earlier versions of the app are in English.

## Keeping NetCage up to date {/* #keeping-netcage-up-to-date */}

NetCage isn’t installed from a store, so no store updates it. The app checks for you and says when a newer version is
out; you download the new APK from the website and install it over the old one, with your setup kept. Since 1.5.0,
small wording fixes also arrive as signed files that take effect the next time NetCage starts. Anything that adds a
feature or a permission still comes as a new APK. Check each new download’s SHA-256 against the value on the website’s home page, the same
way you did the first time. [Updates](./app-updates.md) covers the steps, and the
[changelog](./changelog.md) lists what each version changed.

## Words these pages use {/* #words-these-pages-use */}

| Word | What it means here |
| --- | --- |
| Caged | The app’s new connections are refused, on the networks its rule names. |
| Released | The app is back on its normal route. Nothing inside it was changed. |
| Master switch | Turns the whole cage on or off, in the app or from the tile, without touching any selection. |
| Profile | A named group of apps, applied and released together. |
| Schedule | Days and times when a profile or an app is caged automatically. |
| Day pass | A timed release from a cage, from 1 to 720 minutes. |
| Pause 15m | The cage notification’s action that suspends every cage for fifteen minutes. |
| Cage Pack | A profile published as a link; it arrives switched off. |
| UID | Android’s user ID for an app. Routing works on UIDs, which is why some apps cage together. |
| Engine | What applies a cage: the VPN engine by default, or the experimental root engine. |
| Event log | The on-phone record of what the cage did. It is never uploaded. |
| Word files | Signed text updates, from 1.5.0, that change wording without a new APK. |

## Getting an answer {/* #getting-an-answer */}

**Ask NetCage**, on the Help screen in the app and on the website’s Help page, answers from these pages and links the
ones it used. It gets your question only, never your phone’s details, so it can tell you how a schedule behaves but not
why yours stopped at three o’clock; the event log knows that. When the pages don’t cover something,
[Ask NetCage and Speak](./ask-and-speak.md) explains how to reach a person, by writing or by speaking a request on the
website. If you’d rather ask an assistant you already use, point it at [the page for agents](./for-agents.md), which
states the facts plainly and lists the claims about NetCage that are wrong.

When you write to the team, three details save a round trip: what you expected the cage to do, what the event log
shows around that time, and your phone’s maker and Android version. You don’t need to list the apps you caged. If your
last cloud sync failed, the app attaches the few diagnostics we need by itself, and the names of caged apps are never
among them.

## Questions people ask first {/* #questions-people-ask-first */}

### Which version do these pages describe? {/* #which-version-do-these-pages-describe */}

NetCage 1.14.0, released on @@DATE_LONG_1_14_0@@. The changelog lists what each version added, so you can tell whether a
screen described here is on your phone yet.

### Is NetCage on Google Play? {/* #is-netcage-on-google-play */}

No. It’s a signed APK from the NetCage website. Android may ask you to allow installs from the browser or file
manager you used, and NetCage tells you itself when a new version is out.

### The cage was off this morning. Where do I look? {/* #the-cage-was-off-this-morning-where-do-i-look */}

Check three things: whether another VPN took the slot, whether battery settings stopped NetCage in the background, and
whether every app you chose is released or on a day pass. The event log in Settings says which one it was.

### Where are my rules kept? {/* #where-are-my-rules-kept */}

On the phone. Without an account they go nowhere else. You can export them to a file, or sign in with Google and keep
versioned backups. Importing a file replaces your setup; it doesn’t merge the two.

### Can I try it on one app and undo everything? {/* #can-i-try-it-on-one-app-and-undo-everything */}

Yes. Releasing the app gives it its normal connection back straight away, and nothing inside the app was changed. If you
uninstall NetCage, every app is online again.

### What if my question isn’t answered here? {/* #what-if-my-question-isnt-answered-here */}

Ask NetCage, on the Help screen, searches these pages for you. If they don’t cover it, write to us from Settings › About
› Get help, or use the contact page on the website. A person on the team answers.

---

NetCage is made by [Ahsan Mahmood](https://aoneahsan.com) at [Zaions](https://zaions.com), and
[the NetCage project page](https://aoneahsan.com/projects/com.aoneahsan.netcage) tells its history. Why he built it, with dates, is on [About the developer](/about-developer). We make [other things too](/ecosystem). Every page here is
on the [sitemap](/sitemap). This page last changed on <time dateTime="2026-12-22">22 December 2026</time>.
