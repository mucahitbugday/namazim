import { PRAYERS } from '../constants/prayers';
import { PrayerId, PrayerPhase } from '../types';
import { addDays, dayKey } from './calendar';
import { TrackerLog } from './tracker';

export interface PrayedPrompt {
  id: PrayerId;
  /** Vaktin ait olduğu gün (namaz takibi kaydındaki anahtar) */
  dayKey: string;
}

/** Aynı soru bir daha sorulmasın diye saklanan kimlik */
export const promptId = (prompt: PrayedPrompt) =>
  `${prompt.dayKey}:${prompt.id}`;

/**
 * Vakti en son çıkmış namaz. İmsak, güneş doğunca biter; yatsı ertesi gün
 * imsak girince biter ve bir önceki güne aittir.
 */
export function previousPrayer(state: {
  current: PrayerId;
  phase: PrayerPhase;
  currentStartedAt: Date;
}): PrayedPrompt {
  const { current, phase, currentStartedAt } = state;
  if (phase === 'sunrise') {
    return { id: 'fajr', dayKey: dayKey(currentStartedAt) };
  }
  if (current === 'fajr') {
    return { id: 'isha', dayKey: dayKey(addDays(currentStartedAt, -1)) };
  }
  const id = current === 'dhuhr' ? 'fajr' : PRAYERS[PRAYERS.indexOf(current) - 1];
  return { id, dayKey: dayKey(currentStartedAt) };
}

/** Sorulacak bir şey yoksa null: zaten işaretli ya da daha önce cevaplanmış */
export function pendingPrompt(
  candidate: PrayedPrompt,
  log: TrackerLog | null,
  lastAnswered: string | null | undefined,
): PrayedPrompt | null {
  if (!log || lastAnswered === undefined) {
    return null; // kayıtlar henüz yüklenmedi
  }
  if (log[candidate.dayKey]?.includes(candidate.id)) {
    return null;
  }
  return lastAnswered === promptId(candidate) ? null : candidate;
}
