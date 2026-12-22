---
title: Setting up a licensed copy
description: "The order a licensed NetCage copy is set up in, from the licence email to the first published build, one step after another, with who does each of them."
sidebar_position: 3
tags: [white-label, setup]
last_update:
  date: 2026-12-20
---

Most of the waiting in a setup is for things only the buyer has. Gather these first and the rest goes in one pass:

| What we need from you | Why it matters |
|---|---|
| The app's name and icon | They appear on the phone's home screen, in Android's VPN settings and in the ongoing notification |
| A package name, such as `com.yourcompany.firewall` | Android and Google Play identify the app by it. It can't be changed once the app is published. The licence is issued for this name too, and the app sends it when it checks its licence, so send it with your order |
| Your colours | They replace NetCage's teal throughout the app |
| A domain or subdomain you control | It carries the privacy policy, the app's links and the licence file |
| A Google Play developer account, if you want a Play listing | The listing has to be yours. An APK on your own site needs no account |

## What order do the steps happen in? {/* #what-order-do-the-steps-happen-in */}

1. **The licence.** The buyer pays by bank transfer to our Wise account and sends us the transfer reference.
   Once we have confirmed the transfer, the buyer receives a licence key and a certificate by email.
2. **The brand.** The buyer sends the app name, icon, colours and package name, and the details of the
   developer account the app will be published under.
3. **The domain.** We connect the buyer's domain. It serves the privacy policy, the file Android reads to open
   NetCage's links in the app (`/.well-known/assetlinks.json`), and the licence file described in
   [Checking a licence](./verify-a-licence.md).
4. **The build.** We build and sign the app under the buyer's name, then submit it for the buyer's
   Google Play listing, subject to Google's review, or publish a signed APK on the buyer's site.
5. **Updates.** Each new NetCage release is rebuilt under the buyer's name for the six months that come with the
   licence, then for as long as a renewal runs. See [Updates and renewals](./updates-and-renewals.md).

## How do I know the setup is finished? {/* #how-do-i-know-the-setup-is-finished */}

Try it on a phone that has never had NetCage on it.

- Install the copy, cage a browser and try to load a page. The browser should say at once that it has no internet,
  while other apps carry on.
- Restart the phone with **Auto-start on boot** on, and check that the browser is still caged.
- Tap one of your own links. It should open in the app and not in a browser. If it doesn't, the `assetlinks.json` file
  is the first place to look.
- [Check the licence by domain](./verify-a-licence.md#by-domain). The answer should name your company.
