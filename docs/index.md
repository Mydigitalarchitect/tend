# Tend — Planning & Design Docs

**Product:** Daily relationship practice — for yourself first, together when you're ready.  
**Slug:** `tend/` · **Not** a dating or matching app.

## Document map (by role)

| # | Role | Document | Purpose |
|---|------|----------|---------|
| 1 | **Ds / PM** | [product-brief.md](./product-brief.md) | Vision, problem, scope |
| 1 | **Ds / PM** | [customer-outcome.md](./customer-outcome.md) | North star, screen outcomes, copy rules |
| 1 | **Ds / PM** | [icp-map.md](./icp-map.md) | **ICP-1–8, jobs, Figma/code status** |
| 2 | **Mary (Analyst)** | [market research](../_bmad-output/planning-artifacts/research/market-relationship-sustenance-app-research-2026-07-04.md) | Market & competitive |
| 2 | **Mary** | [domain research Jul 2026](../_bmad-output/planning-artifacts/research/domain-couple-struggle-feature-implications-research-2026-07-05.md) | Drift pains → features |
| 3 | **John (PM)** | [PRD.md](./PRD.md) | Requirements **v0.2** |
| 3 | **John (PM)** | [analytics-spec.md](./analytics-spec.md) | Activation + paywall events |
| 3 | **John (PM)** | [monetization-spec.md](./monetization-spec.md) | Paywall placement, trial, free vs Plus |
| 3 | **John (PM)** | [REVENUECAT_SETUP.md](./REVENUECAT_SETUP.md) | RC project, products, paywall IDs |
| 3 | **John** | [feature-debt-matrix.md](../_bmad-output/planning-artifacts/tend-feature-debt-matrix.md) | ICP × feature × debt |
| 4 | **Sally (UX)** | [UX_FRONTEND_DESIGN_BRIEF.md](./UX_FRONTEND_DESIGN_BRIEF.md) | Flows, components, tokens |
| 4 | **Sally** | [figma-user-journey.md](./figma-user-journey.md) | ~102 frames + RC paywall sync |
| 4 | **Sally** | [figma-density/](./figma-density/README.md) | Information density stages 0–6 (Figma build specs) |
| 5 | **Sally + PM** | [tend-edge-cases.md](../_bmad-output/planning-artifacts/tend-edge-cases.md) | Edge cases + TD-* drift |
| 6 | **Winston** | [tend-architecture.md](../_bmad-output/planning-artifacts/tend-architecture.md) | Stack, boundaries |
| 7 | **Winston + PM** | [tend-tech-debt-register.md](../_bmad-output/planning-artifacts/tend-tech-debt-register.md) | Prevention + debt log |
| 8 | **Paige** | [project-context.md](./project-context.md) | AI & dev rules |
| 8 | **Paige** | [app-store-readiness.md](./app-store-readiness.md) | No-mock ship criteria |
| 9 | **John** | [implementation-plan.md](../_bmad-output/planning-artifacts/tend-implementation-plan.md) | Build plan |
| 9 | **John** | [implementation-roadmap.md](../_bmad-output/planning-artifacts/tend-implementation-roadmap.md) | Epics E0–E4 |
| 10 | **PM** | [implementation-readiness.md](../_bmad-output/planning-artifacts/tend-implementation-readiness.md) | Gate status |

## Cursor rules

- `.cursor/rules/tend-customer-outcome.mdc`
- `.cursor/rules/tend-ui-design.mdc`
- `.cursor/rules/tend-app-store-readiness.mdc`

## Status (2026-07-05)

| Phase | Status |
|-------|--------|
| Planning + ICP + debt matrix | ✅ Complete |
| Figma (~102 frames, RC paywall sync) | ✅ [Figma file](https://www.figma.com/design/QYlYltQRz7qc2vptQNUUth/WeSkin---Welcome-Screen) |
| Figma density stages (docs) | ✅ [figma-density/](./figma-density/README.md) · Stage 1 Home hub next |
| RevenueCat (Tend project + paywall draft) | ✅ `projf4ebe9d0` · `pw03060cdc36534eb6` |
| Lib stubs (routing, copy, analytics) | ✅ + unit tests |
| Expo full scaffold (E1) | 🔜 Ready to start |
| v1.0 production (ICP-1, 2) | ⛔ E1–E4 |

## v1.0 scope (locked for code)

**Ship:** ICP-1 Solo · Preparing + ICP-2 Couple · Connected  
**Figma preview only (v1.1):** ICP-3–8, B10–B17, I1–I5, N1/N2

See [icp-map.md](./icp-map.md) for full profile definitions.
