<div align="center">

<img src="images/icon-192.png" width="96" alt="ScamShield logo">

# ScamShield

### Check any message before you click.

Paste a suspicious SMS, link, screenshot or job offer and get a
**scam risk score (0–100)**, the red flags explained in plain English,
and the safe next step — entirely on your device.

[![Release](https://img.shields.io/badge/release-v1.0.0-16a34a)](https://github.com/pratieeek/scamshield-app/releases/tag/v1.0.0)
[![Offline](https://img.shields.io/badge/offline-nothing%20uploaded-111827)](PRIVACY.md)
[![Held-out](https://img.shields.io/badge/held--out-80%25%20recall%20%C2%B7%200%20false%20alarms-blue)](#honest-results)

Built by **Prateek Rai** · International · Free to install and use

<img src="images/scamshield-demo.gif" width="820" alt="ScamShield demo: paste a message, get a risk score with red flags">

**[⬇ Download ScamShield v1.0.0](https://github.com/pratieeek/scamshield-app/releases/tag/v1.0.0)**
· **[User Guide](USER-GUIDE.md)** · **[Privacy](PRIVACY.md)**

</div>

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
- **Screenshot check** — local OCR (Tesseract), fully offline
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

## Install (Linux desktop app)

1. Download `scamshield-1.0.0.tar.gz` (or `.zip`) from the
   [latest release](https://github.com/pratieeek/scamshield-app/releases/tag/v1.0.0).
2. Extract it, then:

```bash
cd scamshield-1.0.0
./install.sh     # user install: app grid + `scamshield` command, no sudo
scamshield       # launch
./install.sh --uninstall
```

Screenshot OCR (optional): `sudo apt install tesseract-ocr`

📖 Full instructions: **[User Guide](USER-GUIDE.md)**

## Honest results

- **140/140 tests** in the private source repository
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
- Details: [PRIVACY.md](PRIVACY.md)

## Feedback

Use **Contact dev / Feedback** inside the app, or open an issue in
this repository. Please never paste a real OTP, PIN, CVV, card number
or password into a report.

## System requirements

- Linux desktop (GNOME/Zorin/Ubuntu family tested), 64-bit
- Python 3 with GTK4/WebKit (already present on GNOME desktops)
- Optional: `tesseract-ocr` for screenshot checking
- No account, no internet needed to check messages

## FAQ

**Does it upload my messages?** No — checking is fully offline and
on-device. See [PRIVACY.md](PRIVACY.md).

**Can it guarantee safety?** No. It flags known scam patterns; always
verify through the official app/website you type yourself.

**Windows / macOS / Android?** Cross-platform builds are prepared in
the private source repository and will be published here when signed
builds are ready.

## Support

- In-app: **Contact dev / Feedback**
- GitHub: open an issue in this repository
- Never paste a real OTP, PIN, CVV, card number or password
