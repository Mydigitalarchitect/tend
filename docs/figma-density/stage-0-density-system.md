---
document: figma-density-stage-0
project: Tend
stage: 0
date: 2026-07-06
figmaPage: 🧩 Components
---

# Stage 0 — Density System (Foundation)

## Goal

Define shared components and layout zones so Stages 1–6 build consistently. Without this, each screen reinvents card spacing and the canvas fills with one-off frames.

---

## Give/Take block types

| Type | Component | User action | Example |
|------|-----------|-------------|---------|
| **Give** | `HubCard/Context` | Tap → detail tab (optional) | Journal snippet |
| **Give** | `StatPill/Soft` | None | "4 days of practice this week" |
| **Give** | `MirrorCard/Weekly` | Read only | "Calm often appears on weekends" |
| **Take** | `PracticeCard/Accent` | Implied → check-in | Today's practice hero |
| **Take** | `PracticeCard/Frosted` | Done state | Checked-in summary |
| **Take** | `PrimaryButton/Footer` | Tap → flow | Start check-in |
| **Nav** | `QuickLink/Secondary` | Tap → screen | View today's entry |

---

## Reuse (already in Figma)

| Component | Use in density pass |
|-----------|---------------------|
| `PracticeCard/Accent` | Pre-check-in take hero |
| `PracticeCard/Frosted` | Post-check-in take hero |
| `ScreenTemplate/Tab` | Zone anchors: header 56, CTA 696, tab 752 |
| `TagChip` / `TagChip/Selected` | Mood rows, picks strips |
| `GradientStage/Mesh` | Optional ambient background on Home |
| `TabBar/Floating5` | All tab screens |
| `ProgressBar/Onboarding` | Check-in stack steps |
| `PrimaryButton/Footer` | 345×52, y=732 on stack screens |
| `DigestLabel` | Uppercase micro-labels on cards |

---

## Net-new components (build on Components page)

### `HubSection/Divider`

- Full width 345px, hairline `#E8E0E2`, 12px vertical margin
- Optional: none (spacing only via 12px gap between cards)

### `HubCard/Context`

| Property | Value |
|----------|-------|
| Size | 345 × auto (min 64, max 88) |
| Fill | `#FFFFFF` |
| Border | 1px `#E8E0E2`, radius 16 |
| Label | Manrope Bold 11, `#9A9A9A`, tracking |
| Body | Manrope Regular 15, `#4A4A4A`, max 2 lines |
| Optional | TagChip row (1–3 chips) |
| Tap | Prototype → Journal / Patterns when linked |

### `HubCard/Action`

Same shell as Context but rose wash fill `#F8EEEF` for the single **take** block on Home.

### `StatPill/Soft`

| Property | Value |
|----------|-------|
| Size | auto × 32, padding 16h |
| Fill | `#F0E8EA` |
| Text | Manrope Medium 13, `#9B6B7A` |
| Copy | "4 days of practice this week" · never "streak" |

### `TimelineRow/Journal`

| Property | Value |
|----------|-------|
| Size | 345 × 72 |
| Left | Date label (Manrope Bold 11) |
| Center | Lora 16 preview line |
| Right | Chevron or TagChip |
| Used in | Stage 3 |

### `MirrorCard/Weekly`

| Property | Value |
|----------|-------|
| Size | 345 × auto (min 100) |
| Label | THIS WEEK |
| Headline | Lora 18 |
| Body | Manrope 15, may/might language |
| Used in | Stage 1 hint, Stage 4 dashboard |

### `QuickLink/Secondary`

- Manrope Medium 16, `#B8899A`
- Trailing arrow in copy: "View today's entry" (no unicode arrow required in Figma)

---

## Layout tokens

| Token | Value |
|-------|-------|
| `screen.paddingX` | 24 |
| `hub.gap` | 12 |
| `hub.blockMinHeight` | 64 |
| `hub.blockMaxHeight` | 88 |
| `hub.scrollTop` | 80 |
| `hub.scrollBottom` | 680 |
| `cta.y` | 732 (stack) / 696 (tab with tab bar) |
| `tabBar.y` | 752 |

### Block stack order (Home default)

```text
y=80   Greeting (Lora 24)
y=112  StatPill
y=152  HubCard · TODAY'S MOOD
y=252  HubCard · FROM YOUR JOURNAL  [if entryCount>0]
y=352  HubCard · PATTERN HINT       [if days>=7]
y=452  PracticeCard · take hero
y=580  QuickLink (optional)
       PrimaryButton y=696 (if pre-check-in)
       TabBar y=752
```

Conditional blocks collapse upward; annotate `[if …]` on Figma layers.

---

## Typography (density)

| Role | Font | Size |
|------|------|------|
| Greeting | Lora Regular | 24 |
| Hub card headline | Lora Regular | 18 |
| Hub label | Manrope Bold | 11 |
| Hub body | Manrope Regular | 15 |
| Stat pill | Manrope Medium | 13 |

---

## Figma canvas slot

**Page:** `🧩 Components`  
**Area:** Below existing `Conditional matrix`, x=0, y=1400

Build component set instances in a **`Density · component preview`** frame (393 wide, auto height).

---

## Edge cases

None at component level. Stage frames inherit edge IDs from [tend-edge-cases.md](../../_bmad-output/planning-artifacts/tend-edge-cases.md).

---

## Acceptance checklist

- [ ] All 7 net-new components exist as Figma components
- [ ] Preview frame shows Context + Action + StatPill + MirrorCard + QuickLink
- [ ] TagChip selected/unselected used in Context card sample
- [ ] No hex outside palette in [UX_FRONTEND_DESIGN_BRIEF.md](../UX_FRONTEND_DESIGN_BRIEF.md)
- [ ] Component names match this doc exactly

---

## Forbidden

- Emoji in component preview copy
- Drop shadows (hairline borders only)
- Streak flame iconography
- Percent change or trend arrows in StatPill/MirrorCard
