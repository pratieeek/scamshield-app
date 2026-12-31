# Changelog

## v2.0.2 — Android install fix (2026-12-31)
- Fixed: Android app would not install on Android 14+ phones (including ColorOS 17) — "App not installed". The v2.0.0/v2.0.1 APK was missing its min/target SDK declaration, so modern Android blocked it. v2.0.2 declares minSdk 26 / targetSdk 34 and installs normally (Android 8+).
- Same signing key as before, so existing installs update in place.
- Browser extension bumped to 2.0.2 to match. Desktop installers remain v2.0.1 for now.

## v2.0.1 — user-test fixes (2026-12-28)
- Mobile verdict auto-scrolls into view; legit bank SMS false alarm fixed; paste auto-checks; empty Check explains itself; extension battery timer fix; deferred scripts.
- First release delivered through v2.0 opt-in update notifications.

## v2.0.0 — Guard unified + update notifications (2026-12-28)
- Browser Guard + Android Guard + checker unified as v2.0. Opt-in weekly update check (version.json, off by default, quiet/dismissible). Older builds cannot be notified in-app.

## v1.5.0 — ScamShield Guard (2026-12-28)
- Browser Guard extension + Android Notification Guard (quiet, no vibration), share-to-check, family mode, Hindi/Hinglish patterns.
- Trained/evaluated on 888,556 public records; held-out job-scam recall 42%, live phishing 61%.
- Android APK debug-signed; extension manual install until store listings. Desktop installers still v1.0.4.


## v1.0.4 — security audit fixes (2026-12-26)

- Ethical-hacker audit of our own app/server/website: fixed Linux
  feedback email, redaction leaks (bare-domain tokens, labelled
  passwords, PAN/IBAN/wallet, formatted phones), unicode/defanged
  scam evasion, server audit-log flooding, rules-bundle ReDoS
  bypass, OCR decompression-bomb/timeout guards, Tauri navigation
  lock, extension session-only pending checks.
- 200/200 tests; held-out recall honestly unchanged at 80%,
  0 false alarms.


## v1.0.3 — paraphrase + platform update (2026-12-26)

- Paraphrase-resistant detection: job-equipment, guaranteed-returns,
  messenger-support-code, closed-unless-verify, family-bill and
  parcel-redelivery concept combos (previously scored 0).
- Sender context defaults to unexpected + unknown (change if wrong);
  normal chat is not warned on.
- Automatic weekly update check (GitHub releases API only, no message
  data) plus the manual button.
- OCR: browser text detection preferred on Android/Chrome; desktop
  shell finds Tesseract in usual Windows/Mac install locations;
  fallback gives exact install commands.
- Builds: Intel Mac (x86_64) and Linux AppImage/.deb added; Android
  arm64 + armv7 + x86_64 APKs.
- Feedback email now uses a plus-alias, not the bare personal address.
- 189/189 tests; tuning set 130 cases, 0 false alarms; held-out
  honestly unchanged at 80% recall / 0 false alarms (60 cases).

## v1.0.2 — brutal-rating update (2026-12-26)
- Subtle-scam detection: CEO/confidential vendor-payment fraud,
  pig-butchering (private trading group / mentor % returns),
  romance parcel/customs fees, and short "scan to receive refund" QR
  traps — previously scored 0, now Risky or higher. Legitimate
  near-misses (normal vendor payment, trading club, QR menu/pay at
  counter) stay low. Tuning set 120 cases, 0 false alarms; held-out
  still honestly 80% recall / 0 false alarms.
- Sender context: optional sender + expected/known-sender questions;
  unknown/unexpected/new-number and free-mail authority senders raise
  the score; known+expected can only lower it slightly.
- Screenshot OCR cross-platform: system Tesseract via the desktop
  shell (Windows/macOS/Linux), browser TextDetector where available,
  plain fallback instructions otherwise. Image never leaves device.
- User-initiated update check against GitHub releases (no silent
  auto-update, nothing sent about the user/messages).
- README consistency: 175/175 tests, 120 tuning cases, private-source
  wording corrected.

## v1.0.1 — final consumer audit (2026-12-26)
- New detection patterns for widely reported scripts: APK sideloading,
  secrecy/stay-on-the-call pressure, unpaid toll texts, crypto
  giveaways, fake-cheque jobs, family bail emergencies, crypto-ATM
  deposits, gift-card code harvesting and marketplace courier twists.
