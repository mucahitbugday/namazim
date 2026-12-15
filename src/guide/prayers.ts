import { Gender, PostureId } from './postureShapes';
import { RecitationId } from './recitations';

/**
 * Beş vakit namazın bölümleri ve her bölümün rekât rekât kılınışı (Hanefî).
 *
 * Kılınış, kurallardan üretilir: hangi rekâtta ne okunduğu, ilk ve son
 * oturuşta neler yapıldığı namazın türüne (farz, müekked sünnet, gayr-i
 * müekked sünnet, vitir) ve rekât sayısına göre değişir.
 */

export type PrayerId = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export const PRAYER_IDS: PrayerId[] = [
  'fajr',
  'dhuhr',
  'asr',
  'maghrib',
  'isha',
];

export type PartKind =
  /** Müekked sünnet: Peygamberimizin (s.a.v.) hemen hiç terk etmediği sünnet */
  | 'sunnahMuakkad'
  /** Gayr-i müekked sünnet: ara sıra terk ettiği sünnet (ikindi ve yatsının ilk sünneti) */
  | 'sunnahGhayr'
  | 'fard'
  /** Vitir: Hanefîlere göre vâcip */
  | 'witr';

export interface PrayerPart {
  /** Namaz içinde benzersiz: "firstSunnah", "fard", "lastSunnah", "witr" */
  id: 'sunnah' | 'firstSunnah' | 'fard' | 'lastSunnah' | 'witr';
  kind: PartKind;
  rakats: 2 | 3 | 4;
}

export const PRAYER_PARTS: Record<PrayerId, PrayerPart[]> = {
  fajr: [
    { id: 'sunnah', kind: 'sunnahMuakkad', rakats: 2 },
    { id: 'fard', kind: 'fard', rakats: 2 },
  ],
  dhuhr: [
    { id: 'firstSunnah', kind: 'sunnahMuakkad', rakats: 4 },
    { id: 'fard', kind: 'fard', rakats: 4 },
    { id: 'lastSunnah', kind: 'sunnahMuakkad', rakats: 2 },
  ],
  asr: [
    { id: 'sunnah', kind: 'sunnahGhayr', rakats: 4 },
    { id: 'fard', kind: 'fard', rakats: 4 },
  ],
  maghrib: [
    { id: 'fard', kind: 'fard', rakats: 3 },
    { id: 'sunnah', kind: 'sunnahMuakkad', rakats: 2 },
  ],
  isha: [
    { id: 'firstSunnah', kind: 'sunnahGhayr', rakats: 4 },
    { id: 'fard', kind: 'fard', rakats: 4 },
    { id: 'lastSunnah', kind: 'sunnahMuakkad', rakats: 2 },
    { id: 'witr', kind: 'witr', rakats: 3 },
  ],
};

export const totalRakats = (prayer: PrayerId) =>
  PRAYER_PARTS[prayer].reduce((sum, part) => sum + part.rakats, 0);

/** Fâtiha'dan sonra okunacak örnek sureler (Kur'an sırasına uygun) */
function exampleSurahs(part: PrayerPart): RecitationId[] {
  switch (part.kind) {
    case 'fard':
      return part.rakats === 2
        ? ['fil', 'kureys']
        : part.rakats === 3
        ? ['kafirun', 'ihlas']
        : ['asr', 'ihlas'];
    case 'witr':
      return ['nasr', 'ihlas', 'felak'];
    default:
      return part.rakats === 2
        ? ['kevser', 'ihlas']
        : ['fil', 'kureys', 'maun', 'kevser'];
  }
}

export type FlowStepKey =
  | 'intention'
  | 'takbir'
  | 'openingRecitation'
  | 'recitation'
  | 'qunut'
  | 'ruku'
  | 'qawma'
  | 'sajda'
  | 'firstSitting'
  | 'finalSitting'
  | 'salam';

/** Adım metnini oluştururken kullanılan bilgiler */
export interface FlowContext {
  prayer: PrayerId;
  part: PrayerPart;
  /** 1'den başlayan rekât numarası */
  rakat: number;
  gender: Gender;
  /** Bu rekâtta Fâtiha'dan sonra sure okunur mu */
  withSurah: boolean;
  /** Gayr-i müekked sünnetin 3. rekâtında Sübhâneke ile başlanır */
  withSubhaneke: boolean;
  /** Secdeden sonra: kalkılır mı, oturulur mu */
  afterSajda: 'stand' | 'firstSitting' | 'finalSitting';
}

export interface FlowStep {
  key: FlowStepKey;
  posture: PostureId;
  title: string;
  text: string;
  recitations: RecitationId[];
}

export interface FlowRakat {
  number: number;
  steps: FlowStep[];
}

/** Dil dosyalarının sağladığı metin üreticisi */
export type StepTextFn = (
  key: FlowStepKey,
  context: FlowContext,
) => { title: string; text: string };

/** Bir bölümün (ör. öğlenin farzı) rekât rekât kılınışı */
export function buildPartFlow(
  prayer: PrayerId,
  part: PrayerPart,
  gender: Gender,
  stepText: StepTextFn,
): FlowRakat[] {
  const surahs = exampleSurahs(part);
  const rakats: FlowRakat[] = [];

  for (let rakat = 1; rakat <= part.rakats; rakat += 1) {
    const last = rakat === part.rakats;
    const fardTail = part.kind === 'fard' && rakat > 2;
    const context: FlowContext = {
      prayer,
      part,
      rakat,
      gender,
      withSurah: !fardTail,
      withSubhaneke: part.kind === 'sunnahGhayr' && rakat === 3,
      afterSajda: last
        ? 'finalSitting'
        : rakat === 2
        ? 'firstSitting'
        : 'stand',
    };
    const step = (
      key: FlowStepKey,
      posture: PostureId,
      recitations: RecitationId[] = [],
    ): FlowStep => ({
      key,
      posture,
      recitations,
      ...stepText(key, context),
    });

    const surah = context.withSurah ? [surahs[rakat - 1]] : [];
    const steps: FlowStep[] = [];
    if (rakat === 1) {
      steps.push(step('intention', 'qawma'));
      steps.push(step('takbir', 'takbir', ['tekbir']));
      steps.push(
        step('openingRecitation', 'qiyam', [
          'subhaneke',
          'euzuBesmele',
          'fatiha',
          ...surah,
        ]),
      );
    } else {
      steps.push(
        step(
          'recitation',
          'qiyam',
          context.withSubhaneke
            ? ['subhaneke', 'euzuBesmele', 'fatiha', ...surah]
            : ['fatiha', ...surah],
        ),
      );
    }
    if (part.kind === 'witr' && last) {
      steps.push(step('qunut', 'takbir', ['tekbir', 'kunut1', 'kunut2']));
    }
    steps.push(step('ruku', 'ruku', ['rukuTesbih']));
    steps.push(step('qawma', 'qawma', ['semiallah', 'rabbenaLekelHamd']));
    steps.push(step('sajda', 'sajda', ['secdeTesbih']));
    if (context.afterSajda === 'firstSitting') {
      steps.push(
        step(
          'firstSitting',
          'qada',
          part.kind === 'sunnahGhayr'
            ? ['ettehiyyatu', 'salliBarik']
            : ['ettehiyyatu'],
        ),
      );
    }
    if (last) {
      steps.push(
        step('finalSitting', 'qada', [
          'ettehiyyatu',
          'salliBarik',
          'rabbenaAtina',
          'rabbenagfirli',
        ]),
      );
      steps.push(step('salam', 'salam', ['selam']));
    }
    rakats.push({ number: rakat, steps });
  }
  return rakats;
}
