<div align="center">

<img src="images/icon-192.png" width="96" alt="ScamShield logo">

# ScamShield

### Check any message before you click.

Paste a suspicious SMS, link, screenshot or job offer and get a
**scam risk score (0–100)**, the red flags explained in plain English,
and the safe next step — entirely on your device.

[![Release](https://img.shields.io/badge/release-v2.0.1%20Guard-16a34a)](https://github.com/pratieeek/scamshield-app/releases/tag/v2.0.1)
[![Offline](https://img.shields.io/badge/offline-nothing%20uploaded-111827)](PRIVACY.md)
[![Held-out](https://img.shields.io/badge/job--scam%20recall%2042%25%20%C2%B7%20held--out-blue)](#honest-results)

Built by **Prateek Rai** · International · Free to install and use

<img src="images/scamshield-demo.gif" width="820" alt="ScamShield demo: paste a message, get a risk score with red flags">

**[⬇ Download ScamShield Guard v2.0.1](https://github.com/pratieeek/scamshield-app/releases/tag/v2.0.1)**
· **[User Guide](USER-GUIDE.md)** · **[Privacy](PRIVACY.md)** · **[Terms](TERMS.md)**

</div>

## What's new in v2.0.1 — ScamShield Guard
- **Update notifications (opt-in)**: turn on "Tell me about updates" and ScamShield checks weekly (tiny version.json, nothing about you sent) and tells you once per new version — banner/badge in browser, quiet notification on Android. Off by default. Older builds cannot be notified; update to v2.0 once.
- **Browser Guard** (Chrome/Edge/Firefox zip): small top banner before risky clicks, high-risk click paused with Go back (safe), webmail scam scan, safe sites silent.
- **Android Notification Guard** (APK, Android 8+, debug-signed): quiet warning in the notification tab — no sound, no vibration; share-to-check; no VIBRATE permission, INTERNET only for opt-in update check.
- Detection trained/evaluated on 888,556 public records: held-out job-scam recall 18% → 42%, live phishing 58% → 61%, Hindi/Hinglish patterns, family mode.
- Videos and screenshots: https://pratieeek.github.io/scamshield-app/#guard (Android clip is a labelled simulation; browser clip is a real Chrome test).
- Desktop checker installers remain v1.0.4 in earlier releases.

---

> This is the public **download** repository: install files, guide and
> screenshots only. The ScamShield source code is kept in a private
> repository.

## Why ScamShield?

Scam messages steal money worldwide every day, and most reuse the same
tricks: urgency, fake brands, shortened links, upfront fees, OTP
requests, QR “receive money” traps, task scams. ScamShield spots those
patterns before you click — privately, offline, and fast enough for
old hardware. No account, no uploads.

## Features

- **Risk score + plain-English red flags + safe next step** for SMS,
  email, chat messages, links and job offers
- **URL analysis** — fake-brand and digit look-alike domains, risky
  TLDs, IP links, punycode, shorteners, `@`-hidden destinations
- **Screenshot check** — on-device OCR (system Tesseract / browser text detection), never uploaded
- **Sender context** — optional sender + expected/known questions raise quiet scams
- **Update check** — user-initiated button asks GitHub for latest version
- **Phone-number check** — local shape analysis, no lookup
- **Multilingual hints** — Hindi/Hinglish, Spanish, French, German,
  Portuguese, Indonesian scam phrasing
- **Family mode** — simpler headline, big steps, larger text
- **Warn others** — copy a warning or a redacted scam report
- **Accessible** — screen-reader announcements, reduced motion,
  forced colours, AA contrast, large touch targets

| Empty state | High-risk result |
|---|---|
| ![ScamShield empty state](images/scamshield-empty.png) | ![ScamShield result](images/scamshield-app.png) |

## Download

| Platform | File | Notes |
|---|---|---|
| Windows 10/11 (64-bit) | `scamshield-1.0.4-windows-x64-setup.exe` | **Unsigned** — see warning below |
| macOS 11+ | `scamshield-1.0.4-macos-arm64.dmg` (Apple Silicon) / `-macos-intel.dmg` (Intel) | **Unsigned / not notarised** — see warning below |
| Android 7+ | `scamshield-1.0.4-android-arm64.apk` (armv7/x86_64 also available) | Debug-signed, not a Play Store build |
| Linux | `scamshield-1.0.4-linux.AppImage` / `.deb` / `.tar.gz` | AppImage double-click; tarball install script below |

All files are on the
[v1.0.4 release](https://github.com/pratieeek/scamshield-app/releases/tag/v2.0.1).

> ⚠️ **Unsigned builds — read before installing.** The Windows and
> macOS builds are not code-signed yet (signing certificates and
> Apple notarisation cost money), and the Android APK is not from
> Google Play. Your system will warn you: Windows SmartScreen
> ("Windows protected your PC" → *More info → Run anyway*), macOS
> Gatekeeper (right-click the app → *Open*, or System Settings →
> Privacy & Security → *Open Anyway*), Android ("install unknown
> apps" permission for your browser/files app). Only download from
> this repository's releases — never from a link someone sent you.
> That rule protects you from fake "ScamShield" downloads too.

## Install (Linux desktop app)

1. Download `scamshield-1.0.4.tar.gz` (or `.zip`) from the
   [latest release](https://github.com/pratieeek/scamshield-app/releases/tag/v2.0.1).
2. Extract it, then:

```bash
cd scamshield-1.0.4
./install.sh     # user install: app grid + `scamshield` command, no sudo
scamshield       # launch
./install.sh --uninstall
```

Screenshot OCR (optional): `sudo apt install tesseract-ocr`

📖 Full instructions: **[User Guide](USER-GUIDE.md)**

## Honest results

- **200/200 tests** in the private source repository
- **Held-out evaluation** (60 fresh cases, never tuned on):
  **80% recall, 0 false alarms**. Six subtle single-signal scams
  still score low — documented, not hidden
- Tuning set: 94 labelled cases, 0 false alarms

A score is a warning signal, not a guarantee. Always verify through
the official app/website you type yourself. Never share OTP/PIN/CVV.

## Privacy & security

- The checker runs **entirely on your device**; the shipped build
  sends nothing. Recent checks stay in on-device storage only.
- Optional feedback/report sharing is explicit and consent-based,
  with redaction before anything leaves the device.
- Details: [Privacy Policy](PRIVACY.md) · [Terms & Conditions](TERMS.md)

## Feedback

Use **Contact dev / Feedback** inside the app, or open an issue in
this repository. Please never paste a real OTP, PIN, CVV, card number
or password into a report.

## System requirements

- Windows 10/11 64-bit, macOS 11+ (Apple Silicon), Android 7+, or
  Linux desktop (GNOME/Zorin/Ubuntu family tested), 64-bit
- Linux: Python 3 with GTK4/WebKit (already present on GNOME desktops)
- Optional on Linux: `tesseract-ocr` for screenshot checking
- No account, no internet needed to check messages

## FAQ

**Does it upload my messages?** No — checking is fully offline and
on-device. See [PRIVACY.md](PRIVACY.md).

**Can it guarantee safety?** No. It flags known scam patterns; always
verify through the official app/website you type yourself.

**Windows / macOS / Android?** Unsigned builds are on the
[v1.0.4 release](https://github.com/pratieeek/scamshield-app/releases/tag/v2.0.1)
— see the unsigned-build warning in [Download](#download). Signed /
store builds come later.

## Support

- In-app: **Contact dev / Feedback**
- GitHub: open an issue in this repository
- Never paste a real OTP, PIN, CVV, card number or password
