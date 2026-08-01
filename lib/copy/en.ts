/**
 * Central copy module — all user-facing strings.
 * Keys align with Figma frame IDs where possible.
 * v1.0: preparing + connected scenarios only in prod.
 */

export type CopyKey =
  | 'welcome.headline'
  | 'welcome.sub'
  | 'welcome.cta'
  | 'welcome.socialProof'
  | 'onboarding.progress.step'
  | 'onboarding.firstWin.solo'
  | 'onboarding.firstWin.couple'
  | 'onboarding.names.couple.title'
  | 'onboarding.names.couple.sub'
  | 'onboarding.names.couple.yourName'
  | 'onboarding.names.couple.theirName'
  | 'onboarding.names.couple.hint'
  | 'identity.partnerFallback'
  | 'identity.coupleStatus.bothCheckedIn'
  | 'share.partnerStatus.partnerNamed'
  | 'paywall.soft.headline'
  | 'paywall.soft.sub'
  | 'paywall.trial.cta'
  | 'paywall.continueFree'
  | 'paywall.trust.noPayment'
  | 'paywall.couple.oneSub'
  | 'paywall.trialEnding.headline'
  | 'paywall.restore'
  | 'pulse.week2.question'
  | 'home.couple.connect.statusBoth'
  | 'home.couple.connect.statusReady'
  | 'home.couple.connect.statusLdr'
  | 'home.solo.welcomeBack'
  | 'home.drift.gentle'
  | 'share.partnerStatus.you'
  | 'share.partnerStatus.partnerWaiting'
  | 'onboarding.scenario.title'
  | 'home.solo.preparing.headline'
  | 'home.solo.preparing.sub'
  | 'home.solo.dating.headline'
  | 'home.couple.connected.headline'
  | 'home.couple.drift.headline'
  | 'home.missed.solo.sub'
  | 'home.missed.couple.sub'
  | 'checkin.complete.solo'
  | 'checkin.complete.couple.shared'
  | 'checkin.complete.couple.private'
  | 'patterns.empty.headline'
  | 'patterns.empty.body'
  | 'profile.delete.confirm'
  | 'safety.disclaimer';

const en: Record<CopyKey, string> = {
  'welcome.headline': 'Five minutes a day to show up for love.',
  'welcome.sub': 'A gentle daily practice. Solo or together.',
  'welcome.cta': 'Get started',
  'welcome.socialProof': 'Built for small daily practice — not quizzes or scores.',
  'onboarding.progress.step': 'Step {step} of {total}',
  'onboarding.firstWin.solo': 'You showed up today.',
  'onboarding.firstWin.couple': 'You showed up for your relationship today.',
  'onboarding.names.couple.title': 'Who are you tending?\n(Just first names)',
  'onboarding.names.couple.sub': 'Optional. Add their name so prompts feel personal.',
  'onboarding.names.couple.yourName': 'Your name',
  'onboarding.names.couple.theirName': 'What do you call them?',
  'onboarding.names.couple.hint': 'They don\'t need the app. This stays on your device.',
  'identity.partnerFallback': 'Your person',
  'identity.coupleStatus.bothCheckedIn': '{you} & {partner} · both checked in',
  'share.partnerStatus.partnerNamed': '{name} · waiting',
  'paywall.soft.headline': 'Go deeper when you\'re ready',
  'paywall.soft.sub':
    'Your daily practice stays free. Plus adds patterns, sync, and more.',
  'paywall.trial.cta': 'Start 7-day free trial',
  'paywall.continueFree': 'Continue with free practice',
  'paywall.trust.noPayment': 'No payment due now',
  'paywall.couple.oneSub': 'One subscription. Both of you.',
  'paywall.trialEnding.headline': 'Your trial ends soon',
  'paywall.restore': 'Restore purchases',
  'pulse.week2.question': 'I\'m noticing my patterns more clearly.',
  'home.couple.connect.statusBoth': 'Both checked in today',
  'home.couple.connect.statusReady': "Ready for today's practice",
  'share.partnerStatus.you': 'You · shared',
  'share.partnerStatus.partnerWaiting': 'Partner · waiting',
  'home.couple.connect.statusLdr': 'Miles apart, still a team',
  'home.solo.welcomeBack': 'Welcome back',
  'home.drift.gentle': 'Go gently today.',
  'onboarding.scenario.title': 'What fits you best?',
  'home.solo.preparing.headline': 'How did I show up today?',
  'home.solo.preparing.sub': 'A short check-in. No grades, just noticing.',
  'home.solo.dating.headline': 'How am I showing up while dating?',
  'home.couple.connected.headline': 'One small moment of connection',
  'home.couple.drift.headline': 'You love each other. Life is just busy.',
  'home.missed.solo.sub': 'Pick up where you left off. No score, no penalty.',
  'home.missed.couple.sub': 'Life gets loud. Pick up when you are ready. No guilt.',
  'checkin.complete.solo': 'You showed up today.',
  'checkin.complete.couple.shared': 'Shared. That\'s the practice.',
  'checkin.complete.couple.private': 'Saved on this device.',
  'patterns.empty.headline': 'Patterns appear gently',
  'patterns.empty.body':
    'Check in a few more days. We\'ll reflect what you notice. Never judge.',
  'profile.delete.confirm': 'This cannot be undone.',
  'safety.disclaimer': 'Tend is not therapy or medical advice.',
};

export function getCopy(key: CopyKey): string {
  const value = en[key];
  if (value === undefined) {
    throw new Error(`Missing copy key: ${key}`);
  }
  return value;
}

export function getCopyOrFallback(key: CopyKey, fallback: string): string {
  const value = en[key];
  return value ?? fallback;
}
