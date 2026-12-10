import { useCallback, useEffect, useState } from 'react';
import { storage } from '../services/storage';
import { PrayerId, PrayerPhase } from '../types';
import {
  pendingPrompt,
  PrayedPrompt,
  previousPrayer,
  promptId,
} from '../utils/prayedPrompt';
import { usePrayerTracker } from './useDayLog';

/**
 * Vakti çıkan son namaz işaretlenmemişse "kıldın mı?" diye sorar.
 * Cevaplanan soru bir daha sorulmaz; panel cevapsız kapatılırsa yalnızca
 * uygulama açık kaldığı sürece tekrar gösterilmez.
 */
export function usePrayedPrompt(state: {
  current: PrayerId;
  phase: PrayerPhase;
  currentStartedAt: Date;
}) {
  const tracker = usePrayerTracker();
  // undefined: cihazdan henüz okunmadı
  const [lastAnswered, setLastAnswered] = useState<string | null>();
  const [dismissed, setDismissed] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    storage.loadPrayedPrompt().then(saved => active && setLastAnswered(saved));
    return () => {
      active = false;
    };
  }, []);

  const candidate = previousPrayer(state);
  const pending = pendingPrompt(candidate, tracker.log, lastAnswered);
  const prompt: PrayedPrompt | null =
    pending && promptId(pending) !== dismissed ? pending : null;

  const { toggle } = tracker;
  const answer = useCallback(
    (target: PrayedPrompt, prayed: boolean) => {
      const id = promptId(target);
      setLastAnswered(id);
      storage.savePrayedPrompt(id);
      if (prayed) {
        toggle(target.dayKey, target.id);
      }
    },
    [toggle],
  );

  const dismiss = useCallback(
    (target: PrayedPrompt) => setDismissed(promptId(target)),
    [],
  );

  return { prompt, answer, dismiss };
}
