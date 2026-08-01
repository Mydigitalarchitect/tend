---
document: figma-density-stage-4
project: Tend
stage: 4
date: 2026-07-06
figmaPage: 📱 Flows
figmaRowY: 19600
---

# Stage 4 — Patterns Dashboard

## Goal

Patterns tab feels empty until day 7. The "dashboard" users expect lives here: **practice context + weekly mirrors**, not charts or scores.

---

## Give/Take map

### E-Dashboard-D · Rich (days >= 7)

| Order | Block |
|-------|-------|
| 1 | Screen title · Patterns |
| 2 | StatPill · "4 days of practice this week" |
| 3 | MirrorCard · dominant tag · "Often marked calm" |
| 4 | MirrorCard · secondary theme · "Tired on several evenings" |
| 5 | HubCard · link · "See entries in Journal →" |
| Take | None required (read-only tab) |

### E1-D · Empty (edge P-01)

| Block | Content |
|-------|---------|
| Empty illustration | Soft orb |
| Headline | "Patterns appear gently" |
| Body | "Check in a few more days. We'll reflect what you notice. Never judge." |
| Progress hint | "3 of 7 days toward your first mirror" |

### E5-D · Same tag (edge P-02)

Single MirrorCard: "Often marked calm" · neutral copy.

### E6-D · No tags (edge P-03)

Generic encouragement, no fake insights.

### E7-D · Couple drift (optional, v1.1 preview)

Mirror prose only, no blame.

---

## Frame inventory

| Frame | Column @ y=19600 |
|-------|------------------|
| E1-D | 0 |
| E-Dashboard-D | 1 |
| E5-D | 2 |
| E6-D | 3 |
| E7-D | 4 (gray · v1.1 note) |

Row label: `Row/Density · Patterns dashboard` at y=19564.

---

## Component list

- `MirrorCard/Weekly`
- `StatPill/Soft`
- `HubCard/Context` (Journal link)
- `TabBar/Floating5` (Active=patterns)

---

## Copy deck

### Mirror examples

- "You marked tired on several evenings. That might be worth a quiet moment to rest, together or on your own."
- "Grateful appeared twice this week. Small appreciation adds up."
- "Calm often appears on weekends. No need to change anything."

### Forbidden mirror phrasing

- "Your relationship is struggling"
- "You will feel worse"
- "+12% mood" or trend arrows

---

## Prototype

| Source | Destination |
|--------|-------------|
| HubCard Journal link | G2-D |
| Home Pattern hint | E-Dashboard-D |

---

## Edge cases

| ID | Frame |
|----|-------|
| P-01 | E1-D |
| P-02 | E5-D |
| P-03 | E6-D |

---

## Acceptance checklist

- [ ] E-Dashboard-D has ≥2 MirrorCards + StatPill
- [ ] No charts, bars, or percentage deltas
- [ ] Mirror body uses may/might language
- [ ] Cards auto-height, no clipped text (learn from E2 fix)
- [ ] Zero overlap at y=19600

---

## Forbidden

- Compatibility percentages
- Partner health scores
- Line graphs v1
- Punitive pattern copy ("you always…")
