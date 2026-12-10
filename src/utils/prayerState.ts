import { PRAYERS } from '../constants/prayers';
import { getDailyPrayerTimes } from '../services/prayerTimes';
import { PrayerId, PrayerLocation, PrayerPhase, PrayerState } from '../types';
import { DAY } from './time';

/** Şu ana göre mevcut vakti, bitişini ve tüm vakitlerin bir sonraki başlangıcını hesaplar */
export function computePrayerState(
  now: Date,
  location: PrayerLocation,
  utcOffsetMinutes: number,
): PrayerState {
  const today = getDailyPrayerTimes(location, now, utcOffsetMinutes);
  const yesterday = getDailyPrayerTimes(
    location,
    new Date(now.getTime() - DAY),
    utcOffsetMinutes,
  );
  const tomorrow = getDailyPrayerTimes(
    location,
    new Date(now.getTime() + DAY),
    utcOffsetMinutes,
  );

  // Bugün başlamış son vakit; hiçbiri başlamadıysa (gece yarısı - sabah) hâlâ dünün yatsısı.
  const started = PRAYERS.filter(id => today[id].getTime() <= now.getTime());
  const current: PrayerId = started.length
    ? started[started.length - 1]
    : 'isha';

  const index = PRAYERS.indexOf(current);
  let currentStartedAt: Date;
  let currentEndsAt: Date;
  if (current === 'isha') {
    const beforeFajr = now < today.fajr;
    currentStartedAt = beforeFajr ? yesterday.isha : today.isha;
    currentEndsAt = beforeFajr ? today.fajr : tomorrow.fajr;
  } else {
    currentStartedAt = today[current];
    currentEndsAt = today[PRAYERS[index + 1]];
  }

  // İmsakta önce güneşin doğuşuna, güneş doğduktan sonra öğleye geri sayılır
  const afterSunrise = current === 'fajr' && now >= today.sunrise;
  const phase: PrayerPhase = afterSunrise ? 'sunrise' : current;
  const countdownTo =
    current === 'fajr' && !afterSunrise
      ? { id: 'sunrise' as const, at: today.sunrise }
      : {
          id: PRAYERS[(index + 1) % PRAYERS.length],
          at: currentEndsAt,
        };

  const entries = PRAYERS.map(id => ({
    id,
    time: today[id],
    nextOccurrence: today[id] > now ? today[id] : tomorrow[id],
    // Güneş doğduktan sonra imsak vakti bitmiştir; öğleye kadar "Şimdi" gösterilmez
    isCurrent: id === current && !afterSunrise,
  }));

  return {
    current,
    currentStartedAt,
    currentEndsAt,
    phase,
    countdownTo,
    entries,
  };
}
