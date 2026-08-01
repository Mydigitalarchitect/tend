---
document: customer-outcome
project: Tend
author: John (PM) + Ds
date: 2026-07-04
status: source-of-truth
---

# Tend — Customer Outcome (source of truth)

Do not guess positioning or UX. Build to this outcome unless Ds explicitly changes it.

## One-sentence outcome

**Show up daily for a short practice of self-awareness and gentle connection — alone or together — so you sustain each other instead of slowly eroding each other.**

## Who we serve (v1)

| Segment | Entry | Primary need |
|---------|-------|--------------|
| **Solo · Preparing** | Onboarding → solo | Build skills and patterns before or between relationships |
| **Couple · Connected** | Onboarding → couple | Maintain emotional sync in 5 minutes/day |

## Not v1

- Swiping, matching, meeting strangers
- Fixing your partner / compatibility scores
- AI therapist, clinical diagnosis
- Punitive streaks or "you failed today" messaging

## UX principles (non-negotiable)

1. **Self before partner** — Solo reflection always available; couple features never blame.
2. **One primary action per screen** — Home = today's practice. Everything else secondary.
3. **Minimal copy** — One headline + one short line. No essays.
4. **Plain English** — "How did I show up?" not attachment labels in UI. **No em dashes (—) in product copy** — use periods or commas instead.
5. **Patterns are mirrors** — "May" / "might" / "worth reflecting on." Never predict failure or fate.
6. **No mock connection** — No fake partner, bot chat, or demo couple data in production paths.
7. **Gentle, not punitive** — Missed days = welcome back, not guilt.
8. **Scenario-fit** — Daily action matches onboarding scenario; no settings maze.

## Screen outcomes (v1)

| Screen | User should think | Primary action |
|--------|-------------------|----------------|
| Welcome | "This helps me practice showing up for love." | Get started |
| Onboarding · Path | "It fits where I am right now." | Choose solo or couple |
| Onboarding · Scenario | "This matches my situation." | Select scenario |
| Home | "I know what to do today." | Start today's check-in |
| Check-in (solo) | "I'm noticing how I show up — without judgment." | Complete tags + optional commitment |
| Check-in (couple) | "We're sharing something small and real." | Answer → wait for partner reveal |
| Journal | "I can see how I've been showing up." | Browse past check-ins |
| Patterns | "I see a pattern — I can choose what to do." | Read weekly mirror (no CTA required) |
| Connect | "We can share something small and real." | Share check-in or invite |
| Profile | "My practice, my pace." | View streak as encouragement only |
| Invite partner | "They can join when we're both ready." | Send invite (couple path only) |

## Onboarding flow (locked)

```
Welcome → Path (Solo | In a relationship)
  Solo → Scenario (Preparing | [Dating v1.1])
  Couple → Scenario (Connected | [Busy, LDR, Rough patch v1.1])
→ Optional: name/pronouns skip OK
→ Home (solo value immediately; invite partner after day 3–7 suggestion)
```

## Copy — use / avoid

**Use:** practice, show up, gentle, team, pattern, reflect, reconnect, tend, grow, appreciate, how I showed up, together when you're ready

**Avoid:** fix your partner, compatibility %, health score, soulmate, fate, swipe, match, diagnose, attachment type labels in UI, failed, toxic, red flag gamification

## Relationship messaging philosophy

Same spirit as InnerPlay astrology rules:

- ✅ "This week you both felt tired — might be worth a quiet check-in."
- ❌ "Your relationship is failing."
- ✅ "You tended to withdraw when stressed — noticing that is the practice."
- ❌ "You have avoidant attachment — that's why you'll fail."

## Reference

- PRD: [PRD.md](./PRD.md)
- ICP: [icp-map.md](./icp-map.md)
- UX: [UX_FRONTEND_DESIGN_BRIEF.md](./UX_FRONTEND_DESIGN_BRIEF.md)
- Figma: [figma-user-journey.md](./figma-user-journey.md)
