/**
 * Güncelleme ve "uygulamayı değerlendir" panellerinin ne zaman gösterileceğine
 * karar veren saf fonksiyonlar (cihaz ve ağ işlemleri yok, test edilebilir).
 */

/** "1.2.10" > "1.2.9"; eksik parçalar 0 sayılır. Geçersiz sürüm: null */
export function compareVersions(a: string, b: string): number | null {
  const parse = (v: string) => {
    const parts = v.trim().replace(/^v/i, '').split('.');
    const nums = parts.map(p => (/^\d+$/.test(p) ? Number(p) : NaN));
    return nums.some(Number.isNaN) ? null : nums;
  };
  const x = parse(a);
  const y = parse(b);
  if (!x || !y) {
    return null;
  }
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const diff = (x[i] ?? 0) - (y[i] ?? 0);
    if (diff !== 0) {
      return diff > 0 ? 1 : -1;
    }
  }
  return 0;
}

/** Sunucudaki (Firebase Remote Config) sürüm bilgisi */
export interface UpdateConfig {
  /** Mağazadaki en yeni sürüm */
  latestVersion: string;
  /** Bundan eski sürümler güncellemeden devam edemez (boş: zorunlu yok) */
  minVersion: string;
  /** Yenilikler; her satır bir madde */
  notes: string;
}

/** Kullanıcının "Daha sonra" dediği güncelleme */
export interface UpdateDismissal {
  version: string;
  /** Milisaniye (Date.now()) */
  at: number;
}

export type UpdateOffer =
  | { kind: 'none' }
  | { kind: 'optional' | 'required'; version: string; notes: string[] };

/** "Daha sonra" denen güncelleme bu süre geçince yeniden hatırlatılır */
export const UPDATE_REMIND_AFTER_MS = 3 * 24 * 60 * 60 * 1000;

/** Remote Config'te satırlar gerçek satır sonu, "\n" ya da "|" ile ayrılabilir */
export function parseNotes(raw: string): string[] {
  return raw
    .split(/\r?\n|\\n|\|/)
    .map(line => line.replace(/^\s*[-•*]\s*/, '').trim())
    .filter(Boolean);
}

export function decideUpdate(
  current: string,
  config: UpdateConfig | null,
  dismissal: UpdateDismissal | null,
  now: number,
): UpdateOffer {
  if (!config || compareVersions(config.latestVersion, current) !== 1) {
    return { kind: 'none' };
  }
  const offer = {
    version: config.latestVersion.trim(),
    notes: parseNotes(config.notes),
  };
  if (config.minVersion && compareVersions(current, config.minVersion) === -1) {
    return { kind: 'required', ...offer };
  }
  const snoozed =
    dismissal !== null &&
    compareVersions(dismissal.version, offer.version) !== -1 &&
    now - dismissal.at < UPDATE_REMIND_AFTER_MS;
  return snoozed ? { kind: 'none' } : { kind: 'optional', ...offer };
}

/** Değerlendirme sorusu için uygulama açılışlarının kaydı */
export interface RatePromptState {
  /** Uygulamanın kaç kez açıldığı */
  launches: number;
  /** Bu açılış sayısına ulaşınca sorulur */
  askAt: number;
  /** Değerlendirdi ya da "bir daha sorma" dedi */
  done: boolean;
}

/** İlk soru kaçıncı açılışta sorulur */
export const RATE_FIRST_ASK = 5;
/** "Daha sonra" denirse kaç açılış sonra yeniden sorulur */
export const RATE_ASK_AGAIN_AFTER = 10;

export const INITIAL_RATE_STATE: RatePromptState = {
  launches: 0,
  askAt: RATE_FIRST_ASK,
  done: false,
};

export function parseRateState(v: unknown): RatePromptState {
  const s = v as RatePromptState;
  const valid =
    typeof s === 'object' &&
    s !== null &&
    Number.isFinite(s.launches) &&
    Number.isFinite(s.askAt) &&
    typeof s.done === 'boolean';
  return valid
    ? { launches: s.launches, askAt: s.askAt, done: s.done }
    : INITIAL_RATE_STATE;
}

export const countLaunch = (s: RatePromptState): RatePromptState => ({
  ...s,
  launches: s.launches + 1,
});

export const shouldAskRating = (s: RatePromptState) =>
  !s.done && s.launches >= s.askAt;

export type RateAnswer = 'rate' | 'later' | 'never';

export function answerRating(
  s: RatePromptState,
  answer: RateAnswer,
): RatePromptState {
  return answer === 'later'
    ? { ...s, askAt: s.launches + RATE_ASK_AGAIN_AFTER }
    : { ...s, done: true };
}
