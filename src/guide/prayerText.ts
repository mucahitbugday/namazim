import { Language } from '../i18n';
import { Gender } from './postureShapes';
import {
  FlowContext,
  FlowStepKey,
  PartKind,
  PrayerId,
  PrayerPart,
  StepTextFn,
} from './prayers';
import { RecitationId } from './recitations';

export interface PrayerNote {
  tone: 'info' | 'shafii' | 'warning';
  title?: string;
  text: string;
  recitations?: RecitationId[];
}

export interface PrayerInfo {
  /** "Sabah Namazı" */
  name: string;
  /** "Sabah" */
  short: string;
  /** Vaktinin ne zaman başlayıp bittiği */
  time: string;
  /** Kaç rekât olduğu ve sırası */
  about: string;
  notes: PrayerNote[];
}

export interface PrayerText {
  prayers: Record<PrayerId, PrayerInfo>;
  /** "İlk sünnet" */
  partName: (part: PrayerPart) => string;
  /** "Müekked sünnet" */
  kindName: (kind: PartKind) => string;
  /** "2 S + 2 F" gibi kısa gösterim için harf */
  kindShort: (kind: PartKind) => string;
  intention: (prayer: PrayerId, part: PrayerPart) => string;
  rakatTitle: (n: number) => string;
  /** Örnek surelerin açıklaması */
  surahHint: string;
  stepText: StepTextFn;
}

const pick = (gender: Gender, male: string, female: string) =>
  gender === 'male' ? male : female;

// ---------------------------------------------------------------------------
// Türkçe
// ---------------------------------------------------------------------------

const TR_GENITIVE: Record<PrayerId, string> = {
  fajr: 'sabah',
  dhuhr: 'öğle',
  asr: 'ikindi',
  maghrib: 'akşam',
  isha: 'yatsı',
};

const TR_PART_ACC: Record<PrayerPart['id'], string> = {
  sunnah: 'sünnetini',
  firstSunnah: 'ilk sünnetini',
  fard: 'farzını',
  lastSunnah: 'son sünnetini',
  witr: '',
};