- Tuning set grown to 108 cases with near-miss legitimate messages;
  147/147 tests. Held-out recall unchanged at 80% with 0 false alarms
  (honest: the new patterns cover other scripts, not those misses).

## v1.0.0 — consumer-ready polish (2026-12-26)
- One consistent score scale everywhere (0–17 / 18–39 / 40–64 / 65–100); low scores no longer labelled "Safe".
- Simpler result screen; dead-end sharing UI removed from the public build.
- Recent checks off by default, redacted snippets only; Family mode prominent.
- Direct per-platform downloads, clear platform limits, checksum + update guidance, troubleshooting guide, concrete privacy retention/rights and terms.

## v1.0.0 — 2026-12-26
First public release. Professional README, user guide, screenshots and demo GIF. Includes server hardening (owner-only access): Admin token hash-only with
weak-token refusal, TOTP second factor (single-use codes), admin IP
allowlist (CIDR), brute-force lockout, AES-256-GCM encryption at
rest with rotation + migration tool, tamper-evident hash-chained
audit log, storage quotas, Host allowlist, stronger headers,
production fail-closed startup, systemd/Caddy deployment examples.
See `docs/11-server-hardening.md`. 140/140 tests, held-out 80% recall / 0 false alarms.

## v0.6.1 — 2026-12-26
Audit-fix release, UI design unchanged, nothing pushed/deployed.
Brand-impostor + multi-dot URL detection, redaction, consent
invalidation, server/installer/SW/CI hardening, regression tests
(`tests/audit.test.js`). 124/124 tests.

## v0.6.0 — 2026-12-26
Online-ready, UI design unchanged, nothing deployed or sent.
- Contact dev / Feedback panel (offline: pre-filled email app;
  online: API). Optional reply email, never training data.
- Consented training reports: label, redacted preview, consent tick,
  explicit Send. No identity fields; double redaction.
- Zero-dependency backend API: strict validation, honeypot, hashed-IP
  rate limits, CORS allowlist, admin moderation queue, JSONL storage.
- Human-in-the-loop training export (approved + consented only,
  unsure held back, deterministic held-out split). No auto-training.
- `tools/configure-online.js` switches API + CSP at deploy time.
- 111/111 tests. See `docs/10-online-feedback-training.md`.

## v0.5.0 — 2026-12-26
UI design unchanged; v0.5 modules wired into the app window.
- Phone-number check, family mode, on-device community reports.
- Browser extension (MV3, offline) + WhatsApp/Telegram prep.
- Held-out set (60 cases): recall 30% → 80%, 0 false alarms after
  general-pattern fixes tuned on new cases (never on held-out).
- Tuning set now 94 cases, 0 false alarms. 98/98 tests.
- No AI explanation feature.

## v0.4.0 — 2026-12-26
UI design unchanged. Everything around it got more professional:
- **Dataset-tuned engine:** 80-case labelled evaluation set
  (`data/dataset.json`, `npm run evaluate`). Fixed 9 false alarms on
  legitimate messages (bank OTP warnings, prize ceremony, bitcoin
  news, normal job ads…). Zero false alarms on the tuning set;
  QR-receive and other definitive scam steps now score as risky.
- **Onboarding:** first-run welcome note, dismissible, reopenable
  from "How it works".
- **Report a scam:** copies a ready-to-paste report for the official
  channel, with codes/numbers redacted. Nothing is sent by the app.
- **Privacy page:** in-app (`privacy.html`) and `PRIVACY.md`.
- **Accessibility:** screen-reader announcements, progressbar meter,
  reduced-motion, forced-colours, AA contrast, larger touch targets.
- **Installable PWA:** manifest + offline service worker (https),
  PNG icons — installs on Android today once hosted.
- **Rule-update structure:** versioned bundle format + strict
  validator (`src/rules-update.js`), no silent downloads.
- **Cross-platform prep:** Tauri shell config for Windows/macOS,
  macOS sandbox entitlements, Android config, CI workflow.
  Builds/signing/stores still need Prateek's accounts and keys.

## v0.3.0 — 2026-12-26
- More scam patterns, multilingual hints, screenshot OCR (local
  Tesseract), recent-checks history, share warning, versioned rules.

## v0.2.0 — 2026-12-26
- Professional flat redesign; native GTK4 desktop app with icon,
  app-grid entry and offline operation.

## v0.1.0 — 2026-12-26
- First version: offline rule engine + URL analysis, risk score,
  plain-English red flags, safe next step.
