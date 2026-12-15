/**
 * Namaz rehberindeki sure ve duaların Arapça metinleri ve ses kayıtları.
 *
 * Bu dosya üretilmiştir; elle değiştirmek yerine kaynakları güncelleyin:
 * - Kur'an metni: api.alquran.cloud (quran-simple)
 * - Kur'an sesi: everyayah.com, Mishary Alafasy kıraati (ayet ayet)
 * - Dua metni ve sesi: hisnmuslim.com (Hisnü'l-Müslim)
 * Kunut duaları, tekbir ve selamın uygun kaydı bulunamadığı için yalnızca metni vardır.
 */

export type RecitationId =
  | 'fatiha'
  | 'asr'
  | 'humeze'
  | 'fil'
  | 'kureys'
  | 'maun'
  | 'kevser'
  | 'kafirun'
  | 'nasr'
  | 'tebbet'
  | 'ihlas'
  | 'felak'
  | 'nas'
  | 'rabbenaAtina'
  | 'rabbenagfirli'
  | 'euzuBesmele'
  | 'subhaneke'
  | 'rukuTesbih'
  | 'semiallah'
  | 'rabbenaLekelHamd'
  | 'secdeTesbih'
  | 'ettehiyyatu'
  | 'salliBarik'
  | 'shafiiKunut'
  | 'wuduBesmele'
  | 'wuduShahada'
  | 'wuduTevvabin'
  | 'cenazeDuasi'
  | 'tekbir'
  | 'selam'
  | 'kunut1'
  | 'kunut2';

export interface Recitation {
  id: RecitationId;
  kind: 'surah' | 'ayah' | 'dua';
  /** Sure numarası (yalnızca sureler) */
  surah?: number;
  /** Ayet kaynağı, ör. "2:201" */
  ref?: string;
  /** Surenin başında besmele gösterilir (Fatiha'da besmele ilk ayettir) */
  basmala?: boolean;
  /** Ayetler ya da dua bölümleri */
  arabic: string[];
  /** Sırayla çalınan ses dosyaları; boşsa kayıt yok */
  audio: string[];
}

export const BASMALA = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';