function trStep(key: FlowStepKey, c: FlowContext) {
  const g = c.gender;
  const fard = c.part.kind === 'fard';
  switch (key) {
    case 'intention':
      return {
        title: 'Niyet',
        text:
          `Kıbleye dönülerek ayakta durulur ve kalben niyet edilir: “${TR.intention(
            c.prayer,
            c.part,
          )}” Niyetin dil ile söylenmesi de güzeldir.` +
          (fard
            ? ' Cemaatle kılarken “Uydum hazır olan imama” diye eklenir.'
            : ''),
      };
    case 'takbir':
      return {
        title: 'İftitah tekbiri',
        text: pick(
          g,
          'Eller kulak hizasına kaldırılır, başparmaklar kulak yumuşaklarına değer ve “Allâhü ekber” denir. Ardından sağ el sol elin üzerine gelecek şekilde eller göbeğin altında bağlanır.',
          'Eller omuz hizasına kaldırılır ve “Allâhü ekber” denir. Ardından sağ elin içi sol elin sırtına gelecek şekilde eller göğüs üzerine konur.',
        ),
      };
    case 'openingRecitation':
      return {
        title: 'Kıyam ve kıraat',
        text:
          'Gözler secde yerine bakarak sırasıyla Sübhâneke, Eûzü-Besmele ve Fâtiha okunur; Fâtiha bitince sessizce “Âmin” denir. Ardından bir sure ya da en az üç kısa âyet okunur.' +
          (fard
            ? ' Cemaatle kılarken imama uyan kişi yalnız Sübhâneke’yi okur, sonra susarak imamı dinler.'
            : ''),
      };
    case 'recitation':
      return {
        title: 'Kıyam ve kıraat',
        text: c.withSubhaneke
          ? 'Gayr-i müekked sünnetin üçüncü rekâtı yeni bir namaz başlıyormuş gibi kılınır: eller bağlanır, Sübhâneke, Eûzü-Besmele, Fâtiha ve bir sure okunur.'
          : c.withSurah
          ? 'Ayakta eller bağlanır; Besmele çekilip Fâtiha ve ardından bir sure okunur.'
          : 'Ayakta eller bağlanır; Besmele çekilip yalnız Fâtiha okunur. Farzların üçüncü ve dördüncü rekâtlarında Fâtiha’dan sonra sure okunmaz.' +
            (fard ? ' Cemaatle kılarken imama uyan kişi okumaz.' : ''),
      };
    case 'qunut':
      return {
        title: 'Kunut tekbiri ve Kunut duaları',
        text:
          pick(
            g,
            'Fâtiha ve sureden sonra rükûya gitmeden “Allâhü ekber” denilerek eller kulak hizasına kaldırılır, sonra tekrar göbeğin altında bağlanır.',
            'Fâtiha ve sureden sonra rükûya gitmeden “Allâhü ekber” denilerek eller omuz hizasına kaldırılır, sonra tekrar göğüs üzerine konur.',
          ) +
          ' Sessizce Kunut duaları okunur. Bunları henüz bilmeyen kişi “Rabbenâ âtinâ…” duasını ya da üç kere “Allâhümmağfirlî” diyebilir.',
      };
    case 'ruku':
      return {
        title: 'Rükû',
        text: pick(
          g,
          '“Allâhü ekber” diyerek eğilinir: sırt ve baş düz bir hizada olur, bacaklar dik tutulur, parmaklar açık olarak dizler kavranır. Gözler ayaklara bakar ve en az üç kere “Sübhâne rabbiye’l-azîm” denir.',
          '“Allâhü ekber” diyerek elleri dizlere yetişecek kadar eğilinir: dizler hafifçe bükülür, parmaklar bitişik olarak eller dizlerin üzerine konur, kollar yanlara yakın tutulur. En az üç kere “Sübhâne rabbiye’l-azîm” denir.',
        ),
      };
    case 'qawma':
      return {
        title: 'Rükûdan doğrulma (kavme)',
        text: '“Semi’allâhü limen hamideh” diyerek doğrulunur; tam dik durunca “Rabbenâ leke’l-hamd” denir. Eller yanlara salınır ve bir “Sübhânallah” diyecek kadar dik durulur.',
      };
    case 'sajda':
      return {
        title: 'İki secde',
        text:
          pick(
            g,
            '“Allâhü ekber” diyerek secdeye gidilir: önce dizler, sonra eller, sonra burun ve alın yere konur. Eller kulak hizasında, dirsekler yerden kalkık ve yanlardan ayrı, karın uyluklardan uzaktır; ayak parmakları kıbleye doğru bükülür.',
            '“Allâhü ekber” diyerek secdeye gidilir: dizler, eller, burun ve alın yere konur. Kollar yanlara bitişik ve yere yakın, karın uyluklara yaslanmış, ayaklar sağ taraftan dışarı yatırılmıştır.',
          ) +
          ' En az üç kere “Sübhâne rabbiye’l-a’lâ” denir. “Allâhü ekber” ile kısa bir süre oturulur (celse), sonra aynı şekilde ikinci secde yapılır.' +
          (c.afterSajda === 'stand'
            ? ' İkinci secdeden sonra “Allâhü ekber” diyerek ayağa kalkılır ve sonraki rekâta geçilir.'
            : c.afterSajda === 'firstSitting'
            ? ' İkinci secdeden sonra “Allâhü ekber” diyerek ilk oturuşa geçilir.'
            : ' İkinci secdeden sonra “Allâhü ekber” diyerek son oturuşa geçilir.'),
      };
    case 'firstSitting':
      return {
        title: 'İlk oturuş',
        text:
          pick(
            g,
            'Sol ayak üzerine oturulur, sağ ayak dikilir; eller uyluklara konur.',
            'Yere, sol kalça üzerine oturulur, ayaklar sağ taraftan dışarı çıkarılır; eller uyluklara konur.',
          ) +
          (c.part.kind === 'sunnahGhayr'
            ? ' Ettehiyyâtü’den sonra Salli ve Bârik de okunur (gayr-i müekked sünnet).'
            : ' Yalnız Ettehiyyâtü okunur; yanlışlıkla salavata devam edilirse sehiv secdesi gerekir.') +
          ' Ardından “Allâhü ekber” diyerek üçüncü rekâta kalkılır.',
      };
    case 'finalSitting':
      return {
        title: 'Son oturuş',
        text:
          pick(
            g,
            'Sol ayak üzerine oturulur, sağ ayak dikilir; eller uyluklara konur.',
            'Yere, sol kalça üzerine oturulur, ayaklar sağ taraftan dışarı çıkarılır; eller uyluklara konur.',
          ) +
          ' Sırasıyla Ettehiyyâtü, Salli, Bârik ve Rabbenâ duaları okunur. Ettehiyyâtü okuyacak kadar oturmak farzdır.',
      };
    case 'salam':
      return {
        title: 'Selam',
        text: 'Baş önce sağa çevrilip “Esselâmü aleyküm ve rahmetullâh” denir, sonra sola çevrilip aynı söz tekrarlanır. Böylece namazın bu bölümü tamamlanmış olur.',
      };
  }
}

