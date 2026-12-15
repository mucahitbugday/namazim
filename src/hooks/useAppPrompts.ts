import { useCallback, useEffect, useState } from 'react';
import { APP_VERSION } from '../constants/app';
import { Language } from '../i18n';
import { openStorePage } from '../services/appStore';
import { fetchUpdateConfig } from '../services/appUpdate';
import { storage } from '../services/storage';
import {
  answerRating,
  countLaunch,
  decideUpdate,
  RateAnswer,
  RatePromptState,
  shouldAskRating,
  UpdateOffer,
} from '../utils/appPrompts';

/**
 * Açılışta mağazadaki sürümü kontrol eder. `offer` kontrol bitene kadar null;
 * gösterilecek güncelleme yoksa { kind: 'none' } olur.
 */
export function useAppUpdate(language: Language) {
  const [offer, setOffer] = useState<UpdateOffer | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([fetchUpdateConfig(language), storage.loadUpdateDismissal()])
      .then(([config, dismissal]) =>
        decideUpdate(APP_VERSION, config, dismissal, Date.now()),
      )
      .catch((): UpdateOffer => ({ kind: 'none' }))
      .then(result => active && setOffer(result));
    return () => {
      active = false;
    };
    // Dil değişince yeniden sorulmaz; notlar açılıştaki dille gelir
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Zorunlu güncellemede panel açık kalır, kullanıcı mağazadan dönünce yine görür */
  const update = useCallback(() => {
    openStorePage();
    setOffer(prev => (prev?.kind === 'optional' ? { kind: 'none' } : prev));
  }, []);

  const later = useCallback(() => {
    setOffer(prev => {
      if (prev?.kind !== 'optional') {
        return prev;
      }
      storage.saveUpdateDismissal({ version: prev.version, at: Date.now() });
      return { kind: 'none' };
    });
  }, []);

  return { offer, update, later };
}

/** Açılış bir kez sayılsın: ekran yeniden kurulsa da (yedek geri yükleme) aynı kayıt */
let launch: Promise<RatePromptState> | null = null;

function recordLaunch(): Promise<RatePromptState> {
  if (!launch) {
    launch = storage.loadRatePrompt().then(saved => {
      const next = countLaunch(saved);
      storage.saveRatePrompt(next);
      return next;
    });
  }
  return launch;
}

/** Testler için: bir sonraki çağrıda açılış yeniden sayılır */
export function resetLaunchRecord() {
  launch = null;
}

/**
 * Uygulama birkaç kez açıldıktan sonra değerlendirme ister. Cevap verilince
 * ya da panel kapatılınca bu açılışta bir daha gösterilmez.
 */
export function useRatePrompt() {
  const [state, setState] = useState<RatePromptState | null>(null);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    let active = true;
    recordLaunch().then(s => active && setState(s));
    return () => {
      active = false;
    };
  }, []);

  const answer = useCallback((value: RateAnswer) => {
    setAnswered(true);
    if (value === 'rate') {
      openStorePage();
    }
    setState(prev => {
      if (!prev) {
        return prev;
      }
      const next = answerRating(prev, value);
      storage.saveRatePrompt(next);
      launch = Promise.resolve(next);
      return next;
    });
  }, []);

  return {
    ask: !answered && state !== null && shouldAskRating(state),
    answer,
  };
}
