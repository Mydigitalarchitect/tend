# Tend — Project Context

Rules for AI agents and developers implementing `tend/`. Read with PRD and customer-outcome doc.

## Product identity

- **Tend** — daily relationship **practice**, not dating, not therapy, not partner grading.
- **v1.0 scenarios (code):** Solo · Preparing, Couple · Connected — see [icp-map.md](./docs/icp-map.md)
- **v1.1 scenarios (Figma preview):** Dating, Busy, LDR, Rough patch, drift homes
- **North star:** Self before partner; gentle pattern mirrors; one primary action per screen.

## Stack

- Expo 52+, React Native, TypeScript strict, Expo Router
- Local-first: AsyncStorage via repository ports
- No Supabase/RevenueCat/analytics in v1 unless story explicitly adds them

## TypeScript

- No `any` — use `unknown` + guards
- Explicit return types on async functions
- Props interfaces on all components

## Architecture

- Business logic in `lib/` — **no** React Native imports in `lib/`
- Screens in `app/` orchestrate only
- Services/stateless repos in `lib/ports/`
- Max ~300 lines per screen file

## UI

- Import theme from `tend/constants/tendTheme.ts` only
- Required shell: `TendScreen`, `TendCard`, `PrimaryButton`
- Manrope fonts in root `_layout.tsx`
- Light mode only v1
- See `.cursor/rules/tend-ui-design.mdc`

## Copy

- All user strings in `lib/copy/en.ts`
- Use may/might/could — never predict relationship outcomes
- Never diagnose attachment or label partner as "toxic" in product UI

## No-fallback policy

- No mock partner, fake share, or demo check-in data in production paths
- Share sheet cancel → private save (real path)
- If capability blocked, explain — do not substitute fake success
- See `.cursor/rules/tend-app-store-readiness.mdc`

## Testing

- Unit tests for: `weeklyMirror.ts`, `validation.ts`, prompt rotation, date key logic
- No snapshot tests for full screens unless requested

## Commits

- Conventional commits: `feat(tend):`, `fix(tend):`
- Scope changes to `tend/` unless shared infra

## References

- Docs index: `tend/docs/index.md`
- Architecture: `_bmad-output/planning-artifacts/tend-architecture.md`
- Figma: `tend/docs/figma-user-journey.md`
- ICP: `tend/docs/icp-map.md`
- Analytics: `tend/docs/analytics-spec.md`
