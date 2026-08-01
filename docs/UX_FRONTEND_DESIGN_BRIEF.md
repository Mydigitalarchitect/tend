---
document: ux-frontend-design-brief
project: Tend
author: Sally (UX Designer)
date: 2026-07-04
status: ready-for-figma
inputDocuments:
  - tend/docs/customer-outcome.md
  - tend/docs/PRD.md
  - my-app/constants/astroTheme.ts
  - .cursor/rules/tone-finder-ui-design.mdc
---

# Tend — UX & Frontend Design Brief

## Design intent

Build a **soft, warm, calm** relationship practice app. Same *energy* as InnerPlay (digest cards, micro-labels, generous whitespace, one primary action) — **not** its brown palette, astrology layouts, or tab names.

- **Soft & safe** — rose-blush wash, cream canvas, never dating-app neon or clinical white everywhere
- **Flat & gentle** — hairline borders, no drop shadows
- **Self-before-partner** — solo UI never waits on partner; couple UI never scores partner
- **Minimal chrome** — 5 tabs: Home, Journal, Patterns, Connect, Profile

## Palette (canonical → `tend/constants/tendTheme.ts`)

| Token | Hex | Use |
|-------|-----|-----|
| `background.app` | `#FBF9F8` | Tab bar, plain fills |
| `background.gradientStart` → `gradientEnd` | `#FFFFFF` → `#F5EDED` | Screen wash |
| `surface.base` | `#FFFFFF` | Cards |
| `surface.muted` | `#F8F4F4` | Wells, chips |
| `pill` | `#F0E8EA` | Streak / count pills |
| `brand.primary` | `#9B6B7A` | CTAs, active tab |
| `brand.secondary` | `#B8899A` | Icons, links |
| `accent.growth` | `#6B8F7A` | Micro-commitment, positive pattern |
| `text.primary` | `#1A1A1A` | Headlines, body |
| `text.secondary` | `#4A4A4A` | Supporting |
| `text.muted` | `#9A9A9A` | Labels |
| `text.inverse` | `#FFFFFF` | On rose buttons |
| `border.subtle` / `strong` | `#E8E0E2` / `#D4C8CC` | Card outlines |

**Never:** InnerPlay brown `#6C4A41`, Tone Finder cyan `#0891B2`, dating-app red hearts, dark purple neon.

## Typography & spacing

Same **InnerPlay pattern**: cozy **serif for display**, **Manrope for UI**.

| Role | Figma | Expo | Use |
|------|-------|------|-----|
| Display | **Lora** Regular / Medium | `@expo-google-fonts/lora` | Headlines 28+, welcome hero, screen titles |
| Body | Manrope Regular 16/26 | `@expo-google-fonts/manrope` | Subcopy, card body, reflections |
| Label | Manrope Bold 11, tracking 1.4 | Manrope Bold | TODAY'S PRACTICE, CHECK-IN |
| Button | Manrope SemiBold | Manrope SemiBold | CTAs |
| Link | Manrope Medium | Manrope Medium | Back, invite, skip |

**iOS fallback:** Georgia for display (matches InnerPlay onboarding) when Lora not loaded.

- **Display:** letterSpacing −0.3, lineHeight 1.28 — softer than all-Manrope
- **Screen padding:** 24px horizontal (`tendSpacing.screenX`)
- **Radius:** md 12 (buttons), lg 16 (cards), pill 24 (chips)
- **Primary button:** min height 52px, rose fill, white text

## Required components (Figma + code)

| Component | Purpose |
|-----------|---------|
| `TendScreen` | Full screen — gradient wash + StatusBar dark |
| `TendCard` | Label + body, hairline border |
| `PrimaryButton` | Single primary CTA per screen |
| `TagChip` | Energy / mood multi-select |
| `MicroCommitmentChip` | Optional solo follow-through |
| `DigestLabel` | Uppercase micro-label |

## Information architecture

```
Welcome (stack)
  → Onboarding Path
  → Onboarding Scenario
  → Home (tabs)

(tabs)
  Home — today's practice
  Journal — practice log / past check-ins
  Patterns — weekly mirror
  Connect — share & together (couple path)
  Profile — practice count, settings

(modal/stack from Home)
  Check-in flow (solo | couple)
  Check-in complete
  Share sheet (couple — system)
```

