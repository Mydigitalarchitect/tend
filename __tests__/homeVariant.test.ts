import {
  deriveIcpId,
  resolveHomeVariant,
  type HomeRoutingInput,
} from '../lib/routing/homeVariant';

describe('resolveHomeVariant', () => {
  const base: HomeRoutingInput = {
    path: 'solo',
    scenario: 'preparing',
    todayKey: '2026-07-05',
    lastCheckInDateKey: null,
    firstVisit: false,
    checkedInToday: false,
    daysSinceLastCheckIn: 0,
  };

  it('returns B3 on solo first visit', () => {
    expect(resolveHomeVariant({ ...base, firstVisit: true }).variant).toBe('B3');
  });

  it('returns B6 when solo checked in today', () => {
    expect(
      resolveHomeVariant({
        ...base,
        checkedInToday: true,
        lastCheckInDateKey: '2026-07-05',
      }).variant,
    ).toBe('B6');
  });

  it('returns B7 when solo missed days', () => {
    expect(
      resolveHomeVariant({
        ...base,
        daysSinceLastCheckIn: 3,
        lastCheckInDateKey: '2026-07-02',
      }).variant,
    ).toBe('B7');
  });

  it('returns B16 when solo absent 14+ days', () => {
    expect(
      resolveHomeVariant({
        ...base,
        daysSinceLastCheckIn: 14,
        lastCheckInDateKey: '2026-06-21',
      }).variant,
    ).toBe('B16');
  });

  it('returns B17 for dating scenario default', () => {
    expect(
      resolveHomeVariant({
        ...base,
        scenario: 'dating',
      }).variant,
    ).toBe('B17');
  });

  it('returns B10 when couple missed days', () => {
    expect(
      resolveHomeVariant({
        ...base,
        path: 'couple',
        scenario: 'connected',
        daysSinceLastCheckIn: 2,
      }).variant,
    ).toBe('B10');
  });

  it('returns B11 when couple drift mode and not checked in', () => {
    expect(
      resolveHomeVariant({
        ...base,
        path: 'couple',
        scenario: 'connected',
        driftMode: 'fine_but_distant',
      }).variant,
    ).toBe('B11');
  });

  it('returns B12 for busy season couple', () => {
    expect(
      resolveHomeVariant({
        ...base,
        path: 'couple',
        scenario: 'busy',
      }).variant,
    ).toBe('B12');
  });

  it('derives ICP-1 for solo preparing', () => {
    expect(deriveIcpId(base)).toBe('ICP-1');
  });

  it('derives ICP-2 for couple connected', () => {
    expect(
      deriveIcpId({
        ...base,
        path: 'couple',
        scenario: 'connected',
      }),
    ).toBe('ICP-2');
  });

  it('derives ICP-3 for drift mode', () => {
    expect(
      deriveIcpId({
        ...base,
        path: 'couple',
        scenario: 'connected',
        driftMode: 'fine_but_distant',
      }),
    ).toBe('ICP-3');
  });
});
