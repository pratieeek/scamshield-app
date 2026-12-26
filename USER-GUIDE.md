# ScamShield User Guide

By **Prateek Rai** · v1.0.0

## 1. Check a message (30 seconds)
1. Copy the suspicious SMS, email, WhatsApp/Telegram message, link or job offer. **Do not click the link.**
2. Open ScamShield and paste it into **Message**.
3. Press **Check message** (or Ctrl+Enter).
4. Read the score:
   - **0–24 Safe** — no known scam pattern found. Still stay alert.
   - **25–49 Caution** — some warning signs. Verify independently.
   - **50–100 High risk** — do not click, pay, or share codes.
5. Follow the **Safe next step** shown in the result.

![ScamShield result](images/scamshield-app.png)

## 2. Check a screenshot
Use **Check a screenshot**, then paste, drop, or choose an image.
On Linux the desktop app reads it locally with Tesseract OCR
(`sudo apt install tesseract-ocr`). The image never leaves your device.

## 3. Check a phone number
Enter the number under **Phone-number check**. ScamShield analyses its
shape locally (premium-rate, satellite, fake/sequential digits).
It cannot prove who owns a number — caller ID can be spoofed.

## 4. Family mode
Turn on **Family mode** for a simpler headline, larger text and big
steps, plus a copyable “ask a trusted person” message. Good for
parents and grandparents. The app sends nothing.

## 5. Warn others safely
- **Copy warning** copies the score, top red flags and safe next step.
- **Copy a scam report** prepares a redacted report for the official
  channel (your bank, carrier, or national cybercrime portal).
- Codes, card numbers, emails and payment IDs are redacted first.

## 6. Feedback / contact the developer
Footer → **Contact dev / Feedback**. Choose review, bug, idea or
wrong result, write your message, and send. In the offline build this
opens your email app pre-filled — you stay in control of sending.

## 7. Help improve detection (optional, consent only)
After a check you may label it scam/legit, preview the exact redacted
copy, tick consent, and press Send. Nothing is sent automatically,
and no name or email is included. In the current public build,
sharing is not switched on until the owner deploys the API.

## Privacy
The checker runs entirely on your device and works offline.
Recent checks (last 10) stay in on-device storage; clear them any
time. See [PRIVACY.md](PRIVACY.md).

## Honest limits
A score is a warning signal, not a guarantee. New or subtle scams
may score low; a legitimate urgent message may score high. Always
verify through the official app or website that **you** type yourself —
never through a link in the message. Never share OTP, PIN or CVV.

## Install

Download from the
[v1.0.0 release](https://github.com/pratieeek/scamshield-app/releases/tag/v1.0.0)
only — never from a link in a message.

- **Windows:** `scamshield-1.0.0-windows-x64-setup.exe`
- **macOS (Apple Silicon):** `scamshield-1.0.0-macos-arm64.dmg`
- **Android:** `scamshield-1.0.0-android.apk`
- **Linux:** see the [README](README.md#install-linux-desktop-app)

> ⚠️ **These builds are unsigned.** Windows SmartScreen, macOS
> Gatekeeper and Android will warn you before installing
> (SmartScreen: *More info → Run anyway*; macOS: right-click →
> *Open*; Android: allow "install unknown apps" for your
> browser/files app). This is expected until signed/store builds
> are published — but it is also exactly what a fake download
> would ask, so only proceed for files from this repository.
