---
title: "Checking a NetCage white-label licence"
sidebar_label: Checking a licence
description: "How anyone can check a NetCage white-label licence by its key or by the domain a licensed copy runs on, and what the check shows about that licence."
sidebar_position: 5
tags: [white-label, verification]
last_update:
  date: 2026-12-20
---

Every licensed copy carries a licence key, and its website serves a licence file. Anyone can check either on
the [verify page](https://netcage.aoneahsan.com/verify-license). Verification is run by our licensing service.

## By key {/* #by-key */}

Paste the key. The answer is one of: valid, issued and still being set up, revoked, or no licence with that
key. A valid licence shows who it is for, its platforms, its domains, when it was issued and when its updates
run until.

## By domain {/* #by-domain */}

Enter the host the copy's website runs on, such as `app.example.com`. The service fetches the licence file from
that host over HTTPS and checks the key it names. The answer says whether the domain is licensed, serves a
licence the domain is not covered by, serves a file that names no valid licence, serves no file, or could not
be reached.

## What should I do with the answer? {/* #what-should-i-do-with-the-answer */}

| The check says | What it means for you |
|---|---|
| Valid | The company named is licensed for the domains and platforms listed. If you buy or use the app from somebody else, ask them why |
| Issued and still being set up | The licence is paid for and the copy isn't out yet. A finished-looking app with this answer deserves a question |
| Revoked | The licence was ended, for use outside its terms or on a domain it didn't cover |
| No licence with that key | Check the key for typing mistakes first, then ask the seller for the certificate |
| The domain serves no file, or can't be reached | Nothing is proven either way. The site may be down or the file missing. Try the key |

The check is about the licence, not the file on your phone. It can't tell you whether an APK you downloaded was
altered. For that, compare the file's SHA-256 with the value its publisher gives.

## The licence file {/* #the-licence-file */}

A licensed copy's website serves `/.well-known/netcage-white-label-license.json`:

```json
{
  "$schema": "netcage-white-label-license",
  "product": "NetCage",
  "publicKey": "NETCAGE-WL-…",
  "client": "The buyer's company",
  "domain": "app.example.com",
  "verifyUrl": "https://netcage.aoneahsan.com/verify-license?key=NETCAGE-WL-…",
  "issuedAt": "…"
}
```

The same folder serves the licence certificate as `netcage-white-label-license.pdf`. We add both files when we
deploy the copy; the buyer does not write them.

## What a check never shows {/* #what-a-check-never-shows */}

An email address, a phone number or a price. Only what is public: the client's name, the licensed domains, the
platforms, the status and the dates.
