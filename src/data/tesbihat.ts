/** Uygulamayla gelen zikirler; anlamları çeviri dosyalarındadır */
export type DhikrId =
  | 'istigfar'
  | 'ayetelKursi'
  | 'subhanallah'
  | 'elhamdulillah'
  | 'allahuEkber'
  | 'tevhid'
  | 'salavat'
  | 'subhanallahiVeBihamdihi'
  | 'istigfarTevbe'
  | 'hasbiyallah'
  | 'bismillahillezi'
  | 'raditu'
  | 'euzuBiKelimatillah'
  | 'ihlas'
  | 'felak'
  | 'nas'
  | 'bismikeAllahumme';

export interface Dhikr {
  arabic?: string;
  /** Okunuşu (Latin harfleriyle) ya da kullanıcının verdiği ad */
  reading: string;
}

export const DHIKRS: Record<DhikrId, Dhikr> = {
  istigfar: { arabic: 'أَسْتَغْفِرُ اللّٰهَ', reading: 'Estağfirullâh' },
  ayetelKursi: {
    arabic:
      'اللّٰهُ لَا إِلٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ',
    reading:
      "Allâhü lâ ilâhe illâ hüve'l-hayyü'l-kayyûm. Lâ te'huzühû sinetün ve lâ nevm. Lehû mâ fi's-semâvâti ve mâ fi'l-ard. Men ze'llezî yeşfeu indehû illâ bi-iznih. Ya'lemü mâ beyne eydîhim ve mâ halfehüm. Ve lâ yuhîtûne bi-şey'in min ilmihî illâ bi-mâ şâ'. Vesia kürsiyyühü's-semâvâti ve'l-ard. Ve lâ yeûdühû hıfzuhumâ ve hüve'l-aliyyü'l-azîm.",
  },
  subhanallah: { arabic: 'سُبْحَانَ اللّٰهِ', reading: 'Sübhânallâh' },
  elhamdulillah: { arabic: 'اَلْحَمْدُ لِلّٰهِ', reading: 'Elhamdülillâh' },
  allahuEkber: { arabic: 'اَللّٰهُ أَكْبَرُ', reading: 'Allâhü ekber' },
  tevhid: {
    arabic:
      'لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلٰى كُلِّ شَيْءٍ قَدِيرٌ',
    reading:
      "Lâ ilâhe illallâhü vahdehû lâ şerîke leh, lehü'l-mülkü ve lehü'l-hamdü ve hüve alâ külli şey'in kadîr",
  },
  salavat: {
    arabic: 'اَللّٰهُمَّ صَلِّ عَلٰى سَيِّدِنَا مُحَمَّدٍ',
    reading: 'Allâhümme salli alâ seyyidinâ Muhammed',
  },
  subhanallahiVeBihamdihi: {
    arabic: 'سُبْحَانَ اللّٰهِ وَبِحَمْدِهِ',
    reading: 'Sübhânallâhi ve bi-hamdihî',
  },
  istigfarTevbe: {
    arabic: 'أَسْتَغْفِرُ اللّٰهَ وَأَتُوبُ إِلَيْهِ',
    reading: 'Estağfirullâhe ve etûbü ileyh',
  },
  hasbiyallah: {
    arabic:
      'حَسْبِيَ اللّٰهُ لَا إِلٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ',
    reading:
      "Hasbiyallâhü lâ ilâhe illâ hû, aleyhi tevekkeltü ve hüve rabbü'l-arşi'l-azîm",
  },
  bismillahillezi: {
    arabic:
      'بِسْمِ اللّٰهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    reading:
      "Bismillâhillezî lâ yedurru mea'smihî şey'ün fi'l-ardı ve lâ fi's-semâi ve hüve's-semîu'l-alîm",
  },
  raditu: {
    arabic:
      'رَضِيتُ بِاللّٰهِ رَبًّا وَبِالْإِسْلَامِ دِينًا وَبِمُحَمَّدٍ نَبِيًّا',
    reading:
      "Radîtü billâhi rabben ve bi'l-İslâmi dînen ve bi-Muhammedin nebiyyâ",
  },
  euzuBiKelimatillah: {
    arabic: 'أَعُوذُ بِكَلِمَاتِ اللّٰهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
    reading: "Eûzü bi-kelimâtillâhi't-tâmmâti min şerri mâ halak",
  },
  ihlas: {
    arabic:
      'قُلْ هُوَ اللّٰهُ أَحَدٌ ۝ اللّٰهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ',
    reading:
      "Kul hüvallâhü ehad. Allâhü's-samed. Lem yelid ve lem yûled. Ve lem yekün lehû küfüven ehad.",
  },
  felak: {
    arabic:
      'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ',
    reading:
      "Kul eûzü bi-rabbi'l-felak. Min şerri mâ halak. Ve min şerri ğâsikın izâ vekab. Ve min şerri'n-neffâsâti fi'l-ukad. Ve min şerri hâsidin izâ hased.",
  },
  nas: {
    arabic:
      'قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلٰهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ',
    reading:
      "Kul eûzü bi-rabbi'n-nâs. Meliki'n-nâs. İlâhi'n-nâs. Min şerri'l-vesvâsi'l-hannâs. Ellezî yüvesvisü fî sudûri'n-nâs. Mine'l-cinneti ve'n-nâs.",
  },
  bismikeAllahumme: {
    arabic: 'بِاسْمِكَ اللّٰهُمَّ أَمُوتُ وَأَحْيَا',
    reading: 'Bismike Allâhümme emûtü ve ahyâ',
  },
};

