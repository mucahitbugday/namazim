import React, { ReactNode, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  BeadsIcon,
  BookIcon,
  ChevronIcon,
  CloseIcon,
  DownloadIcon,
  DropIcon,
  PrayerMatIcon,
  PrayerTimeIcon,
  QuranIcon,
  SearchIcon,
} from '../../components';
import {
  GuideCategoryId,
  GuideContent,
  POSTURE_IDS,
  POSTURE_TEXT,
  PRAYER_IDS,
  PRAYER_PARTS,
  RecitationId,
  getPrayerText,
  totalRakats,
} from '../../guide';
import { useGuideDownload } from '../../hooks/useGuideAudio';
import { useGuideGender } from '../../hooks/useGuideGender';
import { downloadAllAudio } from '../../services/guideAudio';
import { useI18n } from '../../settings';
import { colors, radius, spacing, typography } from '../../theme';
import { PostureFigure } from './PostureFigure';
import { PlayButton } from './RecitationCard';
import {
  GenderToggle,
  ListRow,
  Open,
  Route,
  SectionTitle,
  shared,
} from './shared';

const CATEGORY_ORDER: GuideCategoryId[] = [
  'purification',
  'howTo',
  'surahs',
  'duas',
  'knowledge',
  'special',
];

export function CategoryIcon({ id }: { id: GuideCategoryId }) {
  const color = colors.accent;
  switch (id) {
    case 'purification':
      return <DropIcon color={color} />;
    case 'howTo':
      return <PrayerMatIcon color={color} />;
    case 'surahs':
      return <QuranIcon color={color} />;
    case 'duas':
      return <BeadsIcon color={color} />;
    default:
      return <BookIcon color={color} />;
  }
}

