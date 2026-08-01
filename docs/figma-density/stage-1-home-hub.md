---
document: figma-density-stage-1
project: Tend
stage: 1
date: 2026-07-06
figmaPage: 📱 Flows
figmaRowY: 16000
---

# Stage 1 — Home Hub (First Figma Build)

## Goal

Home currently feels like one practice card and one button. This stage stacks **give blocks** (context, history, mirrors) above **one take block** (today's practice) so the tab feels like a hub, not a form.

---

## Give/Take map

### Solo · pre-check-in (B1-D)

| Order | Type | Block | Conditional |
|-------|------|-------|-------------|
| 1 | Give | Greeting · time of day | Always |
| 2 | Give | StatPill · practice count | `practiceDaysWeek > 0` |
| 3 | Give | HubCard · TODAY'S MOOD | `lastCheckInTags.length > 0` |
| 4 | Give | HubCard · FROM YOUR JOURNAL | `entryCount > 0` |
| 5 | Give | HubCard · PATTERN HINT | `daysSinceStart >= 7` |
| 6 | Take | PracticeCard/Accent | Always |
| 7 | Take | PrimaryButton · Start check-in | `!checkedInToday` |

### Solo · checked-in (B5-D)

| Order | Type | Block |
|-------|------|-------|
| 1–5 | Give | Same as B1-D where data exists |
| 6 | Take | PracticeCard/Frosted · summary (tags + short line) |
| 7 | Nav | QuickLink · View today's entry → G3 |
| — | — | **No** Start CTA |

### Solo · done for today (B6-D) · edge S-01

| Order | Type | Block |
|-------|------|-------|
| 1 | Give | Greeting |
| 2 | Give | StatPill |
| 3 | Take | PracticeCard/Frosted · "Done for today" pill inside card |
| 4 | Nav | QuickLink only |
| — | — | **No** PrimaryButton |

### Solo · return / missed (B7-D) · edge X-03

| Order | Type | Block |
|-------|------|-------|
| 1 | Give | Greeting · "Welcome back" |
| 2 | Give | Body · "Pick up where you left off. No score, no penalty." |
| 3 | Give | StatPill (soft count, not streak) |
| 4 | Give | Journal / pattern blocks if data exists |
| 5 | Take | PracticeCard/Accent |
| 6 | Take | PrimaryButton · Start check-in |

### Couple · pre-check-in (B2-D)

Same stack as B1-D plus:

| Block | Copy |
|-------|------|
| HubCard · YOUR SHARE | Outbound only · "Tuesday · I appreciated how you listened" |
| PracticeCard subline | "Share something real with your partner today." |
| Secondary link | Invite them to Tend → F3 overlay |

### Couple · checked-in (B8-D)

| Block | Copy |
|-------|------|
| HubCard · YOUR SHARE | "Sent through Messages today" |
| PracticeCard/Frosted | Shared summary line |
| QuickLink | View today's entry |

### Couple · done (B9-D) · edge S-01

Mirror B6-D with couple scenario badge.

---

## Frame inventory

| Frame ID | Name | Edge | Column |
|----------|------|------|--------|
| B1-D | Home hub · Solo · Pre-check-in | — | 0 |
| B2-D | Home hub · Couple · Pre-check-in | O-02 | 1 |
| B5-D | Home hub · Solo · Checked-in | — | 2 |
| B6-D | Home hub · Solo · Done for today | S-01 | 3 |
| B7-D | Home hub · Solo · Return | X-03 | 4 |
| B8-D | Home hub · Couple · Checked-in | — | 5 |
| B9-D | Home hub · Couple · Done for today | S-01 | 6 |

**Legacy B1–B9 remain** at existing rows until prototype switch.

Optional follow-up (not blocking Stage 1): B3-D first visit (hide journal + pattern blocks, edge S-07).

---

## Component list

From [stage-0-density-system.md](./stage-0-density-system.md):

- `HubCard/Context`, `HubCard/Action`, `StatPill/Soft`, `MirrorCard/Weekly`, `QuickLink/Secondary`
- `PracticeCard/Accent`, `PracticeCard/Frosted`
- `TabBar/Floating5` (Active=home)
- `GradientStage/Mesh · full` (optional background)

---

## Copy deck

### Greeting (rotate by time)

- Morning: "Good morning"
- Afternoon: "Good afternoon"
- Evening: "Good evening"
- With name (O3): "Good evening, Alex"

### StatPill

- "4 days of practice this week"
- "12 days of practice" (soft lifetime count on Profile, not Home)

### HubCard · TODAY'S MOOD

- Label: `TODAY'S MOOD`
- Body: TagChips from last check-in (e.g. Calm, Open)

### HubCard · FROM YOUR JOURNAL

- Label: `FROM YOUR JOURNAL`
- Body: "Yesterday · Noticed I stayed present even when tired."

### HubCard · PATTERN HINT

- Label: `THIS WEEK`
- Body: "Calm often appears on weekends. That might be worth a quiet moment."

### PracticeCard · Accent (solo)

- Label: `TODAY'S PRACTICE`
- Headline: "How did I show up today?"
- Sub: "A short check-in. No grades, just noticing."

### PracticeCard · Accent (couple)

- Headline: "One small moment of connection"
- Sub: "Share something real with your partner today."

### PracticeCard · Frosted (checked-in)

- Pill: "Done for today"
- Summary: "Calm · Open · Hopeful"
- Sub: "Short reflection saved"

### Primary CTA

- "Start check-in"

### QuickLink

- "View today's entry"

### B7 welcome

- Headline: "Welcome back"
- Sub: "Pick up where you left off. No score, no penalty."

---

## Figma canvas slot

| Property | Value |
|----------|-------|
| Page | `📱 Flows` |
| Row Y | **16000** |
| Row label | `Row/Density · Home hub` at y=15964 |
| Columns | 0–6 × 441px |
| Frame positions | B1-D x=0 … B9-D x=2646 |

```
x:     0      441     882    1323    1764    2205    2646
       B1-D   B2-D   B5-D   B6-D   B7-D   B8-D   B9-D
```

---

## Prototype wiring

| Source | Action | Destination |
|--------|--------|-------------|
| PrimaryButton | Start check-in (solo) | C1 or C1-D |
| PrimaryButton | Start check-in (couple) | D1 or D1-D |
| QuickLink | View entry | G3 (legacy until Stage 3) |
| HubCard · Journal | Tap | G3 |
| HubCard · Pattern | Tap | E2 (legacy until Stage 4) |
| Invite link (B2-D) | Tap | F3 overlay |
| Tab bar | Cross-tab | G1, E1, H2/H1, F1 (legacy tabs OK) |

---

## Edge cases preserved

| ID | Frame | Behavior |
|----|-------|----------|
| S-01 | B6-D, B9-D | No Start CTA |
| S-07 | B3-D (optional) | Hide journal card |
| X-03 | B7-D | Welcome back, no streak broken |
| O-02 | B2-D | Outbound share only |
| TD-P01 | B2-D, B8-D | No "partner replied" |

Annotate conditional layers: `[if entryCount>0]`, `[if days>=7]`.

---

## Acceptance checklist

- [ ] 7 frames at y=16000, zero overlap with other rows
- [ ] Each frame has ≥4 give blocks when data-rich state shown
- [ ] One primary CTA max; B6-D/B9-D have none
- [ ] Scenario badges on couple frames
- [ ] Edge ID tags on B6-D, B7-D, B9-D
- [ ] TabBar/Floating5 on all frames, wired to legacy tabs
- [ ] No emoji, no streak broken copy, no partner scores
- [ ] Lora greeting + Manrope UI

---

## Forbidden

- Second Start check-in CTA on done-for-today frames
- "You missed yesterday" / "Don't break your streak"
- Partner inbox or read receipts on Home
- Compatibility or relationship grade bars
- Emoji in any copy
