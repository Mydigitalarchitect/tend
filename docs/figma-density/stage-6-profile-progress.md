---
document: figma-density-stage-6
project: Tend
stage: 6
date: 2026-07-06
figmaPage: 📱 Flows
figmaRowY: 22000
---

# Stage 6 — Profile & Progress

## Goal

Profile is a settings list. Add a **stats give block** and practice context so users see progress without grades or punitive streaks.

---

## Give/Take map

### F1-D · Default

| Order | Block |
|-------|-------|
| 1 | Screen title · Profile |
| 2 | Give | Stats card · days of practice + check-ins this month |
| 3 | Give | Scenario badge · Preparing · Solo / Connected · Couple |
| 4 | Give | Note · S-23 · "This practice is for you, not to diagnose your partner." |
| 5 | Rows | Change scenario → F7 |
| 6 | Rows | Safety and resources → F6 |
| 7 | Rows | Data stays on this device |
| 8 | Rows | Delete all data → F2 |
| 9 | Give | Crisis footer · single block |

### F6-D · Safety (unchanged intent)

Full-screen or overlay: helplines, not therapy, no diagnosis.

### F7-D · Change scenario

Path cards · On my own / In a relationship → A3 legacy or O-flow.

### F2 / F2a · Delete (unchanged two-step)

D-01 edge preserved.

---

## Frame inventory

| Frame | Column @ y=22000 |
|-------|------------------|
| F1-D | 0 |
| F6-D | 1 |
| F7-D | 2 |

Row label: `Row/Density · Profile progress` at y=21964.

---

## Component list

- `StatsCard/Profile` — new: two-column soft stats, no grades
- `HubCard/Context` (S-23 note, data-on-device row style)
- Existing Profile rows
- `TabBar/Floating5` (Active=profile)

### StatsCard/Profile spec

| Cell | Example |
|------|---------|
| Left | "12" · "Days of practice" |
| Right | "8" · "Check-ins this month" |
| Style | White card, hairline border, Lora numerals 28, Manrope labels 13 |

---

## Copy deck

### Stats

- "12" / "Days of practice"
- "8" / "Check-ins this month"

### S-23

- "This practice is for you, not to diagnose your partner."

### Data row

- "Data stays on this device"

### Crisis footer

- "Tend is not therapy or crisis support. If you need help now, see Safety and resources."

---

## Prototype

| Source | Destination |
|--------|-------------|
| Change scenario | F7-D |
| Safety row | F6-D |
| Delete | F2 → F2a |

---

## Edge cases

| ID | Frame |
|----|-------|
| D-01 | F2, F2a |
| D-03 | F1-D data row |
| S-21 | F6-D |
| S-23 | F1-D note |
| O-03 | F7-D |

---

## Acceptance checklist

- [ ] Stats card uses numbers without grades or letter scores
- [ ] No duplicate crisis copy on F1-D
- [ ] S-23 note present
- [ ] Tab bar on F1-D
- [ ] Zero overlap at y=22000

---

## Forbidden

- Streak broken UI
- Partner diagnosis copy
- Export JSON UI unless P2 (spec note only)
- Compatibility or attachment type labels
