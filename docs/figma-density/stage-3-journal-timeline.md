---
document: figma-density-stage-3
project: Tend
stage: 3
date: 2026-07-06
figmaPage: 📱 Flows
figmaRowY: 18400
---

# Stage 3 — Journal Timeline

## Goal

Journal tab is a flat list of cards. Add **temporal sections** and richer rows so users see their practice history at a glance before opening detail.

---

## Give/Take map

### G1-D · Empty

| Type | Block |
|------|-------|
| Give | Headline · "Your practice log" |
| Give | HubCard · "Check-ins appear here after your first practice." |
| Give | QuickLink · "Start today's check-in →" → Home |
| Take | None (browse-only tab) |

### G1b-D · One entry

Section: `TODAY` · single `TimelineRow/Journal`

### G2-D · Entries (rich)

| Section | Rows |
|---------|------|
| TODAY | 1 row |
| YESTERDAY | 1 row |
| THIS WEEK | 2 rows |
| Nav | QuickLink · "See all" (optional) |

Each row: date label + Lora preview + dominant TagChip + chevron.

### G3-D · Detail

| Block | Content |
|-------|---------|
| Back | ← Journal |
| Give | Date + SOLO CHECK-IN label |
| Give | Prompt question (read-only) |
| Give | Reflection body |
| Give | ENERGY · TagChip row |
| Give | Commitment line (if present) |

### G3b-D · Tags only (edge S-02)

Same as G3-D without reflection block.

### G4-D · Couple entries

Rows labeled `Shared · Tuesday` vs `Solo · Today`.

---

## Frame inventory

| Frame | Column @ y=18400 |
|-------|------------------|
| G1-D | 0 |
| G1b-D | 1 |
| G2-D | 2 |
| G3-D | 3 |
| G3b-D | 4 |
| G4-D | 5 |

Row label: `Row/Density · Journal timeline` at y=18364.

---

## Component list

- `TimelineRow/Journal` (Stage 0)
- `HubCard/Context` (empty state)
- `SectionHeader/Journal` — Manrope Bold 11, `#9A9A9A`, e.g. `JULY 2026`
- `TagChip` on rows
- `TabBar/Floating5` (Active=journal)

---

## Copy deck

### Empty

- "Your practice log"
- "Check-ins appear here after your first practice."

### Row previews

- "Noticed I was tired but stayed present."
- "Appreciated a small moment of calm."
- "Grateful for a hard conversation."

### Detail labels

- `SOLO CHECK-IN` / `SHARED · COUPLE`
- `ENERGY`
- `Commitment: Listen more`

---

## Prototype

| Source | Destination |
|--------|-------------|
| TimelineRow tap | G3-D |
| G1-D QuickLink | B1-D |
| G3-D Back | G2-D |
| Home journal HubCard | G3-D |

---

## Edge cases

| ID | Frame |
|----|-------|
| S-02 | G3b-D |
| G-empty | G1-D |

---

## Acceptance checklist

- [ ] G2-D shows ≥3 timeline sections
- [ ] Rows are 72px min height, no clipped preview text
- [ ] Couple vs solo labels on G4-D
- [ ] Tab bar wired; zero overlap at y=18400

---

## Forbidden

- Mock partner entries in journal
- Mood emoji in row previews
- Delete swipe UI v1
