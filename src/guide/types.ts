import { RecitationId } from './recitations';

/** Rehberin ana bölümleri */
export type GuideCategoryId =
  /** Abdest, gusül, teyemmüm */
  | 'purification'
  /** Namazın farzları, vacipleri, sünnetleri, bozan şeyler, sehiv secdesi */
  | 'knowledge'
  /** Namazın adım adım kılınışı */
  | 'howTo'
  /** Cuma, bayram, cenaze, kaza, teravih */
  | 'special'
  /** Namazda okunan sureler (yalnızca okunuş listesi) */
  | 'surahs'
  /** Namazda okunan dualar (yalnızca okunuş listesi) */
  | 'duas';

/** Metin anlatan konular (sureler ve dualar bölümleri hariç) */
export type GuideTopicId =
  | 'wudu'
  | 'ghusl'
  | 'tayammum'
  | 'conditions'
  | 'times'
  | 'wajib'
  | 'sunnah'
  | 'invalidators'
  | 'sajdahSahw'
  | 'preparation'
  | 'twoRakat'
  | 'fourRakat'
  | 'threeRakat'
  | 'witr'
  | 'womenDifferences'
  | 'friday'
  | 'eid'
  | 'funeral'
  | 'qada'
  | 'tarawih';

/** Konu içindeki adım (ör. abdestin alınışı, namazın kılınışı) */
export interface GuideStep {
  title: string;
  text?: string;
  /** Bu adımda okunanlar: dokununca Arapçası, okunuşu, anlamı ve sesi açılır */
  recitations?: RecitationId[];
}

export type GuideBlock =
  /** Düz paragraf */
  | { type: 'text'; text: string }
  /** Madde listesi (ordered: numaralı) */
  | { type: 'list'; title?: string; items: string[]; ordered?: boolean }
  /** Numaralı adımlar */
  | { type: 'steps'; title?: string; items: GuideStep[] }
  /** Bir sure ya da duanın tam kartı (Arapça + okunuş + anlam + ses) */
  | { type: 'recitation'; id: RecitationId }
  /**
   * Bilgi kutusu. shafii: Şafii mezhebindeki farkı anlatır;
   * info: ek bilgi; warning: dikkat edilmesi gereken durum.
   */
  | {
      type: 'note';
      tone: 'shafii' | 'info' | 'warning';
      title?: string;
      text: string;
    };

export interface GuideTopic {
  id: GuideTopicId;
  category: Exclude<GuideCategoryId, 'surahs' | 'duas'>;
  title: string;
  /** Listede başlığın altında görünen tek cümlelik özet */
  summary: string;
  blocks: GuideBlock[];
}

/** Bir sure ya da duanın seçili dildeki metinleri */
export interface RecitationText {
  /** Ör. "Fâtiha Sûresi", "Sübhâneke" */
  title: string;
  /** Latin harfleriyle okunuşu */
  reading: string;
  /** Anlamı */
  meaning: string;
  /** Ne zaman okunduğu vb. kısa not */
  note?: string;
}

/** Seçili dildeki rehber içeriği */
export interface GuideContent {
  categories: Record<GuideCategoryId, { title: string; hint: string }>;
  topics: GuideTopic[];
  recitations: Record<RecitationId, RecitationText>;
  /** "Sureler" bölümündeki sıralama */
  surahOrder: RecitationId[];
  /** "Dualar" bölümündeki sıralama */
  duaOrder: RecitationId[];
}
