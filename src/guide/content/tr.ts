import { GuideContent } from '../types';

/** Namaz rehberinin Türkçe içeriği (Hanefî mezhebi esas, Şafiî farkları notlarda) */
export const TR_GUIDE: GuideContent = {
  categories: {
    purification: {
      title: 'Temizlik',
      hint: 'Abdest, gusül, teyemmüm',
    },
    knowledge: {
      title: 'Namaz Bilgileri',
      hint: 'Farzlar, vacipler, sünnetler, vakitler',
    },
    howTo: {
      title: 'Namazın Kılınışı',
      hint: 'Adım adım namaz kılmayı öğrenin',
    },
    special: {
      title: 'Özel Namazlar',
      hint: 'Cuma, bayram, cenaze, kaza, teravih',
    },
    surahs: {
      title: 'Namaz Sureleri',
      hint: 'Namazda okunan sureler ve ayetler',
    },
    duas: {
      title: 'Namaz Duaları',
      hint: 'Namazda ve abdestte okunan dualar',
    },
  },

  topics: [
    // ------------------------------------------------------------------
    // TEMİZLİK
    // ------------------------------------------------------------------
    {
      id: 'wudu',
      category: 'purification',
      title: 'Abdest',
      summary:
        'Abdestin farzları, sünnetleri, adım adım alınışı ve abdesti bozan durumlar.',
      blocks: [
        {
          type: 'text',
          text: "Abdest; namaz kılmak, Kâbe'yi tavaf etmek ve Mushaf'a dokunmak için gereken temizliktir. Abdestsiz kılınan namaz geçerli olmaz.",
        },
        {
          type: 'list',
          title: 'Abdestin farzları',
          ordered: true,
          items: [
            'Yüzü bir kere yıkamak: alında saçların bittiği yerden çene altına, bir kulak yumuşağından diğerine kadar.',
            'İki kolu dirseklerle birlikte bir kere yıkamak.',
            'Başın dörtte birini ıslak elle meshetmek.',
            'İki ayağı topuklarla (yandaki aşık kemikleriyle) birlikte bir kere yıkamak.',
          ],
        },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: 'Abdestin farzları altıdır: niyet (yüzü yıkamaya başlarken kalpten), yüzü yıkamak, kolları dirseklerle birlikte yıkamak, başın bir kısmını meshetmek, ayakları topuklarla birlikte yıkamak ve bu sıraya uymak (tertip). Başın çok küçük bir kısmını, hatta birkaç saç telini meshetmek bile farzı yerine getirir.',
        },
        {
          type: 'list',
          title: 'Abdestin sünnetleri',
          items: [
            'Abdest almaya niyet etmek.',
            'Besmele ile başlamak.',
            'Önce elleri bileklere kadar yıkamak.',
            'Misvak kullanmak ya da dişleri fırçalamak veya parmakla ovmak.',
            'Ağza üç kere su verip çalkalamak (mazmaza).',
            'Burna üç kere su çekip temizlemek (istinşak).',
            'Sakalı ve el-ayak parmaklarının arasını hilallemek.',
            'Yıkanan organları üçer kere yıkamak ve ovmak.',
            'Başın tamamını bir kere meshetmek.',
            'Kulakları meshetmek.',
            'Organları sırasıyla ve ara vermeden yıkamak.',
            'Sağ organlardan başlamak.',
          ],
        },
        {
          type: 'steps',
          title: 'Abdestin alınışı',
          items: [
            {
              title: 'Niyet ve besmele',
              text: 'Kalben “Niyet ettim Allah rızası için abdest almaya” diye niyet edilir ve besmele çekilir.',
              recitations: ['wuduBesmele'],
            },
            {
              title: 'Elleri yıkamak',
              text: 'Eller bileklere kadar üç kere yıkanır, parmak araları hilallenir. Yüzük varsa oynatılarak altının ıslanması sağlanır.',
            },
            {
              title: 'Ağza su vermek',
              text: 'Sağ elle ağza üç kere su verilir ve her seferinde iyice çalkalanır.',
            },
            {
              title: 'Burna su çekmek',
              text: 'Sağ elle burna üç kere su çekilir, sol elle sümkürülerek temizlenir.',
            },
            {
              title: 'Yüzü yıkamak',
              text: 'Yüz, alındaki saç bitiminden çene altına ve iki kulak yumuşağı arasına kadar üç kere yıkanır. Sakal varsa parmaklarla hilallenir.',
            },
            {
              title: 'Kolları yıkamak',
              text: 'Önce sağ, sonra sol kol dirseklerle birlikte üç kere yıkanır.',
            },
            {
              title: 'Başı meshetmek',
              text: 'Eller ıslatılarak başın en az dörtte biri meshedilir. Sünnet olan, başın tamamını meshetmektir.',
            },
            {
              title: 'Kulakları ve enseyi meshetmek',
              text: 'Şehadet parmaklarıyla kulakların içi, başparmaklarla arkası meshedilir. Ardından ellerin dış yüzüyle ense meshedilir; ense meshi müstehap kabul edilir.',
            },
            {
              title: 'Ayakları yıkamak',
              text: 'Önce sağ, sonra sol ayak topuklarla birlikte üç kere yıkanır. Sol elin serçe parmağıyla ayak parmaklarının arası hilallenir.',
            },
            {
              title: 'Abdestten sonra dua',
              text: 'Abdest bitince kıbleye dönülerek kelime-i şehadet ve tövbe duası okunur.',
              recitations: ['wuduShahada', 'wuduTevvabin'],
            },
          ],
        },
        { type: 'recitation', id: 'wuduShahada' },
        { type: 'recitation', id: 'wuduTevvabin' },
        {
          type: 'list',
          title: 'Abdesti bozan şeyler',
          items: [
            'Ön ve arka yoldan idrar, dışkı, yel gibi herhangi bir şeyin çıkması.',
            'Vücudun herhangi bir yerinden kan, irin gibi bir akıntının çıkıp yayılması (akması).',
            'Ağız dolusu kusmak.',
            'Tükürükle karışık kanın tükürükten fazla veya ona eşit olması.',
            'Bayılmak, sarhoş olmak, aklını kaybetmek.',
            'Bir yere dayanarak, o dayanak çekilince düşecek şekilde ya da yatarak uyumak.',
            'Rükû ve secdeli bir namazda yanındakilerin duyacağı kadar sesli gülmek (bu, namazı da bozar).',
          ],
        },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: 'Vücuttan kan veya irin akması, kusmak ve namazda gülmek abdesti bozmaz. Buna karşılık aralarında evlenme yasağı bulunmayan bir kadınla erkeğin tenlerinin örtüsüz olarak birbirine değmesi ve insanın kendisinin ya da başkasının ön veya arka avret yerine avuç içiyle dokunması abdesti bozar. Oturağı yere iyice yerleşmiş olarak oturan kişinin uyuması abdesti bozmaz.',
        },
        {
          type: 'list',
          title: 'Mest üzerine mesh',
          items: [
            'Abdestli iken giyilmiş, ayağı topuklarla birlikte örten ve üzerinde yürünebilecek sağlamlıkta olan mestlerin üzerine, abdest alırken ayakları yıkamak yerine mesh yapılabilir.',
            'Mesh, ıslak elin parmaklarını ayak parmaklarının ucundan bacağa doğru çekmekle yapılır. Her ayakta en az el parmaklarının üçü kadar bir yeri meshetmek farzdır.',
            'Süre, mestler giyildikten sonra abdestin ilk bozulduğu andan başlar: mukim için bir gün bir gece (24 saat), yolcu için üç gün üç gece (72 saat).',
            'Süre dolarsa ya da mestler çıkarılırsa mesh bozulur; abdesti olan kişinin yalnızca ayaklarını yıkaması yeterlidir.',
          ],
        },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: 'Mestin üst yüzünden herhangi bir miktarı meshetmek yeterlidir.',
        },
      ],
    },
    {
      id: 'ghusl',
      category: 'purification',
      title: 'Gusül',
      summary:
        'Gusül abdestini gerektiren durumlar, guslün farzları ve sünnete uygun alınışı.',
      blocks: [
        {
          type: 'text',
          text: "Gusül, bütün vücudu yıkayarak yapılan temizliktir. Cünüp olan ya da adet (hayız) veya lohusalık (nifas) hâli sona eren kişi, namaz kılabilmek, Mushaf'a dokunabilmek ve camide bulunabilmek için gusletmelidir.",
        },
        {
          type: 'list',
          title: 'Guslü gerektiren durumlar',
          items: [
            'Cinsel ilişki (boşalma olsun olmasın).',
            'Uykuda veya uyanıkken şehvetle meninin gelmesi.',
            'Kadınlarda adet (hayız) hâlinin sona ermesi.',
            'Kadınlarda lohusalık (nifas) hâlinin sona ermesi.',
          ],
        },
        {
          type: 'list',
          title: 'Guslün farzları',
          ordered: true,
          items: [
            'Ağza su vererek ağzın her yerini yıkamak.',
            'Burna su çekerek burnun içini yıkamak.',
            'Bütün vücudu kuru yer kalmayacak şekilde yıkamak.',
          ],
        },
        {
          type: 'text',
          text: "Suyun ulaşabildiği her yer yıkanmalıdır: göbek çukuru, kulak delikleri, kaş, bıyık ve sakal altındaki deri gibi. Suyun geçmesine engel olan oje, boya, hamur gibi şeyler önceden giderilir. Diyanet'in de benimsediği görüşe göre dolgu ve kaplama dişler, çıkarılması zarar vereceği için guslün geçerliliğine engel değildir.",
        },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: 'Guslün farzları ikidir: niyet etmek ve saç ile deri dahil bütün bedeni yıkamak. Ağza ve burna su vermek farz değil, sünnettir. (Hanefîlerde ise niyet sünnettir.)',
        },
        {
          type: 'steps',
          title: 'Sünnete uygun gusül',
          items: [
            {
              title: 'Niyet ve besmele',
              text: '“Niyet ettim Allah rızası için gusletmeye” diye niyet edilir ve besmele çekilir.',
              recitations: ['wuduBesmele'],
            },
            {
              title: 'Elleri ve avret yerini yıkamak',
              text: 'Eller bileklere kadar yıkanır. Avret yerleri ve bedende bir pislik varsa o yer temizlenir.',
            },
            {
              title: 'Abdest almak',
              text: 'Namaz abdesti gibi abdest alınır; ağza ve burna su verme işi farz olduğu için iyice yapılır. Su biriken bir yerde durulursa ayakları yıkamak sona bırakılır.',
            },
            {
              title: 'Bütün bedeni yıkamak',
              text: 'Önce başa, sonra sağ omza, sonra sol omza üçer kere su dökülür. Her seferinde vücut ovulur ve kuru yer kalmamasına dikkat edilir.',
            },
            {
              title: 'Ayakları yıkamak',
              text: 'Ayaklar sona bırakılmışsa yıkanarak gusül tamamlanır.',
            },
          ],
        },
        {
          type: 'note',
          tone: 'info',
          text: 'Gusül abdesti alan kişi, gusülden sonra abdestini bozacak bir şey olmadıkça ayrıca abdest almadan namaz kılabilir.',
        },
      ],
    },
    {
      id: 'tayammum',
      category: 'purification',
      title: 'Teyemmüm',
      summary:
        'Su bulunamadığında veya kullanılamadığında abdest ya da gusül yerine yapılan temizlik.',
      blocks: [
        {
          type: 'text',
          text: 'Teyemmüm, su bulunmadığı ya da kullanılamadığı durumlarda temiz toprakla veya toprak cinsinden bir şeyle yapılan temizliktir. Hem abdestin hem de guslün yerini tutar.',
        },
        {
          type: 'list',
          title: 'Ne zaman teyemmüm edilir?',
          items: [
            'Yaklaşık 2 km çevrede abdest veya gusle yetecek su bulunmadığında.',
            'Suyu kullanmak hastalığa yol açacak, hastalığı artıracak veya iyileşmeyi geciktirecekse (bu, tecrübeyle ya da güvenilir bir hekimin sözüyle bilinir).',
            'Suyun yanına gitmek can veya mal açısından tehlikeliyse.',
            'Eldeki su, kendisinin, başkasının ya da bir hayvanın içmesi için gerekliyse.',
            'Kuyu gibi bir yerden suyu çıkaracak araç yoksa.',
            'Çok soğukta suyu ısıtma imkânı yokken suyla yıkanmak hastalık veya ölüm tehlikesi doğuruyorsa.',
          ],
        },
        {
          type: 'list',
          title: 'Teyemmümün farzları',
          ordered: true,
          items: [
            'Niyet etmek: abdest ya da gusül yerine teyemmüm ettiğini kalben belirlemek.',
            'İki eli toprağa vurup yüzün tamamını meshetmek.',
            'İki eli yeniden toprağa vurup kolları dirseklerle birlikte meshetmek.',
          ],
        },
        {
          type: 'steps',
          title: 'Teyemmümün yapılışı',
          items: [
            {
              title: 'Niyet',
              text: 'Temiz toprağın ya da taş, kum, kireç gibi toprak cinsinden bir şeyin başına geçilir. “Niyet ettim Allah rızası için abdest (veya gusül) yerine teyemmüm etmeye” diye niyet edilir ve besmele çekilir.',
              recitations: ['wuduBesmele'],
            },
            {
              title: 'Elleri toprağa vurmak',
              text: 'Avuç içleri açık olarak toprağa vurulur, hafifçe ileri geri sürülür. Eller kaldırılıp birbirine vurularak fazla toz silkelenir.',
            },
            {
              title: 'Yüzü meshetmek',
              text: 'Avuçlarla yüzün tamamı, açıkta yer kalmayacak şekilde bir kere meshedilir.',
            },
            {
              title: 'Elleri tekrar toprağa vurmak',
              text: 'Eller ikinci kez toprağa vurulur ve silkelenir.',
            },
            {
              title: 'Kolları meshetmek',
              text: 'Sol elin içiyle sağ kolun dış yüzü parmak uçlarından dirseğe kadar, iç yüzü de dirsekten bileğe kadar meshedilir. Aynı şekilde sağ elle sol kol meshedilir. Yüzük varsa çıkarılır veya oynatılır.',
            },
          ],
        },
        {
          type: 'list',
          title: 'Teyemmümü bozan şeyler',
          items: [
            'Abdesti bozan her şey, abdest için yapılan teyemmümü de bozar; guslü gerektiren şeyler, gusül için yapılan teyemmümü bozar.',
            'Yeterli suyun bulunması.',
            'Suyu kullanmaya engel olan özrün (hastalık gibi) ortadan kalkması.',
          ],
        },
        {
          type: 'text',
          text: 'Hanefî mezhebinde teyemmüm abdest gibidir: Bozulmadıkça onunla istenildiği kadar farz ve nafile namaz kılınabilir. Namaz vakti girmeden önce de yapılabilir.',
        },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: 'Teyemmüm yalnızca temiz ve tozu olan toprakla (veya tozlu kumla) yapılır; taş, kireç gibi şeylerle yapılmaz. Teyemmüm namaz vakti girdikten sonra yapılır ve her farz namaz için yeniden teyemmüm etmek gerekir. Bir teyemmümle bir farz namaz ile istenildiği kadar nafile namaz kılınabilir.',
        },
      ],
    },

    // ------------------------------------------------------------------
    // NAMAZ BİLGİLERİ
    // ------------------------------------------------------------------
    {
      id: 'conditions',
      category: 'knowledge',
      title: 'Namazın Farzları',
      summary:
        'Namazdan önce yerine getirilen altı şart ile namazın içindeki altı rükün.',
      blocks: [
        {
          type: 'text',
          text: 'Namazın on iki farzı vardır. Bunların altısı namaza başlamadan önce yerine getirilmesi gereken şartlar, altısı da namazın içindeki rükünlerdir. Bunlardan biri eksik olursa namaz geçerli olmaz.',
        },
        {
          type: 'list',
          title: 'Namazın şartları (dışındaki farzlar)',
          ordered: true,
          items: [
            'Hadesten taharet: Abdestsiz ise abdest almak, gusül gerekiyorsa gusletmek; su kullanılamıyorsa teyemmüm etmek.',
            'Necasetten taharet: Bedeni, elbiseyi ve namaz kılınacak yeri dinen pis sayılan şeylerden temizlemek.',
            'Setr-i avret: Avret yerlerini örtmek. Erkeklerde göbek ile diz kapakları arası (dizler dahil), kadınlarda yüz, eller ve ayaklar dışındaki bütün beden avrettir.',
            "İstikbâl-i kıble: Kâbe'nin bulunduğu yöne, yani kıbleye dönmek.",
            'Vakit: Namazı kendi vakti içinde kılmak. Vakti girmeden kılınan namaz geçerli olmaz.',
            'Niyet: Hangi namazı kıldığını kalben bilmek ve belirlemek.',
          ],
        },
        {
          type: 'list',
          title: 'Namazın rükünleri (içindeki farzlar)',
          ordered: true,
          items: [
            'İftitah tekbiri: Namaza “Allâhü ekber” diyerek başlamak.',
            'Kıyam: Farz ve vacip namazlarda, gücü yeten kişinin ayakta durması.',
            "Kıraat: Ayakta iken Kur'an'dan okumak. Farz namazların iki rekâtında, vitir ve nafile namazların her rekâtında okumak farzdır. Farz olan miktar en az bir ayettir; Fâtiha ve ardından bir sure okumak ise vaciptir.",
            'Rükû: Eller dizlere ulaşacak kadar öne eğilmek.',
            'Sücûd: Her rekâtta alnı yere koyarak iki kere secde etmek.',
            "Ka'de-i âhire: Namazın sonunda Ettehiyyâtü okunacak kadar oturmak.",
          ],
        },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: "Namazın rükünleri on üçtür: niyet, iftitah tekbiri, gücü yetenin ayakta durması, her rekâtta Fâtiha'yı okumak, rükû, rükûdan doğrulup dik durmak, iki secde, iki secde arasında oturmak, son oturuş, son oturuşta Ettehiyyâtü'yü okumak, ardından salavat getirmek, sağa verilen ilk selam ve bütün bunları sırasıyla yapmak (tertip). Ayrıca rükû, secde ve aralarındaki duruşlarda azaların yerine oturacağı kadar durmak (tuma'nîne) farzdır. Fâtiha imamın arkasında da okunur; Fâtiha okunmayan rekât geçerli olmaz.",
        },
      ],
    },
    {
      id: 'times',
      category: 'knowledge',
      title: 'Namaz Vakitleri ve Rekâtlar',
      summary:
        'Beş vakit namazın vakitleri, rekât sayıları ve namaz kılmanın mekruh olduğu vakitler.',
      blocks: [
        {
          type: 'text',
          text: 'Günde beş vakit namaz farzdır. Vakitler güneşin hareketine göre belirlenir; uygulamadaki vakit çizelgesi bu sınırları gösterir.',
        },
        {
          type: 'list',
          title: 'Vakitler',
          items: [
            'Sabah: Tan yerinin ağarmasından (imsak) güneşin doğuşuna kadar.',
            'Öğle: Güneşin tepe noktasını geçip batıya meyletmesinden ikindi vaktinin girişine kadar.',
            "İkindi: Ebû Hanîfe'ye göre bir cismin gölgesi (tepe noktasındaki gölgesi hariç) boyunun iki katı olunca, Ebû Yûsuf ve İmam Muhammed'e göre bir katı olunca başlar; güneşin batışına kadar sürer. Türkiye'de Diyanet takvimleri ikinci görüşü esas alır.",
            'Akşam: Güneşin batışından batı ufkundaki şafağın kaybolmasına kadar.',
            'Yatsı: Akşam vaktinin bitiminden tan yerinin ağarmasına (imsak) kadar. Yatsıyı gece yarısından sonraya bırakmak mekruhtur.',
          ],
        },
        {
          type: 'list',
          title: 'Rekât sayıları',
          items: [
            'Sabah: 2 rekât sünnet + 2 rekât farz',
            'Öğle: 4 rekât ilk sünnet + 4 rekât farz + 2 rekât son sünnet',
            'İkindi: 4 rekât sünnet (gayr-i müekked) + 4 rekât farz',
            'Akşam: 3 rekât farz + 2 rekât sünnet',
            'Yatsı: 4 rekât ilk sünnet (gayr-i müekked) + 4 rekât farz + 2 rekât son sünnet + 3 rekât vitir (vâcip)',
          ],
        },
        {
          type: 'text',
          text: 'Sabah namazının sünneti, sünnetlerin en kuvvetlisidir. Öğlenin ilk ve son sünneti, akşamın ve yatsının son sünnetleri müekked sünnettir; yani Peygamberimizin devamlı kıldığı sünnetlerdir. İkindinin ve yatsının ilk sünnetleri ise gayr-i müekked sünnettir; Peygamberimiz bunları ara sıra kılmıştır.',
        },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: "İkindi vakti, bir cismin gölgesi (tepe noktasındaki gölgesi hariç) kendi boyu kadar olunca başlar (asr-ı evvel). Vitir vâcip değil, müekked sünnettir; en az 1, en çok 11 rekât kılınabilir ve çoğunlukla 2 rekât kılınıp selam verildikten sonra 1 rekât daha kılınır. Müekked sünnetler sabahın farzından önce 2, öğlenin farzından önce 2 ve sonra 2, akşamın farzından sonra 2, yatsının farzından sonra 2 rekâttır. Öğleden önce ve sonra ikişer rekât daha, ikindiden önce 4 rekât ve akşam ile yatsıdan önce 2'şer rekât gayr-i müekked sünnettir. Sünnetler genellikle ikişer rekât olarak kılınır.",
        },
        {
          type: 'list',
          title: 'Namaz kılmanın mekruh olduğu vakitler (kerahat vakitleri)',
          items: [
            'Güneş doğarken: Güneşin doğuşundan, yaklaşık 45-50 dakika sonrasına (güneş bir mızrak boyu yükselinceye) kadar.',
            'Güneş tam tepedeyken: Öğle vakti girmeden hemen önceki kısa süre (istivâ).',
            'Güneş batarken: Güneşin sararıp gözü kamaştırmaz hâle gelmesinden batışına kadar.',
          ],
        },
        {
          type: 'text',
          text: 'Bu üç vakitte farz, vacip, nafile veya kaza namazı kılınmaz, tilâvet secdesi yapılmaz. İki istisnası vardır: O günün ikindi namazı henüz kılınmamışsa güneş batarken de kılınır; bu vakitlerden birinde hazır edilen cenazenin namazı da kılınabilir. Ayrıca sabah namazının farzından sonra güneş doğuncaya kadar ve ikindinin farzından sonra güneş batıncaya kadar nafile namaz kılmak mekruhtur; bu vakitlerde kaza namazı kılınabilir.',
        },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: "Kerahat vakitlerinde yalnızca belirli bir sebebi olmayan nafile namaz kılmak mekruhtur. Kaza namazı, tahiyyetü'l-mescid, abdest sonrası sünnet gibi bir sebebe bağlı namazlar bu vakitlerde de kılınabilir.",
        },
      ],
    },
    {
      id: 'wajib',
      category: 'knowledge',
      title: 'Namazın Vacipleri',
      summary:
        'Hanefî mezhebinde namazın vacipleri ve unutulduklarında sehiv secdesiyle telafisi.',
      blocks: [
        {
          type: 'text',
          text: 'Vacip, kesinlik bakımından farzdan sonra gelen ve yapılması gereken şeydir. Namazın vaciplerinden biri unutularak terk edilir veya geciktirilirse namaz bozulmaz; namazın sonunda sehiv secdesi yapılarak eksiklik giderilir. Bir vacip bilerek terk edilirse namaz kerahatle kılınmış olur ve yeniden kılınması gerekir.',
        },
        {
          type: 'list',
          title: 'Namazın vacipleri',
          items: [
            'Namaza “Allâhü ekber” sözüyle başlamak.',
            'Farz namazların ilk iki rekâtında, vitir ve nafile namazların her rekâtında Fâtiha okumak.',
            "Bu rekâtlarda Fâtiha'dan sonra bir sure ya da en az üç kısa ayet veya bunlar kadar uzun bir ayet okumak (zamm-ı sure).",
            "Fâtiha'yı zamm-ı sureden önce okumak.",
            'Farz namazlarda kıraati ilk iki rekâtta yapmak.',
            'Secdede alınla birlikte burnu da yere koymak.',
            "Rükû, secde ve diğer rükünlerde azalar yerine oturacak kadar durmak (ta'dîl-i erkân); rükûdan sonra dik durmak ve iki secde arasında oturmak.",
            'Üç ve dört rekâtlı namazlarda ikinci rekâtın sonunda oturmak (ilk oturuş).',
            "Her iki oturuşta da Ettehiyyâtü'yü okumak.",
            "Farz namazların ilk oturuşunda Ettehiyyâtü'den sonra bir şey eklemeden üçüncü rekâta kalkmak.",
            'Namazın sonunda “es-Selâmü aleyküm ve rahmetullâh” diyerek selam vermek.',
            'Vitir namazının üçüncü rekâtında kunut tekbiri alıp kunut duası okumak.',
            'Bayram namazlarında zâid (fazladan) tekbirleri almak.',
            "İmamın sabah, cuma, bayram, teravih ve Ramazan'daki vitir namazlarında, akşam ile yatsının ilk iki rekâtında kıraati sesli; öğle ve ikindide, akşamın üçüncü ve yatsının son iki rekâtında gizli okuması.",
            'Cemaatle kılarken imama uyan kişinin kıraat etmeyip susması.',
            'Namazda secde ayeti okunduğunda tilâvet secdesi yapmak.',
          ],
        },
        {
          type: 'text',
          text: 'Bir vacibi unutarak terk eden ya da bir farzı veya vacibi geciktiren kişi namazın sonunda sehiv secdesi yapar. Ayrıntısı “Sehiv Secdesi” konusundadır.',
        },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: "Namazda ayrı bir “vâcip” derecesi yoktur. Hanefîlerin vacip saydığı şeylerin bir kısmı Şafiîlerde farzdır (her rekâtta Fâtiha okumak, tuma'nîne, son oturuşta Ettehiyyâtü ve selam gibi); bir kısmı ise sünnettir (zamm-ı sure, ilk oturuş, kunut gibi). İlk oturuş, ilk teşehhüd ve sabah namazındaki kunut gibi “ab'âd” denilen önemli sünnetler unutulursa sehiv secdesi yapılır.",
        },
      ],
    },
    {
      id: 'sunnah',
      category: 'knowledge',
      title: 'Namazın Sünnetleri',
      summary:
        'Namazı Peygamberimizin kıldığı gibi eksiksiz ve güzel kılmayı sağlayan sünnetler.',
      blocks: [
        {
          type: 'text',
          text: 'Namazın sünnetleri, Peygamberimizin namazda devamlı yaptığı şeylerdir. Bunlardan biri terk edilirse namaz bozulmaz ve sehiv secdesi gerekmez; ancak namazın sevabı eksilir. Sünnetleri bilerek ve alışkanlık hâlinde terk etmek kınanmayı gerektirir.',
        },
        {
          type: 'list',
          title: 'Namazın başlıca sünnetleri',
          items: [
            'İftitah tekbirinde elleri kaldırmak: erkekler başparmakları kulak yumuşaklarına değecek, kadınlar omuz hizasına gelecek şekilde. Avuç içleri kıbleye dönük olur.',
            "İmamın tekbirleri, “Semi'allâhü li-men hamideh” sözünü ve selamı cemaatin duyacağı şekilde sesli söylemesi.",
            'Kıyamda elleri bağlamak.',
            'İlk rekâtta Sübhâneke okumak.',
            "İlk rekâtta Fâtiha'dan önce Eûzü, her rekâtta Fâtiha'dan önce besmele okumak.",
            "Fâtiha'nın sonunda sessizce “Âmin” demek.",
            'Rükûya giderken, secdeye inerken ve secdeden kalkarken tekbir almak.',
            "Rükûda dizleri elle kavrayıp sırtı ve başı düz tutmak; en az üç kere “Sübhâne rabbiye'l-azîm” demek.",
            "Rükûdan kalkarken “Semi'allâhü li-men hamideh”, doğrulunca “Rabbenâ leke'l-hamd” demek.",
            'Secdeye inerken önce dizleri, sonra elleri, sonra yüzü yere koymak; kalkarken bunun tersini yapmak.',
            "Secdede en az üç kere “Sübhâne rabbiye'l-a'lâ” demek.",
            'Oturuşlarda erkeklerin sol ayağını yatırıp üzerine oturması, sağ ayağını parmakları kıbleye bakacak şekilde dikmesi.',
            "Son oturuşta Ettehiyyâtü'den sonra Salli-Bârik ve dua okumak.",
            'Selam verirken başı önce sağa, sonra sola çevirmek.',
          ],
        },
        {
          type: 'list',
          title: 'Ellerin bağlanması',
          items: [
            'Erkekler: Sağ elin içi sol elin üzerine konur; sağ elin başparmağı ve serçe parmağıyla sol bilek kavranır ve eller göbeğin altına bağlanır.',
            'Kadınlar: Sağ el sol elin üzerine konarak eller göğüs üzerine bağlanır; bilek kavranmaz.',
          ],
        },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: "Eller göğsün altında, göbeğin üstünde bağlanır. İftitah tekbirinin yanı sıra rükûya giderken, rükûdan kalkarken ve ilk oturuştan üçüncü rekâta kalkarken de eller omuz hizasına kaldırılır. Besmele Fâtiha'nın bir ayetidir ve okunması farzdır; sesli okunan namazlarda besmele de sesli okunur. Sesli okunan namazlarda Fâtiha'nın sonunda imam ve cemaat “Âmin”i sesli söyler. İftitah tekbirinden sonra Sübhâneke yerine genellikle “Veccehtü vechiye...” duası okunur. Son oturuşta sol ayak sağ taraftan çıkarılarak yere oturulur (teverrük).",
        },
      ],
    },
    {
      id: 'invalidators',
      category: 'knowledge',
      title: 'Namazı Bozan ve Mekruh Olan Şeyler',
      summary:
        'Namazı geçersiz kılan durumlar ile namazın sevabını eksilten mekruhlar.',
      blocks: [
        {
          type: 'list',
          title: 'Namazı bozan şeyler',
          items: [
            'Namazın şart ve rükünlerinden birini terk etmek.',
            'Az veya çok, bilerek veya unutarak konuşmak.',
            'Birine selam vermek ya da selamını almak.',
            'Bir şey yemek veya içmek; dişler arasında kalmış nohut tanesi büyüklüğünde bir şeyi yutmak da namazı bozar.',
            'Dışarıdan bakan kişiye namaz kılmıyormuş izlenimi verecek kadar çok hareket yapmak (amel-i kesîr).',
            'Göğsü kıble yönünden çevirmek.',
            'Gülmek: Yanındakilerin duyacağı kadar gülmek hem namazı hem abdesti, yalnızca kendisinin duyacağı kadar gülmek sadece namazı bozar.',
            'Dünyevî bir sebeple “ah, of” gibi sesler çıkarmak veya sesli ağlamak. Allah korkusuyla ağlamak namazı bozmaz.',
            'Özürsüz olarak harf çıkacak şekilde öksürmek veya boğaz temizlemek.',
            "Kur'an'ı anlamı bozacak şekilde yanlış okumak.",
            'Abdestin bozulması.',
            'Avret yerlerinden birinin dörtte birinin bir rükün yapılacak kadar süre açık kalması.',
          ],
        },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: 'Unutarak veya namazda konuşmanın yasak olduğunu bilmeden söylenen az sayıda söz namazı bozmaz. Art arda yapılan üç büyük hareket (üç adım atmak gibi) namazı bozar.',
        },
        {
          type: 'list',
          title: 'Namazın mekruhları',
          items: [
            'Elbisesiyle, bedeniyle veya sakalıyla oynamak; parmaklarını çıtlatmak.',
            'Başını çevirerek etrafa bakmak.',
            'Esnemek; esneme gelince ağzı mümkün olduğunca kapalı tutmak gerekir.',
            'Gözleri yummak (huşu için yumulması mekruh değildir).',
            'Erkeklerin secdede kollarını yere yayması.',
            'Kolları sıvayarak veya elbiseyi omuzlara atarak namaz kılmak.',
            'Ellerini beline koymak.',
            'Özürsüz olarak bağdaş kurarak oturmak.',
            'Tuvalet ihtiyacı varken (sıkışık hâlde) namaza durmak.',
            'Canının çektiği yemek hazırken namaza durmak.',
            'Üzerinde canlı resmi bulunan elbiseyle ya da önünde resim bulunan yerde namaz kılmak.',
            "Farz namazlarda ikinci rekâtı birinciden belirgin şekilde uzun tutmak veya sureleri Mushaf'taki sırasının tersine okumak.",
            'İnsanların geçebileceği bir yerde önüne sütre koymadan namaz kılmak.',
          ],
        },
        {
          type: 'note',
          tone: 'warning',
          text: 'Namaz kılan birinin önünden geçmek günahtır. Kalabalık yerlerde namaz kılan kişi önüne sütre (çanta, eşya vb.) koymalıdır.',
        },
      ],
    },
    {
      id: 'sajdahSahw',
      category: 'knowledge',
      title: 'Sehiv Secdesi',
      summary:
        'Namazda yanılarak yapılan bir eksikliği ya da fazlalığı telafi eden secde.',
      blocks: [
        {
          type: 'text',
          text: 'Sehiv secdesi, namazda unutarak yapılan bazı hataları telafi etmek için namazın sonunda yapılan iki secdedir.',
        },
        {
          type: 'list',
          title: 'Sehiv secdesini gerektiren durumlar',
          items: [
            "Namazın vaciplerinden birini unutarak terk etmek: Fâtiha'yı veya zamm-ı sureyi okumayı unutmak, ilk oturuşu yapmadan kalkmak gibi.",
            "Bir farzı veya vacibi geciktirmek: İlk oturuşta Ettehiyyâtü'den sonra salavata başlayıp üçüncü rekâta kalkmayı geciktirmek gibi.",
            "Bir vacibi tekrarlamak: Bir rekâtta Fâtiha'yı iki kere okumak gibi.",
            'Bir farzı tekrarlamak ya da sırasını değiştirmek: Bir rekâtta iki yerine üç secde yapmak gibi.',
          ],
        },
        {
          type: 'text',
          text: 'Sehiv secdesi yalnızca unutarak yapılan hatalar içindir. Bir farz terk edilmişse sehiv secdesi yetmez, namaz yeniden kılınır. Kaç rekât kıldığından şüphe eden kişi, bu ilk defa oluyorsa namazı yeniden kılar; sık sık oluyorsa kuvvetli kanaatine göre hareket eder; bir kanaate varamazsa az olanı esas alır ve sonunda sehiv secdesi yapar. Cemaatle kılarken imamın yanılması cemaate de sehiv secdesi gerektirir; cemaatten birinin kendi yanılması ise bir şey gerektirmez.',
        },
        {
          type: 'steps',
          title: 'Sehiv secdesinin yapılışı',
          items: [
            {
              title: 'Ettehiyyâtü',
              text: 'Namazın son oturuşunda yalnızca Ettehiyyâtü okunur.',
              recitations: ['ettehiyyatu'],
            },
            {
              title: 'Sağa selam',
              text: 'Yalnızca sağ tarafa selam verilir.',
              recitations: ['selam'],
            },
            {
              title: 'İki secde',
              text: 'Tekbir alınarak secdeye varılır ve en az üç kere tesbih okunur. Tekbirle oturulup yine tekbirle ikinci secdeye gidilir.',
              recitations: ['tekbir', 'secdeTesbih'],
            },
            {
              title: 'Yeniden oturmak',
              text: 'Tekbirle doğrulup oturulur; Ettehiyyâtü, Salli-Bârik ve Rabbenâ duaları okunur.',
              recitations: [
                'ettehiyyatu',
                'salliBarik',
                'rabbenaAtina',
                'rabbenagfirli',
              ],
            },
            {
              title: 'Selam',
              text: 'Önce sağa, sonra sola selam verilerek namaz tamamlanır.',
              recitations: ['selam'],
            },
          ],
        },
        {
          type: 'note',
          tone: 'info',
          text: 'Bir namazda birden fazla yanılma olsa da tek bir sehiv secdesi yeterlidir. Selam verdikten sonra sehiv secdesi gerektiğini hatırlayan kişi, konuşmadan ve göğsünü kıbleden çevirmeden önce hemen sehiv secdesi yapabilir.',
        },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: "Sehiv secdesi selamdan önce yapılır: Son oturuşta Ettehiyyâtü, salavat ve dualar okunduktan sonra iki secde yapılır, ardından oturup selam verilir. İlk teşehhüd ve sabah namazındaki kunut gibi ab'âd denilen sünnetlerin unutulması, unutarak namaza ait bir fiilin fazladan yapılması ve rekât sayısında şüphe gibi durumlarda yapılır. Şüphe edildiğinde az olan rekât sayısı esas alınır.",
        },
      ],
    },

    // ------------------------------------------------------------------
    // NAMAZIN KILINIŞI
    // ------------------------------------------------------------------
    {
      id: 'preparation',
      category: 'howTo',
      title: 'Namaza Hazırlık',
      summary: 'Namaza durmadan önce abdest, örtünme, kıble, vakit ve niyet.',
      blocks: [
        {
          type: 'text',
          text: 'Namaza başlamadan önce namazın şartlarının yerine getirilmiş olması gerekir.',
        },
        {
          type: 'steps',
          items: [
            {
              title: 'Abdest ve temizlik',
              text: 'Abdestli değilseniz abdest alın; gusül gerekiyorsa gusledin. Bedeninizin, elbisenizin ve namaz kılacağınız yerin temiz olduğundan emin olun.',
            },
            {
              title: 'Örtünme',
              text: 'Erkekler en az göbek ile diz kapakları arasını (dizler dahil), kadınlar yüz, eller ve ayaklar dışında bütün bedenlerini örter. Bedenin rengini gösteren ince ve şeffaf giysiler örtünme sayılmaz. Namaza temiz ve düzgün kıyafetle durmak edeptendir.',
            },
            {
              title: 'Kıble',
              text: "Kâbe'nin bulunduğu yöne dönün. Kıble yönünü uygulamadaki kıble pusulasıyla bulabilirsiniz. Araştırdığı hâlde kıbleyi kesin olarak belirleyemeyen kişi, kanaatine göre bir yöne döner ve namazı geçerli olur.",
            },
            {
              title: 'Vakit',
              text: 'Kılacağınız namazın vaktinin girdiğinden emin olun.',
            },
            {
              title: 'Niyet',
              text: 'Hangi namazı kılacağınızı kalben belirleyin. Niyeti dille de söylemek güzel görülmüştür.',
            },
          ],
        },
        {
          type: 'list',
          title: 'Niyet örnekleri',
          items: [
            'Niyet ettim Allah rızası için bugünkü sabah namazının farzını kılmaya.',
            'Niyet ettim Allah rızası için bugünkü öğle namazının ilk sünnetini kılmaya.',
            'Niyet ettim Allah rızası için bugünkü yatsı namazının farzını kılmaya, uydum hazır olan imama.',
            'Niyet ettim Allah rızası için vitir namazını kılmaya.',
          ],
        },
        {
          type: 'text',
          text: 'Farz ve vacip namazlarda hangi namazın kılındığını belirlemek gerekir. Sünnet ve nafile namazlarda “Allah rızası için namaz kılmaya” diye niyet etmek yeterli olsa da hangi namaz olduğunu belirlemek daha faziletlidir. Cemaatle kılarken imama uyduğuna da niyet etmek şarttır.',
        },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: 'Niyet, iftitah tekbiri söylenirken kalpte bulunmalıdır. Farz namazlarda namazın farz olduğunu ve hangi vaktin namazı olduğunu belirlemek gerekir.',
        },
      ],
    },
    {
      id: 'twoRakat',
      category: 'howTo',
      title: 'İki Rekâtlı Namaz',
      summary:
        'Sabah namazının sünneti ve farzı örneğiyle iki rekâtlı namazın adım adım kılınışı.',
      blocks: [
        {
          type: 'text',
          text: 'Aşağıda sabah namazının iki rekâtlık sünneti anlatılmıştır. Farzı da aynı şekilde kılınır, yalnızca niyet farklıdır. Diğer iki rekâtlı sünnet ve nafile namazlar da böyle kılınır.',
        },
        {
          type: 'steps',
          title: 'Birinci rekât',
          items: [
            {
              title: 'Niyet ve iftitah tekbiri',
              text: 'Kıbleye dönülüp ayakta durulur ve niyet edilir. Erkekler ellerini başparmakları kulak yumuşaklarına değecek, avuç içleri kıbleye bakacak şekilde kaldırır; kadınlar ellerini omuz hizasına kaldırır ve “Allâhü ekber” denir.',
              recitations: ['tekbir'],
            },
            {
              title: 'Kıyam ve Sübhâneke',
              text: 'Eller bağlanır, gözler secde yerine bakar. Sessizce Sübhâneke okunur.',
              recitations: ['subhaneke'],
            },
            {
              title: 'Eûzü-Besmele ve Fâtiha',
              text: 'Eûzü-Besmele çekilip Fâtiha okunur; sonunda sessizce “Âmin” denir.',
              recitations: ['euzuBesmele', 'fatiha'],
            },
            {
              title: 'Zamm-ı sure',
              text: "Kur'an'dan bir sure ya da en az üç kısa ayet okunur; örneğin Asr, Kevser veya İhlâs sûresi.",
              recitations: ['asr', 'kevser', 'ihlas'],
            },
            {
              title: 'Rükû',
              text: "“Allâhü ekber” diyerek rükûya eğilinir. Eller parmaklar açık olarak dizlere konur; sırt ve baş düz tutulur. En az üç kere “Sübhâne rabbiye'l-azîm” denir.",
              recitations: ['tekbir', 'rukuTesbih'],
            },
            {
              title: 'Rükûdan doğrulmak',
              text: "“Semi'allâhü li-men hamideh” diyerek doğrulunur. Tam dik durunca “Rabbenâ leke'l-hamd” denir.",
              recitations: ['semiallah', 'rabbenaLekelHamd'],
            },
            {
              title: 'Birinci secde',
              text: "“Allâhü ekber” diyerek secdeye gidilir: Önce dizler, sonra eller, sonra burun ve alın yere konur. Eller kulak hizasında, parmaklar bitişik ve kıbleye dönük olur; ayak parmakları kıbleye doğru bükülür. En az üç kere “Sübhâne rabbiye'l-a'lâ” denir.",
              recitations: ['tekbir', 'secdeTesbih'],
            },
            {
              title: 'İki secde arasında oturmak',
              text: '“Allâhü ekber” diyerek doğrulup oturulur; bir “Sübhânallâh” diyecek kadar durulur.',
              recitations: ['tekbir'],
            },
            {
              title: 'İkinci secde',
              text: 'Tekbirle ikinci kez secdeye varılır ve en az üç kere tesbih okunur.',
              recitations: ['tekbir', 'secdeTesbih'],
            },
          ],
        },
        {
          type: 'steps',
          title: 'İkinci rekât',
          items: [
            {
              title: 'Ayağa kalkmak',
              text: '“Allâhü ekber” diyerek, bir özür yoksa ellerden destek almadan ayağa kalkılır ve eller bağlanır.',
              recitations: ['tekbir'],
            },
            {
              title: 'Fâtiha ve zamm-ı sure',
              text: 'Besmele çekilip Fâtiha, ardından bir sure okunur. Sübhâneke ve Eûzü yalnızca birinci rekâtta okunur.',
              recitations: ['fatiha', 'kureys', 'nasr'],
            },
            {
              title: 'Rükû ve secdeler',
              text: 'Birinci rekâtta olduğu gibi rükû, doğrulma ve iki secde yapılır.',
              recitations: [
                'rukuTesbih',
                'semiallah',
                'rabbenaLekelHamd',
                'secdeTesbih',
              ],
            },
            {
              title: 'Son oturuş',
              text: 'İkinci secdeden sonra oturulur. Erkekler sol ayağını yatırıp üzerine oturur, sağ ayağını diker; kadınlar ayaklarını sağ taraftan çıkarıp yere otururlar. Eller uylukların üzerindedir. Sırasıyla Ettehiyyâtü, Salli-Bârik, Rabbenâ âtinâ ve Rabbenağfirlî okunur.',
              recitations: [
                'ettehiyyatu',
                'salliBarik',
                'rabbenaAtina',
                'rabbenagfirli',
              ],
            },
            {
              title: 'Selam',
              text: 'Baş önce sağa, sonra sola çevrilerek her defasında “es-Selâmü aleyküm ve rahmetullâh” denir.',
              recitations: ['selam'],
            },
          ],
        },
        {
          type: 'note',
          tone: 'info',
          title: 'Cemaatle kılarken',
          text: "Sabah namazının farzında imam Fâtiha'yı ve zamm-ı sureyi sesli okur. Cemaat Sübhâneke'yi okur, sonra susup imamı dinler; Fâtiha ve sure okumaz. Tekbirleri, “Semi'allâhü li-men hamideh”i ve selamı imam sesli söyler; cemaat bunları gizlice söyler, rükûdan doğrulunca “Rabbenâ leke'l-hamd” der. Yalnız kılan kişi sabahın farzında kıraati dilerse sesli, dilerse gizli okuyabilir; sünnetlerde kıraat gizli yapılır.",
        },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: "Fâtiha imamın arkasında da her rekâtta okunur. Sabah namazının farzında ikinci rekâtta rükûdan doğrulduktan sonra kunut duası (Allâhümme'hdinî...) okunur; ardından secdeye gidilir.",
        },
      ],
    },
    {
      id: 'fourRakat',
      category: 'howTo',
      title: 'Dört Rekâtlı Namaz',
      summary:
        'Öğle, ikindi ve yatsının dört rekâtlık farzları ile dört rekâtlı sünnetlerin kılınışı.',
      blocks: [
        {
          type: 'text',
          text: 'Öğle, ikindi ve yatsı namazlarının farzları dört rekâttır. İlk iki rekât, iki rekâtlı namazdaki gibi kılınır; farklılık oturuşlarda ve son iki rekâttadır.',
        },
        {
          type: 'steps',
          title: 'Dört rekâtlı farzın kılınışı',
          items: [
            {
              title: 'Birinci rekât',
              text: 'Niyet edilip iftitah tekbiri alınır. Sübhâneke, Eûzü-Besmele, Fâtiha ve zamm-ı sure okunur; rükû ve iki secde yapılır.',
              recitations: ['tekbir', 'subhaneke', 'euzuBesmele', 'fatiha'],
            },
            {
              title: 'İkinci rekât',
              text: 'Tekbirle ayağa kalkılır. Besmele, Fâtiha ve zamm-ı sure okunur; rükû ve iki secde yapılır.',
              recitations: ['fatiha', 'ihlas'],
            },
            {
              title: 'İlk oturuş',
              text: 'İkinci rekâtın secdelerinden sonra oturulur ve yalnızca Ettehiyyâtü okunur. Ardından “Allâhü ekber” diyerek üçüncü rekâta kalkılır.',
              recitations: ['ettehiyyatu', 'tekbir'],
            },
            {
              title: 'Üçüncü rekât',
              text: 'Besmele çekilip yalnızca Fâtiha okunur, zamm-ı sure okunmaz. Rükû ve iki secde yapılır.',
              recitations: ['fatiha'],
            },
            {
              title: 'Dördüncü rekât',
              text: 'Üçüncü rekât gibi yalnızca Fâtiha okunur; rükû ve iki secde yapılır.',
              recitations: ['fatiha'],
            },
            {
              title: 'Son oturuş ve selam',
              text: 'Ettehiyyâtü, Salli-Bârik, Rabbenâ âtinâ ve Rabbenağfirlî okunur; önce sağa, sonra sola selam verilir.',
              recitations: [
                'ettehiyyatu',
                'salliBarik',
                'rabbenaAtina',
                'rabbenagfirli',
                'selam',
              ],
            },
          ],
        },
        {
          type: 'note',
          tone: 'info',
          text: 'Farzların üçüncü ve dördüncü rekâtlarında Fâtiha okumak sünnettir. Hanefî mezhebinde bu rekâtlarda üç kere “Sübhânallâh” diyecek kadar susmak veya tesbih etmek de caizdir; ancak Fâtiha okumak daha faziletlidir. Cemaatle kılarken imam öğle ve ikindide kıraati gizli, yatsının ilk iki rekâtında sesli okur.',
        },
        {
          type: 'list',
          title: 'Dört rekâtlı sünnetlerdeki farklar',
          items: [
            "Sünnet namazların her rekâtında Fâtiha'dan sonra zamm-ı sure okunur.",
            "Öğlenin ilk sünneti ile cumanın ilk ve son sünnetleri (müekked sünnetler): İlk oturuşta yalnızca Ettehiyyâtü okunur; üçüncü rekâta kalkınca Sübhâneke okunmadan besmele ile Fâtiha'ya başlanır.",
            "İkindinin ve yatsının ilk sünnetleri (gayr-i müekked sünnetler): İlk oturuşta Ettehiyyâtü'den sonra Salli-Bârik de okunur; üçüncü rekâta kalkınca Sübhâneke'den başlanır, ardından Eûzü-Besmele, Fâtiha ve zamm-ı sure okunur.",
          ],
        },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: "Üçüncü ve dördüncü rekâtlarda da Fâtiha okumak farzdır. Dört rekâtlı farzların ilk oturuşunda Ettehiyyâtü'den sonra “Allâhümme salli alâ Muhammed” demek sünnettir. İlk oturuştan kalkarken eller omuz hizasına kaldırılır. Sünnet namazlar genellikle ikişer rekât olarak kılınır.",
        },
      ],
    },
    {
      id: 'threeRakat',
      category: 'howTo',
      title: 'Üç Rekâtlı Namaz',
      summary: 'Akşam namazının üç rekâtlık farzının adım adım kılınışı.',
      blocks: [
        {
          type: 'text',
          text: 'Akşam namazının farzı üç rekâttır. İlk iki rekât iki rekâtlı namaz gibi kılınır; ikinci rekâttan sonra ilk oturuş yapılır ve üçüncü rekâta kalkılır.',
        },
        {
          type: 'steps',
          items: [
            {
              title: 'Birinci rekât',
              text: '“Niyet ettim Allah rızası için bugünkü akşam namazının farzını kılmaya” diye niyet edilip tekbir alınır. Sübhâneke, Eûzü-Besmele, Fâtiha ve zamm-ı sure okunur; rükû ve iki secde yapılır.',
              recitations: ['tekbir', 'subhaneke', 'euzuBesmele', 'fatiha'],
            },
            {
              title: 'İkinci rekât',
              text: 'Tekbirle ayağa kalkılır. Besmele, Fâtiha ve zamm-ı sure okunur; rükû ve iki secde yapılır.',
              recitations: ['fatiha', 'kafirun'],
            },
            {
              title: 'İlk oturuş',
              text: 'Oturulup yalnızca Ettehiyyâtü okunur; ardından tekbirle üçüncü rekâta kalkılır.',
              recitations: ['ettehiyyatu', 'tekbir'],
            },
            {
              title: 'Üçüncü rekât',
              text: 'Besmele çekilip yalnızca Fâtiha okunur; rükû ve iki secde yapılır.',
              recitations: ['fatiha'],
            },
            {
              title: 'Son oturuş ve selam',
              text: 'Ettehiyyâtü, Salli-Bârik, Rabbenâ âtinâ ve Rabbenağfirlî okunur; önce sağa, sonra sola selam verilir.',
              recitations: [
                'ettehiyyatu',
                'salliBarik',
                'rabbenaAtina',
                'rabbenagfirli',
                'selam',
              ],
            },
          ],
        },
        {
          type: 'text',
          text: 'Cemaatle kılarken imam ilk iki rekâtta kıraati sesli, üçüncü rekâtta gizli okur. Farzdan sonra kılınan iki rekâtlık sünnet, sabah namazının sünneti gibi kılınır.',
        },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: "Akşam namazı aynı düzende kılınır. Farklar namazın genel farklarıyla sınırlıdır: her rekâtta Fâtiha'nın farz olması, rükûya giderken ve kalkarken ellerin kaldırılması ve son oturuşta teverrük gibi.",
        },
      ],
    },
    {
      id: 'witr',
      category: 'howTo',
      title: 'Vitir Namazı',
      summary:
        'Yatsıdan sonra kılınan, üç rekâtlı ve kunut dualı vitir namazı.',
      blocks: [
        {
          type: 'text',
          text: 'Vitir namazı Hanefî mezhebinde vâciptir. Vakti, yatsının farzı kılındıktan sonra başlar ve sabah namazının vakti girinceye kadar sürer. Gece kalkacağından emin olan kişinin vitri gecenin sonuna bırakması daha faziletlidir.',
        },
        {
          type: 'steps',
          title: 'Vitir namazının kılınışı',
          items: [
            {
              title: 'Niyet ve birinci rekât',
              text: '“Niyet ettim Allah rızası için vitir namazını kılmaya” diye niyet edilip tekbir alınır. Sübhâneke, Eûzü-Besmele, Fâtiha ve zamm-ı sure okunur; rükû ve iki secde yapılır.',
              recitations: ['tekbir', 'subhaneke', 'euzuBesmele', 'fatiha'],
            },
            {
              title: 'İkinci rekât',
              text: 'Besmele, Fâtiha ve zamm-ı sure okunur; rükû ve iki secde yapılır.',
              recitations: ['fatiha'],
            },
            {
              title: 'İlk oturuş',
              text: 'Yalnızca Ettehiyyâtü okunup tekbirle üçüncü rekâta kalkılır.',
              recitations: ['ettehiyyatu'],
            },
            {
              title: 'Üçüncü rekât',
              text: 'Besmele, Fâtiha ve zamm-ı sure okunur.',
              recitations: ['fatiha'],
            },
            {
              title: 'Kunut tekbiri',
              text: 'Rükûya gitmeden, iftitah tekbirindeki gibi eller kulak hizasına kaldırılarak “Allâhü ekber” denir ve eller yeniden bağlanır.',
              recitations: ['tekbir'],
            },
            {
              title: 'Kunut duaları',
              text: 'Sırasıyla iki kunut duası sessizce okunur.',
              recitations: ['kunut1', 'kunut2'],
            },
            {
              title: 'Rükû, secdeler ve son oturuş',
              text: 'Tekbirle rükûya gidilir, iki secde yapılır. Son oturuşta Ettehiyyâtü, Salli-Bârik ve dualar okunup selam verilir.',
              recitations: [
                'ettehiyyatu',
                'salliBarik',
                'rabbenaAtina',
                'rabbenagfirli',
                'selam',
              ],
            },
          ],
        },
        {
          type: 'note',
          tone: 'info',
          title: 'Kunut dualarını bilmeyen',
          text: "Kunut dualarını henüz ezberleyememiş kişi, öğreninceye kadar onların yerine “Rabbenâ âtinâ fi'd-dünyâ haseneten...” duasını okur; onu da bilmiyorsa üç kere “Allâhümmağfir lî” (Allah'ım, beni bağışla) ya da üç kere “Yâ Rabbi” der.",
        },
        {
          type: 'text',
          text: 'Vitrin her üç rekâtında da zamm-ı sure okunur. Kunut duası unutulup rükûya gidilirse geri dönülmez; namazın sonunda sehiv secdesi yapılır. Ramazan ayında vitir cemaatle kılınır ve imam kıraati sesli okur; kunut dualarını ise imam ve cemaat gizli okur.',
        },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: 'Vitir müekked sünnettir; en az 1, en çok 11 rekâttır ve çoğunlukla 2 rekât kılınıp selam verildikten sonra ayrıca 1 rekât kılınır. Kunut, yılın tamamında değil, Ramazan ayının ikinci yarısında vitrin son rekâtında rükûdan doğrulduktan sonra okunur. Ayrıca sabah namazının farzının ikinci rekâtında da rükûdan sonra her gün kunut okumak sünnettir. Şafiîlerin okuduğu kunut duası aşağıdadır.',
        },
        { type: 'recitation', id: 'shafiiKunut' },
      ],
    },
    {
      id: 'womenDifferences',
      category: 'howTo',
      title: 'Kadınların Namazı',
      summary:
        'Hanefî mezhebine göre kadınların namazda erkeklerden farklı yaptığı hareketler.',
      blocks: [
        {
          type: 'text',
          text: 'Namazın farz, vacip ve sünnetleri kadın ve erkek için aynıdır. Hanefî mezhebinde kadınların bazı hareketleri, daha kapalı ve toplu durmaları gözetilerek farklı yapılır.',
        },
        {
          type: 'list',
          items: [
            'Tekbirlerde eller: Kadınlar ellerini omuz hizasına kadar kaldırır; ellerini yenlerinden çıkarmaları gerekmez.',
            'Ellerin bağlanması: Sağ el sol elin üzerine konarak eller göğüs üzerine bağlanır; bilek kavranmaz.',
            'Rükû: Kadınlar erkekler kadar eğilmez, sırtlarını tam düz tutmazlar. Parmakları açmadan ellerini dizlerinin üzerine koyar, dizlerini hafifçe bükerler; kolları yanlarına bitişik olur.',
            'Secde: Kollar yanlara bitiştirilir, karın uyluklara yaklaştırılır ve kollar yere konarak toplu bir şekilde secde edilir.',
            'Oturuş: Kadınlar ayaklarını sağ taraftan dışarı çıkararak yere otururlar.',
            'Kıraat: Kadınlar namazda yüksek sesle okumaz, kendilerinin duyacağı kadar okurlar.',
            'Cemaat: Kadınlar cemaatle kılarken erkeklerin arkasındaki saflarda yer alır.',
            'Örtünme: Yüz, eller ve ayaklar dışında saçlar dahil bütün beden örtülür.',
          ],
        },
        {
          type: 'text',
          text: 'Adet (hayız) ve lohusalık (nifas) hâlindeki kadınlar namaz kılmaz ve bu günlerin namazlarını kaza etmezler; oruçlarını ise sonradan kaza ederler.',
        },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: 'Kadınların rükû ve secdede organlarını birbirine yaklaştırarak toplu durması sünnettir. Eller ise kadın ve erkek için aynı şekilde göğsün altında bağlanır ve tekbirlerde omuz hizasına kaldırılır. Namazda ayakların da örtülmesi gerekir; yalnızca yüz ve eller açık kalabilir.',
        },
      ],
    },

    // ------------------------------------------------------------------
    // ÖZEL NAMAZLAR
    // ------------------------------------------------------------------
    {
      id: 'friday',
      category: 'special',
      title: 'Cuma Namazı',
      summary: 'Cuma namazının kimlere farz olduğu, şartları ve kılınışı.',
      blocks: [
        {
          type: 'text',
          text: "Cuma namazı, cuma günü öğle vaktinde cemaatle kılınan ve Kur'an, sünnet ve icma ile farz olan bir namazdır. Cuma namazını kılan kişi o günün öğle namazını kılmaz.",
        },
        {
          type: 'list',
          title: 'Kimlere farzdır?',
          items: [
            'Müslüman, akıllı ve ergenlik çağına girmiş erkeklere.',
            'Hür olanlara.',
            'Mukim olanlara (yolcu olmayanlara).',
            'Sağlıklı olanlara: Hastalık, ileri yaşlılık veya bakıma muhtaç bir hastaya bakmak gibi bir özrü bulunmayanlara.',
            'Görme engeli bulunmayan ve yürüyebilecek durumda olanlara.',
            'Can veya mal tehlikesi, çok şiddetli hava şartları gibi camiye gitmeye engel bir durum bulunmayanlara.',
          ],
        },
        {
          type: 'text',
          text: 'Kadınlara, yolculara ve hastalara cuma namazı farz değildir; ancak kılarlarsa namazları geçerli olur ve o günün öğle namazının yerine geçer.',
        },
        {
          type: 'list',
          title: 'Cuma namazının geçerlilik şartları',
          items: [
            'Şehir veya kasaba gibi bir yerleşim yerinde kılınması.',
            'Devlet başkanının ya da onun izin verdiği kişinin kıldırması; günümüzde resmî din görevlilerinin kıldırması bu şartı karşılar.',
            'Öğle vakti içinde kılınması.',
            'Namazdan önce, vakit içinde hutbe okunması.',
            'İmamdan başka en az üç erkekten oluşan bir cemaat bulunması.',
            'Namazın kılındığı yerin herkese açık olması (izn-i âm).',
          ],
        },
        {
          type: 'steps',
          title: 'Cuma namazının kılınışı',
          items: [
            {
              title: 'İlk sünnet',
              text: 'Öğle vakti girince 4 rekâtlık cumanın ilk sünneti, öğlenin ilk sünneti gibi kılınır.',
            },
            {
              title: 'Hutbe',
              text: 'İkinci ezandan sonra imam minbere çıkar ve hutbe okur. Hutbe okunurken konuşulmaz, namaz kılınmaz; sessizce dinlenir.',
            },
            {
              title: 'Farz',
              text: "Kamet getirilir ve imamla birlikte 2 rekât farz kılınır; imam Fâtiha'yı ve zamm-ı sureyi sesli okur. Niyet: “Niyet ettim Allah rızası için bugünkü cuma namazının farzını kılmaya, uydum hazır olan imama.”",
              recitations: ['tekbir', 'subhaneke', 'ettehiyyatu', 'selam'],
            },
            {
              title: 'Son sünnet',
              text: 'Farzdan sonra 4 rekâtlık cumanın son sünneti, ilk sünneti gibi kılınır.',
            },
          ],
        },
        {
          type: 'text',
          text: 'Bazı camilerde bundan sonra 4 rekât zuhr-i âhir (son öğle) ve 2 rekât vaktin sünneti kılınır. Zuhr-i âhir, cumanın geçerliliğinden şüphe edilen durumlar için bazı Hanefî âlimlerinin ihtiyaten tavsiye ettiği bir namazdır; kılınması zorunlu değildir.',
        },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: 'Cuma namazının geçerli olması için, cumanın kendilerine farz olduğu kişilerden (o yerde yerleşik, hür, ergen erkeklerden) en az kırk kişinin bulunması şarttır; devlet başkanının izni şart değildir. İki hutbe arasında oturmak hutbenin şartlarındandır. Cumadan önce ve sonra, öğle namazında olduğu gibi ikişer veya dörder rekât sünnet kılınır.',
        },
      ],
    },
    {
      id: 'eid',
      category: 'special',
      title: 'Bayram Namazı',
      summary:
        'Ramazan ve Kurban bayramlarında kılınan, zâid tekbirli iki rekâtlık namaz.',
      blocks: [
        {
          type: 'text',
          text: 'Bayram namazı, Ramazan ve Kurban bayramlarının birinci günü, güneş doğup kerahat vakti çıktıktan sonra cemaatle kılınan iki rekâtlık bir namazdır. Hanefî mezhebinde, cuma namazı kendisine farz olan kişilere vâciptir. Ezan ve kamet okunmaz; hutbe namazdan sonra okunur.',
        },
        {
          type: 'steps',
          title: 'Bayram namazının kılınışı',
          items: [
            {
              title: 'Niyet ve iftitah tekbiri',
              text: '“Niyet ettim Allah rızası için Ramazan (veya Kurban) bayramı namazını kılmaya, uydum hazır olan imama” diye niyet edilir. İmamla birlikte tekbir alınır, eller bağlanır ve Sübhâneke okunur.',
              recitations: ['tekbir', 'subhaneke'],
            },
            {
              title: 'Birinci rekâtın zâid tekbirleri',
              text: 'İmamla birlikte eller kulak hizasına kaldırılarak üç kere tekbir alınır. Birinci ve ikinci tekbirden sonra eller yanlara salınır, üçüncüden sonra bağlanır. Tekbirler arasında üç kere “Sübhânallâh” diyecek kadar beklenir.',
              recitations: ['tekbir'],
            },
            {
              title: 'Kıraat, rükû ve secdeler',
              text: "İmam Eûzü-Besmele'den sonra Fâtiha'yı ve zamm-ı sureyi sesli okur, cemaat dinler. Rükû ve iki secde yapılır.",
            },
            {
              title: 'İkinci rekâtta kıraat',
              text: "Ayağa kalkılınca imam önce Fâtiha'yı ve zamm-ı sureyi okur.",
            },
            {
              title: 'İkinci rekâtın zâid tekbirleri',
              text: 'Kıraatten sonra eller kulak hizasına kaldırılarak üç kere tekbir alınır ve her birinden sonra eller yanlara salınır. Dördüncü tekbirde eller kaldırılmadan rükûya gidilir.',
              recitations: ['tekbir'],
            },
            {
              title: 'Son oturuş ve selam',
              text: 'Secdelerden sonra oturulur; Ettehiyyâtü, Salli-Bârik ve dualar okunup selam verilir. Ardından imam hutbe okur.',
              recitations: [
                'ettehiyyatu',
                'salliBarik',
                'rabbenaAtina',
                'rabbenagfirli',
                'selam',
              ],
            },
          ],
        },
        {
          type: 'text',
          text: "Kurban Bayramı'nda arefe günü sabah namazından bayramın dördüncü günü ikindi namazına kadar, her farz namazın ardından bir kere teşrik tekbiri getirmek vaciptir: “Allâhü ekber Allâhü ekber, lâ ilâhe illallâhü vallâhü ekber, Allâhü ekber ve lillâhi'l-hamd.”",
        },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: "Bayram namazı müekked sünnettir. Zâid tekbirler her iki rekâtta da kıraatten önce alınır: birinci rekâtta iftitah tekbirinden ve iftitah duasından sonra 7, ikinci rekâtta kalkış tekbirinden sonra 5 tekbir. Her tekbirde eller kaldırılır; tekbirlerin arasında “Sübhânallâhi ve'l-hamdü lillâhi ve lâ ilâhe illallâhü vallâhü ekber” gibi bir zikir söylenir.",
        },
      ],
    },
    {
      id: 'funeral',
      category: 'special',
      title: 'Cenaze Namazı',
      summary:
        'Vefat eden Müslüman için kılınan, dört tekbirli, rükûsuz ve secdesiz namaz.',
      blocks: [
        {
          type: 'text',
          text: "Cenaze namazı, vefat eden Müslüman için Allah'a yapılan bir duadır ve farz-ı kifâyedir: Bir kısım Müslümanların kılmasıyla diğerlerinin üzerinden sorumluluk düşer. Rükû ve secdesi yoktur, ayakta kılınır. Abdest, örtünme ve kıbleye dönme gibi şartlar bu namazda da gereklidir. Cenazenin yıkanmış olması ve imamın önünde bulunması gerekir.",
        },
        {
          type: 'list',
          title: 'Cenaze namazının farzları',
          items: [
            'Dört tekbir almak; her tekbir bir rekât yerindedir.',
            'Ayakta kılmak (kıyam).',
          ],
        },
        {
          type: 'steps',
          title: 'Cenaze namazının kılınışı',
          items: [
            {
              title: 'Niyet',
              text: '“Niyet ettim Allah rızası için şu cenaze namazını kılmaya, uydum hazır olan imama” diye niyet edilir. Cenazenin erkek, kadın veya çocuk olduğu belirtilebilir.',
            },
            {
              title: 'Birinci tekbir ve Sübhâneke',
              text: 'Eller kulak hizasına kaldırılarak tekbir alınır ve eller bağlanır. Sübhâneke okunur; ancak “ve teâlâ ceddük” kısmından sonra “ve celle senâük” (Senin övgün pek yücedir) ilave edilir.',
              recitations: ['tekbir', 'subhaneke'],
            },
            {
              title: 'İkinci tekbir ve salavat',
              text: 'Eller kaldırılmadan tekbir alınır; Salli ve Bârik duaları okunur.',
              recitations: ['tekbir', 'salliBarik'],
            },
            {
              title: 'Üçüncü tekbir ve cenaze duası',
              text: "Eller kaldırılmadan tekbir alınır ve cenaze duası okunur. Bu duayı bilmeyen, dua niyetiyle Rabbenâ âtinâ'yı ya da bildiği başka bir duayı okur.",
              recitations: ['tekbir', 'cenazeDuasi', 'rabbenaAtina'],
            },
            {
              title: 'Dördüncü tekbir ve selam',
              text: 'Eller kaldırılmadan tekbir alınır; bir şey okunmadan önce sağa, sonra sola selam verilir.',
              recitations: ['tekbir', 'selam'],
            },
          ],
        },
        {
          type: 'text',
          text: 'Hanefî mezhebinde yalnızca ilk tekbirde eller kaldırılır. İmam tekbirleri ve selamı sesli, cemaat gizli söyler; okunanların hepsi gizli okunur. Fâtiha, kıraat niyetiyle okunmaz; ancak dua niyetiyle okunabilir. Hanefîlere göre cenazesi hazır olmayan kişi için (gıyabi) cenaze namazı kılınmaz.',
        },
        { type: 'recitation', id: 'cenazeDuasi' },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: 'Birinci tekbirden sonra Fâtiha okumak farzdır; Sübhâneke okunmaz. İkinci tekbirden sonra salavat getirmek ve üçüncü tekbirden sonra ölü için dua etmek de farzdır. Dördüncü tekbirden sonra kısa bir dua edilip selam verilir. Her tekbirde eller kaldırılır. Uzakta vefat eden kişi için gıyabi cenaze namazı kılınabilir.',
        },
      ],
    },
    {
      id: 'qada',
      category: 'special',
      title: 'Kaza Namazı',
      summary:
        'Vaktinde kılınamayan namazların sonradan kılınması ve dikkat edilecek hususlar.',
      blocks: [
        {
          type: 'text',
          text: 'Vaktinde kılınmayan bir namazı vakti çıktıktan sonra kılmaya kaza denir. Bir namazı özürsüz olarak vaktinde kılmamak büyük günahtır; bunun için hem tövbe etmek hem de namazı kaza etmek gerekir. Uyku veya unutma gibi bir sebeple kaçırılan namaz, hatırlanınca kılınır.',
        },
        {
          type: 'list',
          title: 'Hangi namazlar kaza edilir?',
          items: [
            'Beş vakit namazın farzları kaza edilir.',
            'Hanefî mezhebinde vâcip olan vitir namazı da kaza edilir.',
            'Sünnet namazlar kaza edilmez. Yalnız sabah namazı, aynı günün öğle vakti girmeden (zevalden önce) kaza edilirse sünnetiyle birlikte kılınır.',
            'Cuma namazı kaza edilmez; kaçırılırsa o günün öğle namazı kılınır.',
          ],
        },
        {
          type: 'list',
          title: 'Niyet örnekleri',
          items: [
            'Niyet ettim Allah rızası için kılamadığım ilk sabah namazının farzını kaza etmeye.',
            'Niyet ettim Allah rızası için kılamadığım son öğle namazının farzını kaza etmeye.',
            'Niyet ettim Allah rızası için kılamadığım ilk vitir namazını kaza etmeye.',
          ],
        },
        {
          type: 'text',
          text: 'Çok sayıda kaza borcu olan ve bunların hangi günlere ait olduğunu bilmeyen kişi, niyetinde “kılamadığım ilk (veya son) sabah namazı” gibi bir belirleme yapar; böylece kıldığı her namaz sıradaki borcuna sayılır.',
        },
        {
          type: 'text',
          text: 'Kazaya kalmış namazı altı vakitten az olan kişi (sahib-i tertip), önce kaza namazını, sonra vaktin farzını kılmalıdır. Vakit daralmışsa, kaza borcu unutulmuşsa ya da kaza borcu altı vakit veya daha fazlaysa bu sıraya uymak gerekmez.',
        },
        {
          type: 'text',
          text: 'Kaza namazları kerahat vakitleri dışında her zaman kılınabilir. Rekât sayısı ve kılınışı, kaza edilen namazınki gibidir: Yolculukta kaçırılan dört rekâtlı farz iki rekât, mukimken kaçırılan ise yolculukta da dört rekât olarak kaza edilir.',
        },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: 'Farzların yanı sıra vitir ve vakitlere bağlı müekked sünnetlerin (revâtib) kaza edilmesi de sünnettir. Özürsüz olarak kaçırılan farzları geciktirmeden kaza etmek gerekir. Kaza namazı ile vaktin namazı arasında sıraya uymak farz değil, sünnettir.',
        },
      ],
    },
    {
      id: 'tarawih',
      category: 'special',
      title: 'Teravih Namazı',
      summary:
        'Ramazan gecelerinde yatsıdan sonra kılınan yirmi rekâtlık teravih namazı.',
      blocks: [
        {
          type: 'text',
          text: 'Teravih namazı, Ramazan ayına mahsus olan ve kadın-erkek herkes için müekked sünnet olan bir namazdır. Yatsının farzından sonra kılınır ve vakti sabah namazının vaktine kadar sürer. Camide cemaatle kılınması da sünnettir.',
        },
        {
          type: 'text',
          text: 'Teravih 20 rekâttır. İkişer rekât hâlinde, her iki rekâtta bir selam verilerek kılınması daha faziletlidir; dörder rekât hâlinde de kılınabilir. Her dört rekâttan sonra o dört rekât kadar bir süre oturulup dinlenilir (terviha); bu arada tesbih, salavat veya dua okunabilir.',
        },
        {
          type: 'steps',
          title: 'Teravihin kılınışı',
          items: [
            {
              title: 'Yatsı namazı',
              text: 'Önce yatsının farzı ve son sünneti kılınır.',
            },
            {
              title: 'Niyet',
              text: '“Niyet ettim Allah rızası için teravih namazını kılmaya” diye niyet edilir; cemaatle kılınıyorsa “uydum hazır olan imama” diye eklenir.',
            },
            {
              title: 'İkişer rekât',
              text: 'Her iki rekât, sabah namazının sünneti gibi kılınıp selam verilir. Cemaatle kılarken imam kıraati sesli okur.',
              recitations: [
                'tekbir',
                'subhaneke',
                'fatiha',
                'ettehiyyatu',
                'salliBarik',
                'selam',
              ],
            },
            {
              title: 'Dinlenme (terviha)',
              text: 'Her dört rekâttan sonra bir süre oturulup tesbih ve salavat getirilir.',
            },
            {
              title: 'Vitir',
              text: 'Yirmi rekât tamamlandıktan sonra vitir namazı cemaatle kılınır.',
              recitations: ['kunut1', 'kunut2'],
            },
          ],
        },
        {
          type: 'text',
          text: "Teravihte Kur'an'ı baştan sona okuyarak hatim yapmak faziletlidir. Bunu yapamayanlar kısa surelerle de kılabilir.",
        },
        {
          type: 'note',
          tone: 'shafii',
          title: 'Şafiî mezhebinde',
          text: "Teravih yine 20 rekâttır ve kılınışı aynıdır; ancak her iki rekâtta bir selam verilmesi şarttır, dört rekât tek selamla kılınırsa geçerli olmaz. Ramazan'ın ikinci yarısında vitrin son rekâtında kunut okunur.",
        },
      ],
    },
  ],

  recitations: {
    // ---------------------------------------------------------------- Sureler
    fatiha: {
      title: 'Fâtiha Sûresi',
      reading:
        "Bismillâhirrahmânirrahîm (1) Elhamdü lillâhi rabbi'l-âlemîn (2) Er-rahmâni'r-rahîm (3) Mâliki yevmi'd-dîn (4) İyyâke na'büdü ve iyyâke neste'în (5) İhdine's-sırâta'l-müstakîm (6) Sırâta'llezîne en'amte aleyhim ğayri'l-mağdûbi aleyhim ve le'd-dâllîn (7)",
      meaning:
        "Rahmân ve Rahîm olan Allah'ın adıyla. (1) Bütün övgüler, âlemlerin Rabbi olan Allah'a aittir. (2) O, rahmeti her şeyi kuşatan, merhameti sonsuz olandır. (3) Hesap ve karşılık gününün sahibidir. (4) Rabbimiz! Yalnız sana kulluk eder, yalnız senden yardım dileriz. (5) Bizi dosdoğru yola ilet; (6) nimet verdiğin kimselerin yoluna; gazabına uğrayanların ve yolunu şaşıranların yoluna değil. (7)",
      note: 'Namazın her rekâtında okunur. Sonunda sessizce “Âmin” denir.',
    },
    asr: {
      title: 'Asr Sûresi',
      reading:
        "Ve'l-asr (1) İnne'l-insâne le-fî husr (2) İlle'llezîne âmenû ve amilu's-sâlihâti ve tevâsav bi'l-hakkı ve tevâsav bi's-sabr (3)",
      meaning:
        'Zamana yemin olsun ki, (1) insan gerçekten büyük bir kayıp içindedir. (2) Ancak iman edip iyi ve doğru işler yapanlar, birbirlerine hakkı ve sabrı tavsiye edenler bunun dışındadır. (3)',
    },
    humeze: {
      title: 'Hümeze Sûresi',
      reading:
        "Veylün li-külli hümezetin lümezeh (1) Ellezî ceme'a mâlen ve addedeh (2) Yahsebü enne mâlehû ahledeh (3) Kellâ le-yünbezenne fi'l-hutameh (4) Ve mâ edrâke me'l-hutameh (5) Nâru'llâhi'l-mûkadeh (6) Elletî tettali'u ale'l-ef'ideh (7) İnnehâ aleyhim mu'sadeh (8) Fî amedin mümeddedeh (9)",
      meaning:
        "İnsanları arkadan çekiştiren ve yüzlerine karşı kusur arayan herkesin vay hâline! (1) O ki mal biriktirip durmadan sayar. (2) Malının kendisini ölümsüz kılacağını sanır. (3) Hayır! O, andolsun Hutame'ye atılacaktır. (4) Hutame'nin ne olduğunu sen nereden bileceksin? (5) Allah'ın alevlendirilmiş ateşidir; (6) yüreklere kadar işleyen bir ateş. (7) O ateş, onların üzerine kapatılmıştır; (8) uzatılmış sütunlar içinde. (9)",
    },
    fil: {
      title: 'Fil Sûresi',
      reading:
        "Elem tera keyfe fe'ale rabbüke bi-ashâbi'l-fîl (1) Elem yec'al keydehüm fî tadlîl (2) Ve ersele aleyhim tayran ebâbîl (3) Termîhim bi-hicâratin min siccîl (4) Fe-ce'alehüm ke-asfin me'kûl (5)",
      meaning:
        'Rabbinin fil sahiplerine ne yaptığını görmedin mi? (1) Onların kurdukları tuzağı boşa çıkarmadı mı? (2) Üzerlerine sürü sürü kuşlar gönderdi. (3) O kuşlar onlara pişmiş çamurdan taşlar atıyordu. (4) Sonunda onları yenip çiğnenmiş ekin yaprağına çevirdi. (5)',
    },
    kureys: {
      title: 'Kureyş Sûresi',
      reading:
        "Li-îlâfi kureyş (1) Îlâfihim rihlete'ş-şitâi ve's-sayf (2) Fe'l-ya'büdû rabbe hâze'l-beyt (3) Ellezî at'amehüm min cû'in ve âmenehüm min havf (4)",
      meaning:
        "Kureyş'e sağlanan güven ve alışkanlık için, (1) kış ve yaz yolculuklarına alıştırılmaları için, (2) onlar bu Evin (Kâbe'nin) Rabbine kulluk etsinler. (3) O Rab ki onları açlıktan kurtarıp doyurdu, korkudan emin kıldı. (4)",
    },
    maun: {
      title: 'Mâûn Sûresi',
      reading:
        "Era'eyte'llezî yükezzibü bi'd-dîn (1) Fe-zâlike'llezî yedu'u'l-yetîm (2) Ve lâ yehuddu alâ ta'âmi'l-miskîn (3) Fe-veylün li'l-musallîn (4) Ellezîne hüm an salâtihim sâhûn (5) Ellezîne hüm yürâûn (6) Ve yemne'ûne'l-mâ'ûn (7)",
      meaning:
        'Dini (hesap gününü) yalanlayanı gördün mü? (1) İşte o, yetimi itip kakan, (2) yoksulu doyurmaya teşvik etmeyendir. (3) Vay hâline o namaz kılanların ki, (4) namazlarını önemsemez, ondan gafil olurlar. (5) Onlar gösteriş yaparlar (6) ve en küçük yardımı bile esirgerler. (7)',
    },
    kevser: {
      title: 'Kevser Sûresi',
      reading:
        "İnnâ a'taynâke'l-kevser (1) Fe-salli li-rabbike ve'nhar (2) İnne şânieke hüve'l-ebter (3)",
      meaning:
        "Şüphesiz biz sana Kevser'i (tükenmeyen bol iyiliği) verdik. (1) Öyleyse Rabbin için namaz kıl ve kurban kes. (2) Asıl soyu kesik olan, sana kin besleyendir. (3)",
    },
    kafirun: {
      title: 'Kâfirûn Sûresi',
      reading:
        "Kul yâ eyyühe'l-kâfirûn (1) Lâ a'büdü mâ ta'büdûn (2) Ve lâ entüm âbidûne mâ a'büd (3) Ve lâ ene âbidün mâ abedtüm (4) Ve lâ entüm âbidûne mâ a'büd (5) Leküm dînüküm ve liye dîn (6)",
      meaning:
        'De ki: Ey inkâr edenler! (1) Ben sizin taptıklarınıza tapmam. (2) Siz de benim kulluk ettiğime kulluk edecek değilsiniz. (3) Ben de sizin taptıklarınıza tapacak değilim. (4) Siz de benim kulluk ettiğime kulluk edecek değilsiniz. (5) Sizin dininiz size, benim dinim bana. (6)',
    },
    nasr: {
      title: 'Nasr Sûresi',
      reading:
        "İzâ câe nasrullâhi ve'l-feth (1) Ve raeyte'n-nâse yedhulûne fî dînillâhi efvâcâ (2) Fe-sebbih bi-hamdi rabbike ve'stağfirh, innehû kâne tevvâbâ (3)",
      meaning:
        "Allah'ın yardımı ve zafer geldiğinde, (1) insanların bölük bölük Allah'ın dinine girdiğini gördüğünde, (2) Rabbini överek tesbih et ve O'ndan bağışlanma dile. Çünkü O, tövbeleri çokça kabul edendir. (3)",
    },
    tebbet: {
      title: 'Tebbet Sûresi',
      reading:
        "Tebbet yedâ ebî lehebin ve tebb (1) Mâ ağnâ anhü mâlühû ve mâ keseb (2) Se-yaslâ nâran zâte leheb (3) Ve'mraetühû hammâlete'l-hatab (4) Fî cîdihâ hablün min mesed (5)",
      meaning:
        "Ebû Leheb'in elleri kurusun; zaten kurudu da! (1) Ne malı ne de kazandıkları ona bir yarar sağladı. (2) O, alevli bir ateşe girecektir. (3) Odun taşıyıcısı olan karısı da; (4) boynunda hurma lifinden bükülmüş bir ip olduğu hâlde. (5)",
    },
    ihlas: {
      title: 'İhlâs Sûresi',
      reading:
        "Kul hüvallâhü ehad (1) Allâhü's-samed (2) Lem yelid ve lem yûled (3) Ve lem yekün lehû küfüven ehad (4)",
      meaning:
        "De ki: O, Allah'tır, tektir. (1) Allah Samed'dir; her şey O'na muhtaçtır, O hiçbir şeye muhtaç değildir. (2) O, doğurmamış ve doğmamıştır. (3) Hiçbir şey O'na denk değildir. (4)",
    },
    felak: {
      title: 'Felak Sûresi',
      reading:
        "Kul e'ûzü bi-rabbi'l-felak (1) Min şerri mâ halak (2) Ve min şerri ğâsikın izâ vekab (3) Ve min şerri'n-neffâsâti fi'l-ukad (4) Ve min şerri hâsidin izâ hased (5)",
      meaning:
        'De ki: Sabah aydınlığının Rabbine sığınırım; (1) yarattığı şeylerin kötülüğünden, (2) karanlığı çöktüğünde gecenin kötülüğünden, (3) düğümlere üfleyenlerin kötülüğünden (4) ve kıskandığı zaman kıskancın kötülüğünden. (5)',
    },
    nas: {
      title: 'Nâs Sûresi',
      reading:
        "Kul e'ûzü bi-rabbi'n-nâs (1) Meliki'n-nâs (2) İlâhi'n-nâs (3) Min şerri'l-vesvâsi'l-hannâs (4) Ellezî yüvesvisü fî sudûri'n-nâs (5) Mine'l-cinneti ve'n-nâs (6)",
      meaning:
        'De ki: İnsanların Rabbine sığınırım; (1) insanların Hükümdarına, (2) insanların İlahına; (3) sinsice vesvese verip geri çekilenin kötülüğünden; (4) o ki insanların gönüllerine vesvese sokar; (5) ister cinlerden ister insanlardan olsun. (6)',
    },
    rabbenaAtina: {
      title: 'Rabbenâ Âtinâ',
      reading:
        "Rabbenâ âtinâ fi'd-dünyâ haseneten ve fi'l-âhirati haseneten ve kınâ azâbe'n-nâr",
      meaning:
        'Rabbimiz! Bize dünyada da iyilik ve güzellik ver, ahirette de iyilik ve güzellik ver; bizi ateş azabından koru.',
      note: "Bakara sûresi 201. ayetteki duadır; namazın son oturuşunda Salli-Bârik'ten sonra okunur. Sesli kayıtta ayetin tamamı okunur; bu yüzden kayıt “ve minhüm men yekûlü” (Onlardan bazıları da şöyle der) sözleriyle başlar.",
    },
    rabbenagfirli: {
      title: 'Rabbenağfirlî',
      reading:
        "Rabbenâ'ğfir lî ve li-vâlideyye ve li'l-mü'minîne yevme yekûmü'l-hisâb",
      meaning:
        'Rabbimiz! Hesabın görüleceği gün beni, anne babamı ve bütün müminleri bağışla.',
      note: "İbrâhîm sûresi 41. ayetteki duadır; son oturuşta Rabbenâ âtinâ'dan sonra okunur.",
    },

    // ---------------------------------------------------------------- Dualar
    euzuBesmele: {
      title: 'Eûzü-Besmele',
      reading: "Eûzü billâhi mine'ş-şeytâni'r-racîm. Bismillâhirrahmânirrahîm.",
      meaning:
        "Kovulmuş şeytanın kötülüğünden Allah'a sığınırım. Rahmân ve Rahîm olan Allah'ın adıyla.",
      note: "Namazda: Birinci rekâtta Sübhâneke'den sonra Eûzü-Besmele, diğer rekâtlarda Fâtiha'dan önce yalnızca besmele sessizce okunur.",
    },
    tekbir: {
      title: 'Tekbir',
      reading: 'Allâhü ekber',
      meaning: 'Allah en büyüktür.',
      note: 'Namaza başlarken (iftitah tekbiri) ve namazda bir hareketten diğerine geçerken söylenir.',
    },
    subhaneke: {
      title: 'Sübhâneke',
      reading:
        "Sübhâneke'llâhümme ve bi-hamdik, ve tebârake'smük, ve teâlâ ceddük, ve lâ ilâhe ğayrük.",
      meaning:
        "Allah'ım! Seni her türlü eksiklikten uzak tutar ve överim. Adın ne mübarektir, şanın ne yücedir. Senden başka ilah yoktur.",
      note: 'Namazda: İftitah tekbirinden sonra birinci rekâtta okunur. “Ve celle senâük” (Senin övgün pek yücedir) ilavesi yalnızca cenaze namazında, “ve teâlâ ceddük” kısmından sonra okunur.',
    },
    rukuTesbih: {
      title: 'Rükû Tesbihi',
      reading: "Sübhâne rabbiye'l-azîm",
      meaning: 'Yüce Rabbimi her türlü eksiklikten uzak tutarım.',
      note: 'Namazda: Rükûda en az üç kere okunur.',
    },
    semiallah: {
      title: "Semi'allâhü li-men hamideh",
      reading: "Semi'allâhü li-men hamideh",
      meaning: 'Allah, kendisine hamd edeni işitir.',
      note: "Rükûdan doğrulurken söylenir. Cemaatle kılarken bunu imam söyler; cemaat yalnızca “Rabbenâ leke'l-hamd” der.",
    },
    rabbenaLekelHamd: {
      title: "Rabbenâ leke'l-hamd",
      reading: "Rabbenâ ve leke'l-hamd, hamden kesîran tayyiben mübâreken fîh",
      meaning:
        'Rabbimiz! Hamd sana mahsustur; çok, temiz ve bereketli bir hamd.',
      note: "Rükûdan doğrulup ayakta dururken okunur. Hanefî mezhebinde “Rabbenâ leke'l-hamd” demek yeterlidir; devamı hadislerde geçen bir ilavedir.",
    },
    secdeTesbih: {
      title: 'Secde Tesbihi',
      reading: "Sübhâne rabbiye'l-a'lâ",
      meaning: 'En yüce olan Rabbimi her türlü eksiklikten uzak tutarım.',
      note: 'Namazda: Secdede en az üç kere okunur.',
    },
    ettehiyyatu: {
      title: 'Ettehiyyâtü',
      reading:
        "Et-tehiyyâtü lillâhi ve's-salavâtü ve't-tayyibât. Es-selâmü aleyke eyyühe'n-nebiyyü ve rahmetullâhi ve berakâtüh. Es-selâmü aleynâ ve alâ ibâdillâhi's-sâlihîn. Eşhedü en lâ ilâhe illallâh ve eşhedü enne Muhammeden abdühû ve rasûlüh.",
      meaning:
        "Bütün saygı ve övgüler, bütün dualar ve güzel sözler Allah'a aittir. Ey Peygamber! Allah'ın selamı, rahmeti ve bereketleri senin üzerine olsun. Selam, bizim ve Allah'ın iyi kullarının üzerine olsun. Şahitlik ederim ki Allah'tan başka ilah yoktur; yine şahitlik ederim ki Muhammed O'nun kulu ve elçisidir.",
      note: 'Namazda: Her oturuşta okunur.',
    },
    salliBarik: {
      title: 'Salli - Bârik',
      reading:
        'Allâhümme salli alâ Muhammedin ve alâ âli Muhammed, kemâ salleyte alâ İbrâhîme ve alâ âli İbrâhîm, inneke hamîdün mecîd. Allâhümme bârik alâ Muhammedin ve alâ âli Muhammed, kemâ bârekte alâ İbrâhîme ve alâ âli İbrâhîm, inneke hamîdün mecîd.',
      meaning:
        "Allah'ım! İbrahim'e ve ailesine rahmet ettiğin gibi Muhammed'e ve ailesine de rahmet et; şüphesiz sen övülmeye layık olansın, şanı yüce olansın. Allah'ım! İbrahim'e ve ailesine bereket verdiğin gibi Muhammed'e ve ailesine de bereket ver; şüphesiz sen övülmeye layık olansın, şanı yüce olansın.",
      note: "Namazda: Son oturuşta Ettehiyyâtü'den sonra okunur. Allâhümme salli ve Allâhümme bârik duaları birlikte verilmiştir.",
    },
    selam: {
      title: 'Selam',
      reading: 'Es-selâmü aleyküm ve rahmetullâh',
      meaning: "Allah'ın selamı ve rahmeti üzerinize olsun.",
      note: 'Namazın sonunda baş önce sağa, sonra sola çevrilerek söylenir.',
    },
    kunut1: {
      title: 'Kunut Duası 1',
      reading:
        "Allâhümme innâ neste'înüke ve nestağfirüke ve nestehdîk, ve nü'minü bike ve netûbü ileyk, ve netevekkelü aleyk, ve nüsnî aleyke'l-hayra küllehû, neşkürüke ve lâ nekfürük, ve nahleu ve netrükü men yefcürük.",
      meaning:
        "Allah'ım! Senden yardım ister, bağışlanma ve hidayet dileriz. Sana inanır, sana tövbe eder ve sana güveniriz. Bütün iyiliklerle seni överiz. Sana şükreder, nankörlük etmeyiz. Sana karşı gelenleri bırakır, onlardan uzak dururuz.",
      note: 'Hanefî mezhebinde vitir namazının üçüncü rekâtında, kunut tekbirinden sonra okunur.',
    },
    kunut2: {
      title: 'Kunut Duası 2',
      reading:
        "Allâhümme iyyâke na'büdü, ve leke nusallî ve nescüdü, ve ileyke nes'â ve nahfidü, nercû rahmeteke ve nahşâ azâbeke, inne azâbeke bi'l-küffâri mülhık.",
      meaning:
        "Allah'ım! Yalnız sana kulluk ederiz; yalnız senin için namaz kılar ve secde ederiz. Sana koşar, sana yönelmekte acele ederiz. Rahmetini umar, azabından korkarız. Şüphesiz senin azabın inkâr edenlere ulaşacaktır.",
      note: 'Vitir namazında birinci kunut duasından hemen sonra okunur.',
    },
    shafiiKunut: {
      title: 'Şafiî Kunut Duası',
      reading:
        "Allâhümme'hdinî fî men hedeyt, ve âfinî fî men âfeyt, ve tevellenî fî men tevelleyt, ve bârik lî fî mâ a'tayt, ve kınî şerra mâ kadayt; fe-inneke takdî ve lâ yukdâ aleyk, innehû lâ yezillü men vâleyt, ve lâ ya'izzü men âdeyt, tebârekte rabbenâ ve teâleyt.",
      meaning:
        "Allah'ım! Hidayet verdiklerinle birlikte bana da hidayet ver; afiyet verdiklerinle birlikte bana da afiyet ver; dost edindiklerinle birlikte beni de dostluğuna al. Bana verdiklerini bereketli kıl; takdir ettiğin şeylerin kötülüğünden beni koru. Çünkü hükmeden sensin, sana karşı hüküm verilemez. Senin dost edindiğin zillete düşmez, düşman olduğun kimse de izzet bulmaz. Rabbimiz! Sen ne yücesin, her şeyin üstündesin.",
      note: 'Şafiî mezhebinde sabah namazının farzının ikinci rekâtında ve Ramazan ayının ikinci yarısında vitrin son rekâtında, rükûdan doğrulduktan sonra okunur.',
    },
    cenazeDuasi: {
      title: 'Cenaze Duası',
      reading:
        "Allâhümme'ğfir li-hayyinâ ve meyyitinâ, ve şâhidinâ ve ğâibinâ, ve sağîrinâ ve kebîrinâ, ve zekerinâ ve ünsânâ. Allâhümme men ahyeytehû minnâ fe-ahyihî ale'l-İslâm, ve men teveffeytehû minnâ fe-teveffehû ale'l-îmân. Allâhümme lâ tahrimnâ ecrahû ve lâ tudillenâ ba'dehû.",
      meaning:
        "Allah'ım! Dirimizi ve ölümüzü, burada olanımızı ve olmayanımızı, küçüğümüzü ve büyüğümüzü, erkeğimizi ve kadınımızı bağışla. Allah'ım! Aramızdan yaşattığını İslam üzere yaşat, canını aldığını iman üzere al. Allah'ım! Bizi onun sevabından mahrum bırakma ve ondan sonra bizi doğru yoldan ayırma.",
      note: 'Cenaze namazında üçüncü tekbirden sonra okunur.',
    },
    wuduBesmele: {
      title: 'Abdest Besmelesi',
      reading: 'Bismillâh',
      meaning: "Allah'ın adıyla.",
      note: 'Abdeste başlarken söylenir.',
    },
    wuduShahada: {
      title: 'Abdest Sonrası Şehadet',
      reading:
        'Eşhedü en lâ ilâhe illallâhü vahdehû lâ şerîke leh, ve eşhedü enne Muhammeden abdühû ve rasûlüh.',
      meaning:
        "Şahitlik ederim ki Allah'tan başka ilah yoktur; O tektir, ortağı yoktur. Yine şahitlik ederim ki Muhammed O'nun kulu ve elçisidir.",
      note: 'Abdest tamamlandıktan sonra okunur.',
    },
    wuduTevvabin: {
      title: 'Abdest Sonrası Dua',
      reading:
        "Allâhümme'c'alnî mine't-tevvâbîne ve'c'alnî mine'l-mütetahhirîn.",
      meaning:
        "Allah'ım! Beni çokça tövbe edenlerden eyle, beni temizlenenlerden eyle.",
      note: 'Abdestten sonra şehadetle birlikte okunur.',
    },
  },

  surahOrder: [
    'fatiha',
    'asr',
    'humeze',
    'fil',
    'kureys',
    'maun',
    'kevser',
    'kafirun',
    'nasr',
    'tebbet',
    'ihlas',
    'felak',
    'nas',
    'rabbenaAtina',
    'rabbenagfirli',
  ],

  duaOrder: [
    'euzuBesmele',
    'tekbir',
    'subhaneke',
    'rukuTesbih',
    'semiallah',
    'rabbenaLekelHamd',
    'secdeTesbih',
    'ettehiyyatu',
    'salliBarik',
    'selam',
    'kunut1',
    'kunut2',
    'shafiiKunut',
    'cenazeDuasi',
    'wuduBesmele',
    'wuduShahada',
    'wuduTevvabin',
  ],
};
