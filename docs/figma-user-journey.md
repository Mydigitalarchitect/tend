---
document: figma-user-journey
project: Tend
author: Sally (UX Designer)
date: 2026-07-04
status: ready-for-figma
figmaFile: https://www.figma.com/design/QYlYltQRz7qc2vptQNUUth/WeSkin---Welcome-Screen
figmaStatus: prototype-ready
deviceFrame: iPhone 15 Pro (393 × 852)
---

# Tend — Figma User Journey & Screen Inventory

## Built in Figma (2026-07-04)

**File:** [WeSkin — Welcome Screen](https://www.figma.com/design/QYlYltQRz7qc2vptQNUUth/WeSkin---Welcome-Screen)

| Page | Contents |
|------|----------|
| 🧩 Components | `PrimaryButton`, `TendCard`, `TagChip`, **`ProgressBar/Onboarding`**, **`PracticeCard/*`**, **`ScreenTemplate/Tab`**, **`GradientStage/Mesh`**, **`TabBar/Floating5`**, … |
| 📱 Flows | **86+ frames** — onboarding v2.2, paywall v2, drift journeys, partner sync, edge states |
| 🔮 v1.1 Backlog | Gray A3 scenario cards (Dating, Busy, LDR, Rough patch) — not in main prototype |

## Where to find screens in Figma (📱 Flows canvas)

**File:** [WeSkin — Welcome Screen](https://www.figma.com/design/QYlYltQRz7qc2vptQNUUth/WeSkin---Welcome-Screen) · page **`📱 Flows`** · **103 top-level frames**

**Layout (2026-07-05):** **Row 0** = live solo activation (journey order). **Row 1** = couple path. **Row 2+** = B/C/D series. **Row 13000** = legacy A3/A4/A5 (not in prototype).

| Row Y | Contents |
|-------|----------|
| **0** | A1 → A2 → O1a → O1b → O2 → PW-1 → O3 → N1 → B5 |
| **1100** | O1a-c → O1b-c → O2-c → PW-5 → O3-c → B8 |
| **2200+** | B1–B17 · C* · D* · E* · G* · H* · I* · F* · N* · PW* |
| **13000** | A4 · A5 · A3a–f *(legacy / v1.1 refs)* |

**Flow map frame:** `🗺 User Flow Map` at **x = −1700, y = 0** (pan left from A1).

**Paywall branch notes on canvas:** PW-1 → Start trial ↓ PW-11 (row 15) · Continue free → O3 → B5 (same row)

**Paywall frame IDs (for MCP):**

| Frame | Node ID | Position |
|-------|---------|----------|
| PW-1 · Soft paywall | `58:903` | x=0, y=9000 |
| PW-5 · Couple | `58:971` | x=1764, y=9000 |
| PW-RC-1 · RevenueCat | `59:1018` | x=0, y=10800 |

**Prototype wiring (paywall):** O2 → PW-1 → O3/B5 · O2-c → PW-5 → O3-c/B8 · E1 → PW-6 · H2 → PW-7 · F1 → PW-13

**Rows on canvas:** … · Row 9000 = PW-1–PW-10 · Row 9900 = PW-11–PW-15, PULSE-1 · **Row 10800 = PW-RC-1 (RevenueCat sync)**

**Prototype pass 4 (2026-07-05 onboarding v2.2):** A1→A2→O1→O2→O3→B5/B8 · inverted first check-in · A3a/b legacy row y=−1900

**Prototype pass 3:** A1→A2→A3→B · full C1–C5 and D1–D3 chains · G2 entries→G3 · F7 paths→A3 · H1/H2 invite→F3 · D4→B9

| Frame | Name |
|-------|------|
| A1–A5 | Welcome (moment strip), **What fits you?** (4 scenarios), Scenario legacy, **Path alt**, **Splash** |
| **O1–O3** | **Mini check-in + first win + optional name** (solo + couple variants) |
| B1–B9 | Home solo/couple variants including **couple checked-in (B8)** and **couple done for today (B9)** |
| C1–C5, **C2 · Energy · Deluxe**, C2b, C3b | Solo check-in + edge limits |
| D1–D5, D2b, **D3c** | Couple check-in + share edge cases (**unavailable C-02**) |
| E1–E6 | Patterns all temporal/data states |
| G1–G4, G1b, G3b | Journal empty → one → many + couple labels |
| H1–H3 | Connect couple/solo + safety note |
| F1–F7, **F2a** | Profile, delete two-step (**F2 → F2a**), safety, scenario change |

**Tab bar:** All tab screens use `TabBar/Floating5` at y=752 with SMART_ANIMATE cross-tab links. Solo routes: B1/G1/E1/H2/F1. Couple routes: B2/G4/E4/H1/F1.

**Prototype additions (2026-07-04 pass 2):** C5 → B5 · B5/B6 "View today's entry" → G3 · F2 Delete → F2a final confirm · H1 safety link → H3 · F1 Safety row → F6 · D3c → D5

**Edge case labels:** Frames carry `Edge ID` tags (e.g. `S-01`, `C-01`, `TD-P01`) mapped to `tend-edge-cases.md`. Conditional routing documented on Components page **`Conditional matrix`**.

**Next (optional):** A1 hero illustration, v1.1 gray frames page

### Information density pass (2026-07-06)

**Specs:** [figma-density/README.md](./figma-density/README.md) (Stages 0–6)

| Row Y | Contents |
|-------|----------|
| **16000** | **B1-D … B9-D** · Home hub density (Stage 1) |
| **17200** | **C1-D … D3c-D** · Check-in deluxe (Stage 2) |
| **18400** | **G1-D … G4-D** · Journal timeline (Stage 3) |
| **19600** | **E1-D … E7-D** · Patterns dashboard (Stage 4) |
| **20800** | **H2-D … H4-D** · Connect context (Stage 5) |
| **22000** | **F1-D … F7-D** · Profile progress (Stage 6) |

**Stage 0 components** on `🧩 Components`: `HubCard/Context`, `HubCard/Action`, `StatPill/Soft`, `MirrorCard/Weekly`, `TimelineRow/Journal`, `QuickLink/Secondary`, `StatsCard/Profile`, `Density · component preview`

**Stage 1 frame IDs (y=16000):**

| Frame | Node ID | x |
|-------|---------|---|
| B1-D · Solo · Pre-check-in | `80:1115` | 0 |
| B2-D · Couple · Pre-check-in | `80:1177` | 441 |
| B5-D · Solo · Checked-in | `80:1242` | 882 |
| B6-D · Solo · Done for today | `80:1301` | 1323 |
| B7-D · Solo · Return | `80:1352` | 1764 |
| B8-D · Couple · Checked-in | `80:1406` | 2205 |
| B9-D · Couple · Done for today | `80:1460` | 2646 |

**Give/take stack:** Greeting → StatPill → mood/journal/pattern give cards → PracticeCard take → optional CTA. B6-D/B9-D: no Start CTA (S-01).

**Stage 2 frame IDs (y=17200):**

| Frame | Node ID | x |
|-------|---------|---|
| C1-D · Prompt | `84:1160` | 0 |
| C2-D · Energy · Deluxe | `84:1173` | 441 |
| C2b-D · Energy · Max 3 | `84:1230` | 882 |
| C3-D · Reflection | `84:1342` | 1323 |
| C3b-D · Reflection · At limit | `84:1356` | 1764 |
| C4-D · Commitment | `84:1371` | 2205 |
| C5-D · Complete | `84:1392` | 2646 |
| D1-D · Couple intro | `84:1402` | 3087 |
| D2-D · Couple energy | `84:1417` | 3528 |
| D2b-D · Couple energy · Max 3 | `84:1441` | 3969 |
| D3-D · Share preview | `84:1460` | 4410 |
| D4-D · Shared success | `84:1479` | 4851 |
| D5-D · Saved private | `84:1487` | 5292 |
| D3c-D · Cancel confirm | `84:1492` | 5733 |

**Stage 2 prototype chains:** Solo `C1-D → C2-D → C3-D → C4-D → C5-D → B5-D` · C2 4th tag → `C2b-D` · Couple `D1-D → D2-D → D3-D → D4-D → B8-D` · Save/cancel → `D5-D → B9-D` · `D2b-D` / `D3c-D` → `D5-D`. Edge IDs: S-03 (C2b), S-04 (C3b), C-01 (D5), C-02 (D3c), C-03 (D2b). S-06 midnight lock annotated on C1–C5-D.

**Visual pass (2026-07-06):** Stages 2–6 use `GradientStage/Mesh · full`, glass frosted surfaces, timeline spine (Journal), nurturing progress ring (Patterns empty), outbound ripples (Connect), stats glass band (Profile). Completion screens on mesh gradient veil.

**Stage 3 frame IDs (y=18400):**

| Frame | Node ID | x |
|-------|---------|---|
| G1-D · Empty | `86:1355` | 0 |
| G1b-D · One entry | `86:1387` | 441 |
| G2-D · Entries | `86:1420` | 882 |
| G3-D · Detail | `86:1478` | 1323 |
| G3b-D · Tags only | `86:1498` | 1764 |
| G4-D · Couple entries | `86:1515` | 2205 |

**Stage 4 frame IDs (y=19600):**

| Frame | Node ID | x |
|-------|---------|---|
| E1-D · Empty | `86:1625` | 0 |
| E-Dashboard-D · Rich | `86:1656` | 441 |
| E5-D · Same tag | `86:1694` | 882 |
| E6-D · No tags | `86:1723` | 1323 |
| E7-D · Couple drift [v1.1] | `86:1751` | 1764 |

**Stage 5 frame IDs (y=20800):**

| Frame | Node ID | x |
|-------|---------|---|
| H2-D · Solo | `86:1890` | 0 |
| H1-D · Couple | `86:1924` | 441 |
| H3-D · Safety | `86:1877` | 882 |
| H4-D · Partner quiet [v1.1] | `86:1973` | 1323 |

**Stage 6 frame IDs (y=22000):**

| Frame | Node ID | x |
|-------|---------|---|
| F1-D · Profile | `86:2020` | 0 |
| F6-D · Safety | `86:2070` | 441 |
| F7-D · Change scenario | `86:2087` | 882 |

### C2 Energy · Deluxe pass (2026-07-05)

**Frames:** `C2 · Energy · Deluxe` (x=2646, y=900) · `C2b · Energy · Deluxe · Max 3` (x=3087) · legacy `C2 · Check-in · Solo · Energy (legacy)` retained for diff

**Design approach (guardrails):**
- **Own library first:** `TagChip` instances, `PrimaryButton`, frosted card built from Tend tokens — not wholesale Material/Paired imports
- **Community plugins for craft:** mesh orbs, Figmotion spec, Stark contrast — documented on **`Figma · Libraries & plugins guide`**
- **Plain language tags:** Open, Calm, Tired, Stressed, Guarded, Hopeful — no clinical circumplex labels

**Deluxe features:**
| Layer | Detail |
|-------|--------|
| Ambient mesh | 4 blurred orbs on cream base + hero gradient prompt card |
| Frosted picker | 369×404 card, 4 mood zones (Open / Stressed / Calm / Tired) each with unique mesh header + mood orb |
| TagChip | Component instances with rose selected glow; chips live in **frames** (not nested inside zone components — Figma instance limit) |
| Your picks | Horizontal strip showing 3 selected tags |
| Delight copy | "Noticing is the practice. No wrong answers." |
| Motion spec | On-frame + `Motion · Energy picker` on Components page |
| Edge C2b | Toast `Pick up to 3 tags` · edge ID `S-04` · any 4th unselected tag tap → C2b |

**Prototype wiring:** C1 → **C2 Deluxe** → C3 · unselected tag (at max) → C2b → C3 · O1b synced to deluxe layout

**Components added:** `Toast/Gentle` · `EnergyZone/Deluxe` (reference — build zones as frames with TagChip instances) · `Motion · Energy picker` · **`Glass · C2 Frosted preset`**

**Glass pass (2026-07-05):** Native Glass on frosted picker card (O1b, C2, C2b) — Frost ~15%, Refraction ~25%, fill 88–94%. MCP syncs background-blur + shadow fallback where Glass API unavailable.

### Inspiration craft pass (2026-07-05)

Competitive themes applied with Tend guardrails (no scores, no quiz games, one primary action):

| Frame | Inspiration | Upgrade |
|-------|-------------|---------|
| **A1 · Welcome** | Paired (Theme 3) | One promise hero + mesh glass; moment strip hidden; "Five minutes a day…" |
| **B2 · Home · Couple** | Theme 1 layout | Connect strip + frosted today's practice card |
| **B8 · Home · Checked in · Couple** | Theme 1 | Dual avatars, distance pill, "Both checked in today", frosted summary |
| **F1 · Profile** | Theme 2 slim v1 | Mesh header, frosted settings group; export/notifications hidden |
| **D3 · Share sheet** | Theme 1 status | Dual partner strip (You ✓ / Partner waiting) + glass sheet |

**Components:** `Inspiration pass · ICP craft map` on 🧩 Components page.

**Copy synced:** `tend/lib/copy/en.ts` welcome + couple connect + share status keys.

### Home craft pass · all B* frames (2026-07-05)

All **17 home variants** (B1–B17) now share the inspiration pattern:

| Pattern | Solo (B1,3–7,16,17) | Couple (B2,8–15) |
|---------|----------------------|------------------|
| Background | Ambient mesh orbs | Ambient mesh orbs |
| Identity strip | `Practice · Solo strip` (pill + sub) | `Connect · Couple strip` (avatars, optional distance) |
| Primary card | `Today's practice · Frosted card` (glass blur) | Same |
| CTA | Single footer button y=696 | Same |

**Drift row (y=7200):** B10–B17 upgraded with scenario-specific copy (LDR distance pill on B13, rough patch gentle copy on B14, etc.).

**Overlap cleanup (2026-07-05):** Legacy strips hidden on B3–B9 · **B1/B2 + B10–B17 drift row** same pass (2026-07-05): single header, card at y=132/148, S+J on couple frames, journal link via Prompt on frosted only.

### Cozy minimal system pass (2026-07-05)

**Components added (🧩 Components, x≈2000):**

| Component | Use |
|-----------|-----|
| **`PracticeCard/Accent`** | Pre-check-in home — filled rose hero (cozy-minimal reference) |
| **`PracticeCard/Frosted`** | Checked-in / done — white card + rose band |
| **`HomeHeader/Solo`** | Status pill + practice since |
| **`HomeHeader/Couple`** | Dual avatars + together status |
| **`ScreenTemplate/Tab`** | Layout zones: header 56 → hero 132 → CTA 696 → tab 752 |

**Applied via MCP:** All **B1–B17** use component instances + **`GradientStage/Mesh · full`** (replaces hand ellipses). Edge ID / scenario badges hidden on Flows. **A1, A2, H4** mesh upgraded. **H4** uses `PracticeCard/Accent` for connect hero.

**Manual next:** ColorFlow on `GradientStage/Mesh` master · native Glass on `PracticeCard/Frosted` · Figmotion tab motion.

### Paywall & monetization pass (2026-07-05)

**Row y=9000:** PW-1–PW-10 · **Row y=9900:** PW-11–PW-15 + PULSE-1

| Frame | Purpose |
|-------|---------|
| PW-1 | Soft paywall after O2 — trial + continue free |
| PW-2 | Trial eligible + timeline |
| PW-3 | Trial ineligible — subscribe only |
| PW-4 | Without / With comparison |
| PW-5 | Couple · one sub two people |
| PW-6–8 | Contextual · patterns / sync / scenario |
| PW-9–10 | Win-back day 5 · trial ending |
| PW-11–15 | Active · expired · restore · manage · error |
| PULSE-1 | Week 2 self-report modal |

**Components added:** `ProgressBar/Onboarding` · `Monetization · paywall map` spec note

**Onboarding polish:** Progress bar on A2, O1, O2, O3 (solo + couple) · social proof strip on A1 · **O3-c couple names (your + their optional)** · **O2-c relationship first-win copy**

**Relationship identity pass (2026-07-05 brainstorm):** `Avatar/Initials` components · B8 named example (S+J) · `HomeHeader/Couple` subline de-faked · gap backlog in `_bmad-output/brainstorming/brainstorming-session-2026-07-05-2215.md`

**Prototype v2 wiring:**
```
O2 → PW-1 → Continue free → O3 → B5
O2 → PW-1 → Start trial → PW-11 → B5
O2-c → PW-5 → Continue free → O3-c → B8
E1 → "Unlock pattern mirrors" link → PW-6
```

**Spec:** `tend/docs/monetization-spec.md` · `tend/docs/REVENUECAT_SETUP.md` · analytics events in `analytics-spec.md`

**RevenueCat sync (2026-07-05):**

| Figma | RevenueCat |
|-------|------------|
| PW-1 | Design reference for Paywall AI prompt |
| PW-RC-1 | Mirror of `pw03060cdc36534eb6` draft (annual/monthly selector, RC copy) |
| PW-1 note | Tap → PW-RC-1 in prototype |

RC project `projf4ebe9d0` · entitlement `tend_plus` · offering `default`

### UI audit (2026-07-04)

| Issue | Screens | Status |
|-------|---------|--------|
| Primary CTA hugging label (~88px not 345px) | All | ✅ Fixed component + instances |
| Tab bar not full width / misplaced | B*, E*, F1 | ✅ Replaced with `TabBar/Floating` instances |
| Flat edge-to-edge tab bar | All tab screens | ✅ Cozy floating pill + SMART_ANIMATE prototype |
| Home missing digest card | B1 | ✅ Added practice card |
| Duplicate headline outside card | B1 | ✅ Removed |
| CTA floating mid-screen | B1 | ✅ Pinned above tab bar |
| "Coming soon" text outside box | A3a | ✅ Moved inside frame |
| Path cards too short / generic names | A2, A3a | ✅ 100px height, named |
| Missing onboarding progress dots | A2, A3a | ✅ Added |
| Primary CTA at inconsistent y / narrow width | A1–C5, D1–D4 | ✅ Footer zone: y=732 single, y=672 dual + Skip 744 |
| Reflection card misaligned | C3 | ✅ Aligned to y=168, dual CTA pattern |
| Share sheet broken layout | D3 | ✅ Sheet at bottom, Continue inside |
| Delete button outside alert | F2 | ✅ Side-by-side Cancel / Delete in card |
| Pattern body outside card | E2, E3 | ✅ Pattern cards rebuilt |
| Duplicate crisis copy | F1 | ✅ Single disclaimer |
| TendCard not a component | Components | ✅ Converted + subline |

**Open (not blocking):** A1 hero is abstract curves placeholder (swap for final illustration).

**Closed (2026-07-04 pass 2):** Tab bars on all tab screens · scenario badges · TagChip/Selected exists (`5:6`) · v1.1 backlog page · B5 vs B6 distinction · H1/H2 one-primary hierarchy · F2 two-step delete · D3c share unavailable · S-23 profile note · F1 safety row

---

| Setting | Value |
|---------|-------|
| File name | `Tend — v1 User Journey` |
| Grid | 8px |
| Colors | Import from UX brief palette table |
| Text styles | **Lora** display + **Manrope** UI — see `Typography · spec` on Components page |
| Components page | `🧩 Components` — TendScreen, TendCard, PrimaryButton, TagChip |
| Flows page | `📱 Flows` — screens below |

## Component library (build first)

```
TendScreen/Background     — gradient wash
TendCard/Default          — label + body slot
TendCard/Empty            — muted illustration area
PrimaryButton/Default     — rose, 52px
PrimaryButton/Disabled
TagChip/Unselected
TagChip/Selected
TextLink/Secondary
TabBar/Floating5        — 369×72, 5 tabs, glow pill + icon bloom
ProgressDots/Step1of2
ProgressBar/Onboarding    — Step N of 4 + track dots
DigestLabel               — uppercase muted
TextArea/Reflection       — 280 char hint
Typography · spec         — Lora + Manrope roles
```

## Frame inventory (26 frames)

### A. Welcome & onboarding (6)

| Frame ID | Name | Notes | → Prototype link |
|----------|------|-------|------------------|
| A1 | Welcome | Moment strip (3 cards) + safety link | → A2 · F6 |
| A2 | Onboarding · What fits you? | 4 scenario cards (2 live, 2 soon) | → O1 solo/couple |
| O1a/b | Mini check-in (solo) | Prompt + energy tags | → O2 |
| O1a/b-c | Mini check-in (couple) | Prompt + one-line write (no share) | → O2-c |
| O2 / O2-c | First win | Full-bleed mesh affirmation | → O3 |
| O3 / O3-c | Name optional | Skip OK · **O3-c adds partner display name** | → B5 / B8 |
| A3a/b | Scenario (legacy v1) | Deprecated row y=−1900 | — |
| A4 | Onboarding · Path (alt) | Hover spec annotation | — |
| A5 | Loading · Splash | `#FBF9F8` logo + tagline | → A1 (optional) |

### B. Tab shell — Home (9)

| Frame ID | Name | Edge | Notes | → Link |
|----------|------|------|-------|--------|
| B1 | Home · Solo · Preparing | — | Journal card `[if entryCount>0]` | → C1 |
| B2 | Home · Couple · Connected | O-02 | "What you shared" outbound only | → D1 |
| B3 | Home · First visit | S-07 | No journal card | → C1 |
| B4 | Home · Return visit | — | "Welcome back" variant copy | → C1 |
| B5 | Home · Checked-in summary | — | Post-check-in today + summary card | tab only |
| B6 | Home · Done for today · Solo | S-01 | Pill only; no Start CTA; "View today's entry" | tab only |
| B7 | Home · Missed days · Solo | X-03 | "Welcome back" only; never streak broken | → C1 |
| B8 | Home · Checked in · Couple | — | Share summary + your share card | tab only |
| B9 | Home · Done for today · Couple | S-01 | Couple equivalent of B6 | tab only |
| B10 | Home · Missed days · Couple | X-03c | Welcome back, no guilt (couple) | → D1 |
| B11 | Home · Fine but distant · Couple | TD-01 | "Life is just busy" drift entry | → D1 |
| B12 | Home · Busy season · Couple | TD-02 | Short prompts when calendar wins | → D1 |
| B13 | Home · Long distance · Couple | TD-03 | Miles apart, share-first | → D1 |
| B14 | Home · Rough patch · Couple | TD-04 | Small repair steps | → D1 |
| B15 | Home · New together · Couple | TD-05 | Early rhythm building | → D1 |
| B16 | Home · Long absence · Solo | TD-06 | 14+ days away, fresh start | → C1 |
| B17 | Home · Dating · Solo | TD-11 | Boundaries while dating | → C1 |

### C. Solo check-in flow (5)

| Frame ID | Name | Notes | → Link |
|----------|------|-------|--------|
| C1 | Check-in · Solo · Prompt | Step 1 | → C2 |
| C2 | Check-in · Solo · Energy tags | Multi-select | → C3 |
| C3 | Check-in · Solo · Reflection | Optional skip | → C4 |
| C4 | Check-in · Solo · Commitment | Optional skip | → C5 |
| C5 | Check-in · Complete · Solo | Affirmation | → B5/B6 |
| C2b | Check-in · Energy · Max 3 | S-03 | 4th chip disabled; toast "Pick up to 3" | spec |
| C3b | Check-in · Reflection · At limit | S-04 | Counter 280/280 | spec |

**Spec annotation (C1–C5):** Date locked at session start `[S-06]`.

### D. Couple check-in flow (6)

| Frame ID | Name | Edge | Notes | → Link |
|----------|------|------|-------|--------|
| D1 | Check-in · Couple · Prompt | — | Appreciation prompt | → D2 |
| D2 | Check-in · Couple · Write | — | Text area | → D3 |
| D2b | Check-in · Write · Empty | C-03 | Share CTA disabled/grey | Save privately → D5 |
| D3 | Check-in · Share sheet | C-01 | Cancel / Save privately → D5; Continue → D4 | → D4 or D5 |
| D4 | Check-in · Complete · Shared | TD-P01 | **Only after share success** | → B6 |
| D5 | Check-in · Complete · Saved privately | C-01 | "Saved on this device"; no "Shared" | → B6 |
| D3c | Share · Unavailable | C-02 | Share target unavailable; Save privately CTA | → D5 |

### E. Patterns (6)

| Frame ID | Name | Edge | Notes | → Link |
|----------|------|------|-------|--------|
| E1 | Patterns · Empty | P-01 | < 7 days; "3 of 7 days toward your first mirror" | tab only |
| E2 | Patterns · Weekly mirror | — | 1–2 TendCards neutral copy | tab only |
| E3 | Patterns · Solo example | — | Sample cards | tab only |
| E4 | Patterns · Rich multi-card | — | Expanded tab depth | tab only |
| E5 | Patterns · Often calm | P-02 | "Often marked calm" neutral mirror | tab only |
| E6 | Patterns · No tags | P-03 | Generic encouragement; no fake insights | tab only |
| E7 | Patterns · Couple drift mirror | TD-07 | Both tired / busy season mirror | tab only |
| E8 | Patterns · Solo guarded · Drift | TD-08 | Guarded tags, non-judgmental | tab only |

### G. Journal (6)

| Frame ID | Name | Edge | Notes |
|----------|------|------|-------|
| G1 | Journal · Empty | — | Zero entries |
| G1b | Journal · One entry | bridge | Solo · Today single row |
| G2 | Journal · Entries | — | Multi-entry list |
| G3 | Journal · Detail | — | Full detail with reflection |
| G3b | Journal · Detail · Tags only | S-02 | No reflection block |
| G4 | Journal · Couple entry | — | "Shared · Tuesday" vs "Solo · Today" labels |

### H. Connect (3)

| Frame ID | Name | Edge | Notes |
|----------|------|------|-------|
| H1 | Connect · Couple | TD-P01 | "What you shared"; subtitle outbound-only |
| H2 | Connect · Solo | — | Invite-focused empty state |
| H4 | Connect · Partner quiet | TD-09 | Partner not joined / stopped; links I1, I4 |

### F. Profile & edge UI (7)

| Frame ID | Name | Edge | Notes | → Link |
|----------|------|------|-------|--------|
| F1 | Profile · Default | D-03 | "Data stays on this device" row; crisis footer | tab only |
| F2 | Profile · Delete confirm | D-01 | First step alert | from F1 delete |
| F2a | Profile · Delete · Final confirm | D-01 | "This cannot be undone" second step | from F2 Delete |
| F3 | Invite partner · Sheet | — | v1.1 preview | from B2 invite |
| F6 | Safety & resources | S-21 / CR-004 | Helplines link; not therapy; no AI diagnosis | overlay from F1/H3 |
| F7 | Change scenario | O-03 | Re-onboard path preview | from F1 row |
| N2 | Nudge · Invite day 5 | TD-10 | After 5 solo practice days | → I1 |
| N1 | Notifications · Opt-in | N-01 | After onboarding; optional | → B5/B17 |

### P. Paywall & subscription (v2 — row y=9000/9900)

| Frame ID | Name | Edge | Notes | → Link |
|----------|------|------|-------|--------|
| PW-1 | Soft paywall · after O2 | PW-01 | Trial + continue free | → O3 / PW-11 |
| PW-2 | Trial eligible | PW-02 | Timeline + trust copy | |
| PW-3 | Trial ineligible | PW-03 | Subscribe only | |
| PW-4 | Without / With | PW-04 | Comparison card | |
| PW-5 | Couple · one sub two people | PW-05 | Differentiator | → O3-c |
| PW-6 | Contextual · Patterns | PW-06 | From E1 upsell link | |
| PW-7 | Contextual · Partner sync | PW-07 | From H2 | |
| PW-8 | Contextual · Scenario | PW-08 | v1.1 scenarios | |
| PW-9 | Win-back · day 5 | PW-09 | After dismiss | |
| PW-10 | Trial ending | PW-10 | Day 5–6 reminder | |
| PW-11 | Subscription active | — | Confirmation | → B5 |
| PW-12 | Trial expired | — | Grace downgrade | |
| PW-13 | Restore purchases | — | F1 + paywall footer | |
| PW-14 | Manage subscription | — | Customer Center | |
| PW-15 | Paywall error | — | Store unavailable | |
| PULSE-1 | Week 2 pulse | — | Self-report modal | |
| PW-RC-1 | RevenueCat paywall · pw03060cdc36534eb6 | RC | Production paywall mirror | → O3 / PW-11 |

## Primary user journeys (prototype paths)

### Journey 0 — Onboarding v2.2 + paywall (activation)

```
A1 → A2 (Preparing) → O1a → O1b → O2 → PW-1 → O3 → B5 (checked-in home)
A1 → A2 (Connected) → O1a-c → O1b-c → O2-c → PW-5 → O3-c → B8
PW-1 → Start trial → PW-11 → B5
PW-1 → Continue free → O3 → B5
```

**v1 ship:** Skip PW-* frames; land O2 → O3 → B5 directly in code.

### Journey 0b — Contextual upsell (v2)

```
E1 → PW-6 (patterns locked)
H2 → PW-7 (partner sync)
A2 v1.1 card → PW-8 (scenario locked)
Day 5 dismiss → PW-9
Trial day 5 → PW-10
```

### Journey 1 — Solo first-time (P1 Alex)

```
A1 → A2 (Preparing) → O1…O3 → B5 → C1… (day 2+) OR full C1–C5 from Home
Tab: B1 → E1 (empty) → F1
```

### Journey 2 — Couple share success (P2 Jordan, partner without app)

```
A1 → A2 (In a relationship) → A3b (Connected) → B2 → D1 → D2 → D3 → Continue → D4 → B6
```

### Journey 2b — Couple share cancelled (C-01)

```
D2 → D3 → Cancel (or Save privately) → D5 → B6
D2b (empty message) → Save privately only → D5
```

### Journey 3 — Return user missed day (X-03)

```
B7 (Welcome back, no guilt) → C1 → ... → C5 → B6
Copy variant: no "streak broken" messaging
```

### Journey 4 — Already checked in today (S-01)

```
B6 (Done for today) — no Start CTA; "View today's entry" only
B9 — couple equivalent
```

### Journey 5 — Drift & scenario flows (July 2026)

**Product job:** Couples drift through small daily misses and busyness, not one dramatic fight. These journeys map that reality.

| ID | Persona / trigger | Entry frame | Path | Edge |
|----|-------------------|-------------|------|------|
| TD-J1 | Fine but distant | B11 | → D1 → D3/D5 → E7 (week 2) | TD-01 |
| TD-J2 | Busy season | B12 | → D1 → D5 (private OK) | TD-02 |
| TD-J3 | Long distance | B13 | → D1 → share sheet | TD-03 |
| TD-J4 | Rough patch | B14 | → D1 → D5 common | TD-04 |
| TD-J5 | New together | B15 | → D1 | TD-05 |
| TD-J6 | Couple missed days | B10 | → D1 (no guilt copy) | X-03c |
| TD-J7 | Solo long absence (14+ days) | B16 | → C1 | TD-06 |
| TD-J8 | Pattern surfaces drift | E7 / E8 | read-only mirror | TD-07 / TD-08 |
| TD-J9 | Partner quiet / stopped | H4 | → I1 or I4 | TD-09 |
| TD-J10 | Day-5 invite nudge | N2 | → I1 (optional) | TD-10 |
| TD-J11 | Dating with intention | B17 | A2 Dating → O1 → N1d → B17 | TD-11 |

**Branch rules (dev):**

```
if couple && missedDays > 0  → B10 (not B7)
if solo && missedDays > 0    → B7
if daysSinceCheckIn > 14     → B16 copy variant
if bothMarkedTired           → E7
if soloGuardedPattern        → E8
if practiceDays >= 5 && !partnerLinked → N2
```

**Prototype entry points:** Present from **B11** (drift), **B10** (couple return), **E7** (mirror), **H4** (partner quiet).

### Journey 6 — Partner sync (v2)

```
Invite: H2 / B2 / H1 / F3 / N2 → I1 → I2 → I3 → B9
Stopped: H4 / H1 → I4 → H2
Breakup: F7 → I5 → B1
```

## Visual system (v2 mesh pass)

Screens use **`GradientStage/Mesh`** (Figma component + `AnimatedGradientStage` in code) instead of speech bubbles or flat prompt cards.

- **Tab screens:** mesh hero/header band + frosted content cards; CTA at y=696.
- **Completion screens (C5, D4, D5):** full-bleed mesh (393×852); affirmation as Lora text on gradient.
- **Onboarding A2:** card-tap only — no footer Continue.

## Copy deck (paste into Figma)

### Welcome
- **Headline:** Practice showing up for love.
- **Sub:** A few minutes a day, for yourself. Together when you're ready.
- **CTA:** Get started

### Path
- **Headline:** Where are you right now?
- **Card 1:** On my own. Building how I show up for love
- **Card 2:** In a relationship. Tending our connection

### Scenario solo
- **Headline:** What fits you best?
- **Option:** Preparing to love well

### Scenario couple
- **Option:** Connected and growing

### Home solo
- **Label:** TODAY'S PRACTICE
- **Headline:** How did I show up today?
- **Sub:** A short check-in. No grades, just noticing.
- **CTA:** Start check-in

### Home couple
- **Headline:** One small moment of connection
- **Sub:** Share something real with your partner today.
- **CTA:** Start check-in
- **Link:** Invite them to Tend (optional)

### Solo prompt examples (rotate)
1. What did I notice about myself today?
2. When did I feel most like myself?
3. What do I need that I haven't said aloud?

### Couple prompt examples
1. One thing I appreciate about you today
2. Something I noticed about us this week
3. I feel closest to you when…

### Complete
- **Solo:** You showed up today.
- **Couple:** Shared. That's the practice.

### Patterns empty
- **Headline:** Patterns appear gently
- **Body:** Check in a few more days. We'll reflect what you notice. Never judge.

### Patterns sample
- **Label:** THIS WEEK
- **Body:** You marked tired on several evenings. That might be worth a quiet moment to rest, together or on your own.

## Footer CTA zone (stack screens A1–C5, D1–D4)

All primary buttons are **direct children** of the screen frame, full width, pinned to the footer zone:

| Type | Primary | Secondary |
|------|---------|-----------|
| Single action | y=**732**, x=24, **345×52** | — |
| Dual action (Skip) | y=**672** | Skip y=**744**, centered |
| Back link | y=**56**, x=24 | — |

- **A2 Path:** no footer CTA (card taps only)
- Component: `PrimaryButton/Footer` instance on every screen
- Spec: `Footer CTA · spec` on Components page

All check-in stack screens share this vertical rhythm:

| Zone | Y | Notes |
|------|---|-------|
| Back link | 56 | Rose `#B8899A` |
| Headline | 100 | 28px SemiBold |
| Subline | 132 | Optional, muted |
| Content card | 168 | White card 345×auto, radius 16, hairline border |
| Primary CTA | 732 | Single-action screens (C1, C2, D1, D2) |
| Primary + Skip | 672 / 744 | Dual-action screens (C3, C4) |

Chip screens (C2, C4): tags live **inside** `Chip card` — never stretch TagChip to full width.

- Safe area: respect iOS home indicator; tab bar 49pt + inset
- Share sheet D3: implement with `Share.share()` — Figma frame is illustrative
- Tag max 3: show disabled state on 4th tap in prototype optional
- Status bar: dark content on light background all screens

## v1.1 frames (backlog — gray in Figma)

**Page:** `🔮 v1.1 Backlog` — gray A3 cards for Dating, Busy season, Long distance, Rough patch. Notes for F-01 (partner reveal) and F-03 (breakup/unlink). Not wired into main prototype.

- In-app partner reveal (both answered)
- Push opt-in

## Situation debt — closed in Figma (2026-07-04)

| Batch | Frames | Edge cases |
|-------|--------|------------|
| P0 | B6, B7, D5, D2b, H3, F6, F7 + B3 fix, B1/B2/H1 relabel, F1 row | S-01, S-07, X-03, O-02, C-01, C-03, C-06, S-20, S-21, D-03, O-03, TD-P01 |
| P1 | G1b, G3b, G4, E5, E6, C2b, C3b, E1 hint | S-02, S-03, S-04, P-01, P-02, P-03 |
| P2 | Tab bars, scenario badges, B5/B8/B9, D3c, F2a, H1/H2 hierarchy, v1.1 page | C-02, D-01, S-23, cross-tab routing |
| P4 | A4, A5, G3 back nav, G2→G3, F7 wire, E4/E5/E6 polish, full prototype chain | Onboarding + couple home completion |
| P3 | Conditional matrix, Edge ID tags, prototype wiring | Full routing matrix on Components page |

**Do not add (creates debt):** partner inbox, compatibility %, streak broken UI, fake partner avatar/chat, second check-in CTA same day, diagnose-partner copy.

## Checklist before dev handoff

- [ ] All colors from palette table — no stray hex
- [x] One primary button per screen (B6 has no Start CTA by design)
- [ ] Components used — no one-off buttons
- [x] Journey 1 & 2 prototype-linked end-to-end
- [x] P0 edge states (Batch 1) in Figma
- [x] P1 edge states (Batch 2) in Figma
- [x] Conditional matrix + edge ID labels
- [x] Tab bars on all tab screens with cross-tab prototype links
- [x] Scenario badges on solo/couple frames
- [x] Paywall v2 frames PW-1–PW-15 + PULSE-1 in Figma
- [x] RevenueCat project + paywall draft synced to PW-RC-1
- [x] Onboarding progress bar + social proof
- [x] v2 prototype wiring O2 → PW-1 → O3/B5
- [ ] Review with Ds for copy tone
