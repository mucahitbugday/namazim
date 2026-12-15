import { Language } from '../i18n';
import { Gender, PostureId } from './postureShapes';

/** Bir namaz hareketinin seçili dildeki anlatımı (Hanefî mezhebine göre) */
export interface PostureText {
  /** Kısa adı: "Rükû" */
  name: string;
  /** Uzun başlığı: "Rükû (eğilme)" */
  title: string;
  /** Hareketin ne olduğu, tek cümle */
  summary: string;
  /** Erkek ve kadın için ayrıntılar: eller, ayaklar, bakış, okunanlar */
  details: Record<Gender, string[]>;
  /** Şafiî mezhebindeki farklar */
  shafii?: string;
}

const TR: Record<PostureId, PostureText> = {
  takbir: {
    name: 'Tekbir',
    title: 'İftitah tekbiri',
    summary:
      'Niyetten sonra eller kaldırılarak “Allâhü ekber” denir ve namaza başlanır. Bu andan itibaren konuşmak, yemek, içmek ve kıbleden dönmek yasaktır.',
    details: {
      male: [
        'Eller kulak hizasına kaldırılır; başparmaklar kulak yumuşaklarına değer.',
        'Avuç içleri kıbleye bakar; parmaklar ne çok açılır ne de birbirine yapıştırılır, doğal hâlde durur.',
        'Ayakların uçları kıbleye dönüktür; iki ayak arasında dört parmak kadar açıklık bırakılır.',
        'Gözler secde edilecek yere bakar.',
        '“Allâhü ekber” denildikten sonra eller indirilip göbeğin altında bağlanır.',
      ],
      female: [
        'Eller omuz hizasına kaldırılır; parmak uçları omuz başlarına gelir.',
        'Avuç içleri kıbleye bakar; kollar ve eller örtünün altında, açılmadan kaldırılır.',
        'Ayaklar birbirine yakın durur ve uçları kıbleye dönüktür.',
        'Gözler secde edilecek yere bakar.',
        '“Allâhü ekber” denildikten sonra eller göğüs üzerine konur.',
      ],
    },
    shafii:
      'Şafiî mezhebinde kadın da erkek de ellerini omuz hizasına kaldırır. Eller ayrıca rükûya eğilirken ve rükûdan doğrulurken de kaldırılır.',
  },
  qiyam: {
    name: 'Kıyam',
    title: 'Kıyam (ayakta duruş)',
    summary:
      'Namazın ayakta durularak Sübhâneke, Fâtiha ve sure okunan bölümüdür. Gücü yeten için ayakta durmak farzdır.',
    details: {
      male: [
        'Sağ el sol elin üzerine konur; sağ elin başparmağı ve serçe parmağı sol bileği halka gibi kavrar.',
        'Eller göbeğin hemen altında bağlanır.',
        'Ayaklar arasında dört parmak kadar açıklık olur; ayak uçları kıbleye bakar, ağırlık iki ayağa eşit verilir.',
        'Gözler secde edilecek yerden ayrılmaz; baş öne eğilmez, sağa sola bakılmaz.',
        'Kıraat, en az kendi kulağının duyacağı kadar sesle yapılır; dudaklar kıpırdamadan içinden okumak yetmez.',
      ],
      female: [
        'Eller göğüs üzerine konur; sağ elin içi sol elin sırtına gelir, bilek kavranmaz.',
        'Ayaklar birbirine yakın, uçları kıbleye dönük durur.',
        'Gözler secde edilecek yere bakar.',
        'Kıraat, kendi kulağının duyacağı kadar sessizce yapılır.',
      ],
    },
    shafii:
      'Şafiî mezhebinde eller göğsün altında, göbeğin üstünde bağlanır; bu konuda kadın ile erkek arasında fark yoktur. Fâtiha her rekâtta farzdır ve besmele Fâtiha’nın ilk âyetidir.',
  },
  ruku: {
    name: 'Rükû',
    title: 'Rükû (eğilme)',
    summary:
      'Kıraat bitince “Allâhü ekber” denilerek öne eğilinir. Rükû namazın farzlarındandır.',
    details: {
      male: [
        'Sırt ile baş aynı hizada, dümdüz olacak kadar eğilinir; baş ne yukarı kaldırılır ne de aşağı sarkıtılır.',
        'Bacaklar dik tutulur, dizler bükülmez.',
        'Parmaklar açık olarak eller dizlerin üzerine konur ve dizler kavranır.',
        'Kollar dik durur, dirsekler yanlardan biraz açıktır.',
        'Gözler ayakların üzerine bakar.',
        'En az üç kere “Sübhâne rabbiye’l-azîm” denir.',
      ],
      female: [
        'Erkekler kadar eğilmez; elleri dizlerine yetişecek kadar eğilir.',
        'Dizler hafifçe bükülür.',
        'Parmaklar bitişik olarak eller dizlerin üzerine konur; dizler kavranmaz.',
        'Kollar yanlara bitişik tutulur.',
        'Gözler ayakların üzerine bakar.',
        'En az üç kere “Sübhâne rabbiye’l-azîm” denir.',
      ],
    },
    shafii:
      'Şafiî mezhebinde rükûda bir an hareketsiz durmak (tuma’nîne) farzdır. Rükûya eğilirken eller omuz hizasına kaldırılır.',
  },
  qawma: {
    name: 'Kavme',
    title: 'Kavme (rükûdan doğrulma)',
    summary:
      'Rükûdan “Semi’allâhü limen hamideh” diyerek doğrulup kısa bir süre ayakta durmaktır.',
    details: {
      male: [
        'Doğrulurken “Semi’allâhü limen hamideh”, tam dik hâle gelince “Rabbenâ leke’l-hamd” denir.',
        'Eller bağlanmaz; iki yana salıverilir.',
        'Vücut tamamen dikleşir ve en az bir “Sübhânallah” diyecek kadar durulur (ta’dîl-i erkân).',
        'Gözler secde yerine bakar; ardından “Allâhü ekber” denilerek secdeye gidilir.',
      ],
      female: [
        'Doğrulurken “Semi’allâhü limen hamideh”, tam dik hâle gelince “Rabbenâ leke’l-hamd” denir.',
        'Eller yanlara bırakılır, kollar vücuda yakın tutulur.',
        'Bir “Sübhânallah” diyecek kadar dik durulur.',
        'Gözler secde yerine bakar; ardından “Allâhü ekber” denilerek secdeye gidilir.',
      ],
    },
    shafii:
      'Şafiî mezhebinde kavmede tam doğrulup bir an durmak farzdır. Sabah namazının farzının ikinci rekâtında kavmede Kunut duası okunur.',
  },
  sajda: {
    name: 'Secde',
    title: 'Secde',
    summary:
      'Alın ve burun yere konarak yapılan secde, Allah’a en yakın olunan andır. Her rekâtta iki secde yapılır ve ikisi de farzdır.',
    details: {
      male: [
        '“Allâhü ekber” denilerek önce dizler, sonra eller, sonra burun ve alın yere konur.',
        'Eller baş hizasında, kulakların iki yanında yere konur; parmaklar bitişik ve uçları kıbleye dönüktür.',
        'Dirsekler yerden kaldırılır, kollar yanlardan uzak tutulur; karın uyluklara değmez.',
        'Ayak parmakları bükülerek uçları kıbleye çevrilir; ayaklar yerden kaldırılmaz.',
        'Gözler burnun ucuna bakar. En az üç kere “Sübhâne rabbiye’l-a’lâ” denir.',
        '“Allâhü ekber” denilerek oturulur (celse), bir “Sübhânallah” süresi kadar durulur ve ikinci secdeye gidilir.',
      ],
      female: [
        '“Allâhü ekber” denilerek dizler, eller, burun ve alın yere konur.',
        'Toplu durulur: kollar yanlara bitişik, dirsekler ve önkollar yere yakın tutulur.',
        'Karın uyluklara yaslanır.',
        'Ayaklar dikilmez; sağ taraftan dışarı çıkarılarak yere yatırılır.',
        'Gözler burnun ucuna bakar. En az üç kere “Sübhâne rabbiye’l-a’lâ” denir.',
        'İki secde arasında yere oturulur (celse), sonra ikinci secdeye gidilir.',
      ],
    },
    shafii:
      'Şafiî mezhebinde alının yere değmesi farz, burnun konması sünnettir. İki el, iki diz ve ayak parmaklarının da yere değmesi farzdır; secdede bir an hareketsiz durmak (tuma’nîne) gerekir.',
  },
  qada: {
    name: 'Oturuş',
    title: 'Oturuş (ka’de)',
    summary:
      'İkinci rekâttan sonra ve namazın sonunda oturulur. Son oturuş farz, ilk oturuş vâciptir. İki secde arasındaki kısa oturuş (celse) da aynı şekilde yapılır.',
    details: {
      male: [
        'Sol ayak yere yatırılıp üzerine oturulur.',
        'Sağ ayak dikilir; parmakları bükülerek uçları kıbleye çevrilir.',
        'Eller uylukların üzerine konur; parmak uçları diz kapaklarının hizasına gelir, parmaklar doğal hâlde durur.',
        'Gözler kucağa bakar.',
        'İlk oturuşta yalnız Ettehiyyâtü; son oturuşta Ettehiyyâtü, Salli-Bârik ve Rabbenâ duaları okunur.',
        'Ettehiyyâtü’de “Eşhedü en lâ ilâhe” denirken sağ elin şehadet parmağı kaldırılabilir, “illallah” denince indirilir.',
      ],
      female: [
        'Yere, sol kalça üzerine oturulur; iki ayak sağ taraftan dışarı çıkarılır (teverrük).',
        'Eller uylukların üzerine konur; parmaklar bitişiktir ve uçları dizlere doğrudur.',
        'Gözler kucağa bakar.',
        'İlk oturuşta yalnız Ettehiyyâtü; son oturuşta Ettehiyyâtü, Salli-Bârik ve Rabbenâ duaları okunur.',
      ],
    },
    shafii:
      'Şafiî mezhebinde ilk oturuşta sol ayak üzerine oturulur; son oturuşta ise sol kalça üzerine yere oturulur ve sol ayak sağ bacağın altından çıkarılır (teverrük). Son oturuşta Ettehiyyâtü ve salavat okumak farzdır.',
  },
  salam: {
    name: 'Selam',
    title: 'Selam',
    summary:
      'Son oturuşta dualar okunduktan sonra önce sağa, sonra sola selam verilerek namazdan çıkılır.',
    details: {
      male: [
        'Baş sağa çevrilir ve “Esselâmü aleyküm ve rahmetullâh” denir; gözler sağ omuza bakar.',
        'Sonra baş sola çevrilir ve aynı söz tekrarlanır; gözler sol omuza bakar.',
        'Selam verirken o taraftaki meleklere ve cemaate selam vermeye niyet edilir.',
        'Selamdan sonra tesbihat yapılabilir ve dua edilir.',
      ],
      female: [
        'Baş sağa çevrilir ve “Esselâmü aleyküm ve rahmetullâh” denir; gözler sağ omuza bakar.',
        'Sonra baş sola çevrilir ve aynı söz tekrarlanır; gözler sol omuza bakar.',
        'Selam verirken o taraftaki meleklere ve cemaate selam vermeye niyet edilir.',
        'Selamdan sonra tesbihat yapılabilir ve dua edilir.',
      ],
    },
    shafii:
      'Şafiî mezhebinde birinci selam farz, ikinci selam sünnettir. Hanefîlerde ise “selam” sözüyle namazdan çıkmak vâciptir.',
  },
};

