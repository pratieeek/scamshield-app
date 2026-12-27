# ScamShield — Privacy Policy

**Effective date:** 26 December 2026
**Version:** 1.0
**Developer:** Prateek Rai ("ScamShield", "we", "us")
**Contact:** prateekrai607+scamshield@gmail.com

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
| Screenshots you check | Read by on-device OCR (system Tesseract / browser text detection); the image never leaves the device |
| Update check | At most once a week on launch, or when you press "Check for updates": one request to GitHub's public API for the latest version number. No message, account or device data is sent; GitHub sees your IP address as with any web request |
| Phone numbers you check | Local shape analysis only; no lookup, no network |
| Recent checks (off by default) | Only if you turn them on: a redacted snippet (no codes/numbers/emails) in local storage; turning off or Clear history erases them |
| Family-mode and welcome-note preferences | Stored only on your device |
| Community reports you save | Stored only on your device, redacted; nothing is uploaded |

The shipped app enforces this technically: its page policy allows network connections only to GitHub's
public releases API for the update check
(`connect-src https://api.github.com`) — checking itself sends
nothing — pasted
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

## 7. Data retention (concrete periods)
- **Checks:** never leave the device; nothing to retain.
- **Recent checks:** off by default; if enabled, redacted snippets stay until you clear them or turn the toggle off.
- **Feedback email:** kept in the developer's mailbox for at most **12 months**, then deleted, unless an ongoing conversation needs it longer.
- **Consented training reports:** the public build cannot send them (no server deployed). If/when the API launches, this policy will be updated *before* launch with the exact retention period; reports will be reviewed by a human and never sold.
- **Website/downloads:** hosted on GitHub Pages/GitHub Releases; GitHub may log IP addresses and downloads under GitHub's own privacy policy. ScamShield adds no analytics or trackers. The website's downloads counter asks GitHub's public API for the release download count (your browser contacts api.github.com; no cookies or identifiers are sent by ScamShield, and the count is cached on your device for a few hours). Website visit counting is not switched on; if privacy-friendly counting is added later, this policy will be updated first.
- **Website reviews:** the review form has no server. It opens your own email app with the review pre-filled (or copies it); nothing is sent until you send that email. Reviews are moderated by the developer and published only with the consent ticked in the form; you can ask for removal at any time.

## 8. Your choices and rights
- Erase on-device data any time: **Clear history**, turn recent checks off, or uninstall.
- To access or delete feedback you emailed, write to the contact address below from the same email; the developer will confirm and delete within **30 days** (usually much sooner). Identity is verified simply by replying from that address — never send ID documents, OTPs or passwords.
- Depending on where you live you may also have rights under laws such as India's DPDP Act or the EU/UK GDPR, including complaining to your local data-protection authority.

## 9. Children
ScamShield is for users **13 and over** (or the minimum digital-consent age in your country, if higher). It collects no personal data from anyone, including children. Family mode is designed so a trusted adult can help a family member check a message. If you believe a child sent feedback, contact us and it will be deleted.

## 10. Changes to this policy

If this policy changes, the new version will be published with the
app and on the download page, with the effective date updated above.
Material changes to what is sent will never apply retroactively to
data you sent under an earlier version.

## 11. Contact

Questions about privacy: **prateekrai607+scamshield@gmail.com**

See also: [Terms & Conditions](TERMS.md) ·
[User Guide](https://github.com/pratieeek/scamshield-app/blob/main/USER-GUIDE.md)

© 2026 Prateek Rai. ScamShield — private by design.
