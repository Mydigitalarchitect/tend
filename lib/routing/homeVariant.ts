/**
 * Home screen variant IDs — map 1:1 to Figma B* frames.
 * Routing logic mirrors Components page Conditional matrix (July 2026).
 */

export type TendPath = 'solo' | 'couple';

export type TendScenario =
  | 'preparing'
  | 'connected'
  | 'dating'
  | 'busy'
  | 'ldr'
  | 'rough_patch'
  | 'new_together';

export type HomeVariantId =
  | 'B1'
  | 'B2'
  | 'B3'
  | 'B4'
  | 'B5'
  | 'B6'
  | 'B7'
  | 'B8'
  | 'B9'
  | 'B10'
  | 'B11'
  | 'B12'
  | 'B13'
  | 'B14'
  | 'B15'
  | 'B16'
  | 'B17';

export interface HomeRoutingInput {
  path: TendPath;
  scenario: TendScenario;
  /** Local calendar date key YYYY-MM-DD */
  todayKey: string;
  lastCheckInDateKey: string | null;
  firstVisit: boolean;
  checkedInToday: boolean;
  /** Days since last check-in; 0 = checked in today */
  daysSinceLastCheckIn: number;
  /** Optional drift flag from profile or explicit user selection */
  driftMode?: 'fine_but_distant' | null;
}

export interface HomeRoutingResult {
  variant: HomeVariantId;
  icpId: string;
}

const LONG_ABSENCE_DAYS = 14;

export function resolveHomeVariant(input: HomeRoutingInput): HomeRoutingResult {
  const icpId = deriveIcpId(input);

  if (input.path === 'solo') {
    return { variant: resolveSoloHome(input), icpId };
  }

  return { variant: resolveCoupleHome(input), icpId };
}

function resolveSoloHome(input: HomeRoutingInput): HomeVariantId {
  if (input.scenario === 'dating') {
    if (input.checkedInToday) {
      return 'B5';
    }
    if (input.daysSinceLastCheckIn >= LONG_ABSENCE_DAYS) {
      return 'B16';
    }
    if (input.daysSinceLastCheckIn > 0) {
      return 'B7';
    }
    if (input.firstVisit) {
      return 'B3';
    }
    return 'B17';
  }

  if (input.checkedInToday) {
    return 'B6';
  }

  if (input.daysSinceLastCheckIn >= LONG_ABSENCE_DAYS) {
    return 'B16';
  }

  if (input.daysSinceLastCheckIn > 0) {
    return 'B7';
  }

  if (input.firstVisit) {
    return 'B3';
  }

  return 'B1';
}

function resolveCoupleHome(input: HomeRoutingInput): HomeVariantId {
  if (input.driftMode === 'fine_but_distant') {
    return input.checkedInToday ? 'B8' : 'B11';
  }

  const scenarioHome = coupleScenarioHome(input.scenario, input.checkedInToday);
  if (scenarioHome !== null) {
    return scenarioHome;
  }

  if (input.checkedInToday) {
    return 'B9';
  }

  if (input.daysSinceLastCheckIn > 0) {
    return 'B10';
  }

  return 'B2';
}

function coupleScenarioHome(
  scenario: TendScenario,
  checkedInToday: boolean,
): HomeVariantId | null {
  if (scenario === 'connected') {
    return null;
  }

  const map: Partial<Record<TendScenario, HomeVariantId>> = {
    busy: 'B12',
    ldr: 'B13',
    rough_patch: 'B14',
    new_together: 'B15',
  };

  const base = map[scenario];
  if (base === undefined) {
    return null;
  }

  if (
    checkedInToday &&
    (scenario === 'busy' || scenario === 'ldr' || scenario === 'rough_patch')
  ) {
    return 'B8';
  }

  return base;
}

export function deriveIcpId(input: HomeRoutingInput): string {
  if (input.path === 'solo' && input.scenario === 'preparing') {
    return 'ICP-1';
  }
  if (input.scenario === 'dating') {
    return 'ICP-7';
  }
  if (input.scenario === 'busy') {
    return 'ICP-4';
  }
  if (input.scenario === 'ldr') {
    return 'ICP-5';
  }
  if (input.scenario === 'rough_patch') {
    return 'ICP-6';
  }
  if (input.scenario === 'new_together') {
    return 'ICP-2';
  }
  if (input.driftMode === 'fine_but_distant') {
    return 'ICP-3';
  }
  if (input.path === 'couple' && input.scenario === 'connected') {
    return 'ICP-2';
  }
  return 'ICP-1';
}