const EN: Record<PostureId, PostureText> = {
  takbir: {
    name: 'Takbir',
    title: 'Opening takbir',
    summary:
      'After the intention, raise your hands and say “Allahu akbar” to begin the prayer. From this moment, talking, eating, drinking and turning away from the qibla are not allowed.',
    details: {
      male: [
        'Raise your hands to ear level so that your thumbs touch your earlobes.',
        'Your palms face the qibla; the fingers are neither spread wide nor pressed together.',
        'Your toes point towards the qibla, with about four fingers’ width between your feet.',
        'Your eyes look at the place of prostration.',
        'After saying “Allahu akbar”, lower your hands and fold them below the navel.',
      ],
      female: [
        'Raise your hands to shoulder level so that your fingertips reach your shoulders.',
        'Your palms face the qibla; keep your arms and hands covered while raising them.',
        'Your feet are close together, with the toes pointing towards the qibla.',
        'Your eyes look at the place of prostration.',
        'After saying “Allahu akbar”, place your hands on your chest.',
      ],
    },
    shafii:
      'In the Shafi’i school both men and women raise their hands to shoulder level, and the hands are also raised when bowing for ruku’ and when rising from it.',
  },
  qiyam: {
    name: 'Qiyam',
    title: 'Qiyam (standing)',
    summary:
      'The standing part of the prayer, in which Subhanaka, al-Fatiha and a surah are recited. Standing is obligatory for anyone able to stand.',
    details: {
      male: [
        'Place your right hand over your left; the right thumb and little finger grasp the left wrist like a ring.',
        'Fold your hands just below the navel.',
        'Keep about four fingers’ width between your feet, toes towards the qibla, weight on both feet.',
        'Keep your eyes on the place of prostration; do not lower your head or look around.',
        'Recite at least loudly enough to hear yourself; reciting only in your mind is not enough.',
      ],
      female: [
        'Place your hands on your chest, the right palm over the back of the left hand, without grasping the wrist.',
        'Keep your feet close together, toes towards the qibla.',
        'Your eyes look at the place of prostration.',
        'Recite quietly, loudly enough to hear yourself.',
      ],
    },
    shafii:
      'In the Shafi’i school the hands are folded below the chest and above the navel, the same for men and women. Al-Fatiha is obligatory in every rak’ah and the basmala is its first verse.',
  },
  ruku: {
    name: 'Ruku’',
    title: 'Ruku’ (bowing)',
    summary:
      'When the recitation ends, say “Allahu akbar” and bow. Ruku’ is one of the obligatory acts of the prayer.',
    details: {
      male: [
        'Bow until your back and head form one straight, level line; do not raise or drop your head.',
        'Keep your legs straight, without bending the knees.',
        'Place your hands on your knees with the fingers spread and grasp them.',
        'Your arms are straight and the elbows slightly away from your sides.',
        'Your eyes look at your feet.',
        'Say “Subhana Rabbiyal-‘azim” at least three times.',
      ],
      female: [
        'Bow less than men, just enough for your hands to reach your knees.',
        'Bend your knees slightly.',
        'Place your hands on your knees with the fingers together, without grasping them.',
        'Keep your arms close to your sides.',
        'Your eyes look at your feet.',
        'Say “Subhana Rabbiyal-‘azim” at least three times.',
      ],
    },
    shafii:
      'In the Shafi’i school remaining still for a moment in ruku’ (tuma’ninah) is obligatory, and the hands are raised to shoulder level when bowing.',
  },
  qawma: {
    name: 'Qawma',
    title: 'Qawma (rising from ruku’)',
    summary:
      'Rising from ruku’ while saying “Sami‘allahu liman hamidah” and standing still for a moment.',
    details: {
      male: [
        'Say “Sami‘allahu liman hamidah” while rising and “Rabbana lakal-hamd” once fully upright.',
        'Do not fold your hands; let them hang at your sides.',
        'Stand fully upright for at least the time it takes to say “Subhanallah”.',
        'Your eyes look at the place of prostration; then say “Allahu akbar” and go down to sajdah.',
      ],
      female: [
        'Say “Sami‘allahu liman hamidah” while rising and “Rabbana lakal-hamd” once fully upright.',
        'Let your hands hang at your sides, arms close to your body.',
        'Stand upright for at least the time it takes to say “Subhanallah”.',
        'Your eyes look at the place of prostration; then say “Allahu akbar” and go down to sajdah.',
      ],
    },
    shafii:
      'In the Shafi’i school standing fully upright for a moment is obligatory. In the second rak’ah of the Fajr fard, the qunut is recited at this point.',
  },
  sajda: {
    name: 'Sajdah',
    title: 'Sajdah (prostration)',
    summary:
      'Placing the forehead and nose on the ground: the moment a servant is closest to Allah. Each rak’ah has two prostrations, and both are obligatory.',
    details: {
      male: [
        'Say “Allahu akbar” and place first your knees, then your hands, then your nose and forehead on the ground.',
        'Your hands rest on the ground beside your head at ear level, fingers together and pointing towards the qibla.',
        'Keep your elbows off the ground and away from your sides; your belly does not touch your thighs.',
        'Bend your toes so that they point towards the qibla; do not lift your feet.',
        'Your eyes look at the tip of your nose. Say “Subhana Rabbiyal-a‘la” at least three times.',
        'Say “Allahu akbar” and sit up (jalsa) for a moment, then make the second prostration.',
      ],
      female: [
        'Say “Allahu akbar” and place your knees, hands, nose and forehead on the ground.',
        'Keep compact: arms close to your sides, elbows and forearms near the ground.',
        'Your belly rests on your thighs.',
        'Do not stand your feet up; lay them on the ground, coming out to your right side.',
        'Your eyes look at the tip of your nose. Say “Subhana Rabbiyal-a‘la” at least three times.',
        'Sit for a moment between the two prostrations (jalsa), then make the second prostration.',
      ],
    },
    shafii:
      'In the Shafi’i school the forehead touching the ground is obligatory and placing the nose is sunnah; the hands, knees and toes must also touch the ground, and one remains still for a moment.',
  },
  qada: {
    name: 'Sitting',
    title: 'Sitting (qa‘dah)',
    summary:
      'You sit after the second rak’ah and at the end of the prayer. The final sitting is obligatory and the first one is wajib. The short sitting between the two prostrations (jalsa) is done the same way.',
    details: {
      male: [
        'Lay your left foot on the ground and sit on it.',
        'Keep your right foot upright, with the toes bent towards the qibla.',
        'Place your hands on your thighs, fingertips level with your knees, fingers relaxed.',
        'Your eyes look at your lap.',
        'In the first sitting recite only the Tashahhud; in the final sitting recite the Tashahhud, the Salawat and the Rabbana supplications.',
        'In the Tashahhud you may raise the right index finger at “ash-hadu an la ilaha” and lower it at “illallah”.',
      ],
      female: [
        'Sit on the ground on your left hip, with both feet coming out to your right side (tawarruk).',
        'Place your hands on your thighs with the fingers together, pointing towards your knees.',
        'Your eyes look at your lap.',
        'In the first sitting recite only the Tashahhud; in the final sitting recite the Tashahhud, the Salawat and the Rabbana supplications.',
      ],
    },
    shafii:
      'In the Shafi’i school you sit on your left foot in the first sitting; in the final sitting you sit on your left hip with the left foot under the right leg (tawarruk). Reciting the Tashahhud and the Salawat in the final sitting is obligatory.',
  },
  salam: {
    name: 'Salam',
    title: 'Salam (closing greeting)',
    summary:
      'After the supplications of the final sitting, you leave the prayer by giving salam first to the right, then to the left.',
    details: {
      male: [
        'Turn your head to the right and say “As-salamu ‘alaykum wa rahmatullah”, looking at your right shoulder.',
        'Then turn to the left and say the same, looking at your left shoulder.',
        'Intend to greet the angels and the people on that side.',
        'After the salam you may do the tasbihat and make supplication.',
      ],
      female: [
        'Turn your head to the right and say “As-salamu ‘alaykum wa rahmatullah”, looking at your right shoulder.',
        'Then turn to the left and say the same, looking at your left shoulder.',
        'Intend to greet the angels and the people on that side.',
        'After the salam you may do the tasbihat and make supplication.',
      ],
    },
    shafii:
      'In the Shafi’i school the first salam is obligatory and the second is sunnah; in the Hanafi school ending the prayer with the word “salam” is wajib.',
  },
};

export const POSTURE_TEXT: Record<Language, Record<PostureId, PostureText>> = {
  tr: TR,
  en: EN,
};
