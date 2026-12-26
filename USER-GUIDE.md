# ScamShield User Guide

By **Prateek Rai** · v1.0.3

## 1. Check a message (30 seconds)
1. Copy the suspicious SMS, email, WhatsApp/Telegram message, link or job offer. **Do not click the link.**
2. Open ScamShield. If checking for a parent/grandparent, turn on **Family mode** at the top of the Message panel first.
3. Paste into **Message** and press **Check message** (or Ctrl+Enter).
4. Read the score (the score is a warning signal, **not** a probability and never a guarantee):
   - **0–17 No strong signals found** — not a guarantee. Stay alert; new scams can score low.
   - **18–39 Some warning signs** — pause and verify through an official channel.
   - **40–64 Risky** — do not use links/numbers in the message; verify in the official app you open yourself.
   - **65–100 High risk** — do not click, reply, pay, or share codes.
5. Follow the **Safe next step** shown in the result.

![ScamShield v1.0.3 result](images/scamshield-app.png)

## 2. Which download do I choose?
Download **only** from https://github.com/pratieeek/scamshield-app/releases/tag/v1.0.3
- **Windows 10/11 (64-bit):** `scamshield-1.0.3-windows-x64-setup.exe` — choose this one. (The `.msi` is only for IT-managed installs.)
- **Mac:** Apple Silicon `scamshield-1.0.3-macos-arm64.dmg` · Intel `scamshield-1.0.3-macos-intel.dmg` — choose your chip (Apple menu → About This Mac).
- **Android:** `scamshield-1.0.3-android-arm64.apk` (most phones). Older 32-bit: `-android-armv7.apk`; emulator/Chromebook x86: `-android-x86_64.apk`.
- **Linux:** `scamshield-1.0.3-linux.AppImage` (double-click, make executable if asked) or `.deb` for Ubuntu/Debian; tar.gz + `./install.sh` also available.
- **iPhone/iPad:** no app yet. Do not install look-alike apps claiming to be ScamShield.

### Verify your download (checksum, 1 minute)
1. Download `SHA256SUMS.txt` from the same release.
2. Windows: `certutil -hashfile scamshield-1.0.3-windows-x64-setup.exe SHA256` · Mac/Linux: `shasum -a 256 <file>` / `sha256sum <file>` · Android: use a file-hash app, or skip only if you downloaded from the link above.
3. The long code printed must match the line for your file in `SHA256SUMS.txt` exactly. If it differs, delete the file — do not install it.

### Install warnings (unsigned builds) — troubleshooting
Builds are not yet code-signed, so your device will warn. This is expected **only** for files from the official release above:
- **Windows SmartScreen:** *More info → Run anyway*.
- **macOS Gatekeeper:** right-click the app → *Open* → *Open*.
- **Android:** allow “Install unknown apps” for your browser/files app, install, then turn the permission back off.
- If a warning appears for a file someone sent you by chat/email, **do not install it** — that is exactly how scams spread.

### Sender context (optional, recommended)
Quiet scams often look normal as text. Fill in the sender and the two
questions ("Were you expecting this?" / "Sender you know?"): an unknown,
unexpected sender — or a "CEO" writing from a free Gmail address — raises
the score, while an expected message from a known contact lowers it a
little. It can never erase real red flags.

## 3. Check a screenshot
Use **Check a screenshot**, then paste, drop, or choose an image.
Screenshot text is read **on your device**: desktop builds use the system
Tesseract OCR if installed (`sudo apt install tesseract-ocr` on Linux;
Tesseract installers exist for Windows/Mac), and browsers with built-in
text detection (Chrome/Edge on many Android phones) use that. If neither
is available, ScamShield says so and tells you how to copy text from the
photo (long-press the text) and paste it instead. The image never leaves
your device.
Troubleshooting: use PNG/JPG under 8 MB; crop to the message text; if OCR
misreads, paste the text manually.

## 4. Check a phone number
Enter the number with country code. ScamShield analyses its shape locally
(premium-rate, satellite, fake/sequential digits). It cannot prove who owns
a number — caller ID can be spoofed.

## 5. Family mode
Turn on **Family mode** (top of the Message panel) for a simpler headline,
larger text and big steps, plus a copyable “ask a trusted person” message.

## 6. Warn others / report
- **Copy result to warn someone** copies score, top red flags, safe next step.
- **Copy a scam report** prepares a redacted report for your bank, carrier,
  or national cybercrime portal. Codes/numbers/emails are redacted first.

## 7. Feedback / contact the developer
Footer → **Contact dev / Feedback**. In the offline build this opens your
email app pre-filled; if no email app is set up, use **Copy instead** and
paste it into any email/webmail. Never include a real OTP/PIN/card number.
Feedback is read by the developer; typical reply within a few days, no
guaranteed response time.

## 8. History & privacy on shared devices
Recent checks are **off by default**. If you turn them on, only a redacted
snippet (no codes/numbers/emails) is kept on this device; turn the toggle
off or press **Clear history** to erase. **Clear** also wipes the message,
phone and feedback boxes. See [PRIVACY.md](../PRIVACY.md).

## 9. Updates
Scam patterns change. There is no silent auto-update. Press
**Check for updates** in the app footer: it asks GitHub for the latest
release version (only when you press it; nothing about you or your
messages is sent) and tells you if a newer build exists. Install updates
from the official link only.

## 10. Uninstall
Windows: Settings → Apps → ScamShield. Mac: drag ScamShield to Trash.
Android: long-press → Uninstall. Linux: `./install.sh --uninstall`.

## Honest limits
A score is a warning signal, not a guarantee: in held-out testing about
1 in 5 subtle scams scored below the warning line, and a legitimate urgent
message may score high. The interface is English; multilingual support is
scam-phrase hints. Always verify through the official app/website **you**
type yourself. Never share OTP, PIN or CVV.