export const DHIKR_IDS = Object.keys(DHIKRS) as DhikrId[];

export type TesbihatGroupId =
  | 'afterPrayer'
  | 'morning'
  | 'evening'
  | 'bedtime'
  | 'mine';

export const TESBIHAT_GROUP_IDS: TesbihatGroupId[] = [
  'afterPrayer',
  'morning',
  'evening',
  'bedtime',
  'mine',
];

/** Gruptaki bir zikir: uygulamanın zikri ya da kullanıcının yazdığı */
export type TesbihatItem =
  | { kind: 'default'; id: DhikrId; target: number }
  | {
      kind: 'custom';
      /** Grup içinde benzersiz anahtar */
      id: string;
      reading: string;
      arabic?: string;
      meaning?: string;
      target: number;
    };

const item = (id: DhikrId, target: number): TesbihatItem => ({
  kind: 'default',
  id,
  target,
});

/** Sabah ve akşam zikirlerinin ortak kısmı */
const morningEvening = [
  item('ihlas', 3),
  item('felak', 3),
  item('nas', 3),
  item('bismillahillezi', 3),
  item('raditu', 3),
  item('hasbiyallah', 7),
  item('tevhid', 10),
  item('subhanallahiVeBihamdihi', 100),
];

/** İlk açılışta ve "varsayılana dön" ile gelen gruplar, okunuş sırasıyla */
export const DEFAULT_TESBIHAT: Record<TesbihatGroupId, TesbihatItem[]> = {
  afterPrayer: [
    item('istigfar', 3),
    item('ayetelKursi', 1),
    item('subhanallah', 33),
    item('elhamdulillah', 33),
    item('allahuEkber', 33),
    item('tevhid', 1),
    item('salavat', 10),
  ],
  morning: [...morningEvening, item('istigfarTevbe', 100)],
  evening: [...morningEvening, item('euzuBiKelimatillah', 3)],
  // Hz. Fâtıma tesbihi (33-33-34), üç kul sûresi ve uyku duası
  bedtime: [
    item('ayetelKursi', 1),
    item('ihlas', 3),
    item('felak', 3),
    item('nas', 3),
    item('subhanallah', 33),
    item('elhamdulillah', 33),
    item('allahuEkber', 34),
    item('bismikeAllahumme', 1),
  ],
  mine: [],
};

export const MAX_TARGET = 9999;
