---
document: icp-map
project: Tend
author: John (PM) + Ds
date: 2026-07-05
status: source-of-truth
supersedes: implicit personas in PRD §3 only
related:
  - customer-outcome.md
  - PRD.md
  - figma-user-journey.md
  - ../_bmad-output/planning-artifacts/tend-feature-debt-matrix.md
---

# Tend — Ideal Customer Profile (ICP) Map

**Purpose:** Single source of truth for who we serve, what job they hire Tend for, which features satisfy that job, and ship status (Figma / code).

**North star (all ICPs):** Show up daily for short self-awareness and gentle connection so you sustain each other instead of slowly eroding each other.

---

## Anti-personas (never optimize for)

| Anti-persona | Why not |
|--------------|---------|
| Swipe / match seeker | Different product category |
| Partner fixer / diagnoser | Violates self-before-partner |
| Crisis / abuse needing intervention | Safety exit only; not therapy |
| Score / streak competitor | Punitive; market complaints |
| AI therapist seeker | Regulatory + brand |

---

## ICP summary

| ID | Name | v1 ship | Primary scenario | Figma entry | Activation metric |
|----|------|---------|------------------|-------------|-------------------|
| **ICP-1** | Solo preparer | ✅ | Preparing | A2 → O1 → B5 | `first_checkin_completed` |
| **ICP-2** | Connected couple | ✅ | Connected | A2 → O1-c → B8 | `first_checkin_completed` + optional `share_initiated` |
| **ICP-3** | Fine but distant | v1.1 | Connected + B11 | B11 → D1 | D7 retention |
| **ICP-4** | Busy season | v1.1 | Busy | B12 → D1 | Check-in on busy days |
| **ICP-5** | Long distance | v1.1 | LDR | B13 → D1 | Share / invite rate |
| **ICP-6** | Rough patch | v1.1 | Rough patch | B14 → D1 | Private save rate (no blame) |
| **ICP-7** | Dating with intention | v1.1 | Dating | B17 → C1 | D1 on dating path |
| **ICP-8** | Partner asymmetric | v1.1 | Connected + H4 | H4 → I1/I4 | Solo path continues (F-02) |

---

## ICP profiles (detail)

### ICP-1 · Solo preparer

| Field | Value |
|-------|-------|
| **Archetype** | Alex, 28–38, single or between relationships |
| **Job** | Build how I show up for love with structured practice, not endless journaling |
| **Pain** | "Work on yourself" becomes vague; no daily rhythm |
| **Trigger** | Breakup recovery, intentional singleness, pre-dating prep |
| **Objections** | "Another wellness app"; fear of woo |
| **Features** | Solo C1–C5, Journal, Patterns E1–E8, B7/B16 return, O1 mini onboarding |
| **Copy tone** | "How did I show up?" not attachment labels |
| **Success** | D1 check-in ≥60%, D7 ≥35%, week-2 pulse on patterns |
| **Figma** | ✅ B1/B3/B5/B6/B7/B16, C*, E*, G*, O1–O3 |
| **Code** | ❌ Not built |

---

### ICP-2 · Connected couple

| Field | Value |
|-------|-------|
| **Archetype** | Jordan, 27–40, in relationship, partner may not have app |
| **Job** | 5-minute daily touchpoint; small real share without therapy homework |
| **Pain** | Quiet drift; partner won't download day 1 |
| **Trigger** | "We're fine but busy"; friend recommended couples app |
| **Objections** | "Feels like homework"; fear of partner score |
| **Features** | D1–D5, share sheet, H1/H2, B2/B8/B9, invite F3/I1 (deferred day 3–7) |
| **Copy tone** | Outbound-only "what you shared"; no "partner failed" |
| **Success** | Invite sent ≥25% by D14; share initiated (not guilted) |
| **Figma** | ✅ Full couple path + I1–I5 preview |
| **Code** | ❌ Not built |

---

### ICP-3 · Fine but distant

