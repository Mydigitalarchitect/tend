---
document: analytics-spec
project: Tend
date: 2026-07-05
status: draft-for-implementation
version: 0.1
privacy: v1 local-only — events queued; no network until approved
related:
  - product-brief.md (success criteria)
  - icp-map.md
  - ../_bmad-output/planning-artifacts/research/onboarding-competitive-gap-analysis-2026-07-05.md
---

# Tend — Analytics & Activation Spec

**v1 policy:** No third-party analytics in production until Ds approves. Define events now; implement as no-op or local debug log in v1.0.

**North-star activation event:** `first_checkin_completed`

---

## Success metrics (from product brief)

| Metric | Target | Primary event(s) |
|--------|--------|------------------|
| D1 solo check-in completion | ≥60% installs | `first_checkin_completed` within 24h |
| D7 retention | ≥35% solo | `app_open` day 7 |
| Partner invite sent | ≥25% coupled by D14 | `invite_sent` |
| Patterns self-report | ≥70% agree week 2 | `pulse_response` |
| App Store rating | ≥4.5 | External |

**Anti-metrics:** Do not optimize streak length, relationship score, or partner shame events.

---

## User properties (set once, update on change)

| Property | Type | Example |
|----------|------|---------|
| `icp_id` | string | `ICP-1` … `ICP-8` (derived) |
| `scenario` | enum | `preparing`, `connected`, `dating`, `busy`, `ldr`, `rough_patch`, `new_together` |
| `path` | enum | `solo`, `couple` |
| `onboarding_version` | string | `v2.2` |
| `install_date` | ISO date | |
| `notifications_opt_in` | boolean | after N1 |

---

## Funnel: onboarding v2.2

| Event | When | Properties |
|-------|------|------------|
| `onboarding_welcome_viewed` | A1 mount | |
| `onboarding_welcome_cta_tapped` | Get started | |
| `onboarding_scenario_selected` | A2 card tap | `scenario`, `path` |
| `onboarding_mini_started` | O1a mount | `flow`: solo \| couple |
| `onboarding_mini_completed` | O1b/O2 done | |
| `onboarding_first_win_viewed` | O2 mount | |
| `onboarding_name_submitted` | O3 continue | `skipped`: boolean |
| `onboarding_name_skipped` | O3 skip | |
| `notifications_prompt_viewed` | N1 mount | |
| `notifications_opt_in` | Allow | |
| `notifications_opt_out` | Not now | |
| `onboarding_completed` | Land home | `home_variant` |
| `onboarding_progress_viewed` | Progress bar mount | `step`, `total`: 4 |
| `onboarding_social_proof_viewed` | A1/O2 footer strip | |

---

## Funnel: paywall & subscription (v2)

| Event | When | Properties |
|-------|------|------------|
| `paywall_viewed` | PW mount | `placement`: post_o2 \| patterns \| partner_sync \| scenario \| winback, `variant`, `trial_eligible`: boolean |
| `paywall_trial_started` | Start trial tap | `plan`: monthly \| annual |
| `paywall_subscribe_started` | Subscribe (no trial) | `plan` |
| `paywall_dismissed` | Continue free / Maybe later | `placement` |
| `paywall_restore_tapped` | Restore purchases | `placement` |
| `paywall_restore_success` | Entitlement restored | |
| `paywall_restore_failed` | No subscription found | |
| `subscription_active` | Entitlement active | `source`: trial \| purchase \| restore |
| `trial_ending_reminder_viewed` | PW-10 mount | `days_remaining` |
| `trial_expired_viewed` | PW-12 mount | |
| `subscription_manage_opened` | F1 → manage | |

**Anti-metrics:** Do not optimize shame-based upsells or partner subscription pressure.

---

## Funnel: daily practice

| Event | When | Properties |
|-------|------|------------|
| `checkin_started` | C1 or D1 | `type`: solo \| couple |
| `checkin_tags_selected` | C2 complete | `tag_count` |
| `checkin_reflection_skipped` | C3 skip | |
| `checkin_completed` | C5 or D4/D5 | `shared`: boolean |
| `first_checkin_completed` | First ever | `minutes_since_install` |
| `share_initiated` | Share sheet open | |
| `share_completed` | Share success | `channel` if available |
| `share_cancelled` | C-01 | |
| `save_privately` | D5 path | |

---

## Funnel: drift & retention

| Event | When | Properties |
|-------|------|------------|
| `home_variant_shown` | Home mount | `variant`: B1…B17 |
| `return_after_miss` | B7/B10/B16 | `days_missed` |
| `pattern_mirror_viewed` | E2+ mount | |
| `pattern_feedback` | Helpful / Not really | `helpful`: boolean |
| `invite_nudge_viewed` | N2 | `practice_days` |
| `invite_sent` | I1 success | |
| `partner_stopped_viewed` | I4 | |
| `scenario_changed` | F7 | `from`, `to` |

---

## Pulse (week 2)

| Event | When | Properties |
|-------|------|------------|
| `pulse_shown` | In-app modal | `week`: 2 |
| `pulse_response` | User taps | `question_id`, `agree`: boolean |

**Draft question:** "I'm noticing my patterns more clearly." (5-point or agree/disagree)

---

## ICP derivation (client-side)

```typescript
function deriveIcpId(scenario: Scenario, context: UserContext): IcpId {
  if (scenario === 'preparing') return 'ICP-1';
  if (scenario === 'dating') return 'ICP-7';
  if (scenario === 'busy') return 'ICP-4';
  if (scenario === 'ldr') return 'ICP-5';
  if (scenario === 'rough_patch') return 'ICP-6';
  if (context.partnerStopped) return 'ICP-8';
  if (context.driftHome) return 'ICP-3';
  if (scenario === 'connected') return 'ICP-2';
  return 'ICP-1';
}
```

---

## Implementation notes

- Module: `lib/analytics/events.ts` (types + `trackEvent` no-op)
- v1.1: swap adapter for PostHog / Amplitude / custom
- Never send reflection body or partner message content
- GDPR: no PII in events v1; `user_id` = local UUID only

---

## Dashboards (when live)

1. Activation: install → `first_checkin_completed` (24h)
2. Onboarding drop-off by screen
3. D7 by `scenario` / `icp_id`
4. Couple: share vs private save ratio (not as guilt KPI)
5. Pattern mirror engagement
6. Paywall funnel: `paywall_viewed` → trial / subscribe (v2)
