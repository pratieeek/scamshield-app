<div align="center">

<img src="images/icon-192.png" width="96" alt="ScamShield logo">

# ScamShield

### Check any message before you click.

Paste a suspicious SMS, link, screenshot or job offer and get a
**warning score (0–100)**, the red flags explained in plain English,
and the safe next step — on your device.

[![Release](https://img.shields.io/badge/release-v2.0.2-16a34a)](https://github.com/pratieeek/scamshield-app/releases/tag/v2.0.2)
[![Offline](https://img.shields.io/badge/offline-nothing%20uploaded-111827)](PRIVACY.md)
[![Website](https://img.shields.io/badge/website-live-blue)](https://pratieeek.github.io/scamshield-app/)

Built by **Prateek** · International · Free to install and use

<img src="images/scamshield-demo.gif" width="820" alt="ScamShield demo: paste a message, get a warning score with red flags">

**[⬇ Download v2.0.2](https://github.com/pratieeek/scamshield-app/releases/tag/v2.0.2)**
· **[Website](https://pratieeek.github.io/scamshield-app/)**
· **[User Guide](USER-GUIDE.md)** · **[Privacy](PRIVACY.md)** · **[Terms](TERMS.md)**

</div>

> This is the public **download** repository: install files, guide and
> screenshots only. The ScamShield source code is kept in a private
> repository.

## What's new in v2.0.2

- **Android install fixed** — v2.0.0/v2.0.1 would not install on
  Android 14+ phones (including ColorOS 17): "App not installed".
  The APK was missing its min/target SDK declaration. v2.0.2 fixes
  it (minSdk 26 / targetSdk 34, Android 8+), same signing key, so
  existing installs update in place. Browser Guard bumped to 2.0.2
  to match; desktop installers remain v2.0.1 for now.

- **Desktop app updated to v2.0.1** — Windows, macOS and Linux
  installers now match Android and browser: simple one-box UI,
  verdict-first result, paste auto-check, "Simple words for parents"
  family mode, and the trained detection engine.
- **Browser Guard** (Chrome / Edge / Firefox): small top banner
  before risky clicks, high-risk click paused with **Go back (safe)**,
  webmail scam scan, safe sites stay silent.
- **Android Notification Guard** (APK, Android 8+): quiet warning in
  the notification tab — no sound, no vibration; share-to-check.
  No VIBRATE permission; INTERNET only for the opt-in update check.
- **Update notifications (opt-in, off by default)**: turn on
  "Tell me about updates" and ScamShield checks weekly (tiny
  `version.json`, nothing about you sent) and tells you once per new
  version. No silent auto-update. Older builds cannot be notified —
  update to v2.0.2 once manually.
- **Detection** trained/evaluated on 888,556 public records:
  held-out job-scam recall 18% → 42%, phishing-URL recall 65.6%,
  Hindi/Hinglish patterns, legitimate bank SMS false alarm fixed.
- Videos and screenshots: https://pratieeek.github.io/scamshield-app/#guard
  (Android clip is a labelled simulation; browser clip is a real
  Chrome test).

## Store status

- **Firefox Add-ons**: ScamShield Guard v2.0.1 submitted, awaiting review.
- **Microsoft Edge Add-ons**: live (v2.0.1 listing; v2.0.2 zip below).
- Until store listings go live, install the browser zips from the
  [v2.0.2 release](https://github.com/pratieeek/scamshield-app/releases/tag/v2.0.2)
  (developer mode / load unpacked).

## Why ScamShield?

Scam messages steal money worldwide every day, and most reuse the same
tricks: urgency, fake brands, shortened links, upfront fees, OTP
requests, QR "receive money" traps, task scams. ScamShield spots those
patterns before you click — privately, offline, and fast enough for
old hardware. No account, no uploads.

## Features

- **Warning score + plain-English red flags + safe next step** for SMS,
  email, chat messages, links and job offers. A low score means
  "no strong signals found" — never a guarantee of safety.
- **Browser Guard** — hover/click link warnings, webmail scan,
  trusted-site list, sensitivity settings, right-click check
- **Android Guard** — quiet notification warnings, share-to-check
- **URL analysis** — fake-brand and look-alike domains, risky TLDs,
  IP links, punycode, shorteners, `@`-hidden destinations
- **Screenshot check** — on-device OCR, never uploaded
- **Multilingual hints** — Hindi/Hinglish and other scam phrasing
- **Family mode** — simpler headline, big steps, larger text
- **Accessible** — screen-reader announcements, reduced motion,
  AA contrast, large touch targets

| Empty state | High-risk result |
|---|---|
| ![ScamShield empty state](images/scamshield-empty.png) | ![ScamShield result](images/scamshield-app.png) |

## Download v2.0.2 (desktop v2.0.1)

Android/browser files: **[v2.0.2 release](https://github.com/pratieeek/scamshield-app/releases/tag/v2.0.2)**
(checksums in `SHA256SUMS-v2.0.2.txt`). Desktop installers:
**[v2.0.1 release](https://github.com/pratieeek/scamshield-app/releases/tag/v2.0.1)**.

| Platform | File | Notes |
|---|---|---|
| Windows 10/11 (64-bit) | `ScamShield_2.0.1_x64-setup.exe` / `ScamShield_2.0.1_x64_en-US.msi` | **Unsigned** — see warning below |
| macOS (Apple Silicon) | `ScamShield_2.0.1_aarch64.dmg` | **Unsigned / not notarised** |
| macOS (Intel) | `ScamShield_2.0.1_x64.dmg` | **Unsigned / not notarised** |
| Linux (64-bit) | `ScamShield_2.0.1_amd64.AppImage` / `ScamShield_2.0.1_amd64.deb` | AppImage: make executable, double-click |
| Android 8+ | `scamshield-guard-2.0.2-android.apk` | Debug-signed, not a Play Store build |
| Chrome | `scamshield-guard-chrome-2.0.2.zip` | Load unpacked (developer mode) |
| Edge | `scamshield-guard-edge-2.0.2.zip` | Live on Edge Add-ons (v2.0.1 listing) |
| Firefox | `scamshield-guard-firefox-2.0.2.zip` | Submitted to Firefox Add-ons, awaiting review |

> ⚠️ **Unsigned builds — read before installing.** Windows/macOS
> builds are not code-signed yet, and the Android APK is not from
> Google Play. Your system will warn you: Windows SmartScreen
> ("Windows protected your PC" → *More info → Run anyway*), macOS
> Gatekeeper (right-click → *Open*, or System Settings → Privacy &
> Security → *Open Anyway*), Android ("install unknown apps" for your
> browser/files app). Only download from this repository's releases —
> never from a link someone sent you. That rule protects you from
> fake "ScamShield" downloads too.

## Honest results

- Detection trained/evaluated on **888,556 public records**
- Held-out job-scam recall **42%** (was 18%), phishing-URL recall
  **65.6%**, live phishing **61%** — subtle scams can still score low
- A score is a warning signal, not a probability and not a guarantee.
  Always verify through the official app/website you type yourself.
  Never share OTP/PIN/CVV.

## Privacy & security

- Checking runs **on your device**; messages and pages are not uploaded.
- Optional online intel downloads only a scam-domain list; optional
  update check downloads only a tiny version file. Both can be off.
- Details: [Privacy Policy](PRIVACY.md) · [Terms & Conditions](TERMS.md)

## Feedback

Use **Contact dev / Feedback** inside the app, or open an issue in
this repository. Please never paste a real OTP, PIN, CVV, card number
or password into a report.

## System requirements

- Windows 10/11 64-bit, macOS 11+, Android 8+, or Linux desktop 64-bit
- Chrome / Edge / Firefox for Browser Guard
- No account, no internet needed to check messages

## FAQ

**Does it upload my messages?** No — checking is on-device.
See [PRIVACY.md](PRIVACY.md).

**Can it guarantee safety?** No. It flags known scam patterns; always
verify through the official app/website you type yourself.

**Is it on the stores yet?** Firefox: submitted, awaiting review.
Edge: submission in progress. Chrome Web Store and Play Store: later.

---

Built by **Prateek**.