| Field | Value |
|-------|-------|
| **Archetype** | Couple 3+ years, love intact, emotional bandwidth low |
| **Job** | Turn toward each other in micro-moments without "we need to talk" |
| **Pain** | Death by a thousand cuts; stress spillover (domain research TD-01) |
| **Trigger** | Readiness / Paired-adjacent search; not in crisis |
| **Features** | B11 home copy, D-flow, E7 couple drift mirror |
| **Non-goals** | Compatibility %, health score, AI diagnosis |
| **Figma** | ✅ B11, E7 |
| **Code** | ❌ Router + copy only in spec |

---

### ICP-4 · Busy season

| Field | Value |
|-------|-------|
| **Archetype** | Parents, dual-career, caregiving season |
| **Job** | Tend connection when calendar wins |
| **Pain** | 52%+ cite stress/busy as barrier (Paired 2025 survey) |
| **Features** | B12, shorter prompts, D5 private save OK |
| **Figma** | ✅ B12, A3d ref |
| **Code** | ❌ Scenario prompt pool missing |

---

### ICP-5 · Long distance

| Field | Value |
|-------|-------|
| **Archetype** | LDR couple, different time zones |
| **Job** | Async emotional presence |
| **Features** | B13, share sheet v1, bilateral I3 v1.1 |
| **Figma** | ✅ B13, A2 LDR → B13 wire |
| **Code** | ❌ |

---

### ICP-6 · Rough patch

| Field | Value |
|-------|-------|
| **Archetype** | Together but tender; repair not divorce planning |
| **Job** | Small steps, self-side first |
| **Pain** | Demand/withdraw; hard talks avoided |
| **Features** | B14, D5 private save, F6 safety |
| **Guardrail** | Not couples therapy; exit to resources |
| **Figma** | ✅ B14, A3f ref |
| **Code** | ❌ |

---

### ICP-7 · Dating with intention

| Field | Value |
|-------|-------|
| **Archetype** | Dating-fatigued, wants boundaries not swipes |
| **Job** | Notice patterns while dating; clarity not fate |
| **Features** | B17, boundary prompts, N1d onboarding branch |
| **Figma** | ✅ B17, A2 Dating live |
| **Code** | ❌ |

---

### ICP-8 · Partner asymmetric

| Field | Value |
|-------|-------|
| **Archetype** | One partner carries emotional labor; other won't engage |
| **Job** | Practice solo without waiting; optional invite |
| **Pain** | Emotional labor imbalance (research: low confidence until primary source) |
| **Features** | H4, I4, solo path always available, N2 day-5 nudge |
| **Figma** | ✅ H4, I4, N2 |
| **Code** | ❌ |

---

## ICP → journey → frame map

```
ICP-1  A1→A2 Preparing→O1→O3→N1→B5→C*
ICP-2  A1→A2 Connected→O1-c→O3-c→B8→D*
ICP-3  B11→D*→E7
ICP-4  B12→D*
ICP-5  B13→D*
ICP-6  B14→D* (D5 common)
ICP-7  A2 Dating→O1→N1d→B17→C*
ICP-8  H4→I1|I4; solo B1 path preserved
```

---

## Release scope recommendation

| Release | ICPs | Rationale |
|---------|------|-----------|
| **v1.0** | ICP-1, ICP-2 | PRD locked; smallest shippable wedge |
| **v1.1** | ICP-3–8 + I1–I5 backend | Drift positioning + scenario engine + sync |
| **v2** | Premium P1, analytics cohorts | Monetization after retention proof |

---

## Traceability

| Outcome doc | ICP |
|-------------|-----|
| Self before partner | 1, 2, 8 |
| One primary action | All |
| Patterns are mirrors | 1, 3, 4, 6, 7 |
| No mock connection | 2, 5, 8 |
| Gentle not punitive | 1, 3, 4, 6 (B7/B10/B16) |

---

## Review cadence

- **Pre-PR:** Which ICP does this story serve?
- **Pre-v1.1:** Expand ICP-3–8 only with prompt pools + PRD FR update
- **Post-launch:** Cohort by `scenario` + `icp_id` analytics property
