# ScamShield — Privacy Policy

**Effective date:** 26 December 2026
**Version:** 1.0
**Developer:** Prateek Rai ("ScamShield", "we", "us")
**Contact:** prateekrai607@gmail.com

ScamShield is a scam-message checker designed to work **entirely on
your device**. This policy explains, in plain English, what data the
app handles, what never leaves your device, and the two optional
actions that can send data — only when you explicitly choose to.

> **The short version:** No account. No analytics. No advertising.
> Nothing you paste is uploaded. Checking works offline. The only
> data that can ever leave your device is feedback you press *Send*
> on, or a redacted report you preview, consent to, and send.

---

## 1. What stays on your device

The following is processed locally and is **never uploaded** by
ScamShield:

| Data | How it is handled |
|---|---|
| Messages, links and job offers you paste | Analysed by the on-device rule engine; never sent anywhere |
| Screenshots you check | Read by on-device OCR (Tesseract); the image never leaves the device |
| Phone numbers you check | Local shape analysis only; no lookup, no network |
| Recent checks (last 10) | Stored only in local storage on your device; clearable in one click |
| Family-mode and welcome-note preferences | Stored only on your device |
| Community reports you save | Stored only on your device, redacted; nothing is uploaded |

The shipped app enforces this technically: its page policy forbids
network connections while checking (`connect-src 'none'`), pasted
scam links are never opened by the app, and external navigation is
refused by the desktop shell.

## 2. What ScamShield never does

- No accounts, sign-ups, or passwords.
- No analytics, advertising, tracking pixels, or third-party scripts.
- No sale, rental, or sharing of personal data with anyone.
- No automatic or background sending of your messages, reports, or
  usage data.
- No automatic training on your data.

## 3. Optional data you may choose to send

Two features can send data, **only** when you explicitly act. In the
current offline build, online sharing is switched off entirely;
feedback works by opening your own email app.

### 3.1 Feedback ("Contact dev / Feedback")

- Sent only when you press **Send**.
- Contains the feedback type, your message, and — only if you choose
  to provide it — a reply email address.
- Used solely to read, respond to, and improve ScamShield.
- **Never** used as training data and never shared for marketing.
- Please never include a real OTP, PIN, CVV, password, or full card
  number in feedback.

### 3.2 Consented scam reports (improving the checker)

- You first label a result (scam / legit / unsure), then see an exact
  **redacted preview**, tick a consent box, and press **Send**.
  Editing the message invalidates the preview and consent.
- Redaction happens on your device and again on the server: codes,
  card and phone numbers, email addresses, payment/UPI IDs, and link
  paths/queries are removed. Only the scam domain host may be kept.
- Reports carry **no name and no email address**.
- Every report is reviewed by a human before it can be used to write
  a general detection rule. There is no automatic training.
- If online sharing is not switched on in your build, the app tells
  you plainly and sends nothing.

## 4. Copying a report or warning

"Copy a scam report" and "warn others" prepare redacted text locally
for **you** to paste into an official channel (your bank, carrier, or
national fraud-reporting service). ScamShield itself sends nothing in
this flow; what you paste elsewhere is governed by that service's
privacy policy.

## 5. Rule updates

Scam patterns ship with the app as a versioned ruleset. Updates
arrive with a new app version, or as a rules file you choose to
import — never as silent background downloads, and never as a channel
for collecting your data.

## 6. Security

- Checking is offline by design; there is no server copy of your
  messages to breach.
- Pasted content is treated as hostile input: rendered as text only,
  length-capped, and never executed or opened.
- If/when the optional feedback/report service is deployed, it is
  owner-only: hashed admin credentials, two-factor/IP restrictions,
  brute-force lockout, encryption at rest, and a tamper-evident audit
  log. Production mode refuses to start without these protections.
- Downloads should only ever come from the official ScamShield
  release page. Current Windows/macOS/Android builds are unsigned, so
  your operating system will warn you before installing — see the
  download page for what to expect.

## 7. Data retention

- On-device data (recent checks, preferences, saved reports) remains
  until you clear it in the app or uninstall.
- Feedback you send is kept only as long as needed to handle it and
  improve the app, then deleted.
- Approved, consented scam reports may be kept in redacted form to
  maintain and evaluate detection rules. Because reports carry no
  name or email, they cannot be linked back to you.

## 8. Your choices and rights

- Use ScamShield fully without sending anything: checking, history,
  family mode, and report-copying all work offline.
- Clear recent checks at any time in the app.
- Withdraw consent by simply not sending — nothing is sent without
  your explicit action. For feedback you have already sent, email us
  to request access, correction, or deletion.
- Depending on where you live, you may have additional rights under
  laws such as India's DPDP Act, the GDPR, or similar regulations.
  Contact us and we will honour reasonable requests.

## 9. Children

ScamShield is a general-audience safety tool and does not knowingly
collect personal data from children. Family mode is designed so a
trusted adult can help a family member check a message.

## 10. Changes to this policy

If this policy changes, the new version will be published with the
app and on the download page, with the effective date updated above.
Material changes to what is sent will never apply retroactively to
data you sent under an earlier version.

## 11. Contact

Questions about privacy: **prateekrai607@gmail.com**

See also: [Terms & Conditions](TERMS.md) ·
[User Guide](https://github.com/pratieeek/scamshield-app/blob/main/USER-GUIDE.md)

© 2026 Prateek Rai. ScamShield — private by design.