const TR: PrayerText = {
  prayers: {
    fajr: {
      name: 'Sabah Namazı',
      short: 'Sabah',
      time: 'İmsak vaktinden (tan yerinin ağarması) güneşin doğuşuna kadar',
      about:
        'Toplam 4 rekâttır: önce 2 rekât sünnet, sonra 2 rekât farz kılınır. Sabah namazının sünneti, sünnetlerin en kuvvetlisidir.',
      notes: [
        {
          tone: 'info',
          title: 'Sesli okuma',
          text: 'Cemaatle kılınırken imam, farzın iki rekâtında da Fâtiha ve sureyi sesli okur. Tek başına kılan erkek isterse sesli, isterse sessiz okuyabilir; kadınlar her zaman sessiz okur.',
        },
        {
          tone: 'warning',
          title: 'Güneş doğarken',
          text: 'Güneş doğmaya başladığında namaz bozulur ve güneş doğduktan sonra yaklaşık 45 dakika namaz kılınmaz. Kaçırılan sabah namazı bu süre geçince kaza edilir.',
        },
        {
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: 'Farzın ikinci rekâtında rükûdan doğrulunca (kavmede) eller açılarak Kunut duası okunur, sonra secdeye gidilir. Sünnet yine 2 rekâttır.',
          recitations: ['shafiiKunut'],
        },
      ],
    },
    dhuhr: {
      name: 'Öğle Namazı',
      short: 'Öğle',
      time: 'Güneşin tepe noktasını geçmesinden ikindi vaktinin girişine kadar',
      about:
        'Toplam 10 rekâttır: 4 rekât ilk sünnet, 4 rekât farz ve 2 rekât son sünnet. Cuma günü öğle namazının yerine cuma namazı kılınır.',
      notes: [
        {
          tone: 'info',
          title: 'Sessiz okuma',
          text: 'Öğle namazında imam da dahil herkes kıraati sessiz yapar.',
        },
        {
          tone: 'info',
          title: 'İlk sünnet',
          text: 'İlk sünnet müekked olduğu için farz gibi kılınır: ilk oturuşta yalnız Ettehiyyâtü okunur, üçüncü rekâta Besmele ve Fâtiha ile başlanır. Farzdan farkı, üçüncü ve dördüncü rekâtlarda da Fâtiha’dan sonra sure okunmasıdır.',
        },
        {
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: 'Öğlenin farzdan önce ve sonra ikişer rekât müekked sünneti vardır; bunlara ikişer rekât daha eklenebilir. Sünnetler genellikle iki rekâtta bir selam verilerek kılınır.',
        },
      ],
    },
    asr: {
      name: 'İkindi Namazı',
      short: 'İkindi',
      time: 'Öğle vaktinin bitişinden güneşin batışına kadar',
      about:
        'Toplam 8 rekâttır: önce 4 rekât sünnet (gayr-i müekked), sonra 4 rekât farz kılınır.',
      notes: [
        {
          tone: 'info',
          title: 'Sünnetin kılınışı',
          text: 'İkindinin sünneti gayr-i müekked olduğundan ilk oturuşta Ettehiyyâtü’den sonra Salli ve Bârik de okunur; üçüncü rekâta kalkınca Sübhâneke ile başlanır.',
        },
        {
          tone: 'info',
          title: 'Sessiz okuma',
          text: 'İkindi namazında kıraat sessiz yapılır.',
        },
        {
          tone: 'warning',
          title: 'Güneş sararınca',
          text: 'Güneşin sararmasından batışına kadar ikindiyi geciktirmek mekruhtur. O günün ikindisi bu vakitte kılınabilir, ancak başka namaz kılınmaz.',
        },
        {
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: 'İkindi vakti, bir cismin gölgesi kendi boyu kadar olunca girer. İkindinin farzdan önce 4 ya da 2 rekât gayr-i müekked sünneti vardır.',
        },
      ],
    },
    maghrib: {
      name: 'Akşam Namazı',
      short: 'Akşam',
      time: 'Güneşin batışından yatsı vaktinin girişine kadar',
      about:
        'Toplam 5 rekâttır: önce 3 rekât farz, sonra 2 rekât sünnet kılınır. Vakti kısa olduğundan geciktirilmemelidir.',
      notes: [
        {
          tone: 'info',
          title: 'Sesli okuma',
          text: 'Cemaatle kılınırken imam, farzın ilk iki rekâtında sesli, üçüncü rekâtında sessiz okur.',
        },
        {
          tone: 'info',
          title: 'Üç rekâtlı farz',
          text: 'İkinci rekâttan sonra ilk oturuşta yalnız Ettehiyyâtü okunup kalkılır. Üçüncü rekâtta yalnız Fâtiha okunur ve secdelerden sonra son oturuşa geçilir.',
        },
        {
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: 'Akşamın farzdan sonra 2 rekât müekked sünneti vardır; farzdan önce 2 rekât kılmak da müstehaptır.',
        },
      ],
    },
    isha: {
      name: 'Yatsı Namazı',
      short: 'Yatsı',
      time: 'Akşam vaktinin bitişinden imsak vaktine kadar',
      about:
        'Toplam 13 rekâttır: 4 rekât ilk sünnet (gayr-i müekked), 4 rekât farz, 2 rekât son sünnet ve 3 rekât vitir.',
      notes: [
        {
          tone: 'info',
          title: 'Sesli okuma',
          text: 'Cemaatle kılınırken imam, farzın ilk iki rekâtında sesli, son iki rekâtında sessiz okur.',
        },
        {
          tone: 'info',
          title: 'Vitir namazı',
          text: 'Vitir Hanefîlere göre vâciptir ve yatsının farzından sonra kılınır. Gece kalkacağına güvenen kişi sabah vaktinden önce kılmak üzere geciktirebilir. Ramazan’da cemaatle, diğer aylarda tek başına kılınır.',
        },
        {
          tone: 'info',
          title: 'Kunut duaları',
          text: 'Kunut dualarını bilmeyen kişi, ezberleyinceye kadar “Rabbenâ âtinâ…” duasını ya da üç kere “Allâhümmağfirlî” okuyabilir.',
          recitations: ['kunut1', 'kunut2', 'rabbenaAtina'],
        },
        {
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: 'Vitir sünnettir; en az 1, en çok 11 rekât kılınır. Genellikle ikişer rekâtta selam verilir ve sonunda tek rekât kılınır. Kunut, Ramazan’ın ikinci yarısında vitrin son rekâtında rükûdan sonra okunur.',
          recitations: ['shafiiKunut'],
        },
      ],
    },
  },
  partName: part =>
    ({
      sunnah: 'Sünnet',
      firstSunnah: 'İlk sünnet',
      fard: 'Farz',
      lastSunnah: 'Son sünnet',
      witr: 'Vitir',
    }[part.id]),
  kindName: kind =>
    ({
      sunnahMuakkad: 'Müekked sünnet',
      sunnahGhayr: 'Gayr-i müekked sünnet',
      fard: 'Farz',
      witr: 'Vâcip',
    }[kind]),
  kindShort: kind =>
    ({ sunnahMuakkad: 'S', sunnahGhayr: 'S', fard: 'F', witr: 'V' }[kind]),
  intention: (prayer, part) =>
    part.id === 'witr'
      ? 'Niyet ettim Allah rızası için vitir namazını kılmaya.'
      : `Niyet ettim Allah rızası için bugünkü ${
          TR_GENITIVE[prayer]
        } namazının ${TR_PART_ACC[part.id]} kılmaya.`,
  rakatTitle: n => `${n}. Rekât`,
  surahHint:
    'Fâtiha’dan sonraki sureler örnek olarak verilmiştir; ezberinizdeki başka sureleri de okuyabilirsiniz. İkinci rekâtta, Kur’an’da birinci rekâtta okunandan sonra gelen bir sure okumak uygundur.',
  stepText: (key, context) => trStep(key, context),
};