## Screen specifications

### Welcome

- Illustration: abstract two curves approaching (not hearts cliché)
- Headline: "Practice showing up for love."
- Sub: "A few minutes a day, for yourself. Together when you're ready."
- CTA: Get started

### Onboarding — Path

- Headline: "Where are you right now?"
- Cards: **On my own** | **In a relationship**
- No back on first step; progress dots (2 steps)

### Onboarding — Scenario

- Solo: **Preparing to love well** (only v1 option; Dating grayed "Coming soon")
- Couple: **Connected and growing** (only v1 option)
- CTA: Continue

### Home

- Practice pill: "12 days of practice" (soft count, not punitive streak)
- Digest label: TODAY'S PRACTICE
- Scenario-specific headline + one line
- **From your journal** card (yesterday snippet) when history exists
- **Connect** card on couple home (last shared)
- Primary: Start check-in
- **B5 Checked-in:** affirmation pill, today summary, tomorrow preview, link to Journal

### Journal

- **G1 Empty:** practice log empty state
- **G2 Entries:** month header, entry cards with date + body + energy tags
- **G3 Detail:** full check-in (prompt, reflection, tags, commitment)
- Tap entry → detail; Home recent card → detail

### Patterns

- **E1 Empty:** illustration + gentle mirror copy
- **E2 Weekly:** 2+ TendCards (evenings, gratitude)
- **E4 Rich:** weekly + monthly insight cards
- No charts v1 — prose only

### Connect

- **H1 Couple:** share today CTA, invite card, recent shares list
- **H2 Solo:** connection starts with you, change scenario hint
- Invite card → F3 overlay

### Profile

- Stats card: days of practice + check-ins this month
- Scenario badge (Preparing · Solo / Connected · Couple)
- Rows: Change scenario, Export, Notifications (coming soon), Delete
- Crisis footer (single block)
- Delete row → F2 overlay

### Check-in — Solo

1. Prompt card (scenario text)
2. "How's your energy?" — TagChip row (Calm, Tired, Open, Guarded, Hopeful, Stressed) max 3
3. Optional reflection (280 chars)
4. Optional: "One small thing for tomorrow" — MicroCommitmentChip
5. Primary: Done

### Check-in — Couple

1. Prompt (appreciation / connection)
2. Text area — "Write what you'd share with them"
3. Primary: Share with partner → **native share sheet**
4. Secondary: Save privately only

### Check-in complete

- Affirmation: "You showed up today."
- Couple: "Shared. That's the practice."
- CTA: Back to Home

## Tab bar (floating · 5 tabs)

Figma component: **`TabBar/Floating5`** — 369×72, 5 variants (`Active=home|journal|patterns|connect|profile`).

| Tab | Purpose |
|-----|---------|
| Home | Today's practice |
| Journal | Past check-ins, practice log |
| Patterns | Weekly mirror |
| Connect | Share check-in, invite partner |
| Profile | Settings, practice count |

| Token | Value |
|-------|-------|
| Size | 369 × 72px, radius 36 |
| Glow pill | Gradient blush, rose border 15% |
| Active icon | 36px bloom ring + scale pop |
| Shadow | 0 12 32 @ 18% rose |
| Prototype | SMART_ANIMATE 380ms |

**Code:** `TendFloatingTabBar.tsx` — spring glow pill, icon bloom sequence, medium haptic on switch.

## Interaction

- `activeOpacity` ~0.88
- Haptic on check-in complete (optional native)
- No pull-to-refresh v1

## Accessibility

- Rose CTA + white text: verify 4.5:1
- All tags: accessibilityLabel plain language
- Dynamic type: allow +2 steps without clipping primary CTA

## Figma deliverables

See [figma-user-journey.md](./figma-user-journey.md) for frame list and flow connections.

## Anti-patterns (never in Figma)

- Compatibility percentages
- Partner grades or health scores
- Swipe cards
- Dark mode frames v1
- Multiple equal-weight CTAs
- Red error states for missed days

## Reference (read only)

- InnerPlay: `my-app/constants/astroTheme.ts`, `my-app/components/astro/DigestCard.tsx`
- Tone Finder shell pattern: `tone-finder-ui-design.mdc` (structure only)
