# Changelog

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
First public release.
- Offline scam checker: risk score, plain-English red flags, safe next step
- URL, screenshot (OCR) and phone-number checks
- Multilingual scam-phrasing hints, family mode, warn-others tools
- Accessible UI, feedback/contact-dev, consent-only report sharing design
- 140/140 tests; held-out evaluation 80% recall, 0 false alarms
