import { GuideContent } from '../types';

export const EN_GUIDE: GuideContent = {
  categories: {
    purification: {
      title: 'Purification',
      hint: 'Wudu, ghusl and tayammum',
    },
    knowledge: {
      title: 'Prayer Essentials',
      hint: 'Conditions, wajib and sunnah acts, what breaks the prayer',
    },
    howTo: {
      title: 'How to Pray',
      hint: 'Step-by-step guide to performing the prayer',
    },
    special: {
      title: 'Special Prayers',
      hint: 'Friday, Eid, funeral, make-up and tarawih prayers',
    },
    surahs: {
      title: 'Surahs in Prayer',
      hint: 'Short surahs commonly recited in prayer',
    },
    duas: {
      title: 'Prayer Supplications',
      hint: 'Phrases and supplications said in prayer and wudu',
    },
  },

  topics: [
    // ─────────────────────────── PURIFICATION ───────────────────────────
    {
      id: 'wudu',
      category: 'purification',
      title: 'Wudu (Ablution)',
      summary:
        'The washing that makes a person ready for prayer: its obligatory acts, its sunnahs, how to perform it and what breaks it.',
      blocks: [
        {
          type: 'text',
          text: "Wudu (ablution) is required before every prayer, before touching the Qur'an (the mushaf) and before tawaf (circling the Ka'bah). Once you have wudu, you can pray as many prayers as you like until something breaks it.",
        },
        {
          type: 'list',
          title: 'Obligatory (fard) acts of wudu in the Hanafi school',
          ordered: true,
          items: [
            'Washing the face once: from the hairline to below the chin, and from one earlobe to the other.',
            'Washing both arms once, up to and including the elbows.',
            'Wiping (mash) at least a quarter of the head with a wet hand.',
            'Washing both feet once, up to and including the ankles.',
          ],
        },
        {
          type: 'text',
          text: 'If even a small spot of the areas that must be washed stays dry, the wudu is not valid. Anything that stops water reaching the skin, such as nail polish, glue, paint or waterproof make-up, must be removed first. Henna and ink stains that are only colour do not matter.',
        },
        {
          type: 'list',
          title: 'Sunnahs of wudu',
          items: [
            'Making the intention (niyyah) to perform wudu for the sake of Allah.',
            "Beginning with 'Bismillah'.",
            'Washing the hands up to the wrists at the start.',
            'Cleaning the teeth with a miswak (tooth-stick), or with a finger if there is none.',
            'Rinsing the mouth three times and sniffing water into the nose three times.',
            'Washing each part three times.',
            'Wiping the whole head once, and wiping the ears.',
            'Passing water between the fingers and toes, and through a thick beard.',
            'Rubbing the limbs while washing them.',
            'Keeping to the order (face, arms, head, feet) and washing one part right after the other without a long break.',
            'Starting with the right side before the left.',
            'Not wasting water, even when at a flowing river.',
          ],
        },
        {
          type: 'steps',
          title: 'How to perform wudu',
          items: [
            {
              title: 'Intention and Bismillah',
              text: "Intend in your heart to perform wudu for the sake of Allah, and say 'Bismillah'.",
              recitations: ['wuduBesmele'],
            },
            {
              title: 'Wash the hands',
              text: 'Wash both hands up to the wrists three times, passing water between the fingers. Move or remove any ring so water reaches beneath it.',
            },
            {
              title: 'Rinse the mouth',
              text: 'With your right hand, take water into your mouth and rinse it well three times, using fresh water each time. Use a miswak or your finger to clean the teeth.',
            },
            {
              title: 'Rinse the nose',
              text: 'With your right hand, sniff water into the nose three times, and blow it out with your left hand.',
            },
            {
              title: 'Wash the face',
              text: 'Wash the whole face three times, from the hairline to below the chin and from ear to ear. Pass wet fingers through a thick beard.',
            },
            {
              title: 'Wash the arms',
              text: 'Wash the right arm from the fingertips up to and including the elbow three times, then the left arm in the same way.',
            },
            {
              title: 'Wipe the head',
              text: 'Wet your hands and wipe over the head once. Wiping a quarter of the head is obligatory; wiping the whole head is sunnah.',
            },
            {
              title: 'Wipe the ears and neck',
              text: 'Wipe the inside of the ears with the index fingers and the back of the ears with the thumbs. Many Hanafi scholars also recommend wiping the back of the neck with the backs of the fingers; others do not consider this part of the sunnah.',
            },
            {
              title: 'Wash the feet',
              text: 'Wash the right foot up to and including the ankle three times, passing the little finger between the toes; then wash the left foot in the same way.',
            },
            {
              title: 'Supplication after wudu',
              text: "When you finish, it is recommended to look up, say the testimony of faith and then ask Allah to make you among those who repent and purify themselves. Praying two rak'ahs after wudu is also recommended.",
              recitations: ['wuduShahada', 'wuduTevvabin'],
            },
          ],
        },
        {
          type: 'list',
          title: 'What breaks wudu (Hanafi)',
          items: [
            'Anything that comes out of the front or back private parts: urine, stool, wind, wadi, madhy, etc.',
            'Blood, pus or fluid that flows out of the body beyond the spot where it appeared.',
            'Vomiting a mouthful.',
            'Bleeding from the mouth when the blood is equal to or more than the saliva.',
            'Sleeping lying down or leaning on something in a way that you would fall if it were removed.',
            'Losing consciousness through fainting, madness or intoxication.',
            "Laughing out loud in a prayer that has ruku' and sujud (for an adult). This breaks both the prayer and the wudu.",
          ],
        },
        {
          type: 'text',
          text: 'In the Hanafi school, touching your private parts or touching a person of the opposite sex does not break wudu. Dozing while sitting firmly, or a small amount of blood that does not flow, also does not break it.',
        },
        {
          type: 'note',
          tone: 'info',
          title: 'Wiping over khuffs (leather socks)',
          text: 'If you put on khuffs (waterproof leather socks covering the ankles) after a complete wudu, you may later wipe over them instead of washing the feet. Wet the fingers and wipe the top of each khuff at least three fingers wide. The period is one day and night (24 hours) for a resident and three days and nights for a traveller, counted from the first time the wudu breaks after putting them on. Wiping ends when the period expires, when a khuff is removed, or when water reaches most of the foot. Ghusl always requires removing them. Most scholars do not allow wiping over ordinary thin cloth socks.',
        },
        {
          type: 'note',
          tone: 'warning',
          title: 'People with a continuous excuse',
          text: "Someone who cannot stop a continuous flow (such as constant bleeding, urine leakage or wind) for the length of a prayer is considered excused (ma'dhur). They make wudu once for each prayer time and may pray with it until that time ends, even if the flow continues.",
        },
        {
          type: 'note',
          tone: 'shafii',
          title: "In the Shafi'i school",
          text: 'Wudu has six obligatory acts: the intention (made when starting to wash the face), washing the face, washing the arms including the elbows, wiping any part of the head (even a few hairs is enough), washing the feet including the ankles, and keeping this order. Touching the skin of an adult non-mahram person of the opposite sex breaks wudu, as does touching the private parts of a person with the palm or inner fingers. Bleeding, vomiting and laughing in prayer do not break wudu, and sleeping while seated firmly on the ground does not break it either.',
        },
      ],
    },
    {
      id: 'ghusl',
      category: 'purification',
      title: 'Ghusl (Full Bath)',
      summary:
        'The full-body washing required after major impurity: when it is needed, its obligatory acts and the sunnah way of performing it.',
      blocks: [
        {
          type: 'text',
          text: "Ghusl is washing the entire body in a particular way. A person who needs ghusl may not pray, touch the mushaf, recite the Qur'an, enter a mosque or perform tawaf until they have done it.",
        },
        {
          type: 'list',
          title: 'Ghusl is obligatory after',
          items: [
            'Janabah (major ritual impurity): sexual intercourse, even without ejaculation, or a discharge of semen with desire, including in a wet dream.',
            'The end of menstruation (hayd).',
            'The end of bleeding after childbirth (nifas).',
          ],
        },
        {
          type: 'text',
          text: 'Ghusl is sunnah (recommended) for the Friday prayer, the two Eid prayers, putting on ihram for Hajj or Umrah, and standing at Arafah. A person who embraces Islam is recommended to take a ghusl, and must do so if they were in a state of janabah.',
        },
        {
          type: 'list',
          title: 'Obligatory (fard) acts of ghusl in the Hanafi school',
          ordered: true,
          items: [
            'Rinsing the whole mouth (madmadah).',
            'Rinsing the nose up to the soft bone (istinshaq).',
            "Washing the whole body so that not even a hair's breadth remains dry.",
          ],
        },
        {
          type: 'text',
          text: 'Take care that water reaches the navel, the ear holes, the roots of the hair, under rings and earrings and between the toes. A woman with braided hair does not have to undo the braids if water reaches the roots of the hair.',
        },
        {
          type: 'steps',
          title: 'The sunnah way of performing ghusl',
          items: [
            {
              title: 'Intention and Bismillah',
              text: "Intend to perform ghusl to remove major impurity and say 'Bismillah'.",
              recitations: ['wuduBesmele'],
            },
            {
              title: 'Wash hands and private parts',
              text: 'Wash the hands up to the wrists, then wash the private parts and any impurity on the body.',
            },
            {
              title: 'Make wudu',
              text: 'Perform a full wudu as for prayer, including rinsing the mouth and nose. If you are standing where water collects, you may leave washing the feet until the end.',
            },
            {
              title: 'Pour water over the body',
              text: 'Pour water over the head three times, then over the right shoulder three times and the left shoulder three times, rubbing the body so that water reaches everywhere.',
            },
            {
              title: 'Wash the feet',
              text: 'Move away from where the water collected and wash the feet, if you have not already done so.',
            },
          ],
        },
        {
          type: 'note',
          tone: 'info',
          text: 'A complete ghusl also counts as wudu. You may pray after it without a separate wudu, as long as nothing that breaks wudu happened during or after the bath.',
        },
        {
          type: 'note',
          tone: 'shafii',
          title: "In the Shafi'i school",
          text: 'Ghusl has two obligatory acts: the intention and washing the whole body (skin and hair). Rinsing the mouth and nose is sunnah, not obligatory, so a ghusl without them is still valid.',
        },
      ],
    },
    {
      id: 'tayammum',
      category: 'purification',
      title: 'Tayammum (Dry Ablution)',
      summary:
        'Purifying with clean earth when water cannot be found or cannot be used: when it is allowed and how to do it.',
      blocks: [
        {
          type: 'text',
          text: 'Tayammum replaces wudu or ghusl when water cannot be used. It is a mercy and an easing from Allah, and a prayer performed with a valid tayammum does not need to be repeated later.',
        },
        {
          type: 'list',
          title: 'Tayammum is allowed when',
          items: [
            'There is no water within about one mile (roughly 2 km), or you cannot reach it.',
            'Using water would cause illness, make an illness worse or slow down healing, according to experience or a reliable doctor.',
            'It is so cold that using water would cause harm and there is no way to warm it.',
            'Going to the water is dangerous because of an enemy, a wild animal and so on.',
            'The available water is needed for drinking, for yourself, others or animals.',
          ],
        },
        {
          type: 'list',
          title: 'Obligatory (fard) acts of tayammum (Hanafi)',
          ordered: true,
          items: [
            'The intention: unlike wudu, tayammum is not valid without it.',
            'Striking the hands on clean earth and wiping the whole face.',
            'Striking the hands on clean earth again and wiping both arms up to and including the elbows.',
          ],
        },
        {
          type: 'text',
          text: 'In the Hanafi school, tayammum may be done with anything that belongs to the earth: soil, sand, stone, unglazed brick, lime, plaster or clean dust on a wall. It is not done with things that burn or melt, such as wood, metal, glass, plants or ash.',
        },
        {
          type: 'steps',
          title: 'How to perform tayammum',
          items: [
            {
              title: 'Intention',
              text: "Intend to perform tayammum to be able to pray (to remove minor impurity, or major impurity, or both), and say 'Bismillah'. The same tayammum is used in place of wudu and in place of ghusl.",
              recitations: ['wuduBesmele'],
            },
            {
              title: 'First strike: the face',
              text: 'Remove any ring, roll up the sleeves, strike the palms lightly on clean earth, move them back and forth, shake off the excess and wipe the whole face once.',
            },
            {
              title: 'Second strike: the arms',
              text: 'Strike the earth again. With the left hand, wipe the right arm from the fingertips to the elbow, including the elbow; then wipe the left arm with the right hand. Pass the fingers of one hand between those of the other.',
            },
          ],
        },
        {
          type: 'list',
          title: 'What invalidates tayammum',
          items: [
            'Everything that breaks wudu (and, for a tayammum done in place of ghusl, everything that requires ghusl).',
            'Finding water that you are able to use.',
            'The end of the excuse that allowed it, for example recovering from the illness.',
          ],
        },
        {
          type: 'text',
          text: 'In the Hanafi school, tayammum may be done before the prayer time begins, and one tayammum can be used for as many prayers, fard or otherwise, as you wish until it is invalidated.',
        },
        {
          type: 'note',
          tone: 'shafii',
          title: "In the Shafi'i school",
          text: 'Tayammum is only valid with pure earth that has dust (turab), or sand with dust in it; stone or brick without dust is not enough. It may be performed only after the prayer time has begun, and a separate tayammum is needed for each obligatory prayer. With one tayammum you may pray one fard prayer and as many voluntary prayers as you wish.',
        },
      ],
    },

    // ─────────────────────────── KNOWLEDGE ───────────────────────────
    {
      id: 'conditions',
      category: 'knowledge',
      title: 'Conditions and Pillars of Prayer',
      summary:
        'The twelve obligations of the prayer: six outer conditions before it and six inner pillars within it.',
      blocks: [
        {
          type: 'text',
          text: 'The obligatory (fard) parts of the prayer are traditionally taught in the Hanafi school as twelve: six conditions outside the prayer (shurut) that must be met before starting and kept until the end, and six pillars inside the prayer (arkan). If any one of them is missing, the prayer is not valid, whether it was left out on purpose or by forgetting.',
        },
        {
          type: 'list',
          title: 'Outer conditions (shurut)',
          ordered: true,
          items: [
            'Purity from hadath: having wudu, and ghusl if it is required (or tayammum in their place).',
            'Purity from najasah (filth): the body, clothes and the place of prayer must be clean of impurities such as urine, blood or excrement.',
            "Covering the 'awrah: for men, from the navel to below the knees; for women, the whole body except the face, the hands and (according to the Hanafi school) the feet.",
            "Facing the qiblah (the direction of the Ka'bah in Makkah). If you cannot find out the direction, try your best to work it out and pray in the direction you decide on.",
            'Time: the prayer must be performed within its time; a prayer performed before its time is not valid.',
            'Intention (niyyah): knowing in your heart which prayer you are about to perform.',
          ],
        },
        {
          type: 'list',
          title: 'Inner pillars (arkan)',
          ordered: true,
          items: [
            "The opening takbir (takbirat al-ihram): saying 'Allahu akbar' to begin the prayer. (Strictly, Hanafi scholars count it as a condition, but it is usually taught together with the pillars.)",
            'Standing (qiyam) in fard and wajib prayers for someone who is able to stand.',
            "Recitation (qira'ah): reciting at least one verse of the Qur'an, in two rak'ahs of fard prayers and in every rak'ah of witr, sunnah and voluntary prayers. (Some Hanafi scholars say three short verses.)",
            "Ruku' (bowing): bending so that the hands can reach the knees.",
            "Sujud (prostration): placing the forehead on the ground, twice in every rak'ah.",
            "The final sitting (qa'dah akhirah): sitting at the end of the prayer for as long as it takes to recite the Tashahhud.",
          ],
        },
        {
          type: 'note',
          tone: 'info',
          text: "Someone who cannot stand may pray sitting, and someone who cannot sit may pray lying down, indicating ruku' and sujud with the head. Sunnah and voluntary prayers may be prayed sitting even by someone who can stand, but with half the reward.",
        },
        {
          type: 'note',
          tone: 'shafii',
          title: "In the Shafi'i school",
          text: "The pillars of prayer are usually counted as thirteen: the intention, the opening takbir, standing in a fard prayer, reciting al-Fatiha in every rak'ah (including behind an imam), ruku', rising up straight from ruku' (i'tidal), the two prostrations, sitting between them, the final Tashahhud, sitting for it, sending salawat on the Prophet in the final sitting, the first salam, and keeping this order. Tuma'ninah (staying still for a moment in ruku', i'tidal, sujud and the sitting between them) is also obligatory; some books list it separately, so the count is sometimes given as 17. In the Shafi'i school a woman's feet are also part of the 'awrah in prayer.",
        },
      ],
    },
    {
      id: 'times',
      category: 'knowledge',
      title: "Prayer Times and Rak'ahs",
      summary:
        "When each of the five daily prayers is performed, how many rak'ahs each has, and the times when praying is disliked.",
      blocks: [
        {
          type: 'text',
          text: 'Each of the five daily prayers has a set time, determined by the position of the sun. A prayer performed after its time has ended is a make-up (qada) prayer.',
        },
        {
          type: 'list',
          title: 'The five prayers and their times',
          items: [
            'Fajr (dawn): from true dawn (when light spreads across the horizon) until sunrise.',
            "Dhuhr (noon): from just after the sun passes its highest point until the shadow of an object becomes twice its length (Abu Hanifa); according to Abu Yusuf, Imam Muhammad and the other schools, until the shadow equals the object's length. Timetables may follow either view.",
            'Asr (afternoon): from the end of Dhuhr time until sunset. Delaying it until the sun turns yellow is disliked.',
            'Maghrib (sunset): from sunset until the twilight disappears.',
            'Isha (night): from the disappearance of the twilight until true dawn. Witr is prayed after Isha within the same time.',
          ],
        },
        {
          type: 'list',
          title: "Rak'ahs of each prayer (Hanafi)",
          items: [
            'Fajr: 2 sunnah, then 2 fard.',
            'Dhuhr: 4 sunnah, then 4 fard, then 2 sunnah.',
            "Asr: 4 sunnah (non-emphasized, ghayr mu'akkadah), then 4 fard.",
            'Maghrib: 3 fard, then 2 sunnah.',
            'Isha: 4 sunnah (non-emphasized), then 4 fard, then 2 sunnah, then 3 witr (wajib).',
          ],
        },
        {
          type: 'text',
          text: "The sunnah of Fajr is the most strongly emphasized of all sunnah prayers. The sunnahs of Dhuhr, Maghrib and the 2 after Isha are emphasized (mu'akkadah): the Prophet (peace be upon him) almost never left them. The sunnah before Asr and the 4 before Isha are non-emphasized: rewarding, but he sometimes left them.",
        },
        {
          type: 'list',
          title: 'Times when prayer is not allowed',
          items: [
            "From sunrise until the sun has risen about a spear's length (roughly 45 minutes after sunrise).",
            'When the sun is at its highest point, shortly before Dhuhr begins.',
            "When the sun turns pale yellow before sunset, until it has set. Only that day's Asr may still be completed then if it was delayed, though delaying it was wrong.",
          ],
        },
        {
          type: 'text',
          text: 'In these three times no prayer is performed in the Hanafi school, including make-up prayers and sajdat at-tilawah (prostration of recitation). In addition, voluntary prayers are disliked after praying the fard of Fajr until sunrise and after praying the fard of Asr until sunset; make-up prayers and funeral prayers may still be performed then.',
        },
        {
          type: 'note',
          tone: 'shafii',
          title: "In the Shafi'i school",
          text: "Asr time begins when the shadow of an object equals its length (in addition to its shadow at noon), so Asr starts earlier than the Hanafi time used by some timetables. Witr is a strongly recommended sunnah, not wajib; it can be from 1 to 11 rak'ahs (an odd number), usually prayed as 2 + 1 with separate salams. The emphasized sunnahs are 2 before Fajr, 2 before and 2 after Dhuhr, 2 after Maghrib and 2 after Isha; 4 before Dhuhr, 4 before Asr and 2 before Maghrib are also recommended. Prayers that have a cause, such as make-up prayers, the prayer on entering a mosque and funeral prayers, may be performed in the disliked times.",
        },
      ],
    },
    {
      id: 'wajib',
      category: 'knowledge',
      title: 'Wajib Acts of Prayer',
      summary:
        'Acts that are required in the Hanafi school but below the level of fard; forgetting one is made up with sajdat as-sahw.',
      blocks: [
        {
          type: 'text',
          text: 'In the Hanafi school, wajib is a level between fard and sunnah. If a wajib act of the prayer is left out by forgetting, the prayer is still valid but the prostration of forgetfulness (sajdat as-sahw) must be performed. If it is left out on purpose, sajdat as-sahw does not make up for it: the prayer is deficient and should be repeated.',
        },
        {
          type: 'list',
          title: 'The wajib acts of prayer (Hanafi)',
          items: [
            "Saying the words 'Allahu akbar' for the opening takbir.",
            "Reciting al-Fatiha in every rak'ah, except the 3rd and 4th rak'ahs of fard prayers, where it is sunnah.",
            "Adding a surah, or at least three short verses or one long verse, after al-Fatiha in the first two rak'ahs of fard prayers and in every rak'ah of witr, sunnah and voluntary prayers.",
            'Reciting al-Fatiha before the additional surah.',
            "Doing the recitation of fard prayers in the first two rak'ahs.",
            "Tuma'ninah (ta'dil al-arkan): staying still for a moment in ruku', sujud, in standing after ruku' (qawmah) and in sitting between the prostrations (jalsah). (Abu Yusuf considered it fard.)",
            'Placing the nose on the ground together with the forehead in sujud.',
            "Performing the second sajdah of each rak'ah right after the first, and keeping the proper order of acts that repeat in each rak'ah.",
            "Sitting for the first sitting (qa'dah ula) in prayers of three or four rak'ahs.",
            'Reciting the Tashahhud in both the first and the final sitting.',
            "Standing up for the third rak'ah without delay after the Tashahhud of the first sitting in fard prayers.",
            "Ending the prayer with the word 'as-salam'.",
            "Reciting the qunut in the third rak'ah of witr, and the takbir before it.",
            'The extra takbirs in the two Eid prayers.',
            "The imam reciting aloud in loud prayers (Fajr, the first two rak'ahs of Maghrib and Isha, Friday, Eid, tarawih and witr in Ramadan) and silently in silent prayers (Dhuhr and Asr).",
            'The follower remaining silent while the imam recites, and following the imam.',
          ],
        },
        {
          type: 'note',
          tone: 'shafii',
          title: "In the Shafi'i school",
          text: "There is no wajib category in the Shafi'i school; every act of prayer is either a pillar (fard) or a sunnah. Some sunnahs, called ab'ad (such as the first Tashahhud and the qunut in Fajr), are compensated with sajdat as-sahw if left out; the other sunnahs (hay'at) do not require it. Many acts that are wajib for Hanafis, such as reciting al-Fatiha, are pillars for Shafi'is, so leaving them out invalidates the rak'ah.",
        },
      ],
    },
    {
      id: 'sunnah',
      category: 'knowledge',
      title: 'Sunnah Acts of Prayer',
      summary:
        'The practices of the Prophet (peace be upon him) that complete and beautify the prayer.',
      blocks: [
        {
          type: 'text',
          text: 'Leaving out a sunnah act does not invalidate the prayer and does not require sajdat as-sahw, but it reduces its reward and leaving sunnahs out on purpose is blameworthy.',
        },
        {
          type: 'list',
          title: 'Sunnahs of prayer (Hanafi)',
          items: [
            'Raising the hands with the opening takbir: men raise them so the thumbs touch the earlobes, palms facing the qiblah; women raise them to shoulder level.',
            'Placing the right hand over the left: men below the navel, gripping the left wrist with the thumb and little finger; women on the chest, without gripping.',
            "Reciting Subhanaka in the first rak'ah.",
            "Saying the Ta'awwudh (A'udhu billah) in the first rak'ah and the basmala silently at the start of al-Fatiha in every rak'ah.",
            "Saying 'Amin' silently after al-Fatiha.",
            "Saying 'Allahu akbar' at each change of position.",
            "Saying 'Subhana Rabbiyal-'azim' at least three times in ruku' and 'Subhana Rabbiyal-a'la' at least three times in sujud.",
            "In ruku', holding the knees with spread fingers and keeping the back and head level (for men).",
            "Saying 'Sami'allahu liman hamidah' when rising from ruku' (imam and someone praying alone) and 'Rabbana lakal-hamd' (follower and someone praying alone).",
            'Going down into sujud knees first, then hands, then nose and forehead, and rising in the reverse order.',
            'For men, sitting on the left foot laid flat with the right foot upright, toes pointing to the qiblah (iftirash), in both sittings.',
            'Reciting the Salawat (Allahumma salli and barik) and a supplication after the Tashahhud in the final sitting.',
            'Turning the head to the right and then to the left with the salam.',
            'Looking at the place of prostration while standing, and keeping a natural gap of about four fingers between the feet.',
          ],
        },
        {
          type: 'note',
          tone: 'shafii',
          title: "In the Shafi'i school",
          text: "The hands are placed below the chest and above the navel. The hands are raised not only with the opening takbir but also before going into ruku', when rising from ruku', and when standing up after the first Tashahhud. The basmala is a verse of al-Fatiha and must be recited; in loud prayers it is recited aloud. 'Amin' is said aloud after al-Fatiha in loud prayers, by both the imam and the followers. A short sitting (jalsat al-istirahah) is recommended before standing up for the 2nd and 4th rak'ahs, and in the final sitting one sits with the left foot under the right leg and the seat on the ground (tawarruk). The qunut is recited in the second rak'ah of Fajr every day.",
        },
      ],
    },
    {
      id: 'invalidators',
      category: 'knowledge',
      title: 'What Breaks the Prayer',
      summary:
        'Actions that invalidate the prayer so that it must be repeated, and actions that are disliked in prayer.',
      blocks: [
        {
          type: 'list',
          title: 'Things that invalidate the prayer (Hanafi)',
          items: [
            'Speaking, even a single word, whether on purpose, by mistake or by forgetting.',
            'Eating or drinking anything, even a little.',
            "Excessive movement ('amal kathir): movement such that someone watching would think you are not praying.",
            'Turning the chest away from the qiblah without an excuse.',
            'Laughing so that you hear yourself; laughing out loud also breaks the wudu.',
            'Anything that breaks the wudu.',
            "Leaving out any of the conditions or pillars, such as uncovering a quarter of a limb of the 'awrah for as long as it takes to perform one pillar.",
            'Groaning, sighing or crying out loud with audible letters because of pain or a worldly matter. Crying out of fear of Allah does not break the prayer.',
            'Clearing the throat without need so that letters are produced.',
            "Answering someone, returning a greeting, or saying 'Yarhamukallah' to someone who sneezes.",
            'Making a mistake in recitation that badly corrupts the meaning.',
            'A follower standing ahead of the imam, or completing a whole pillar before the imam.',
          ],
        },
        {
          type: 'list',
          title: 'Disliked (makruh) acts in prayer',
          items: [
            'Playing with clothes, hair, beard or the body without need.',
            'Cracking the knuckles, or putting the hands on the hips.',
            'Turning the head to look around; looking up at the sky.',
            'Closing the eyes without a reason.',
            'Yawning without trying to hold it back or covering the mouth.',
            'Praying while needing the toilet, or when food you want has been served.',
            'Praying with sleeves rolled up or in work clothes you would not wear to meet people.',
            'For men, laying the forearms flat on the ground in sujud.',
            'Wiping dust from the forehead during the prayer.',
            'Praying facing a picture of a living being, or a place that distracts you.',
            "Reciting the Qur'an in ruku' or sujud.",
            "Hurrying through the prayer without tuma'ninah.",
          ],
        },
        {
          type: 'note',
          tone: 'warning',
          text: 'Walking in front of someone who is praying (between them and their place of prostration or their sutrah) is a serious sin. If you pray where people pass, place a sutrah (an object at least about a forearm high) in front of you.',
        },
        {
          type: 'note',
          tone: 'shafii',
          title: "In the Shafi'i school",
          text: 'A few words spoken by forgetting, or by someone who did not know it was forbidden, do not invalidate the prayer. Excessive movement is usually defined as three consecutive large movements. Laughing breaks the prayer but not the wudu.',
        },
      ],
    },
    {
      id: 'sajdahSahw',
      category: 'knowledge',
      title: 'Sajdat as-Sahw (Prostration of Forgetfulness)',
      summary:
        'Two extra prostrations at the end of the prayer that make up for a wajib act left out or delayed by mistake.',
      blocks: [
        {
          type: 'list',
          title: 'When is it performed? (Hanafi)',
          items: [
            'When a wajib act is left out by forgetting, e.g. not reciting al-Fatiha or the additional surah, or not sitting for the first sitting.',
            'When a fard or wajib act is delayed, e.g. remaining silent and thinking for as long as a pillar takes, or reciting something after the Tashahhud in the first sitting (such as the Salawat) in a fard prayer.',
            "When a fard act is repeated or added by mistake, e.g. an extra ruku', or doing three prostrations.",
            'When the order of acts is changed, e.g. bowing before reciting the surah.',
            'When the imam recites aloud in a silent prayer or silently in a loud prayer.',
          ],
        },
        {
          type: 'text',
          text: 'However many mistakes there were, sajdat as-sahw is performed only once. A follower does not perform it for his own mistake behind the imam, but follows the imam if the imam performs it.',
        },
        {
          type: 'steps',
          title: 'How to perform it (Hanafi)',
          items: [
            {
              title: 'Tashahhud in the final sitting',
              text: 'In the final sitting, recite only the Tashahhud.',
              recitations: ['ettehiyyatu'],
            },
            {
              title: 'Salam to the right',
              text: 'Give salam to the right side only.',
              recitations: ['selam'],
            },
            {
              title: 'Two prostrations',
              text: "Say 'Allahu akbar' and go into sujud, saying 'Subhana Rabbiyal-a'la' three times; sit up, then prostrate a second time in the same way and sit up again.",
              recitations: ['tekbir', 'secdeTesbih'],
            },
            {
              title: 'Complete the sitting',
              text: 'Recite the Tashahhud, the Salawat and the supplications again.',
              recitations: [
                'ettehiyyatu',
                'salliBarik',
                'rabbenaAtina',
                'rabbenagfirli',
              ],
            },
            {
              title: 'Salam',
              text: 'End the prayer by giving salam to the right and then to the left.',
              recitations: ['selam'],
            },
          ],
        },
        {
          type: 'list',
          title: 'Common cases',
          items: [
            'You forgot the first sitting and started to stand: if you are still closer to sitting, sit back down (no sajdat as-sahw is needed); if you have stood up fully, do not go back, but perform sajdat as-sahw at the end.',
            "You sat in the 4th rak'ah, then stood up for a 5th by mistake: sit back down as soon as you remember, if you have not yet prostrated, and perform sajdat as-sahw. If you already prostrated in the 5th, add a 6th rak'ah; the fard is valid, the extra two rak'ahs count as voluntary, and you perform sajdat as-sahw.",
            "You did not sit in the 4th rak'ah and stood up for a 5th: return and sit if you have not yet prostrated, and perform sajdat as-sahw. If you already prostrated, the fard is not valid; add a 6th rak'ah so that it becomes a voluntary prayer, and pray the fard again.",
            "You are unsure how many rak'ahs you have prayed: if this is rare for you, start the prayer again. If it happens often, go with what you think most likely; if you cannot decide, take the smaller number, sit at the end of each possible final rak'ah, and perform sajdat as-sahw.",
          ],
        },
        {
          type: 'note',
          tone: 'info',
          text: 'Some Hanafi scholars say salam is given to both sides before the two prostrations; giving salam to the right only is the more common practice.',
        },
        {
          type: 'note',
          tone: 'shafii',
          title: "In the Shafi'i school",
          text: "Sajdat as-sahw is performed before the salam: in the final sitting, after the Tashahhud, the Salawat and the supplications, you make two prostrations and then give the salam, without repeating the Tashahhud. It is done when an ab'ad sunnah (such as the first Tashahhud or the Fajr qunut) is left out, when something is added by mistake that would invalidate the prayer if done on purpose, or when you are unsure of the number of rak'ahs (you take the smaller number).",
        },
      ],
    },

    // ─────────────────────────── HOW TO PRAY ───────────────────────────
    {
      id: 'preparation',
      category: 'howTo',
      title: 'Preparing for Prayer',
      summary:
        'What to check before starting: purity, covering, the qiblah, the time and the intention.',
      blocks: [
        {
          type: 'list',
          title: 'Before you begin',
          ordered: true,
          items: [
            'Purity: make sure you have wudu (and ghusl if needed), and that your body, clothes and the place of prayer are clean.',
            'Covering: men cover at least from the navel to below the knees (covering the shoulders is also recommended); women cover the whole body except the face, the hands and the feet.',
            "Qiblah: stand facing the direction of the Ka'bah. Use a compass, a qiblah app or the direction of a mosque's mihrab.",
            'Time: make sure the time of the prayer has begun and has not ended.',
            'Intention: know in your heart which prayer you are going to perform.',
          ],
        },
        {
          type: 'text',
          text: "The intention is made in the heart; it is enough to know which prayer you are praying. Saying it with the tongue as well is considered good in the Hanafi school, as it helps the heart to focus. For fard and wajib prayers you must specify the prayer (e.g. 'today's Dhuhr'); for sunnah prayers a general intention to pray is enough.",
        },
        {
          type: 'list',
          title: 'Examples of intention',
          items: [
            "Fard: 'I intend to pray the two rak'ahs fard of today's Fajr for the sake of Allah.'",
            "Sunnah: 'I intend to pray the sunnah of today's Dhuhr for the sake of Allah.'",
            "Witr: 'I intend to pray tonight's wajib witr prayer for the sake of Allah.'",
            "Behind an imam: 'I intend to pray today's Asr fard for the sake of Allah, following the imam present.'",
          ],
        },
        {
          type: 'note',
          tone: 'info',
          title: 'Praying behind an imam',
          text: "A follower must intend to follow the imam. After the opening takbir, the follower recites Subhanaka and then stays silent while the imam recites; in the Hanafi school the follower does not recite al-Fatiha or a surah. The follower says the takbirs and the tasbihs of ruku' and sujud quietly, says 'Rabbana lakal-hamd' when rising from ruku', and recites the Tashahhud, Salawat and supplications in the sittings. Each move is made after the imam, never before him. If you join late and catch the imam in ruku', you have caught that rak'ah; after the imam's final salam, stand up and complete the rak'ahs you missed.",
        },
        {
          type: 'note',
          tone: 'info',
          text: 'It is sunnah for men to call the adhan and iqamah when praying a fard prayer alone, and to pray with a sutrah in front of them. Going to the toilet first and silencing the phone helps you to pray with focus.',
        },
        {
          type: 'note',
          tone: 'shafii',
          title: "In the Shafi'i school",
          text: "The intention must be present at the moment of the opening takbir. A follower must recite al-Fatiha in every rak'ah, even behind an imam; in loud prayers it is recited quietly, ideally during the imam's pauses.",
        },
      ],
    },
    {
      id: 'twoRakat',
      category: 'howTo',
      title: "How to Pray Two Rak'ahs",
      summary:
        "A complete step-by-step guide to a two-rak'ah prayer, such as the sunnah and fard of Fajr.",
      blocks: [
        {
          type: 'text',
          text: "The sunnah and fard of Fajr, the 2-rak'ah sunnahs of Dhuhr, Maghrib and Isha, and voluntary prayers are all prayed like this. The steps below are for a man praying alone; differences for women are explained in the topic 'Women's Prayer'.",
        },
        {
          type: 'steps',
          title: "First rak'ah",
          items: [
            {
              title: 'Stand and make the intention',
              text: 'Stand facing the qiblah with the feet about four fingers apart and make the intention for the prayer you are about to perform.',
            },
            {
              title: 'Opening takbir',
              text: "Raise both hands, palms facing the qiblah, until the thumbs touch the earlobes, and say 'Allahu akbar'. Then place the right hand over the left below the navel, gripping the left wrist with the right thumb and little finger. Look at the place of prostration.",
              recitations: ['tekbir'],
            },
            {
              title: 'Subhanaka',
              text: 'Silently recite the opening supplication.',
              recitations: ['subhaneke'],
            },
            {
              title: "Ta'awwudh and Basmala",
              text: "Silently say the Ta'awwudh and the Basmala.",
              recitations: ['euzuBesmele'],
            },
            {
              title: 'Al-Fatiha',
              text: "Recite al-Fatiha and then say 'Amin' silently.",
              recitations: ['fatiha'],
            },
            {
              title: 'An additional surah',
              text: 'Recite a surah, or at least three short verses, e.g. one of the short surahs below.',
              recitations: ['kevser', 'asr', 'ihlas'],
            },
            {
              title: "Ruku' (bowing)",
              text: "Say 'Allahu akbar' and bow, holding the knees with the fingers spread, keeping the back and head level. Say the tasbih of ruku' at least three times.",
              recitations: ['tekbir', 'rukuTesbih'],
            },
            {
              title: "Rising from ruku'",
              text: "Rise saying 'Sami'allahu liman hamidah'; once standing upright with the arms at your sides, say 'Rabbana lakal-hamd'. Stand still for a moment.",
              recitations: ['semiallah', 'rabbenaLekelHamd'],
            },
            {
              title: 'First sajdah (prostration)',
              text: "Say 'Allahu akbar' and go down, placing first the knees, then the hands, then the nose and forehead on the ground between the hands. Keep the toes bent towards the qiblah, the elbows off the ground and away from the sides. Say the tasbih of sujud at least three times.",
              recitations: ['tekbir', 'secdeTesbih'],
            },
            {
              title: 'Sitting between the prostrations',
              text: "Say 'Allahu akbar' and sit up, resting for a moment with the hands on the thighs.",
              recitations: ['tekbir'],
            },
            {
              title: 'Second sajdah',
              text: "Say 'Allahu akbar' and prostrate again in the same way, saying the tasbih at least three times.",
              recitations: ['tekbir', 'secdeTesbih'],
            },
          ],
        },
        {
          type: 'steps',
          title: "Second rak'ah",
          items: [
            {
              title: 'Stand up',
              text: "Say 'Allahu akbar' and rise to standing, lifting the forehead and nose first, then the hands, then the knees. Fold the hands again. Subhanaka and the Ta'awwudh are not repeated.",
              recitations: ['tekbir'],
            },
            {
              title: 'Basmala, al-Fatiha and a surah',
              text: "Silently say the Basmala, recite al-Fatiha, say 'Amin' silently, and then recite another surah.",
              recitations: ['fatiha', 'kafirun', 'ihlas'],
            },
            {
              title: "Ruku', rising and two prostrations",
              text: "Complete the ruku', the rising and the two prostrations exactly as in the first rak'ah.",
              recitations: [
                'rukuTesbih',
                'semiallah',
                'rabbenaLekelHamd',
                'secdeTesbih',
              ],
            },
            {
              title: 'Final sitting',
              text: 'After the second prostration, sit on the left foot laid flat with the right foot upright and its toes pointing to the qiblah; place the hands on the thighs. Recite the Tashahhud, then the Salawat, then the supplications.',
              recitations: [
                'ettehiyyatu',
                'salliBarik',
                'rabbenaAtina',
                'rabbenagfirli',
              ],
            },
            {
              title: 'Salam',
              text: "Turn the head to the right and say 'As-salamu 'alaykum wa rahmatullah', then turn to the left and say it again. The prayer is complete.",
              recitations: ['selam'],
            },
          ],
        },
        {
          type: 'note',
          tone: 'info',
          title: 'What the imam recites aloud',
          text: "In congregation, the imam says the takbirs, 'Sami'allahu liman hamidah' and the salams aloud. He recites al-Fatiha and the surah aloud in both rak'ahs of Fajr, in the first two rak'ahs of Maghrib and Isha, and in the Friday, Eid, tarawih and Ramadan witr prayers; in Dhuhr and Asr he recites silently. Subhanaka, the Ta'awwudh, the Basmala, 'Amin', the tasbihs and everything in the sittings are always said silently. Someone praying a loud prayer alone may recite aloud or silently.",
        },
        {
          type: 'note',
          tone: 'info',
          text: "After the salam it is sunnah to say 'Astaghfirullah' three times and 'Allahumma antas-salamu wa minkas-salam, tabarakta ya dhal-jalali wal-ikram', and then to say 'Subhanallah', 'Alhamdulillah' and 'Allahu akbar' 33 times each, and make supplication.",
        },
        {
          type: 'note',
          tone: 'shafii',
          title: "In the Shafi'i school",
          text: "The hands are placed below the chest; they are raised again before ruku', after rising from ruku' and when standing up from the first Tashahhud. The Basmala is recited as the first verse of al-Fatiha (aloud in loud prayers), and 'Amin' is said aloud in loud prayers. A follower recites al-Fatiha in every rak'ah. In the Fajr fard, after rising from the ruku' of the second rak'ah, the qunut (Allahummahdini) is recited with hands raised. In the final sitting one sits in tawarruk, and the Salawat is a pillar.",
        },
      ],
    },
    {
      id: 'fourRakat',
      category: 'howTo',
      title: "How to Pray Four Rak'ahs",
      summary:
        "How the four-rak'ah fard of Dhuhr, Asr and Isha are prayed, and how four-rak'ah sunnah prayers differ.",
      blocks: [
        {
          type: 'text',
          text: "A four-rak'ah prayer begins like a two-rak'ah prayer. After the second rak'ah there is a first sitting, and then the 3rd and 4th rak'ahs are prayed, followed by the final sitting.",
        },
        {
          type: 'steps',
          title: 'Fard of Dhuhr, Asr and Isha',
          items: [
            {
              title: "First and second rak'ahs",
              text: "Pray them exactly as in the two-rak'ah prayer: opening takbir, Subhanaka, Ta'awwudh-Basmala, al-Fatiha, a surah, ruku', two prostrations; in the second rak'ah Basmala, al-Fatiha, a surah, ruku' and two prostrations.",
              recitations: [
                'tekbir',
                'subhaneke',
                'euzuBesmele',
                'fatiha',
                'rukuTesbih',
                'semiallah',
                'rabbenaLekelHamd',
                'secdeTesbih',
              ],
            },
            {
              title: 'First sitting: only the Tashahhud',
              text: "After the two prostrations of the second rak'ah, sit and recite only the Tashahhud. Do not add the Salawat in a fard prayer.",
              recitations: ['ettehiyyatu'],
            },
            {
              title: "Stand for the third rak'ah",
              text: "Say 'Allahu akbar' and stand straight up without delay. Fold the hands.",
              recitations: ['tekbir'],
            },
            {
              title: "Third and fourth rak'ahs",
              text: "In each, silently say the Basmala and recite only al-Fatiha (no additional surah), then perform ruku' and two prostrations. In the Hanafi school, reciting al-Fatiha in these two rak'ahs of a fard prayer is sunnah.",
              recitations: ['fatiha', 'rukuTesbih', 'secdeTesbih'],
            },
            {
              title: 'Final sitting and salam',
              text: "After the fourth rak'ah, sit and recite the Tashahhud, the Salawat and the supplications, then give salam to the right and to the left.",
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
          type: 'list',
          title: "Four-rak'ah sunnah prayers",
          items: [
            "In every sunnah prayer, a surah is recited after al-Fatiha in all four rak'ahs (unlike the fard).",
            "Emphasized sunnahs (the 4 before Dhuhr, and the 4 before and after the Friday prayer): the first sitting has only the Tashahhud, like the fard; on standing for the 3rd rak'ah, begin with the Basmala and al-Fatiha.",
            "Non-emphasized sunnahs (the 4 before Asr and the 4 before Isha): in the first sitting, recite the Tashahhud and the Salawat; on standing for the 3rd rak'ah, begin again with Subhanaka and the Ta'awwudh-Basmala, as if starting a new prayer, then al-Fatiha and a surah.",
          ],
        },
        {
          type: 'steps',
          title: 'Non-emphasized sunnah (Asr and Isha): the differences',
          items: [
            {
              title: 'First sitting',
              text: 'After the Tashahhud, also recite the Salawat.',
              recitations: ['ettehiyyatu', 'salliBarik'],
            },
            {
              title: "Beginning of the third rak'ah",
              text: "After standing, recite Subhanaka and the Ta'awwudh-Basmala, then al-Fatiha and a surah.",
              recitations: ['subhaneke', 'euzuBesmele', 'fatiha'],
            },
          ],
        },
        {
          type: 'note',
          tone: 'shafii',
          title: "In the Shafi'i school",
          text: "Al-Fatiha is a pillar in every rak'ah, including the 3rd and 4th rak'ahs of the fard. In the first sitting, adding the Salawat after the Tashahhud is recommended. Sunnah prayers are usually prayed two rak'ahs at a time, each with its own salam. The hands are raised again when standing up from the first sitting.",
        },
      ],
    },
    {
      id: 'threeRakat',
      category: 'howTo',
      title: "How to Pray Three Rak'ahs (Maghrib)",
      summary: "Step-by-step guide to the three-rak'ah fard of Maghrib.",
      blocks: [
        {
          type: 'text',
          text: "The fard of Maghrib is the only three-rak'ah fard prayer. The imam recites aloud in the first two rak'ahs and silently in the third.",
        },
        {
          type: 'steps',
          items: [
            {
              title: "First rak'ah",
              text: "Opening takbir, Subhanaka, Ta'awwudh-Basmala, al-Fatiha, a surah, ruku', rising and two prostrations.",
              recitations: [
                'tekbir',
                'subhaneke',
                'euzuBesmele',
                'fatiha',
                'rukuTesbih',
                'semiallah',
                'rabbenaLekelHamd',
                'secdeTesbih',
              ],
            },
            {
              title: "Second rak'ah",
              text: "Stand up with 'Allahu akbar'; Basmala, al-Fatiha, a surah, ruku', rising and two prostrations.",
              recitations: ['fatiha', 'rukuTesbih', 'secdeTesbih'],
            },
            {
              title: 'First sitting',
              text: "Sit and recite only the Tashahhud, then stand up with 'Allahu akbar' without delay.",
              recitations: ['ettehiyyatu', 'tekbir'],
            },
            {
              title: "Third rak'ah",
              text: "Silently say the Basmala and recite only al-Fatiha, then ruku', rising and two prostrations.",
              recitations: ['fatiha', 'rukuTesbih', 'secdeTesbih'],
            },
            {
              title: 'Final sitting and salam',
              text: 'Recite the Tashahhud, the Salawat and the supplications, then give salam to the right and to the left.',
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
          text: "After the fard, the two-rak'ah sunnah of Maghrib is prayed like any two-rak'ah prayer.",
        },
        {
          type: 'note',
          tone: 'shafii',
          title: "In the Shafi'i school",
          text: "Al-Fatiha is a pillar in the third rak'ah as well. The hands are raised when standing up from the first sitting, and the final sitting is done in tawarruk.",
        },
      ],
    },
    {
      id: 'witr',
      category: 'howTo',
      title: 'Witr Prayer',
      summary:
        "The three-rak'ah wajib prayer of the night, with the qunut supplication in the third rak'ah.",
      blocks: [
        {
          type: 'text',
          text: "In the Hanafi school, witr is wajib: it should not be left out and must be made up if missed. It is three rak'ahs with one salam, prayed after Isha and before dawn. If you are confident you will wake up, praying it at the end of the night is better; otherwise pray it after Isha. In Ramadan it is prayed in congregation after tarawih.",
        },
        {
          type: 'steps',
          items: [
            {
              title: "Intention and first rak'ah",
              text: "Intend to pray the wajib witr. Opening takbir, Subhanaka, Ta'awwudh-Basmala, al-Fatiha, a surah, ruku' and two prostrations.",
              recitations: ['tekbir', 'subhaneke', 'euzuBesmele', 'fatiha'],
            },
            {
              title: "Second rak'ah and first sitting",
              text: "Basmala, al-Fatiha, a surah, ruku' and two prostrations; then sit and recite only the Tashahhud, and stand up for the third rak'ah.",
              recitations: ['fatiha', 'ettehiyyatu'],
            },
            {
              title: "Third rak'ah: recitation",
              text: "Basmala, al-Fatiha and a surah. In witr a surah is recited in all three rak'ahs.",
              recitations: ['fatiha', 'ihlas'],
            },
            {
              title: 'Takbir for the qunut',
              text: "Before going into ruku', raise the hands to the ears as in the opening takbir, say 'Allahu akbar', and fold the hands again.",
              recitations: ['tekbir'],
            },
            {
              title: 'Qunut supplications',
              text: 'Silently recite the two qunut supplications one after the other.',
              recitations: ['kunut1', 'kunut2'],
            },
            {
              title: "Ruku', prostrations and final sitting",
              text: "Say 'Allahu akbar', go into ruku', make the two prostrations, then sit and recite the Tashahhud, the Salawat and the supplications, and give salam.",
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
          title: 'If you do not know the qunut',
          text: "Until you learn it, you may recite 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar', or say 'Allahummaghfir li' (O Allah, forgive me) three times, or 'Ya Rabb' (O my Lord) three times.",
        },
        {
          type: 'note',
          tone: 'warning',
          text: "If you forget the qunut and remember only after going into ruku', do not go back up; continue the prayer and perform sajdat as-sahw at the end.",
        },
        {
          type: 'recitation',
          id: 'kunut1',
        },
        {
          type: 'recitation',
          id: 'kunut2',
        },
        {
          type: 'note',
          tone: 'shafii',
          title: "In the Shafi'i school",
          text: "Witr is a strongly recommended sunnah, not wajib. It can be any odd number of rak'ahs from 1 to 11; three rak'ahs are usually prayed as two with a salam, then one more. The qunut in witr is recited only in the second half of Ramadan, in the last rak'ah after rising from ruku', with the hands raised in supplication. The supplication used is 'Allahummahdini fiman hadayt'.",
        },
        {
          type: 'recitation',
          id: 'shafiiKunut',
        },
      ],
    },
    {
      id: 'womenDifferences',
      category: 'howTo',
      title: "Women's Prayer",
      summary:
        "How a woman's prayer differs from a man's in the Hanafi school, mainly in modesty of posture.",
      blocks: [
        {
          type: 'text',
          text: 'A woman prays the same prayers, with the same recitations, as a man. In the Hanafi school there are some differences in posture, based on reports from the Companions and the principle of greater modesty and covering.',
        },
        {
          type: 'list',
          title: 'Differences (Hanafi)',
          items: [
            'Opening takbir: she raises her hands to shoulder level, fingertips about level with the shoulders; she does not need to bring them out of her sleeves.',
            'Placing the hands: she places them on her chest, right hand over left, without gripping the wrist.',
            "Ruku': she bends less, without straightening her back fully; she places her hands on her knees with the fingers together, without gripping them, and keeps her knees slightly bent and her arms close to her sides.",
            'Sujud: she keeps her body compact, with her arms close to her sides, her belly close to her thighs and her forearms on the ground.',
            'Sitting: she sits on the ground with both feet out to her right side (tawarruk), with her hands on her thighs and the fingers together.',
            'She does not recite aloud in a loud prayer, and in congregation she does not lead men.',
            "If the imam makes a mistake, she alerts him by clapping the back of one hand against the other palm instead of saying 'Subhanallah'.",
          ],
        },
        {
          type: 'note',
          tone: 'info',
          text: 'During menstruation and the bleeding after childbirth, a woman does not pray, and these prayers are not made up later. (Missed fasts of Ramadan, however, are made up.) When the bleeding ends within a prayer time and there is still time to take ghusl and say the opening takbir, that prayer becomes due.',
        },
        {
          type: 'note',
          tone: 'info',
          text: "Some scholars hold that there is no difference between men's and women's prayer apart from covering and recitation, since the Prophet (peace be upon him) said 'Pray as you have seen me pray'. The differences above are the established Hanafi view.",
        },
        {
          type: 'note',
          tone: 'shafii',
          title: "In the Shafi'i school",
          text: "A woman places her hands below the chest like a man and sits like a man (iftirash in the first sitting, tawarruk in the last). As in the Hanafi school, she keeps her limbs close together in ruku' and sujud, and her whole body except the face and hands must be covered in prayer, including the feet.",
        },
      ],
    },

    // ─────────────────────────── SPECIAL PRAYERS ───────────────────────────
    {
      id: 'friday',
      category: 'special',
      title: "Friday Prayer (Jumu'ah)",
      summary:
        'The weekly congregational prayer held in place of Dhuhr on Fridays, with the khutbah (sermon).',
      blocks: [
        {
          type: 'text',
          text: "The Friday prayer is fard for every free, adult, sane, healthy, resident Muslim man. It is performed in congregation at Dhuhr time and replaces that day's Dhuhr. Missing it three times without an excuse is strongly condemned in the hadith.",
        },
        {
          type: 'list',
          title: 'Not obligatory for',
          items: [
            'Women, children and travellers.',
            'The sick and those caring for the seriously sick.',
            'Those who cannot walk or (according to Abu Hanifa) are blind, and those who fear for their life or property, or face heavy rain or similar hardship.',
          ],
        },
        {
          type: 'text',
          text: 'Those for whom it is not obligatory pray Dhuhr instead; if they attend the Friday prayer, it is valid and counts in place of Dhuhr.',
        },
        {
          type: 'list',
          title: 'Conditions of validity (Hanafi)',
          items: [
            'It is held in a town or city (what counts as a town is discussed among scholars).',
            'It is held within Dhuhr time.',
            'A khutbah is given before the prayer, within the time.',
            'A congregation: at least three men besides the imam (according to Abu Hanifa).',
            'General permission: the place is open to everyone who wants to attend.',
          ],
        },
        {
          type: 'steps',
          title: 'Order of the Friday prayer',
          items: [
            {
              title: "First adhan and 4 rak'ahs sunnah",
              text: "After the first adhan, pray the 4-rak'ah first sunnah of Jumu'ah, like the 4-rak'ah sunnah of Dhuhr.",
            },
            {
              title: 'Second adhan and the khutbah',
              text: 'The imam sits on the minbar, the second adhan is called, and the imam delivers the khutbah in two parts with a short sitting between them. Listen in silence: speaking, even telling someone else to be quiet, and praying are not allowed during the khutbah.',
            },
            {
              title: "2 rak'ahs fard",
              text: "After the iqamah, the imam leads the two-rak'ah fard, reciting aloud.",
              recitations: ['fatiha'],
            },
            {
              title: "4 rak'ahs sunnah",
              text: "After the fard, pray the 4-rak'ah last sunnah of Jumu'ah, like the first sunnah.",
            },
          ],
        },
        {
          type: 'note',
          tone: 'info',
          text: "In some communities (for example in Turkey), four more rak'ahs called 'the last Dhuhr' (zuhr al-akhir) and two rak'ahs of 'sunnah of the time' are prayed afterwards, as a precaution in case the conditions of the Friday prayer were not fully met. This practice is disputed among scholars and is not obligatory.",
        },
        {
          type: 'list',
          title: 'Sunnahs of Friday',
          items: [
            'Taking a ghusl, wearing clean, good clothes and using perfume (for men).',
            'Going to the mosque early.',
            'Reciting Surah al-Kahf and sending abundant salawat on the Prophet (peace be upon him).',
            'Making a lot of supplication, especially in the last hour before Maghrib.',
          ],
        },
        {
          type: 'note',
          tone: 'shafii',
          title: "In the Shafi'i school",
          text: "The Friday prayer is valid only with at least 40 men (including the imam) who are obliged to attend, i.e. free, adult, sane men who live permanently in that place. Someone who enters the mosque during the khutbah prays two short rak'ahs (tahiyyat al-masjid) before sitting down. The sunnah prayers are usually 2 or 4 rak'ahs before and after the fard.",
        },
      ],
    },
    {
      id: 'eid',
      category: 'special',
      title: 'Eid Prayers',
      summary:
        "The two-rak'ah prayers of Eid al-Fitr and Eid al-Adha, with extra takbirs.",
      blocks: [
        {
          type: 'text',
          text: "In the Hanafi school, the Eid prayer is wajib for those who are obliged to attend the Friday prayer. It is two rak'ahs, prayed in congregation without an adhan or iqamah, from about 45 minutes after sunrise until shortly before noon. The khutbah comes after the prayer and listening to it is sunnah. It cannot be made up alone in the Hanafi school.",
        },
        {
          type: 'steps',
          title: 'How to pray the Eid prayer (Hanafi)',
          items: [
            {
              title: 'Intention and opening takbir',
              text: 'Intend to pray the wajib Eid prayer behind the imam, say the opening takbir and fold the hands.',
              recitations: ['tekbir'],
            },
            {
              title: 'Subhanaka',
              text: 'Silently recite Subhanaka.',
              recitations: ['subhaneke'],
            },
            {
              title: 'Three extra takbirs',
              text: "With the imam, raise the hands to the ears and say 'Allahu akbar', then let the hands hang at the sides. Do this a second time. At the third takbir, raise the hands and then fold them. Pause briefly between the takbirs.",
              recitations: ['tekbir'],
            },
            {
              title: "Recitation and the rest of the first rak'ah",
              text: "The imam says the Ta'awwudh-Basmala silently, then recites al-Fatiha and a surah aloud; the followers listen. Then ruku' and two prostrations.",
              recitations: ['fatiha'],
            },
            {
              title: "Second rak'ah: recitation first",
              text: "In the second rak'ah, the imam recites al-Fatiha and a surah first.",
              recitations: ['fatiha'],
            },
            {
              title: "Three extra takbirs and ruku'",
              text: "Then three takbirs are said, raising the hands each time and letting them hang at the sides. With the fourth takbir, go straight into ruku' without raising the hands.",
              recitations: ['tekbir', 'rukuTesbih'],
            },
            {
              title: 'Complete the prayer',
              text: 'Two prostrations, then the final sitting with the Tashahhud, Salawat and supplications, and the salam.',
              recitations: [
                'secdeTesbih',
                'ettehiyyatu',
                'salliBarik',
                'selam',
              ],
            },
          ],
        },
        {
          type: 'note',
          tone: 'info',
          title: 'Takbirs of tashriq',
          text: "During Eid al-Adha, from the Fajr of the Day of Arafah until the Asr of the fourth day of Eid (23 prayers), it is wajib in the Hanafi school to say once after each fard prayer: 'Allahu akbar, Allahu akbar, la ilaha illallahu wallahu akbar, Allahu akbar wa lillahil-hamd' (Allah is the Greatest, Allah is the Greatest; there is no god but Allah; Allah is the Greatest, Allah is the Greatest, and all praise belongs to Allah).",
        },
        {
          type: 'list',
          title: 'Sunnahs of Eid',
          items: [
            'Taking a ghusl, wearing your best clothes and using perfume.',
            'Eating something sweet (such as an odd number of dates) before the Eid al-Fitr prayer, and paying the sadaqat al-fitr before the prayer.',
            'Not eating before the Eid al-Adha prayer, and eating from the sacrificial meat afterwards.',
            'Saying the takbirs on the way to the prayer and returning by a different route.',
          ],
        },
        {
          type: 'note',
          tone: 'shafii',
          title: "In the Shafi'i school",
          text: "The Eid prayer is a strongly recommended sunnah, not wajib. After the opening supplication and before the Ta'awwudh, 7 extra takbirs are said in the first rak'ah, and 5 extra takbirs before the recitation in the second rak'ah, raising the hands with each. Between them it is recommended to say 'Subhanallahi wal-hamdu lillahi wa la ilaha illallahu wallahu akbar'. It may also be prayed alone and made up if missed.",
        },
      ],
    },
    {
      id: 'funeral',
      category: 'special',
      title: 'Funeral Prayer (Janazah)',
      summary:
        "The prayer for a deceased Muslim, with four takbirs and no ruku' or sujud.",
      blocks: [
        {
          type: 'text',
          text: "The funeral prayer is fard kifayah: if some Muslims perform it, the obligation is lifted from the rest; if no one does, everyone who knew is sinful. It is a supplication for the deceased, prayed standing, with no ruku', sujud or sitting. Its pillars in the Hanafi school are the four takbirs and standing. The deceased must be a Muslim, washed and shrouded, and placed in front of the imam.",
        },
        {
          type: 'text',
          text: "Intention: 'I intend to pray the funeral prayer for the sake of Allah, as a supplication for this deceased man (or woman, or child), following the imam present.' The imam stands level with the chest of the deceased.",
        },
        {
          type: 'steps',
          title: 'How to pray it (Hanafi)',
          items: [
            {
              title: 'First takbir and Subhanaka',
              text: "Raise the hands to the ears with the first takbir and fold them. Silently recite Subhanaka, adding 'wa jalla thana'uk' (and lofty is Your praise) after 'wa ta'ala jadduk'.",
              recitations: ['tekbir', 'subhaneke'],
            },
            {
              title: 'Second takbir and Salawat',
              text: "Say 'Allahu akbar' without raising the hands, and silently recite the Salawat.",
              recitations: ['tekbir', 'salliBarik'],
            },
            {
              title: 'Third takbir and the funeral supplication',
              text: "Say 'Allahu akbar' without raising the hands, and silently recite the funeral supplication, or any supplication for the deceased and the believers.",
              recitations: ['tekbir', 'cenazeDuasi'],
            },
            {
              title: 'Fourth takbir and salam',
              text: "Say 'Allahu akbar' without raising the hands, then give salam to the right and to the left.",
              recitations: ['tekbir', 'selam'],
            },
          ],
        },
        {
          type: 'recitation',
          id: 'cenazeDuasi',
        },
        {
          type: 'note',
          tone: 'info',
          text: 'Only the imam says the takbirs and salams aloud; everything else is silent. If you do not know the funeral supplication, you may recite any supplication, or Rabbana atina with the intention of supplication. For a child who had not reached puberty, a special supplication is recited asking Allah to make the child a forerunner and a source of reward for the parents.',
        },
        {
          type: 'note',
          tone: 'info',
          text: "Someone who arrives late waits for the imam's next takbir and joins with it; after the imam's salam, they say the missed takbirs before the body is lifted.",
        },
        {
          type: 'note',
          tone: 'shafii',
          title: "In the Shafi'i school",
          text: "After the first takbir, al-Fatiha is recited; it is a pillar of the funeral prayer. The Salawat is recited after the second takbir and the supplication for the deceased after the third. After the fourth, it is recommended to say 'Allahumma la tahrimna ajrahu wa la taftinna ba'dah' before the salam. The hands are raised with every takbir.",
        },
      ],
    },
    {
      id: 'qada',
      category: 'special',
      title: 'Making Up Missed Prayers (Qada)',
      summary: 'How and when to make up obligatory prayers that were missed.',
      blocks: [
        {
          type: 'text',
          text: 'A fard prayer that was not performed in its time remains a debt and must be made up (qada). In the Hanafi school, witr must also be made up because it is wajib. Delaying a prayer without a valid excuse is a serious sin; one should repent and make it up as soon as possible.',
        },
        {
          type: 'list',
          title: 'Rules (Hanafi)',
          items: [
            'Only the fard prayers and witr are made up. The sunnahs are not, except the sunnah of Fajr when it is made up together with its fard before noon on the same day.',
            'Make-up prayers can be performed at any time except the three times when prayer is not allowed (sunrise, the sun at its highest point, and sunset).',
            "A prayer is made up the way it was due: a prayer missed on a journey is made up shortened (2 rak'ahs) even at home, and a prayer missed at home is made up in full even on a journey.",
            "In the 3rd and 4th rak'ahs of a made-up four-rak'ah fard, only al-Fatiha is recited, as in the original.",
            'Prayers missed during menstruation or the bleeding after childbirth are not made up.',
          ],
        },
        {
          type: 'text',
          text: 'Order (tartib): someone who has fewer than six missed prayers must make them up in order, and before the current prayer, unless the time is too short or they forgot. Someone with six or more missed prayers is no longer bound by this order.',
        },
        {
          type: 'list',
          title: 'Examples of intention',
          items: [
            "'I intend to make up the Fajr prayer I missed yesterday, for the sake of Allah.'",
            "If you have many missed prayers and do not know their dates: 'I intend to make up the first (or the last) Dhuhr prayer that I owe.' Specifying 'first' or 'last' each time lets you work through them in order.",
          ],
        },
        {
          type: 'note',
          tone: 'info',
          text: 'If you do not know how many prayers you missed, estimate carefully and pray until you are fairly sure the debt is paid. Some scholars advise praying make-up prayers in place of the non-emphasized sunnahs; others say the sunnahs should be kept. Both views are found in the Hanafi school.',
        },
        {
          type: 'note',
          tone: 'shafii',
          title: "In the Shafi'i school",
          text: 'Keeping the order between missed prayers, and between a missed prayer and the current one, is recommended, not obligatory. A prayer missed without an excuse must be made up immediately. It is also recommended to make up missed regular sunnahs (such as those before and after the fard prayers) and witr.',
        },
      ],
    },
    {
      id: 'tarawih',
      category: 'special',
      title: 'Tarawih Prayer',
      summary:
        "The night prayer of Ramadan: twenty rak'ahs in pairs after Isha, followed by witr.",
      blocks: [
        {
          type: 'text',
          text: "Tarawih is a strongly emphasized sunnah (sunnah mu'akkadah) for both men and women during the nights of Ramadan. It is prayed after the fard and sunnah of Isha and before witr, and its time lasts until dawn. Praying it in congregation is a communal sunnah, and it is also valid to pray it alone at home.",
        },
        {
          type: 'steps',
          title: 'How it is prayed',
          items: [
            {
              title: 'Intention',
              text: "'I intend to pray tarawih for the sake of Allah' (and, in congregation, 'following the imam present').",
            },
            {
              title: "Twenty rak'ahs in pairs",
              text: "Pray 20 rak'ahs as ten prayers of two rak'ahs, each like an ordinary two-rak'ah prayer with its own salam. The imam recites aloud.",
              recitations: [
                'tekbir',
                'subhaneke',
                'euzuBesmele',
                'fatiha',
                'ettehiyyatu',
                'salliBarik',
                'selam',
              ],
            },
            {
              title: "Rest after every four rak'ahs",
              text: "After every four rak'ahs, sit and rest for a short while (tarwihah, which gives the prayer its name). During the rest you may remain silent or say tasbih, salawat or supplications.",
            },
            {
              title: 'Witr',
              text: "After the twentieth rak'ah, pray the three-rak'ah witr. In Ramadan it is prayed in congregation and the imam recites aloud.",
              recitations: ['kunut1', 'kunut2'],
            },
          ],
        },
        {
          type: 'note',
          tone: 'info',
          text: "Completing the whole Qur'an over Ramadan in tarawih (khatm) is sunnah in congregation. Some Muslims pray 8 rak'ahs, based on a hadith of 'A'ishah about the Prophet's night prayer; the four schools hold that tarawih is 20 rak'ahs (the Maliki school historically also 36). Twenty is the Hanafi position.",
        },
        {
          type: 'note',
          tone: 'info',
          text: "In the Hanafi school, tarawih prayed in sets of four rak'ahs with one salam is valid, but praying in pairs is better.",
        },
        {
          type: 'note',
          tone: 'shafii',
          title: "In the Shafi'i school",
          text: "Tarawih must be prayed in pairs with a salam after every two rak'ahs; four rak'ahs with one salam are not valid as tarawih. The qunut in witr is recited in the second half of Ramadan.",
        },
      ],
    },
  ],

  recitations: {
    // ─────────────── Surahs ───────────────
    fatiha: {
      title: 'Surah al-Fatiha',
      reading:
        "Bismillahir-Rahmanir-Rahim (1) Al-hamdu lillahi Rabbil-'alamin (2) Ar-Rahmanir-Rahim (3) Maliki yawmid-din (4) Iyyaka na'budu wa iyyaka nasta'in (5) Ihdinas-siratal-mustaqim (6) Siratal-ladhina an'amta 'alayhim, ghayril-maghdubi 'alayhim wa lad-dallin (7)",
      meaning:
        '(1) In the name of Allah, the All-Merciful, the Ever-Merciful. (2) All praise belongs to Allah, Lord of all the worlds, (3) the All-Merciful, the Ever-Merciful, (4) Master of the Day of Judgement. (5) You alone we worship, and from You alone we ask for help. (6) Guide us along the straight path, (7) the path of those You have blessed, not of those who have earned Your anger, nor of those who have gone astray.',
      note: "Recited in every rak'ah. 'Amin' is said after it (silently in the Hanafi school).",
    },
    asr: {
      title: "Surah al-'Asr",
      reading:
        "Wal-'asr (1) Innal-insana lafi khusr (2) Illal-ladhina amanu wa 'amilus-salihati wa tawasaw bil-haqqi wa tawasaw bis-sabr (3)",
      meaning:
        '(1) By time! (2) Surely every human being is in loss, (3) except those who believe and do good deeds, and urge one another to the truth and urge one another to patience.',
    },
    humeze: {
      title: 'Surah al-Humazah',
      reading:
        "Waylul-li kulli humazatil-lumazah (1) Alladhi jama'a malan wa 'addadah (2) Yahsabu anna malahu akhladah (3) Kalla, layumbadhanna fil-hutamah (4) Wa ma adraka mal-hutamah (5) Narullahil-muqadah (6) Allati tattali'u 'alal-af'idah (7) Innaha 'alayhim mu'sadah (8) Fi 'amadim-mumaddadah (9)",
      meaning:
        '(1) Woe to every slanderer and fault-finder, (2) who piles up wealth and keeps counting it, (3) thinking that his wealth will make him live forever. (4) Not at all! He will surely be thrown into the Crusher. (5) And what will make you understand what the Crusher is? (6) It is the fire of Allah, kept blazing, (7) which rises up over the hearts. (8) It will be shut in over them (9) in long, stretched-out columns.',
    },
    fil: {
      title: 'Surah al-Fil',
      reading:
        "Alam tara kayfa fa'ala Rabbuka bi-ashabil-fil (1) Alam yaj'al kaydahum fi tadlil (2) Wa arsala 'alayhim tayran ababil (3) Tarmihim bi-hijaratim-min sijjil (4) Fa-ja'alahum ka-'asfim-ma'kul (5)",
      meaning:
        '(1) Have you not seen how your Lord dealt with the people of the elephant? (2) Did He not bring their plot to nothing? (3) He sent against them birds in flocks, (4) striking them with stones of baked clay, (5) and left them like straw that has been chewed up.',
    },
    kureys: {
      title: 'Surah Quraysh',
      reading:
        "Li-ilafi Quraysh (1) Ilafihim rihlatash-shita'i was-sayf (2) Falya'budu Rabba hadhal-bayt (3) Alladhi at'amahum min ju'iw-wa amanahum min khawf (4)",
      meaning:
        '(1) For the security and familiarity of the Quraysh, (2) their familiar journeys in winter and summer, (3) let them worship the Lord of this House, (4) who fed them against hunger and made them safe from fear.',
    },
    maun: {
      title: "Surah al-Ma'un",
      reading:
        "Ara'aytal-ladhi yukadhdhibu bid-din (1) Fadhalikal-ladhi yadu''ul-yatim (2) Wa la yahuddu 'ala ta'amil-miskin (3) Fawaylul-lil-musallin (4) Alladhina hum 'an salatihim sahun (5) Alladhina hum yura'un (6) Wa yamna'unal-ma'un (7)",
      meaning:
        '(1) Have you seen the one who denies the Judgement? (2) He is the one who pushes the orphan away (3) and does not encourage feeding the poor. (4) So woe to those who pray, (5) who are careless about their prayers, (6) who only want to be seen by people, (7) and who refuse even small kindnesses.',
    },
    kevser: {
      title: 'Surah al-Kawthar',
      reading:
        "Inna a'taynakal-kawthar (1) Fasalli li-Rabbika wanhar (2) Inna shani'aka huwal-abtar (3)",
      meaning:
        '(1) We have truly given you al-Kawthar (abundant good). (2) So pray to your Lord and offer sacrifice. (3) Surely it is the one who hates you who is cut off.',
    },
    kafirun: {
      title: 'Surah al-Kafirun',
      reading:
        "Qul ya ayyuhal-kafirun (1) La a'budu ma ta'budun (2) Wa la antum 'abiduna ma a'bud (3) Wa la ana 'abidum-ma 'abadtum (4) Wa la antum 'abiduna ma a'bud (5) Lakum dinukum wa liya din (6)",
      meaning:
        '(1) Say: O you who disbelieve! (2) I do not worship what you worship, (3) nor do you worship what I worship. (4) I will never worship what you have worshipped, (5) nor will you worship what I worship. (6) You have your religion, and I have mine.',
    },
    nasr: {
      title: 'Surah an-Nasr',
      reading:
        "Idha ja'a nasrullahi wal-fath (1) Wa ra'aytan-nasa yadkhuluna fi dinillahi afwaja (2) Fasabbih bi-hamdi Rabbika wastaghfirh, innahu kana tawwaba (3)",
      meaning:
        "(1) When Allah's help comes, and the victory, (2) and you see people entering Allah's religion in crowds, (3) then glorify your Lord with His praise and ask His forgiveness. He is always ready to accept repentance.",
    },
    tebbet: {
      title: 'Surah al-Masad (Tabbat)',
      reading:
        "Tabbat yada Abi Lahabiw-wa tabb (1) Ma aghna 'anhu maluhu wa ma kasab (2) Sayasla naran dhata lahab (3) Wamra'atuhu hammalatal-hatab (4) Fi jidiha hablum-mim-masad (5)",
      meaning:
        '(1) Ruined are the hands of Abu Lahab, and ruined is he. (2) Neither his wealth nor what he earned was of any use to him. (3) He will burn in a blazing fire, (4) and his wife too, the carrier of firewood, (5) with a rope of twisted palm fibre around her neck.',
    },
    ihlas: {
      title: 'Surah al-Ikhlas',
      reading:
        'Qul huwallahu ahad (1) Allahus-samad (2) Lam yalid wa lam yulad (3) Wa lam yakul-lahu kufuwan ahad (4)',
      meaning:
        '(1) Say: He is Allah, the One. (2) Allah is the Self-Sufficient, on whom all depend. (3) He has no child, nor was He born, (4) and there is nothing comparable to Him.',
    },
    felak: {
      title: 'Surah al-Falaq',
      reading:
        "Qul a'udhu bi-Rabbil-falaq (1) Min sharri ma khalaq (2) Wa min sharri ghasiqin idha waqab (3) Wa min sharrin-naffathati fil-'uqad (4) Wa min sharri hasidin idha hasad (5)",
      meaning:
        '(1) Say: I seek refuge with the Lord of the daybreak (2) from the evil of what He has created, (3) from the evil of the night when its darkness settles, (4) from the evil of those who blow on knots, (5) and from the evil of the envier when he envies.',
    },
    nas: {
      title: 'Surah an-Nas',
      reading:
        "Qul a'udhu bi-Rabbin-nas (1) Malikin-nas (2) Ilahin-nas (3) Min sharril-waswasil-khannas (4) Alladhi yuwaswisu fi sudurin-nas (5) Minal-jinnati wan-nas (6)",
      meaning:
        '(1) Say: I seek refuge with the Lord of mankind, (2) the King of mankind, (3) the God of mankind, (4) from the evil of the whisperer who slinks away, (5) who whispers into the hearts of people, (6) whether from among the jinn or mankind.',
    },
    rabbenaAtina: {
      title: 'Rabbana Atina',
      reading:
        "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar",
      meaning:
        'Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.',
      note: "Al-Baqarah 2:201. Recited in the final sitting after the Salawat. The audio plays the whole verse, which begins with 'wa minhum man yaqulu' (and among them are those who say).",
    },
    rabbenagfirli: {
      title: 'Rabbanaghfir Li',
      reading:
        "Rabbanaghfir li wa li-walidayya wa lil-mu'minina yawma yaqumul-hisab",
      meaning:
        'Our Lord, forgive me, my parents and the believers on the Day when the reckoning takes place.',
      note: 'Ibrahim 14:41. Recited in the final sitting after Rabbana Atina, before the salam.',
    },

    // ─────────────── Supplications ───────────────
    euzuBesmele: {
      title: "Ta'awwudh and Basmala",
      reading:
        "A'udhu billahi minash-shaytanir-rajim. Bismillahir-Rahmanir-Rahim.",
      meaning:
        'I seek refuge with Allah from Satan, the outcast. In the name of Allah, the All-Merciful, the Ever-Merciful.',
      note: "In prayer: the Ta'awwudh is said silently in the first rak'ah after Subhanaka; the Basmala is said silently before al-Fatiha in every rak'ah.",
    },
    tekbir: {
      title: 'Takbir',
      reading: 'Allahu akbar',
      meaning: 'Allah is the Greatest.',
      note: 'Said to begin the prayer (the opening takbir) and when moving from one position to another.',
    },
    subhaneke: {
      title: 'Subhanaka (Opening Supplication)',
      reading:
        "Subhanakallahumma wa bihamdika, wa tabarakasmuka, wa ta'ala jadduka, wa la ilaha ghayruk.",
      meaning:
        'Glory be to You, O Allah, and all praise is Yours. Blessed is Your name and exalted is Your majesty, and there is no god other than You.',
      note: "Recited silently after the opening takbir in the first rak'ah. In the funeral prayer (Hanafi), 'wa jalla thana'uk' (and lofty is Your praise) is added after 'wa ta'ala jadduk'.",
    },
    rukuTesbih: {
      title: "Tasbih of Ruku'",
      reading: "Subhana Rabbiyal-'azim",
      meaning: 'Glory be to my Lord, the Magnificent.',
      note: "In prayer: said at least three times in ruku' (bowing).",
    },
    semiallah: {
      title: "Sami'allah (Tasmi')",
      reading: "Sami'allahu liman hamidah",
      meaning: 'Allah hears the one who praises Him.',
      note: "Said while rising from ruku' by the imam and by someone praying alone. In the Hanafi school, a follower says only 'Rabbana lakal-hamd'.",
    },
    rabbenaLekelHamd: {
      title: 'Rabbana wa Lakal-Hamd (Tahmid)',
      reading: 'Rabbana wa lakal-hamd, hamdan kathiran tayyiban mubarakan fih',
      meaning:
        'Our Lord, and to You belongs all praise: abundant, pure and blessed praise.',
      note: "Said when standing upright after ruku'. In the Hanafi school, 'Rabbana lakal-hamd' alone is enough; the rest is a longer form that may be added.",
    },
    secdeTesbih: {
      title: 'Tasbih of Sujud',
      reading: "Subhana Rabbiyal-a'la",
      meaning: 'Glory be to my Lord, the Most High.',
      note: 'In prayer: said at least three times in each sajdah (prostration).',
    },
    ettehiyyatu: {
      title: 'Tashahhud (at-Tahiyyat)',
      reading:
        "At-tahiyyatu lillahi was-salawatu wat-tayyibat. As-salamu 'alayka ayyuhan-nabiyyu wa rahmatullahi wa barakatuh. As-salamu 'alayna wa 'ala 'ibadillahis-salihin. Ash-hadu al-la ilaha illallahu wa ash-hadu anna Muhammadan 'abduhu wa rasuluh.",
      meaning:
        'All greetings, all prayers and all good things belong to Allah. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and upon the righteous servants of Allah. I bear witness that there is no god but Allah, and I bear witness that Muhammad is His servant and His Messenger.',
      note: 'Recited in every sitting of the prayer.',
    },
    salliBarik: {
      title: 'Salawat (Allahumma Salli and Barik)',
      reading:
        "Allahumma salli 'ala Muhammadin wa 'ala ali Muhammad, kama sallayta 'ala Ibrahima wa 'ala ali Ibrahim, innaka Hamidum-Majid. Allahumma barik 'ala Muhammadin wa 'ala ali Muhammad, kama barakta 'ala Ibrahima wa 'ala ali Ibrahim, innaka Hamidum-Majid.",
      meaning:
        'O Allah, send Your grace upon Muhammad and the family of Muhammad, as You sent Your grace upon Ibrahim and the family of Ibrahim; You are truly Praiseworthy and Glorious. O Allah, bless Muhammad and the family of Muhammad, as You blessed Ibrahim and the family of Ibrahim; You are truly Praiseworthy and Glorious.',
      note: 'Also called the Salawat Ibrahimiyyah. Recited in the final sitting after the Tashahhud, and after the second takbir of the funeral prayer.',
    },
    selam: {
      title: 'Salam',
      reading: "As-salamu 'alaykum wa rahmatullah",
      meaning: 'Peace be upon you, and the mercy of Allah.',
      note: 'Said turning the head first to the right and then to the left, to end the prayer.',
    },
    kunut1: {
      title: 'Qunut Supplication (1)',
      reading:
        "Allahumma inna nasta'inuka wa nastaghfiruka wa nastahdik, wa nu'minu bika wa natubu ilayk, wa natawakkalu 'alayk, wa nuthni 'alaykal-khayra kullah, nashkuruka wa la nakfuruk, wa nakhla'u wa natruku may-yafjuruk.",
      meaning:
        'O Allah, we ask You for help, we ask for Your forgiveness and we ask You for guidance. We believe in You, we turn to You in repentance and we put our trust in You. We praise You with all that is good. We thank You and are not ungrateful to You, and we cast off and abandon whoever disobeys You.',
      note: "Recited silently in the third rak'ah of witr (Hanafi), before ruku', followed by Qunut (2).",
    },
    kunut2: {
      title: 'Qunut Supplication (2)',
      reading:
        "Allahumma iyyaka na'budu, wa laka nusalli wa nasjud, wa ilayka nas'a wa nahfid, narju rahmatak, wa nakhsha 'adhabak, inna 'adhabaka bil-kuffari mulhiq.",
      meaning:
        'O Allah, You alone we worship; to You we pray and before You we prostrate; to You we strive and hasten. We hope for Your mercy and fear Your punishment. Surely Your punishment will reach the disbelievers.',
      note: "Recited after Qunut (1) in the third rak'ah of witr (Hanafi).",
    },
    shafiiKunut: {
      title: "Qunut (Shafi'i)",
      reading:
        "Allahummahdini fiman hadayt, wa 'afini fiman 'afayt, wa tawallani fiman tawallayt, wa barik li fima a'tayt, wa qini sharra ma qadayt; fa-innaka taqdi wa la yuqda 'alayk, innahu la yadhillu man walayt, wa la ya'izzu man 'adayt, tabarakta Rabbana wa ta'alayt.",
      meaning:
        'O Allah, guide me among those You have guided, keep me safe and well among those You have kept safe, take care of me among those You have taken into Your care, bless me in what You have given me, and protect me from the evil of what You have decreed. For You decree, and nothing is decreed against You. Whoever You befriend is never disgraced, and whoever You oppose is never honoured. Blessed are You, our Lord, and Exalted.',
      note: "In the Shafi'i school: recited after rising from ruku' in the second rak'ah of the Fajr fard, and in the last rak'ah of witr in the second half of Ramadan.",
    },
    cenazeDuasi: {
      title: 'Funeral Supplication',
      reading:
        "Allahummaghfir li-hayyina wa mayyitina, wa shahidina wa gha'ibina, wa saghirina wa kabirina, wa dhakarina wa unthana. Allahumma man ahyaytahu minna fa-ahyihi 'alal-Islam, wa man tawaffaytahu minna fa-tawaffahu 'alal-iman. Allahumma la tahrimna ajrahu wa la tudillana ba'dah.",
      meaning:
        'O Allah, forgive our living and our dead, those of us present and those absent, our young and our old, our men and our women. O Allah, whoever of us You keep alive, keep them alive upon Islam, and whoever of us You take, take them in faith. O Allah, do not deprive us of the reward for (our patience over) him, and do not let us go astray after him.',
      note: 'Recited after the third takbir of the funeral prayer, for an adult man or woman.',
    },
    wuduBesmele: {
      title: 'Bismillah (Before Wudu)',
      reading: 'Bismillah',
      meaning: 'In the name of Allah.',
      note: 'Said at the start of wudu.',
    },
    wuduShahada: {
      title: 'Testimony After Wudu',
      reading:
        "Ash-hadu al-la ilaha illallahu wahdahu la sharika lah, wa ash-hadu anna Muhammadan 'abduhu wa rasuluh.",
      meaning:
        'I bear witness that there is no god but Allah alone, who has no partner, and I bear witness that Muhammad is His servant and His Messenger.',
      note: 'Said after completing wudu.',
    },
    wuduTevvabin: {
      title: 'Supplication After Wudu',
      reading: "Allahummaj'alni minat-tawwabina waj'alni minal-mutatahhirin.",
      meaning:
        'O Allah, make me one of those who turn to You often in repentance, and make me one of those who keep themselves pure.',
      note: 'Said after the testimony at the end of wudu.',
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
