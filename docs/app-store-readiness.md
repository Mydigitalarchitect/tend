---
document: app-store-readiness
project: Tend
author: Paige (Tech Writer)
date: 2026-07-04
---

# Tend — App Store Readiness

Tend is intended for App Store release, not a throwaway prototype.

## Production behavior rules

- **No mock partner** — no fake in-app messages, bot replies, or simulated "partner received."
- **Real share only** — couple path uses `Share.share()`; success = user completed share or chose private save.
- **No mock check-in data** — empty states are real empty states.
- **Local-first v1** — no required network; do not show fake "syncing."
- **Visual placeholders only** — icon/splash temp assets must be labeled in repo README until final.

## MVP scope guardrails

- Keep MVP fully local unless Ds explicitly approves backend, auth, push, or analytics.
- If a feature requires cloud (partner bilateral reveal), **stop at v1 boundary** — ship share sheet instead.

## Legal & safety

- Display: "Tend is not therapy or medical advice."
- Profile: link to crisis resources (988 US / local equivalent note in copy)
- No claims: "save your marriage," "prevent divorce," compatibility scores

## App Store metadata (draft)

| Field | Draft |
|-------|-------|
| Name | Tend — Relationship Practice |
| Subtitle | Show up for love, daily |
| Category | Health & Fitness or Lifestyle |
| Age | 12+ |
| Privacy | Data not collected (v1 local-only) |

## Pre-submission checklist

- [ ] Real device test: solo + couple share flows
- [ ] No debug mock flags in production bundle
- [ ] Privacy nutrition label matches local-only storage
- [ ] Screenshots from Figma-approved frames
- [ ] Delete data flow works (GDPR-style user control)

## Tests vs runtime

- Jest fixtures for check-in arrays OK for `weeklyMirror` tests
- Runtime must not depend on fixture data
