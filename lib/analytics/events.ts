/**
 * Analytics event types — see tend/docs/analytics-spec.md
 * v1.0: implement trackEvent as no-op until provider approved.
 */

export type AnalyticsEventName =
  | 'onboarding_welcome_viewed'
  | 'onboarding_welcome_cta_tapped'
  | 'onboarding_scenario_selected'
  | 'onboarding_mini_started'
  | 'onboarding_mini_completed'
  | 'onboarding_first_win_viewed'
  | 'onboarding_name_submitted'
  | 'onboarding_name_skipped'
  | 'notifications_prompt_viewed'
  | 'notifications_opt_in'
  | 'notifications_opt_out'
  | 'onboarding_completed'
  | 'checkin_started'
  | 'checkin_tags_selected'
  | 'checkin_reflection_skipped'
  | 'checkin_completed'
  | 'first_checkin_completed'
  | 'share_initiated'
  | 'share_completed'
  | 'share_cancelled'
  | 'save_privately'
  | 'home_variant_shown'
  | 'return_after_miss'
  | 'pattern_mirror_viewed'
  | 'pattern_feedback'
  | 'invite_nudge_viewed'
  | 'invite_sent'
  | 'partner_stopped_viewed'
  | 'scenario_changed'
  | 'pulse_shown'
  | 'pulse_response';

export type AnalyticsEventProperties = Record<
  string,
  string | number | boolean | null | undefined
>;

export interface AnalyticsPort {
  trackEvent(name: AnalyticsEventName, properties?: AnalyticsEventProperties): void;
  setUserProperties(properties: AnalyticsEventProperties): void;
}

export const noopAnalytics: AnalyticsPort = {
  trackEvent(): void {
    /* v1.0 local-only — no network */
  },
  setUserProperties(): void {
    /* v1.0 local-only — no network */
  },
};

let activeAnalytics: AnalyticsPort = noopAnalytics;

export function setAnalyticsPort(port: AnalyticsPort): void {
  activeAnalytics = port;
}

export function trackEvent(
  name: AnalyticsEventName,
  properties?: AnalyticsEventProperties,
): void {
  activeAnalytics.trackEvent(name, properties);
}

export function setUserProperties(properties: AnalyticsEventProperties): void {
  activeAnalytics.setUserProperties(properties);
}
