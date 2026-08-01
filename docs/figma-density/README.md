---
document: figma-density-index
project: Tend
date: 2026-07-06
status: active
figmaFile: https://www.figma.com/design/QYlYltQRz7qc2vptQNUUth/WeSkin---Welcome-Screen
---

# Tend — Information Density (Figma Stages)

Staged design specs to move Tend from **form stacks** (title + card + input + button) to **living hub screens** that alternate giving context with asking for input.

**Source of truth for product rules:** [customer-outcome.md](../customer-outcome.md)  
**Existing frame inventory:** [figma-user-journey.md](../figma-user-journey.md)  
**Edge cases:** [tend-edge-cases.md](../../_bmad-output/planning-artifacts/tend-edge-cases.md)

---

## The problem

Most screens only **take** information. Users answer questions in sequence without seeing history, progress, or gentle mirrors. The app feels empty despite having many frames.

## The fix: give/take rhythm

Every rich screen should alternate:

1. **Give** — show something useful (today's mood, last journal line, pattern hint)
2. **Take** — one primary input or action
3. **Give** — optional second context block
4. **Take** — single primary CTA (or none when done for today)

```text
Give → Give → Give → Take (practice card) → CTA
```

Not: Question → Question → Question → Done.

---

## Tend-safe density (non-negotiable)

| Avoid | Use instead |
|-------|-------------|
| Emoji in UI | TagChips, DigestLabel, soft dividers |
| "Streak broken" / punitive missed days | "Welcome back" · "4 days of practice this week" |
| Partner score bars (Quality Time ■■■□□) | Theme tags: "Often marked calm" |
| Compatibility % / health scores | Prose mirrors with may/might language |
| Partner inbox / "They read it" | Outbound share list only |
| AI diagnosis | Pattern mirrors, not therapy |

---

## Stage documents

| Stage | Doc | Figma row (y) | Status |
|-------|-----|---------------|--------|
| 0 | [stage-0-density-system.md](./stage-0-density-system.md) | Components page | Spec |
| 1 | [stage-1-home-hub.md](./stage-1-home-hub.md) | **16000** | Spec → **first build** |
| 2 | [stage-2-check-in-deluxe.md](./stage-2-check-in-deluxe.md) | 17200 | Spec |
| 3 | [stage-3-journal-timeline.md](./stage-3-journal-timeline.md) | 18400 | Spec |
| 4 | [stage-4-patterns-dashboard.md](./stage-4-patterns-dashboard.md) | 19600 | Spec |
| 5 | [stage-5-connect-context.md](./stage-5-connect-context.md) | 20800 | Spec |
| 6 | [stage-6-profile-progress.md](./stage-6-profile-progress.md) | 22000 | Spec |

**Suffix `-D`** on frame names = density pass. Legacy frames stay until prototype is switched.

---

## Canvas layout contract

Prevents overlap and keeps rows scannable.

| Rule | Value |
|------|-------|
| Frame size | 393 × 852 (iPhone 15 Pro) |
| Horizontal gutter | 48px between columns |
| Column step | **441px** (393 + 48) |
| Column formula | `x = columnIndex × 441` |
| Row label | 36px above frame top |
| Vertical gap between density rows | **1200px** minimum |
| Overlap policy | **Zero** — audit after each stage |

### Protected rows (do not move)

Existing flows live at y = 0, 1100, 2200, 9000, 10800, 13000. Density work uses **16000+** only.

### In-frame layout (tab screens)

| Zone | Y range | Purpose |
|------|---------|---------|
| Header | 56–72 | Greeting or screen title |
| Hub body | 80–680 | Scrollable give/take stack |
| Primary CTA | 696–748 | One rose button (optional) |
| Tab bar | 752 | `TabBar/Floating5` |

---

## Execution order

1. Write all stage docs (this folder)
2. **Figma Stage 0** — hub components on `🧩 Components`
3. **Figma Stage 1** — Home hub row at y=16000
4. Review with Ds
5. Stages 2–6 in order

---

## Success criteria

- Home hub: **≥4 give blocks** + **1 take block**, one primary CTA
- Each tab answers: "What useful thing can I show the user right now?"
- Cozy rose/cream, Lora + Manrope, no emoji
- P0 edge cases preserved or annotated on `-D` frames
- Zero overlapping frames on canvas
