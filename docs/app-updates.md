---
title: "Updating the NetCage APK, step by step"
sidebar_label: Updates
description: "NetCage comes as an APK, so no store updates it for you. How to install a new version over the old one, why Android may refuse it, and what word files change."
sidebar_position: 8.6
tags: [updates, release]
last_update:
  date: 2026-12-20
---

NetCage tells you when a new version is out. The Update action opens the signed APK download from the NetCage website.

## Why does NetCage ask me to update? {/* #why-does-netcage-ask-me-to-update */}

A version has been replaced. For a normal update you’ll see "NetCage has a new version, required when you next open
it." For an urgent one, NetCage shows "This version has to be updated" with the reason, and stays on that screen until
it’s updated.

## How do I update NetCage? {/* #how-do-i-update-netcage */}

1. Use the Update action in the app, or return to the [NetCage website](https://netcage.aoneahsan.com/download).
2. Read [what changed](./changelog.md) if you’d like to know first. The [release feed](/feed) has the same list for a
   feed reader.
3. Compare the file’s SHA-256 with the value on the website’s home page.
4. Open the file and install it over your existing copy. Don’t uninstall first: removing the app removes the rules
   stored on this phone.
5. Open NetCage and check that the header still says **Cage active**. The apps you caged are online while the cage is
   down, so look before you put the phone away.

Keep a backup. Android will reject a replacement whose signing certificate differs from the installed copy, so export your setup before removing the old app, then import it after installing the new one.

## Why does Android refuse the new version? {/* #why-does-android-refuse-the-new-version */}

The usual reason is the signing certificate. Android installs an APK over another only if both were signed by the same
key. NetCage 1.14.0 uses the same certificate as 1.13.0, so that update goes straight over. A copy from somewhere other
than the NetCage website may not match, and Android is right to refuse it.

## Which changes arrive without a new APK? {/* #which-changes-arrive-without-a-new-apk */}

Corrections to wording, from version 1.5.0 on. NetCage fetches signed files with the corrected words when you open it
and uses them from the next start. New features and new permissions always need a new APK.
[The privacy page](./privacy.md#which-providers-can-receive-data) lists what that check sends.

## What if I’m offline? {/* #what-if-im-offline */}

NetCage keeps working. Nothing is blocked because a check couldn’t reach the server; an update NetCage already told
you about still applies the next time you open it.

## Does the website update the same way? {/* #does-the-website-update-the-same-way */}

Yes, and mostly without asking: an open tab moves to the new version on its next page change. If a version is
replaced, the site asks you to update; updating reloads the page.

Related: [Changelog](./changelog.md) · [Settings and data](./settings-and-data.md)