// ---------------------------------------------------------------------------
// English
// ---------------------------------------------------------------------------

const EN_NAME: Record<PrayerId, string> = {
  fajr: 'Fajr',
  dhuhr: 'Dhuhr',
  asr: 'Asr',
  maghrib: 'Maghrib',
  isha: 'Isha',
};

function enStep(key: FlowStepKey, c: FlowContext) {
  const g = c.gender;
  const fard = c.part.kind === 'fard';
  switch (key) {
    case 'intention':
      return {
        title: 'Intention',
        text:
          `Stand facing the qibla and make the intention in your heart: “${EN.intention(
            c.prayer,
            c.part,
          )}” Saying it with the tongue is also good.` +
          (fard
            ? ' When praying in congregation, add “following the imam”.'
            : ''),
      };
    case 'takbir':
      return {
        title: 'Opening takbir',
        text: pick(
          g,
          'Raise your hands to ear level, thumbs touching the earlobes, and say “Allahu akbar”. Then fold your hands below the navel, right hand over left.',
          'Raise your hands to shoulder level and say “Allahu akbar”. Then place your hands on your chest, the right palm over the back of the left hand.',
        ),
      };
    case 'openingRecitation':
      return {
        title: 'Standing and recitation',
        text:
          'Looking at the place of prostration, recite Subhanaka, the Ta‘awwudh and Basmala, and al-Fatiha, then quietly say “Amin”. Then recite a surah or at least three short verses.' +
          (fard
            ? ' When following an imam, recite only Subhanaka and then listen to the imam in silence.'
            : ''),
      };
    case 'recitation':
      return {
        title: 'Standing and recitation',
        text: c.withSubhaneke
          ? 'The third rak’ah of a non-emphasised sunnah begins like a new prayer: fold your hands and recite Subhanaka, the Ta‘awwudh and Basmala, al-Fatiha and a surah.'
          : c.withSurah
          ? 'Standing with your hands folded, say the Basmala and recite al-Fatiha followed by a surah.'
          : 'Standing with your hands folded, say the Basmala and recite only al-Fatiha. No surah is added in the third and fourth rak’ahs of a fard prayer.' +
            (fard ? ' When following an imam, you do not recite.' : ''),
      };
    case 'qunut':
      return {
        title: 'Qunut takbir and supplications',
        text:
          pick(
            g,
            'After al-Fatiha and the surah, before bowing, say “Allahu akbar” raising your hands to ear level, then fold them again below the navel.',
            'After al-Fatiha and the surah, before bowing, say “Allahu akbar” raising your hands to shoulder level, then place them on your chest again.',
          ) +
          ' Recite the qunut supplications quietly. If you do not know them yet, you may say “Rabbana atina…” or “Allahummaghfir li” three times.',
      };
    case 'ruku':
      return {
        title: 'Ruku’ (bowing)',
        text: pick(
          g,
          'Say “Allahu akbar” and bow: back and head level, legs straight, hands grasping the knees with fingers spread. Look at your feet and say “Subhana Rabbiyal-‘azim” at least three times.',
          'Say “Allahu akbar” and bow just enough for your hands to reach your knees: knees slightly bent, hands resting on the knees with fingers together, arms close to your sides. Say “Subhana Rabbiyal-‘azim” at least three times.',
        ),
      };
    case 'qawma':
      return {
        title: 'Rising from ruku’',
        text: 'Rise saying “Sami‘allahu liman hamidah”; once fully upright say “Rabbana lakal-hamd”. Let your hands hang at your sides and stand still for a moment.',
      };
    case 'sajda':
      return {
        title: 'Two prostrations',
        text:
          pick(
            g,
            'Say “Allahu akbar” and go down: first the knees, then the hands, then the nose and forehead. Hands at ear level, elbows raised and away from your sides, belly away from your thighs, toes bent towards the qibla.',
            'Say “Allahu akbar” and go down: knees, hands, nose and forehead on the ground. Arms close to your sides and near the ground, belly resting on your thighs, feet laid out to your right side.',
          ) +
          ' Say “Subhana Rabbiyal-a‘la” at least three times. Sit up briefly with “Allahu akbar” (jalsa), then make the second prostration the same way.' +
          (c.afterSajda === 'stand'
            ? ' After the second prostration, stand up with “Allahu akbar” for the next rak’ah.'
            : c.afterSajda === 'firstSitting'
            ? ' After the second prostration, say “Allahu akbar” and sit for the first sitting.'
            : ' After the second prostration, say “Allahu akbar” and sit for the final sitting.'),
      };
    case 'firstSitting':
      return {
        title: 'First sitting',
        text:
          pick(
            g,
            'Sit on your left foot with the right foot upright; hands on your thighs.',
            'Sit on the ground on your left hip with both feet out to your right; hands on your thighs.',
          ) +
          (c.part.kind === 'sunnahGhayr'
            ? ' After the Tashahhud, also recite the Salawat (non-emphasised sunnah).'
            : ' Recite only the Tashahhud; continuing into the Salawat by mistake requires the prostration of forgetfulness.') +
          ' Then stand up with “Allahu akbar” for the third rak’ah.',
      };
    case 'finalSitting':
      return {
        title: 'Final sitting',
        text:
          pick(
            g,
            'Sit on your left foot with the right foot upright; hands on your thighs.',
            'Sit on the ground on your left hip with both feet out to your right; hands on your thighs.',
          ) +
          ' Recite the Tashahhud, the Salawat and the Rabbana supplications in order. Sitting for as long as the Tashahhud takes is obligatory.',
      };
    case 'salam':
      return {
        title: 'Salam',
        text: 'Turn your head to the right and say “As-salamu ‘alaykum wa rahmatullah”, then to the left and say it again. This part of the prayer is now complete.',
      };
  }
}

