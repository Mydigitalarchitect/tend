---
document: product-brief
project: Tend
author: John (PM) + Ds
date: 2026-07-04
status: draft-for-review
---

# Product Brief: Tend

## Executive Summary

**Tend** is a mobile app for daily relationship practice — not another swipe app. It helps people show up for love with intention: first as individuals (solo check-ins, pattern awareness, gentle self-reflection), then together when both partners choose to connect (shared prompts, appreciation, optional micro-commitments).

The market is split in a harmful way: dating apps optimize for **novelty and acquisition**; couples apps often assume **two phones on day one** and overwhelm with quizzes, streaks, and scores. Tend sits in the gap: **progression over possibility**, **maintenance over matching**, **self-awareness before blame**.

We borrow InnerPlay's calm digest UI patterns (flat, warm, one primary action per screen) with a distinct rose-and-cream identity. v1 is **local-first**, scenario-based, and ships without mock flows, AI therapy, or stranger discovery.

## The Problem

- **Dating app fatigue:** Users describe swiping as admin, not connection. Burnout is widespread; many still want long-term love but distrust the tools ([Guardian 2024](https://www.theguardian.com/lifeandstyle/2024/dec/08/it-feels-like-admin-why-are-people-falling-out-of-love-with-dating-apps), [Forbes Health 2024](https://www.forbes.com/health/dating/dating-app-fatigue/)).
- **Relationship skill deficit:** People exit relationships assuming "wrong partner" when unpracticed communication, ego defensiveness, and unnamed patterns are the real drivers.
- **Couples app gaps:** Daily-question apps (Paired, Agapé) build habit but users report streak anxiety, repetitive prompts, and "we talked — now what?" without follow-through ([Kindred comparison](https://kindredconnect.app/blog/best-couples-apps/)).
- **Solo prep trap:** "Work on yourself first" becomes infinite preparation or avoidance; people need **structured practice**, not another journal they'll abandon.

**Cost of status quo:** Emotional erosion, repeated conflict cycles, app churn, and cynicism toward both dating and "relationship homework."

## The Solution

A **5-minute daily ritual** adapted to where you are:

| Path | Who | Daily action |
|------|-----|--------------|
| Solo · Preparing | Single | "How did I show up today?" + optional micro-commitment |
| Couple · Connected | Together | Appreciation or shared check-in; partner reveal when both answer |

Onboarding branches: **solo vs in a relationship**, then **scenario** (v1: two scenarios; more in v1.1). Partner invite is **optional and delayed** (after solo value is proven) — never an empty couple shell on day one.

Weekly **pattern mirror** (neutral tone): observations like "You both marked tired on several evenings — might be worth a quiet check-in," never scores or verdicts.

## What Makes This Different

| Differentiator | vs dating apps | vs couples apps |
|----------------|----------------|-----------------|
| No swipes / strangers | ✅ Core | N/A |
| Solo-first value | N/A | Most require partner day 1 |
| Scenario engine | N/A | One global daily question |
| Self before partner | N/A | Often couple-score or blame-adjacent |
| Follow-through micro-commitment | N/A | Kindred insight; lighter than coursework |
| No relationship health % | N/A | Contrast anxiety-inducing scores |
| One sub covers two (when paid) | N/A | Paired per-person pay complaints |

**Moat:** Execution — calm UX, plain language, prevention-first architecture, and habit design that doesn't punish missed days.

## Who This Serves

**Primary (v1):**
- Adults in a relationship who want a **gentle daily touchpoint** without therapy framing.
- Singles who want to **prepare to love well** with structured self-reflection (not endless "healing" without action).

**Secondary (v1.1+):**
- Dating-fatigued singles actively dating (boundary/intention prompts).
- LDR, busy parents, rough-patch repair rituals.

**Not v1:** Matchmaking, stranger chat, clinical diagnosis, couples in active abuse (see edge cases — safety exit).

## Success Criteria

| Signal | Target (first 90 days post-launch) |
|--------|-------------------------------------|
| D1 solo check-in completion | ≥ 60% of installs |
| D7 retention (solo path) | ≥ 35% |
| Partner invite sent | ≥ 25% of coupled-path users by day 14 |
| Self-report: "I understand my patterns better" | ≥ 70% agree (in-app pulse, week 2) |
| App Store rating | ≥ 4.5 with no dark-pattern cancel complaints |

**Anti-metrics:** Do not optimize streak length or "relationship score."

## Scope

### In v1

- Welcome + onboarding branch (solo / couple + scenario)
- Solo · Preparing daily flow
- Couple · Connected daily flow + optional partner invite
- Home, Today (check-in), Patterns (weekly summary), Profile
- Local persistence (AsyncStorage via repository ports)
- Rose/cream design system shell (`TendScreen`, `TendCard`, `PrimaryButton`)
- Centralized copy module (`lib/copy/en.ts`)
- Light mode only

### Explicitly out of v1

- Matching, discovery, messaging strangers
- AI coach / conflict mediation
- Accounts, cloud sync, push notifications (optional v1.1)
- RevenueCat / subscriptions (design ports; ship free core first)
- Dark mode, web, i18n
- Scenarios: dating, busy, LDR, rough patch (documented, not built)
- Therapy claims or licensed content

## Vision

In 2–3 years, Tend becomes the **daily practice layer** for people who chose each other — solo growth feeding couple connection, with optional sync when ready. Not replacing therapy or dating, but giving millions a **non-punitive rhythm** to tend themselves and their bond.