export const RECITATIONS: Record<RecitationId, Recitation> = {
  fatiha: {
    id: 'fatiha',
    kind: 'surah',
    surah: 1,
    basmala: false,
    arabic: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
      'الرَّحْمَٰنِ الرَّحِيمِ',
      'مَالِكِ يَوْمِ الدِّينِ',
      'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
      'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
      'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
    ],
    audio: [
      'https://everyayah.com/data/Alafasy_128kbps/001001.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/001002.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/001003.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/001004.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/001005.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/001006.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/001007.mp3',
    ],
  },
  asr: {
    id: 'asr',
    kind: 'surah',
    surah: 103,
    basmala: true,
    arabic: [
      'وَالْعَصْرِ',
      'إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ',
      'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ',
    ],
    audio: [
      'https://everyayah.com/data/Alafasy_128kbps/bismillah.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/103001.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/103002.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/103003.mp3',
    ],
  },
  humeze: {
    id: 'humeze',
    kind: 'surah',
    surah: 104,
    basmala: true,
    arabic: [
      'وَيْلٌ لِكُلِّ هُمَزَةٍ لُمَزَةٍ',
      'الَّذِي جَمَعَ مَالًا وَعَدَّدَهُ',
      'يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهُ',
      'كَلَّا ۖ لَيُنْبَذَنَّ فِي الْحُطَمَةِ',
      'وَمَا أَدْرَاكَ مَا الْحُطَمَةُ',
      'نَارُ اللَّهِ الْمُوقَدَةُ',
      'الَّتِي تَطَّلِعُ عَلَى الْأَفْئِدَةِ',
      'إِنَّهَا عَلَيْهِمْ مُؤْصَدَةٌ',
      'فِي عَمَدٍ مُمَدَّدَةٍ',
    ],
    audio: [
      'https://everyayah.com/data/Alafasy_128kbps/bismillah.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/104001.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/104002.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/104003.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/104004.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/104005.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/104006.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/104007.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/104008.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/104009.mp3',
    ],
  },
  fil: {
    id: 'fil',
    kind: 'surah',
    surah: 105,
    basmala: true,
    arabic: [
      'أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ',
      'أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ',
      'وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ',
      'تَرْمِيهِمْ بِحِجَارَةٍ مِنْ سِجِّيلٍ',
      'فَجَعَلَهُمْ كَعَصْفٍ مَأْكُولٍ',
    ],
    audio: [
      'https://everyayah.com/data/Alafasy_128kbps/bismillah.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/105001.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/105002.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/105003.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/105004.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/105005.mp3',
    ],
  },
  kureys: {
    id: 'kureys',
    kind: 'surah',
    surah: 106,
    basmala: true,
    arabic: [
      'لِإِيلَافِ قُرَيْشٍ',
      'إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ',
      'فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ',
      'الَّذِي أَطْعَمَهُمْ مِنْ جُوعٍ وَآمَنَهُمْ مِنْ خَوْفٍ',
    ],
    audio: [
      'https://everyayah.com/data/Alafasy_128kbps/bismillah.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/106001.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/106002.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/106003.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/106004.mp3',
    ],
  },
  maun: {
    id: 'maun',
    kind: 'surah',
    surah: 107,
    basmala: true,
    arabic: [
      'أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ',
      'فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ',
      'وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ',
      'فَوَيْلٌ لِلْمُصَلِّينَ',
      'الَّذِينَ هُمْ عَنْ صَلَاتِهِمْ سَاهُونَ',
      'الَّذِينَ هُمْ يُرَاءُونَ',
      'وَيَمْنَعُونَ الْمَاعُونَ',
    ],
    audio: [
      'https://everyayah.com/data/Alafasy_128kbps/bismillah.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/107001.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/107002.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/107003.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/107004.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/107005.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/107006.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/107007.mp3',
    ],
  },
  kevser: {
    id: 'kevser',
    kind: 'surah',
    surah: 108,
    basmala: true,
    arabic: [
      'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ',
      'فَصَلِّ لِرَبِّكَ وَانْحَرْ',
      'إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ',
    ],
    audio: [
      'https://everyayah.com/data/Alafasy_128kbps/bismillah.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/108001.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/108002.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/108003.mp3',
    ],
  },
  kafirun: {
    id: 'kafirun',
    kind: 'surah',
    surah: 109,
    basmala: true,
    arabic: [
      'قُلْ يَا أَيُّهَا الْكَافِرُونَ',
      'لَا أَعْبُدُ مَا تَعْبُدُونَ',
      'وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ',
      'وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ',
      'وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ',
      'لَكُمْ دِينُكُمْ وَلِيَ دِينِ',
    ],
    audio: [
      'https://everyayah.com/data/Alafasy_128kbps/bismillah.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/109001.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/109002.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/109003.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/109004.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/109005.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/109006.mp3',
    ],
  },
  nasr: {
    id: 'nasr',
    kind: 'surah',
    surah: 110,
    basmala: true,
    arabic: [
      'إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ',
      'وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا',
      'فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا',
    ],
    audio: [
      'https://everyayah.com/data/Alafasy_128kbps/bismillah.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/110001.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/110002.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/110003.mp3',
    ],
  },
  tebbet: {
    id: 'tebbet',
    kind: 'surah',
    surah: 111,
    basmala: true,
    arabic: [
      'تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ',
      'مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ',
      'سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ',
      'وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ',
      'فِي جِيدِهَا حَبْلٌ مِنْ مَسَدٍ',
    ],
    audio: [
      'https://everyayah.com/data/Alafasy_128kbps/bismillah.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/111001.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/111002.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/111003.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/111004.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/111005.mp3',
    ],
  },
  ihlas: {
    id: 'ihlas',
    kind: 'surah',
    surah: 112,
    basmala: true,
    arabic: [
      'قُلْ هُوَ اللَّهُ أَحَدٌ',
      'اللَّهُ الصَّمَدُ',
      'لَمْ يَلِدْ وَلَمْ يُولَدْ',
      'وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ',
    ],
    audio: [
      'https://everyayah.com/data/Alafasy_128kbps/bismillah.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/112001.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/112002.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/112003.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/112004.mp3',
    ],
  },
  felak: {
    id: 'felak',
    kind: 'surah',
    surah: 113,
    basmala: true,
    arabic: [
      'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ',
      'مِنْ شَرِّ مَا خَلَقَ',
      'وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ',
      'وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ',
      'وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ',
    ],
    audio: [
      'https://everyayah.com/data/Alafasy_128kbps/bismillah.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/113001.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/113002.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/113003.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/113004.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/113005.mp3',
    ],
  },
  nas: {
    id: 'nas',
    kind: 'surah',
    surah: 114,
    basmala: true,
    arabic: [
      'قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
      'مَلِكِ النَّاسِ',
      'إِلَٰهِ النَّاسِ',
      'مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ',
      'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ',
      'مِنَ الْجِنَّةِ وَالنَّاسِ',
    ],
    audio: [
      'https://everyayah.com/data/Alafasy_128kbps/bismillah.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/114001.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/114002.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/114003.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/114004.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/114005.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/114006.mp3',
    ],
  },
  rabbenaAtina: {
    id: 'rabbenaAtina',
    kind: 'ayah',
    ref: '2:201',
    arabic: [
      'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    ],
    audio: ['https://everyayah.com/data/Alafasy_128kbps/002201.mp3'],
  },
  rabbenagfirli: {
    id: 'rabbenagfirli',
    kind: 'ayah',
    ref: '14:41',
    arabic: [
      'رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ',
    ],
    audio: ['https://everyayah.com/data/Alafasy_128kbps/014041.mp3'],
  },
  euzuBesmele: {
    id: 'euzuBesmele',
    kind: 'dua',
    arabic: [
      'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    ],
    audio: [
      'https://everyayah.com/data/Alafasy_128kbps/audhubillah.mp3',
      'https://everyayah.com/data/Alafasy_128kbps/bismillah.mp3',
    ],
  },
  subhaneke: {
    id: 'subhaneke',
    kind: 'dua',
    arabic: [
      'سُبْحانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلاَ إِلَهَ غَيْرُكَ',
    ],
    audio: ['https://www.hisnmuslim.com/audio/ar/28.mp3'],
  },
  rukuTesbih: {
    id: 'rukuTesbih',
    kind: 'dua',
    arabic: ['سُبْحانَ رَبِّيَ الْعَظِيمِ'],
    audio: ['https://www.hisnmuslim.com/audio/ar/33.mp3'],
  },
  semiallah: {
    id: 'semiallah',
    kind: 'dua',
    arabic: ['سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ'],
    audio: ['https://www.hisnmuslim.com/audio/ar/38.mp3'],
  },
  rabbenaLekelHamd: {
    id: 'rabbenaLekelHamd',
    kind: 'dua',
    arabic: [
      'رَبَّنَا وَلَكَ الْحَمْدُ، حَمْداً كَثيراً طَيِّباً مُبارَكاً فِيهِ',
    ],
    audio: ['https://www.hisnmuslim.com/audio/ar/39.mp3'],
  },
  secdeTesbih: {
    id: 'secdeTesbih',
    kind: 'dua',
    arabic: ['سُبْحَانَ رَبِّيَ الأَعْلَى'],
    audio: ['https://www.hisnmuslim.com/audio/ar/41.mp3'],
  },
  ettehiyyatu: {
    id: 'ettehiyyatu',
    kind: 'dua',
    arabic: [
      'التَّحِيَّاتُ لِلَّهِ، وَالصَّلَواتُ، وَالطَّيِّباتُ، السَّلاَمُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلاَمُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ. أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّداً عَبْدُهُ وَرَسولُهُ',
    ],
    audio: ['https://www.hisnmuslim.com/audio/ar/52.mp3'],
  },
  salliBarik: {
    id: 'salliBarik',
    kind: 'dua',
    arabic: [
      'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ، وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيتَ عَلَى إِبْرَاهِيمَ، وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ',
    ],
    audio: ['https://www.hisnmuslim.com/audio/ar/53.mp3'],
  },
  shafiiKunut: {
    id: 'shafiiKunut',
    kind: 'dua',
    arabic: [
      'اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ؛ فَإِنَّكَ تَقْضِي وَلاَ يُقْضَى عَلَيْكَ، إِنَّهُ لاَ يَذِلُّ مَنْ وَالَيْتَ، وَلاَ يَعِزُّ مَنْ عَادَيْتَ، تَبارَكْتَ رَبَّنا وَتَعَالَيْتَ',
    ],
    audio: ['https://www.hisnmuslim.com/audio/ar/116.mp3'],
  },
  wuduBesmele: {
    id: 'wuduBesmele',
    kind: 'dua',
    arabic: ['بِسْمِ اللَّهِ'],
    audio: ['https://www.hisnmuslim.com/audio/ar/12.mp3'],
  },
  wuduShahada: {
    id: 'wuduShahada',
    kind: 'dua',
    arabic: [
      'أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّداً عَبْدُهُ وَرَسُولُهُ',
    ],
    audio: ['https://www.hisnmuslim.com/audio/ar/13.mp3'],
  },
  wuduTevvabin: {
    id: 'wuduTevvabin',
    kind: 'dua',
    arabic: [
      'اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ',
    ],
    audio: ['https://www.hisnmuslim.com/audio/ar/14.mp3'],
  },
  cenazeDuasi: {
    id: 'cenazeDuasi',
    kind: 'dua',
    arabic: [
      'اللَّهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا، وَشَاهِدِنَا وَغَائِبِنَا، وَصَغِيرِنَا وَكَبيرِنَا، وَذَكَرِنَا وَأُنْثَانَا. اللَّهُمَّ مَنْ أَحْيَيْتَهُ مِنَّا فَأَحْيِهِ عَلَى الْإِسْلاَمِ، وَمَنْ تَوَفَّيْتَهُ مِنَّا فَتَوَفَّهُ عَلَى الإِيمَانِ، اللَّهُمَّ لاَ تَحْرِمْنَا أَجْرَهُ، وَلاَ تُضِلَّنَا بَعْدَهُ',
    ],
    audio: ['https://www.hisnmuslim.com/audio/ar/157.mp3'],
  },
  tekbir: {
    id: 'tekbir',
    kind: 'dua',
    arabic: ['اللَّهُ أَكْبَرُ'],
    audio: [],
  },
  selam: {
    id: 'selam',
    kind: 'dua',
    arabic: ['السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ'],
    audio: [],
  },
  kunut1: {
    id: 'kunut1',
    kind: 'dua',
    arabic: [
      'اللَّهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ وَنَسْتَهْدِيكَ، وَنُؤْمِنُ بِكَ وَنَتُوبُ إِلَيْكَ، وَنَتَوَكَّلُ عَلَيْكَ، وَنُثْنِي عَلَيْكَ الْخَيْرَ كُلَّهُ، نَشْكُرُكَ وَلَا نَكْفُرُكَ، وَنَخْلَعُ وَنَتْرُكُ مَنْ يَفْجُرُكَ',
    ],
    audio: [],
  },
  kunut2: {
    id: 'kunut2',
    kind: 'dua',
    arabic: [
      'اللَّهُمَّ إِيَّاكَ نَعْبُدُ، وَلَكَ نُصَلِّي وَنَسْجُدُ، وَإِلَيْكَ نَسْعَى وَنَحْفِدُ، نَرْجُو رَحْمَتَكَ، وَنَخْشَى عَذَابَكَ، إِنَّ عَذَابَكَ بِالْكُفَّارِ مُلْحِقٌ',
    ],
    audio: [],
  },
};
