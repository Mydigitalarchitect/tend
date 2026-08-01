---
document: figma-density-stage-2
project: Tend
stage: 2
date: 2026-07-06
figmaPage: 📱 Flows
figmaRowY: 17200
---

# Stage 2 — Check-in Deluxe

## Goal

Check-in screens read as isolated forms. Extend **C2 · Energy · Deluxe** (2×2 mood grid, progress bar, hero card, Your picks strip) to the full solo and couple stacks so each step **gives context** before taking input.

---

## Give/Take map (solo stack)

| Step | Frame | Give | Take |
|------|-------|------|------|
| 1 | C1-D | Progress · step 1 of 5 · "Why noticing matters" one line | Prompt card + Continue |
| 2 | C2-D | Progress · hero · mood grid · Your picks · delight copy | Tag selection (max 3) |
| 3 | C3-D | Progress · "Last time you wrote about rest" (if prior reflection) | Optional reflection textarea |
| 4 | C4-D | Progress · frosted commitment grid | MicroCommitment chips (optional) |
| 5 | C5-D | Summary TagChips · affirmation orb | Back to Home |

### C2b-D · Max 3 (edge S-03)

Clone C2-D; 4th chip disabled at 35% opacity; toast spec: "Pick up to 3 tags".

### C3b-D · At limit (edge S-04)

Counter `280/280` on reflection field.

---

## Give/Take map (couple stack)

| Step | Frame | Give | Take |
|------|-------|------|------|
| 1 | D1-D | Progress · appreciation context line | Prompt + Continue |
| 2 | D2-D | "What you share stays yours until you send it" safety give | Write textarea |
| 3 | D2b-D | Empty state hint | Share disabled · Save privately |
| 4 | D3-D | Share sheet mock | Continue / Cancel / Save privately |
| 5 | D4-D | Success only after share | Shared affirmation |
| 6 | D5-D | Saved privately (C-01) | No "Shared" copy |
| 7 | D3c-D | Share unavailable (C-02) | Save privately CTA |

---

## Frame inventory

| Frame | Column @ y=17200 |
|-------|------------------|
| C1-D | 0 |
| C2-D | 1 (reference: existing `40:783` may move or clone) |
| C2b-D | 2 |
| C3-D | 3 |
| C3b-D | 4 |
| C4-D | 5 |
| C5-D | 6 |
| D1-D | 7 |
| D2-D | 8 |
| D2b-D | 9 |
| D3-D | 10 |
| D4-D | 11 |
| D5-D | 12 |
| D3c-D | 13 |

Row label: `Row/Density · Check-in deluxe` at y=17164.

---

## Component list

Reuse: `ProgressBar/Onboarding`, `TagChip`, `PrimaryButton/Footer`, `Hero · prompt` pattern from C2-D, `Toast/Gentle`, `Glass · C2 Frosted preset`.

Net-new:

- `CheckInHero/Give` — label + Lora headline + optional context line
- `CommitmentGrid/Frosted` — 2×2 micro-commitment chips for C4-D
- `CompleteSummary/Strip` — Your picks style for C5-D

---

## Copy deck

### C1-D give line

- "Noticing how you show up is the whole practice."

### C3-D give line

- "Last time you mentioned needing rest."

### C4-D headline

- "One small thing for tomorrow?"

### C5-D

- Headline: "You showed up today."
- Sub: "That is the practice."

### D2-D safety give

- "You choose what to send. Save privately if you're not ready."

### D4-D (success only)

- "Shared with your partner"
- Sub: "That is the practice."

### D5-D

- "Saved on this device."
- Sub: "That still counts. You can share whenever it feels right."

### Delight (C2-D)

- "Noticing is the practice. No wrong answers."

---

## Prototype chain

```text
C1-D → C2-D → C3-D → C4-D → C5-D → B5-D
C2-D (4th tag) → C2b-D → C3-D
D1-D → D2-D → D3-D → D4-D → B8-D
D3-D Cancel / Save privately → D5-D → B9-D
D2b-D → D5-D
D3c-D → D5-D
```

---

## Edge cases

| ID | Frame |
|----|-------|
| S-03 | C2b-D |
| S-04 | C3b-D |
| S-06 | Annotate C1–C5-D: date locked at session start |
| C-01 | D5-D, D3 cancel paths |
| C-02 | D3c-D |
| C-03 | D2b-D |

---

## Acceptance checklist

- [ ] All stack screens share footer rhythm: Back y=56, CTA y=732 (single) or 672/744 (dual)
- [ ] C2-D mood grid: no duplicate chips, no clip at zone bottom
- [ ] Progress bar fill matches step (20%, 40%, 60%, 80%, 100%)
- [ ] D4-D only reachable from successful share path
- [ ] Zero frame overlap at row 17200

---

## Forbidden

- Fake "Shared" on D5-D or cancel paths
- Clinical attachment labels in UI
- Emoji mood icons
- Partner reply UI
