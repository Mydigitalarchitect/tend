---
document: prd
project: Tend
author: John (PM)
date: 2026-07-05
status: draft-for-review
version: 0.2
changelog:
  - "0.2 (2026-07-05): ICP map, onboarding v2.2, drift/scenario tiers, analytics FRs"
  - "0.1 (2026-07-04): Initial v1 scope"
inputDocuments:
  - tend/docs/product-brief.md
  - tend/docs/customer-outcome.md
  - tend/docs/icp-map.md
  - tend/docs/analytics-spec.md
  - _bmad-output/planning-artifacts/research/market-relationship-sustenance-app-research-2026-07-04.md
---

# Tend — Product Requirements Document (v0.2)

## 1. Overview

**Product:** Tend — daily relationship practice app (Expo / React Native).  
**v1.0 goal:** Ship **ICP-1 (Solo preparer)** + **ICP-2 (Connected couple)** with local-first persistence and zero mock runtime paths.  
**v1.1 goal:** Drift scenarios (ICP-3–8), partner bilateral sync, notifications opt-in.

See [icp-map.md](./icp-map.md) for full customer profiles.

## 2. Goals & non-goals

### Goals

- G1: User completes first check-in within 3 minutes of install (`first_checkin_completed`)
- G2: Couple users can complete daily practice and optionally share via system share sheet
- G3: Weekly pattern summary delivers neutral mirror copy (solo path)
- G4: All user-facing strings from `lib/copy/en.ts`
- G5: Onboarding v2.2 delivers first check-in before empty home (inverted onboarding)

### Non-goals

- NG1: Dating matching / discovery
- NG2: AI coaching, clinical therapy
- NG3: In-app bilateral partner sync in **v1.0** (v1.1)
- NG4: Push notifications in **v1.0** (N1 designed; ship v1.1)
- NG5: Monetization in **v1.0**
- NG6: Drift scenario homes B11–B17 in **v1.0** (Figma preview only)

## 3. User personas & ICPs

| ID | Persona | Scenario | Release |
|----|---------|----------|---------|
| ICP-1 / P1 | Alex, 32, single | Solo · Preparing | v1.0 |
| ICP-2 / P2 | Jordan, 29, coupled | Couple · Connected | v1.0 |
| ICP-3–8 | See icp-map.md | Drift / dating / LDR / etc. | v1.1 |

## 4. Functional requirements

### Onboarding (v2.2)

| ID | Requirement | Priority | Release |
|----|-------------|----------|---------|
| FR-001 | Welcome + moment strip (A1) | P0 | v1.0 |
| FR-002 | Scenario picker: min Preparing + Connected (A2) | P0 | v1.0 |
| FR-003 | Persist scenario + path locally | P0 | v1.0 |
| FR-004 | Mini check-in O1–O2 before home | P0 | v1.0 |
| FR-005 | Optional name O3 (skip OK) | P1 | v1.0 |
| FR-006 | Route to checked-in home B5/B8, not empty B3 | P0 | v1.0 |
| FR-007 | Additional scenarios on A2 (dating, busy, LDR, rough patch) | P1 | v1.1 |
| FR-008 | Notifications opt-in N1 after onboarding | P2 | v1.1 |

### Daily check-in — Solo

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-010 | Scenario-specific prompt (pool ≥ 14, rotation) | P0 |
| FR-011 | Energy tags — max 3 | P0 |
| FR-012 | Optional reflection, max 280 chars | P0 |
| FR-013 | Optional micro-commitment | P1 |
| FR-014 | Completion affirmation — no score | P0 |
| FR-015 | One check-in per calendar day | P0 |

### Daily check-in — Couple

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-020 | Daily appreciation / connection prompt | P0 |
| FR-021 | User writes response | P0 |
| FR-022 | Share via native share sheet — real delivery | P0 |
| FR-023 | Store check-in locally; journal history | P0 |
| FR-024 | Invite partner (UI; sync v1.1) | P1 |
| FR-025 | No fake in-app partner thread | P0 |
| FR-026 | Save privately path (C-01) | P0 |

### Home routing

| ID | Requirement | Priority | Release |
|----|-------------|----------|---------|
| FR-030 | Resolve home variant from scenario + state | P0 | v1.0 |
| FR-031 | Solo missed days → B7; couple → B10 | P1 | v1.1 |
| FR-032 | Long absence (14+ d) → B16 copy | P2 | v1.1 |
| FR-033 | Drift/scenario homes B11–B17 | P2 | v1.1 |

Implementation: `lib/routing/homeVariant.ts` per Figma Conditional matrix.

### Patterns

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-040 | After 7 days, weekly mirror | P1 |
| FR-041 | Neutral language only | P0 |
| FR-042 | Empty state E1 | P0 |
| FR-043 | Couple drift mirror E7 | P2 | v1.1 |

### Profile

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-050 | Practice count (not punitive streak) | P0 |
| FR-051 | Change scenario (F7) | P1 |
| FR-052 | Export JSON | P2 |
| FR-053 | Delete all data (two-step) | P0 |

### Navigation

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-060 | Tabs: Home, Journal, Patterns, Connect, Profile | P0 |
| FR-061 | Check-in stack from Home | P0 |

### Analytics (spec only v1.0)

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-070 | `trackEvent` port; no-op in v1.0 prod | P1 |
| FR-071 | Emit `first_checkin_completed` | P0 |
| FR-072 | Onboarding funnel events per analytics-spec | P1 |
| FR-073 | Week-2 pulse modal | P2 | v1.1 |

## 5. Non-functional requirements

(Unchanged from v0.1 — see NFR-001–008)

## 6. Release tiers

| Tier | ICPs | Scenarios | Backend |
|------|------|-----------|---------|
| **v1.0** | 1, 2 | Preparing, Connected | None |
| **v1.1** | 3–8 | + Dating, Busy, LDR, Rough patch, New together | Supabase sync |
| **v2** | All | Premium P1 | RevenueCat |

## 7. Acceptance criteria (v1.0 release)

- [ ] New user: onboarding v2.2 + first check-in < 3 min
- [ ] Couple share via real share sheet
- [ ] Home routing correct for S-01, S-07, X-03
- [ ] `npm run validate` passes
- [ ] No mock runtime paths
- [ ] Edge P0 from tend-edge-cases.md

## 8. Traceability

| Outcome | Requirements |
|---------|--------------|
| Self before partner | FR-010–015, FR-025, FR-026 |
| Inverted onboarding | FR-004–006 |
| Pattern mirror | FR-040–041 |
| Drift without shame | FR-031–033 (v1.1), FR-030 |
| Measurable activation | FR-071, G1 |

## 9. References

- [icp-map.md](./icp-map.md)
- [analytics-spec.md](./analytics-spec.md)
- [figma-user-journey.md](./figma-user-journey.md)
- [feature-debt-matrix.md](../_bmad-output/planning-artifacts/tend-feature-debt-matrix.md)
