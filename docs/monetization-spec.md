---
document: monetization-spec
project: Tend
date: 2026-07-05
status: design-ready-v2
version: 0.1
related:
  - product-brief.md
  - analytics-spec.md
  - figma-user-journey.md
  - ../_bmad-output/planning-artifacts/research/onboarding-competitive-gap-analysis-2026-07-05.md
---

# Tend — Monetization & Paywall Spec (v2)

**v1 policy:** Ship free core. No RevenueCat in production until v2.

**Model:** Freemium core + soft paywall after first value moment (O2).

**Differentiator:** One subscription covers two people (couple path).

---

## Placement strategy

| Placement | When | Rationale |
|-----------|------|-----------|
| **PW-1 Soft** | After O2 first win | ~65% trial starts post-value vs ~31% immediate hard paywall (Adapty 2026) |
| **PW-6/7/8 Contextual** | Feature gate | Hybrid freemium beats pure hard paywall on 12-month revenue |
| **PW-9 Win-back** | Day 5–7 after dismiss | Re-engage before trial window closes |
| **PW-10 Trial ending** | Day 5–6 of trial | Reduces day-0 cancel (~55% cancel on day 0) |

**A/B backlog:** O2 vs day-3 check-in placement · 7-day vs 14-day trial · annual-first vs monthly-first.

---

## Free vs Premium

### Free forever

- Daily solo/couple check-in (C/D flows)
- Journal (local)
- Basic home + practice count
- Connect invite (v1.1)

### Premium (Tend Plus)

- Weekly patterns mirror + drift insights (E2+)
- Partner sync / bilateral reveal (I1–I5)
- Extra scenarios (LDR, busy, rough patch)
- Export / backup (when accounts exist)
- **One subscription, two people**

---

## Trial defaults

| Setting | Default | Notes |
|---------|---------|-------|
| Length | 7 days | A/B vs 14 for habit category |
| Type | Opt-in (App Store) | RevenueCat `offer.intro` eligibility rules |
| CTA copy | "Start 7-day free trial" | Hide when ineligible → PW-3 |
| Trust | "No payment due now" | Timeline on PW-1/PW-2 |
| Dismiss | "Continue with free practice" | Always visible on PW-1 |

---

## Figma frame inventory (Flows row y=9000)

| ID | Name | Purpose |
|----|------|---------|
| PW-1 | Soft paywall · after O2 | Primary trial + continue free |
| PW-2 | Trial eligible | Timeline + trial CTA |
| PW-3 | Trial ineligible | Subscribe only |
| PW-4 | Without / With Tend | 2-column comparison |
| PW-5 | Couple · one sub two people | Differentiator hero |
| PW-6 | Contextual · Patterns locked | From E1→E2 |
| PW-7 | Contextual · Partner sync locked | From H1/I1 |
| PW-8 | Contextual · Scenario locked | From A2 v1.1 cards |
| PW-9 | Win-back · day 5 | Re-offer after dismiss |
| PW-10 | Trial ending · in-app | Day 5–6 reminder |
| PW-11 | Subscription active | Confirmation |
| PW-12 | Trial expired · grace | Soft downgrade |
| PW-13 | Restore purchases | Sheet + F1 entry |
| PW-14 | Manage subscription | F1 → Customer Center |
| PW-15 | Paywall error | Store unavailable |

---

## Prototype wiring (v2)

```
O2 / O2-c → PW-1 → Start trial → (Store sheet) → O3
PW-1 → Continue free → O3
E1 → Unlock patterns → PW-6
H2 → Partner sync → PW-7
F1 → Restore → PW-13
```

---

## RevenueCat (v2 implementation)

**Live project:** See `tend/docs/REVENUECAT_SETUP.md`

| Resource | ID |
|----------|-----|
| Project | `projf4ebe9d0` |
| Entitlement | `tend_plus` |
| Offering | `default` (`ofrng07a723f654`) |
| Paywall | `pw03060cdc36534eb6` (draft) |
| iOS SDK key | `appl_GYaqmyMPaGZcvfRpLnPnVetoBkT` |

- Products: `com.theramate.tend.premium.monthly`, `com.theramate.tend.premium.yearly`
- Intro offer: 7-day free trial (configure in ASC)
- Paywall rules: trial badge when `offer.intro` eligible
- Figma sync: **PW-RC-1** mirrors RC paywall at row y=10800

---

## Copy keys

See `tend/lib/copy/en.ts` — `paywall.*`, `onboarding.progress.*`, `pulse.*`.

---

## Anti-patterns (Tend guardrails)

- No compatibility score upsell
- No partner shame ("Your partner hasn't subscribed")
- No streak-loss premium gate
- No fake urgency countdown
- No therapy outcome guarantees on paywall