/** Arama için: küçük harf, şapkasız, Türkçe karakterler sadeleştirilmiş */
const normalize = (value: string) =>
  value
    .toLocaleLowerCase('tr')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ı/g, 'i')
    .replace(/[’'‘`]/g, '');

interface SearchResult {
  key: string;
  title: string;
  hint?: string;
  route: Route;
  recitation?: RecitationId;
}

/** Rehberin ana sayfası: arama, beş vakit, hareketler, başlangıç yolu, konular */
export function HomeView({ guide, open }: { guide: GuideContent; open: Open }) {
  const { t, language } = useI18n();
  const [query, setQuery] = useState('');
  const prayerText = getPrayerText(language);

  const results = useMemo<SearchResult[]>(() => {
    const needle = normalize(query.trim());
    if (needle.length < 2) {
      return [];
    }
    const matches = (...values: (string | undefined)[]) =>
      values.some(value => value && normalize(value).includes(needle));
    const found: SearchResult[] = [];
    for (const id of PRAYER_IDS) {
      const info = prayerText.prayers[id];
      if (matches(info.name, info.about)) {
        found.push({
          key: `prayer-${id}`,
          title: info.name,
          hint: info.about,
          route: { kind: 'prayer', id },
        });
      }
    }
    for (const id of POSTURE_IDS) {
      const posture = POSTURE_TEXT[language][id];
      if (matches(posture.title, posture.summary)) {
        found.push({
          key: `posture-${id}`,
          title: posture.title,
          hint: posture.summary,
          route: { kind: 'posture', id },
        });
      }
    }
    for (const topic of guide.topics) {
      if (matches(topic.title, topic.summary)) {
        found.push({
          key: `topic-${topic.id}`,
          title: topic.title,
          hint: topic.summary,
          route: { kind: 'topic', id: topic.id },
        });
      }
    }
    for (const id of [...guide.surahOrder, ...guide.duaOrder]) {
      const recitation = guide.recitations[id];
      if (matches(recitation.title, recitation.reading, recitation.meaning)) {
        found.push({
          key: `recitation-${id}`,
          title: recitation.title,
          hint: recitation.note,
          route: { kind: 'recitation', id },
          recitation: id,
        });
      }
    }
    return found;
  }, [query, guide, prayerText, language]);

  const searching = normalize(query.trim()).length >= 2;

  return (
    <>
      <View style={styles.search}>
        <SearchIcon size={18} color={colors.textMuted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder={t.guide.searchPlaceholder}
          placeholderTextColor={colors.textMuted}
          style={styles.searchInput}
          returnKeyType="search"
          autoCorrect={false}
          accessibilityLabel={t.guide.searchPlaceholder}
        />
        {query ? (
          <Pressable
            onPress={() => setQuery('')}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={t.guide.clearSearch}
          >
            <CloseIcon size={16} color={colors.textMuted} />
          </Pressable>
        ) : null}
      </View>

      {searching ? (
        <>
          <SectionTitle title={t.guide.results(results.length)} />
          {results.length === 0 ? (
            <Text style={styles.empty}>{t.guide.noResults}</Text>
          ) : (
            results.map(result => (
              <ListRow
                key={result.key}
                title={result.title}
                hint={result.hint}
                right={
                  result.recitation ? (
                    <PlayButton id={result.recitation} compact />
                  ) : undefined
                }
                onPress={() => open(result.route)}
              />
            ))
          )}
        </>
      ) : (
        <>
          <GenderToggle />

          <SectionTitle
            title={t.guide.fivePrayers}
            hint={t.guide.fivePrayersHint}
          />
          <View style={styles.grid}>
            {PRAYER_IDS.map(id => (
              <Pressable
                key={id}
                onPress={() => open({ kind: 'prayer', id })}
                accessibilityRole="button"
                accessibilityLabel={prayerText.prayers[id].name}
                style={({ pressed }) => [
                  styles.prayerTile,
                  id === 'isha' && styles.prayerTileWide,
                  pressed && shared.pressed,
                ]}
              >
                <View style={styles.prayerTileTop}>
                  <PrayerTimeIcon prayer={id} size={22} color={colors.accent} />
                  <Text style={styles.prayerRakats}>
                    {t.guide.rakats(totalRakats(id))}
                  </Text>
                </View>
                <Text style={styles.prayerName}>
                  {prayerText.prayers[id].short}
                </Text>
                <Text style={styles.prayerParts} numberOfLines={2}>
                  {PRAYER_PARTS[id]
                    .map(part => `${part.rakats} ${prayerText.partName(part)}`)
                    .join(' · ')}
                </Text>
              </Pressable>
            ))}
          </View>

          <MovementsCard open={open} />

          <SectionTitle
            title={t.guide.beginnerPath}
            hint={t.guide.beginnerPathHint}
          />
          <BeginnerPath open={open} />

          <SectionTitle title={t.guide.allTopics} />
          {CATEGORY_ORDER.map(id => (
            <ListRow
              key={id}
              icon={<CategoryIcon id={id} />}
              title={guide.categories[id].title}
              hint={guide.categories[id].hint}
              meta={
                id === 'surahs'
                  ? t.guide.itemCount(guide.surahOrder.length)
                  : id === 'duas'
                  ? t.guide.itemCount(guide.duaOrder.length)
                  : t.guide.topicCount(
                      guide.topics.filter(topic => topic.category === id)
                        .length,
                    )
              }
              onPress={() => open({ kind: 'category', id })}
            />
          ))}

          <DownloadCard />
          <Text style={styles.sources}>{t.guide.sources}</Text>
        </>
      )}
    </>
  );
}

function MovementsCard({ open }: { open: Open }) {
  const { t } = useI18n();
  const [gender] = useGuideGender();
  return (
    <Pressable
      onPress={() => open({ kind: 'postures' })}
      accessibilityRole="button"
      accessibilityLabel={t.guide.movements}
      style={({ pressed }) => [styles.movements, pressed && shared.pressed]}
    >
      <View style={styles.movementsText}>
        <Text style={styles.movementsTitle}>{t.guide.movements}</Text>
        <Text style={styles.movementsHint}>{t.guide.movementsHint}</Text>
      </View>
      <View style={styles.movementsFigures}>
        {(['qiyam', 'ruku', 'sajda', 'qada'] as const).map(id => (
          <View key={id} style={styles.movementsFigure}>
            <PostureFigure posture={id} gender={gender} size={58} />
          </View>
        ))}
      </View>
      <View style={styles.movementsMore}>
        <Text style={styles.movementsMoreText}>{t.guide.openMovements}</Text>
        <ChevronIcon direction="right" size={16} color={colors.white} />
      </View>
    </Pressable>
  );
}

function BeginnerPath({ open }: { open: Open }) {
  const { t } = useI18n();
  const steps: { title: string; hint: string; route: Route }[] = [
    {
      ...t.guide.path.wudu,
      route: { kind: 'topic', id: 'wudu' },
    },
    {
      ...t.guide.path.conditions,
      route: { kind: 'topic', id: 'conditions' },
    },
    {
      ...t.guide.path.times,
      route: { kind: 'topic', id: 'times' },
    },
    { ...t.guide.path.movements, route: { kind: 'postures' } },
    {
      ...t.guide.path.duas,
      route: { kind: 'category', id: 'duas' },
    },
    {
      ...t.guide.path.surahs,
      route: { kind: 'category', id: 'surahs' },
    },
    {
      ...t.guide.path.firstPrayer,
      route: { kind: 'prayer', id: 'fajr' },
    },
  ];
  return (
    <View style={shared.card}>
      {steps.map((step, index) => (
        <Pressable
          key={index}
          onPress={() => open(step.route)}
          accessibilityRole="button"
          style={({ pressed }) => [styles.pathStep, pressed && shared.pressed]}
        >
          <View style={styles.pathRail}>
            <View style={styles.pathNumber}>
              <Text style={styles.pathNumberText}>{index + 1}</Text>
            </View>
            {index < steps.length - 1 ? <View style={styles.pathLine} /> : null}
          </View>
          <View style={styles.pathBody}>
            <Text style={styles.pathTitle}>{step.title}</Text>
            <Text style={styles.pathHint}>{step.hint}</Text>
          </View>
          <ChevronIcon direction="right" size={16} color={colors.textMuted} />
        </Pressable>
      ))}
    </View>
  );
}

function DownloadCard() {
  const { t } = useI18n();
  const state = useGuideDownload();
  if (state.status === 'unknown') {
    return null;
  }
  const done = state.status === 'done';
  const downloading = state.status === 'downloading';
  const progress = state.total > 0 ? state.done / state.total : 0;

  const content: ReactNode = (
    <>
      <View style={styles.downloadHeader}>
        <View style={[styles.downloadIcon, done && styles.downloadIconDone]}>
          <DownloadIcon color={done ? colors.accent : colors.white} />
        </View>
        <View style={shared.flex}>
          <Text style={[styles.downloadTitle, done && styles.textDark]}>
            {done ? t.guide.downloaded : t.guide.downloadTitle}
          </Text>
          {done ? null : (
            <Text style={styles.downloadHint}>
              {state.status === 'error'
                ? t.guide.downloadFailed
                : downloading
                ? t.guide.downloading(state.done, state.total)
                : t.guide.downloadHint}
            </Text>
          )}
        </View>
        {downloading ? (
          <ActivityIndicator color={colors.white} size="small" />
        ) : null}
      </View>
      {downloading ? (
        <View style={styles.progressTrack}>
          <View
            style={[styles.progressFill, { width: `${progress * 100}%` }]}
          />
        </View>
      ) : null}
      {!done && !downloading ? (
        <Pressable
          onPress={() => {
            downloadAllAudio().catch(() => {});
          }}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.downloadButton,
            pressed && shared.pressed,
          ]}
        >
          <Text style={styles.downloadButtonText}>
            {state.status === 'error'
              ? t.guide.retry
              : `${t.guide.downloadAction} (${state.total - state.done})`}
          </Text>
        </Pressable>
      ) : null}
    </>
  );

  return (
    <View style={[styles.downloadCard, done && styles.downloadDone]}>
      {content}
    </View>
  );
}

const styles = StyleSheet.create({
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    minHeight: 48,
  },
  searchInput: {
    ...typography.caption,
    fontSize: 15,
    color: colors.text,
    flex: 1,
    paddingVertical: spacing.sm,
  },
  empty: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
    paddingVertical: spacing.xl,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.sm,
  },
  prayerTile: {
    width: '48.5%',
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: 2,
  },
  prayerTileWide: {
    width: '100%',
  },
  prayerTileTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  prayerRakats: {
    ...typography.small,
    fontSize: 12,
    fontWeight: '700',
    color: colors.accent,
    backgroundColor: colors.row,
    borderRadius: 10,
    overflow: 'hidden',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  prayerName: {
    ...typography.body,
    fontSize: 17,
    fontWeight: '700',
    color: colors.header,
  },
  prayerParts: {
    ...typography.small,
    fontSize: 12,
    lineHeight: 17,
    color: colors.textMuted,
  },
  movements: {
    backgroundColor: colors.header,
    borderRadius: 22,
    padding: spacing.lg,
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  movementsText: {
    gap: 4,
  },
  movementsTitle: {
    ...typography.body,
    fontSize: 18,
    fontWeight: '700',
    color: colors.white,
  },
  movementsHint: {
    ...typography.caption,
    fontSize: 13,
    lineHeight: 19,
    color: 'rgba(255,255,255,0.82)',
  },
  movementsFigures: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  movementsFigure: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: 4,
  },
  movementsMore: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 4,
    backgroundColor: colors.accent,
    borderRadius: 16,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
  },
  movementsMoreText: {
    ...typography.small,
    fontWeight: '700',
    color: colors.white,
  },
  pathStep: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  pathRail: {
    alignItems: 'center',
    alignSelf: 'stretch',
  },
  pathNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pathNumberText: {
    ...typography.small,
    fontWeight: '700',
    color: colors.white,
  },
  pathLine: {
    flex: 1,
    width: 2,
    backgroundColor: colors.divider,
    marginVertical: 2,
  },
  pathBody: {
    flex: 1,
    paddingBottom: spacing.md,
  },
  pathTitle: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text,
    marginTop: 3,
  },
  pathHint: {
    ...typography.caption,
    fontSize: 13,
    lineHeight: 18,
    color: colors.textMuted,
    marginTop: 2,
  },
  downloadCard: {
    backgroundColor: colors.header,
    borderRadius: 20,
    padding: spacing.lg,
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  downloadDone: {
    backgroundColor: colors.white,
    paddingVertical: spacing.md,
  },
  downloadHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  downloadIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  downloadIconDone: {
    backgroundColor: colors.row,
  },
  downloadTitle: {
    ...typography.body,
    fontWeight: '600',
    color: colors.white,
  },
  textDark: {
    ...typography.caption,
    color: colors.text,
  },
  downloadHint: {
    ...typography.caption,
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.2)',
    overflow: 'hidden',
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.accent,
  },
  downloadButton: {
    alignSelf: 'flex-start',
    backgroundColor: colors.accent,
    borderRadius: 20,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  downloadButtonText: {
    ...typography.small,
    fontWeight: '600',
    color: colors.white,
  },
  sources: {
    ...typography.small,
    fontSize: 11,
    lineHeight: 16,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
    paddingHorizontal: spacing.md,
  },
});