const EN: PrayerText = {
  prayers: {
    fajr: {
      name: 'Fajr Prayer',
      short: 'Fajr',
      time: 'From true dawn until sunrise',
      about:
        '4 rak’ahs in total: first 2 rak’ahs sunnah, then 2 rak’ahs fard. The sunnah of Fajr is the most emphasised of all sunnah prayers.',
      notes: [
        {
          tone: 'info',
          title: 'Reciting aloud',
          text: 'In congregation the imam recites al-Fatiha and the surah aloud in both rak’ahs of the fard. A man praying alone may recite aloud or quietly; women always recite quietly.',
        },
        {
          tone: 'warning',
          title: 'At sunrise',
          text: 'The prayer is invalidated if the sun starts to rise during it, and no prayer is performed for about 45 minutes after sunrise. A missed Fajr is made up after that time.',
        },
        {
          tone: 'shafii',
          title: 'In the Shafi’i school',
          text: 'In the second rak’ah of the fard, after rising from ruku’, the qunut is recited with hands raised before going down to sajdah.',
          recitations: ['shafiiKunut'],
        },
      ],
    },
    dhuhr: {
      name: 'Dhuhr Prayer',
      short: 'Dhuhr',
      time: 'From just after midday until the start of Asr',
      about:
        '10 rak’ahs in total: 4 rak’ahs first sunnah, 4 rak’ahs fard and 2 rak’ahs last sunnah. On Friday, the Friday prayer is performed instead of Dhuhr.',
      notes: [
        {
          tone: 'info',
          title: 'Reciting quietly',
          text: 'In Dhuhr everyone, including the imam, recites quietly.',
        },
        {
          tone: 'info',
          title: 'First sunnah',
          text: 'The first sunnah is emphasised, so it is prayed like the fard: only the Tashahhud in the first sitting, and the third rak’ah begins with the Basmala and al-Fatiha. Unlike the fard, a surah is also recited in the third and fourth rak’ahs.',
        },
        {
          tone: 'shafii',
          title: 'In the Shafi’i school',
          text: 'Dhuhr has 2 emphasised sunnah rak’ahs before and 2 after the fard, to which 2 more may be added on each side. Sunnah prayers are usually prayed in pairs, with a salam after every two rak’ahs.',
        },
      ],
    },
    asr: {
      name: 'Asr Prayer',
      short: 'Asr',
      time: 'From the end of Dhuhr until sunset',
      about:
        '8 rak’ahs in total: first 4 rak’ahs sunnah (non-emphasised), then 4 rak’ahs fard.',
      notes: [
        {
          tone: 'info',
          title: 'Praying the sunnah',
          text: 'Because the sunnah of Asr is non-emphasised, the Salawat is also recited after the Tashahhud in the first sitting, and the third rak’ah begins with Subhanaka.',
        },
        {
          tone: 'info',
          title: 'Reciting quietly',
          text: 'Asr is recited quietly.',
        },
        {
          tone: 'warning',
          title: 'When the sun turns yellow',
          text: 'Delaying Asr until the sun turns yellow is disliked. That day’s Asr may still be prayed until sunset, but no other prayer is performed at that time.',
        },
        {
          tone: 'shafii',
          title: 'In the Shafi’i school',
          text: 'Asr time begins when an object’s shadow equals its own length. There are 4 or 2 non-emphasised sunnah rak’ahs before the fard.',
        },
      ],
    },
    maghrib: {
      name: 'Maghrib Prayer',
      short: 'Maghrib',
      time: 'From sunset until the start of Isha',
      about:
        '5 rak’ahs in total: first 3 rak’ahs fard, then 2 rak’ahs sunnah. Its time is short, so it should not be delayed.',
      notes: [
        {
          tone: 'info',
          title: 'Reciting aloud',
          text: 'In congregation the imam recites aloud in the first two rak’ahs of the fard and quietly in the third.',
        },
        {
          tone: 'info',
          title: 'A three-rak’ah fard',
          text: 'After the second rak’ah, recite only the Tashahhud in the first sitting and stand up. In the third rak’ah recite only al-Fatiha, then after the prostrations sit for the final sitting.',
        },
        {
          tone: 'shafii',
          title: 'In the Shafi’i school',
          text: 'Maghrib has 2 emphasised sunnah rak’ahs after the fard; praying 2 rak’ahs before it is also recommended.',
        },
      ],
    },
    isha: {
      name: 'Isha Prayer',
      short: 'Isha',
      time: 'From the end of Maghrib until true dawn',
      about:
        '13 rak’ahs in total: 4 rak’ahs first sunnah (non-emphasised), 4 rak’ahs fard, 2 rak’ahs last sunnah and 3 rak’ahs witr.',
      notes: [
        {
          tone: 'info',
          title: 'Reciting aloud',
          text: 'In congregation the imam recites aloud in the first two rak’ahs of the fard and quietly in the last two.',
        },
        {
          tone: 'info',
          title: 'The witr prayer',
          text: 'In the Hanafi school witr is wajib and is prayed after the fard of Isha. Someone sure of waking up may delay it until before dawn. It is prayed in congregation in Ramadan and alone in other months.',
        },
        {
          tone: 'info',
          title: 'Qunut supplications',
          text: 'Until you learn the qunut, you may recite “Rabbana atina…” or say “Allahummaghfir li” three times instead.',
          recitations: ['kunut1', 'kunut2', 'rabbenaAtina'],
        },
        {
          tone: 'shafii',
          title: 'In the Shafi’i school',
          text: 'Witr is sunnah, from 1 up to 11 rak’ahs, usually prayed in pairs followed by a single rak’ah. The qunut is recited after ruku’ in the last rak’ah during the second half of Ramadan.',
          recitations: ['shafiiKunut'],
        },
      ],
    },
  },
  partName: part =>
    ({
      sunnah: 'Sunnah',
      firstSunnah: 'First sunnah',
      fard: 'Fard',
      lastSunnah: 'Last sunnah',
      witr: 'Witr',
    }[part.id]),
  kindName: kind =>
    ({
      sunnahMuakkad: 'Emphasised sunnah',
      sunnahGhayr: 'Non-emphasised sunnah',
      fard: 'Obligatory (fard)',
      witr: 'Wajib',
    }[kind]),
  kindShort: kind =>
    ({ sunnahMuakkad: 'S', sunnahGhayr: 'S', fard: 'F', witr: 'W' }[kind]),
  intention: (prayer, part) => {
    const count = ['', '', 'two', 'three', 'four'][part.rakats];
    if (part.id === 'witr') {
      return 'I intend, for the sake of Allah, to pray the three rak’ahs of witr.';
    }
    const which =
      part.id === 'firstSunnah'
        ? 'first sunnah'
        : part.id === 'lastSunnah'
        ? 'last sunnah'
        : part.id === 'fard'
        ? 'fard'
        : 'sunnah';
    return `I intend, for the sake of Allah, to pray the ${count} rak’ahs ${which} of today’s ${EN_NAME[prayer]} prayer.`;
  },
  rakatTitle: n => `Rak’ah ${n}`,
  surahHint:
    'The surahs after al-Fatiha are examples; you may recite any others you know. In the second rak’ah it is better to recite a surah that comes after the one recited in the first rak’ah in the order of the Qur’an.',
  stepText: (key, context) => enStep(key, context),
};

const TEXTS: Record<Language, PrayerText> = { tr: TR, en: EN };

export const getPrayerText = (language: Language): PrayerText =>
  TEXTS[language];
