import { parseTrackerLog, togglePrayer } from '../src/utils/tracker';

describe('prayer tracker', () => {
  test('toggling keeps prayers in fixed order and drops empty days', () => {
    let log = togglePrayer({}, '2026-12-10', 'isha');
    log = togglePrayer(log, '2026-12-10', 'fajr');
    expect(log['2026-12-10']).toEqual(['fajr', 'isha']);

    log = togglePrayer(log, '2026-12-10', 'fajr');
    log = togglePrayer(log, '2026-12-10', 'isha');
    expect(log).toEqual({});
  });

  test('parsing drops corrupt entries', () => {
    expect(
      parseTrackerLog({
        '2026-12-09': ['asr', 'fajr', 'bogus'],
        'not-a-day': ['fajr'],
        '2026-12-08': 'fajr',
        '2026-12-07': [],
      }),
    ).toEqual({ '2026-12-09': ['fajr', 'asr'] });
    expect(parseTrackerLog(null)).toEqual({});
    expect(parseTrackerLog(['x'])).toEqual({});
  });
});
