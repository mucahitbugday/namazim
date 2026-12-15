import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ChevronIcon, PrayerTimeIcon } from '../../components';
import {
  FlowRakat,
  GuideContent,
  PRAYER_PARTS,
  PrayerId,
  PrayerPart,
  buildPartFlow,
  getPrayerText,
  totalRakats,
} from '../../guide';
import { useGuideGender } from '../../hooks/useGuideGender';
import { useI18n } from '../../settings';
import { colors, radius, spacing, typography } from '../../theme';
import { PostureFigure } from './PostureFigure';
import {
  GenderToggle,
  NoteBox,
  Open,
  RecitationChips,
  SectionTitle,
  shared,
} from './shared';

/** Bir vakit namazının sayfası: bölümler ve rekât rekât kılınışı */
export function PrayerView({
  prayer,
  guide,
  open,
  onPartChange,
}: {
  prayer: PrayerId;
  guide: GuideContent;
  open: Open;
  /** Sonraki bölüme geçince sayfanın başına dönmek için */
  onPartChange?: () => void;
}) {
  const { t, language } = useI18n();
  const text = getPrayerText(language);
  const info = text.prayers[prayer];
  const parts = PRAYER_PARTS[prayer];
  const [partIndex, setPartIndex] = useState(0);
  const part = parts[partIndex];

  return (
    <>
      <View style={styles.hero}>
        <View style={styles.heroTop}>
          <View style={styles.heroIcon}>
            <PrayerTimeIcon prayer={prayer} size={26} color={colors.white} />
          </View>
          <View style={shared.flex}>
            <Text style={styles.heroTitle}>{info.name}</Text>
            <Text style={styles.heroRakats}>
              {t.guide.rakats(totalRakats(prayer))}
            </Text>
          </View>
        </View>
        <Text style={styles.heroTime}>{info.time}</Text>
        <Text style={styles.heroAbout}>{info.about}</Text>
        <View style={styles.order}>
          {parts.map((item, index) => (
            <React.Fragment key={item.id}>
              {index > 0 ? <Text style={styles.orderArrow}>›</Text> : null}
              <Text style={styles.orderItem}>
                {`${item.rakats} ${text.partName(item)}`}
              </Text>
            </React.Fragment>
          ))}
        </View>
      </View>

      <GenderToggle />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabs}
      >
        {parts.map((item, index) => {
          const selected = index === partIndex;
          return (
            <Pressable
              key={item.id}
              onPress={() => setPartIndex(index)}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              style={[styles.tab, selected && styles.tabSelected]}
            >
              <Text
                style={[styles.tabText, selected && styles.tabTextSelected]}
              >
                {`${index + 1}. ${text.partName(item)}`}
              </Text>
              <Text
                style={[styles.tabMeta, selected && styles.tabMetaSelected]}
              >
                {t.guide.rakats(item.rakats)}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <PartFlow
        key={`${prayer}-${part.id}`}
        prayer={prayer}
        part={part}
        guide={guide}
        open={open}
      />

      {partIndex < parts.length - 1 ? (
        <Pressable
          onPress={() => {
            setPartIndex(partIndex + 1);
            onPartChange?.();
          }}
          accessibilityRole="button"
          style={({ pressed }) => [styles.next, pressed && shared.pressed]}
        >
          <View style={shared.flex}>
            <Text style={styles.nextLabel}>{t.guide.nextPart}</Text>
            <Text style={styles.nextTitle}>
              {`${text.partName(parts[partIndex + 1])} · ${t.guide.rakats(
                parts[partIndex + 1].rakats,
              )}`}
            </Text>
          </View>
          <ChevronIcon direction="right" size={20} color={colors.white} />
        </Pressable>
      ) : null}

      <SectionTitle title={t.guide.goodToKnow} />
      {info.notes.map((note, index) => (
        <NoteBox
          key={index}
          tone={note.tone}
          title={note.title}
          text={note.text}
        >
          {note.recitations ? (
            <RecitationChips ids={note.recitations} guide={guide} open={open} />
          ) : null}
        </NoteBox>
      ))}
    </>
  );
}

function PartFlow({
  prayer,
  part,
  guide,
  open,
}: {
  prayer: PrayerId;
  part: PrayerPart;
  guide: GuideContent;
  open: Open;
}) {
  const { t, language } = useI18n();
  const [gender] = useGuideGender();
  const text = getPrayerText(language);
  const flow: FlowRakat[] = useMemo(
    () => buildPartFlow(prayer, part, gender, text.stepText),
    [prayer, part, gender, text],
  );

  return (
    <>
      <View style={shared.card}>
        <Text style={styles.partTitle}>
          {`${text.partName(part)} · ${t.guide.rakats(part.rakats)}`}
        </Text>
        <Text style={styles.partKind}>{text.kindName(part.kind)}</Text>
        <View style={styles.intention}>
          <Text style={styles.intentionLabel}>{t.guide.intention}</Text>
          <Text style={styles.intentionText}>
            {text.intention(prayer, part)}
          </Text>
        </View>
      </View>

      {flow.map(rakat => (
        <View key={rakat.number} style={shared.card}>
          <View style={styles.rakatHeader}>
            <Text style={styles.rakatTitle}>
              {text.rakatTitle(rakat.number)}
            </Text>
            <Text style={styles.rakatOf}>
              {`${rakat.number}/${part.rakats}`}
            </Text>
          </View>
          {rakat.steps.map((step, index) => (
            <View
              key={`${step.key}-${index}`}
              style={[styles.step, index > 0 && styles.stepDivider]}
            >
              <Pressable
                onPress={() => open({ kind: 'posture', id: step.posture })}
                accessibilityRole="button"
                accessibilityLabel={`${step.title}: ${t.guide.viewMovement}`}
                style={({ pressed }) => [
                  styles.stepFigure,
                  pressed && shared.pressed,
                ]}
              >
                <PostureFigure
                  posture={step.posture}
                  gender={gender}
                  size={64}
                />
              </Pressable>
              <View style={shared.flex}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepText}>{step.text}</Text>
                <RecitationChips
                  ids={step.recitations}
                  guide={guide}
                  open={open}
                />
              </View>
            </View>
          ))}
        </View>
      ))}

      <NoteBox tone="info" title={t.guide.aboutSurahs} text={text.surahHint} />
    </>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.header,
    borderRadius: 22,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  heroIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTitle: {
    ...typography.title,
    color: colors.white,
  },
  heroRakats: {
    ...typography.small,
    color: '#9FE3E0',
    fontWeight: '700',
  },
  heroTime: {
    ...typography.small,
    color: colors.white,
    fontWeight: '600',
  },
  heroAbout: {
    ...typography.caption,
    lineHeight: 20,
    color: 'rgba(255,255,255,0.85)',
  },
  order: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
    marginTop: spacing.xs,
  },
  orderItem: {
    ...typography.small,
    fontSize: 12,
    fontWeight: '700',
    color: colors.header,
    backgroundColor: '#BFEDEA',
    borderRadius: 10,
    overflow: 'hidden',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  orderArrow: {
    ...typography.body,
    color: 'rgba(255,255,255,0.7)',
  },
  tabs: {
    gap: spacing.sm,
    paddingVertical: 2,
  },
  tab: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  tabSelected: {
    borderColor: colors.accent,
  },
  tabText: {
    ...typography.small,
    fontWeight: '700',
    color: colors.text,
  },
  tabTextSelected: {
    color: colors.accent,
  },
  tabMeta: {
    ...typography.small,
    fontSize: 11,
    color: colors.textMuted,
  },
  tabMetaSelected: {
    color: colors.header,
  },
  partTitle: {
    ...typography.body,
    fontSize: 18,
    fontWeight: '700',
    color: colors.header,
  },
  partKind: {
    ...typography.small,
    color: colors.accent,
    fontWeight: '600',
  },
  intention: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: 4,
    marginTop: spacing.xs,
  },
  intentionLabel: {
    ...typography.small,
    fontSize: 11,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  intentionText: {
    ...typography.caption,
    fontSize: 15,
    lineHeight: 22,
    fontStyle: 'italic',
    color: colors.text,
  },
  rakatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rakatTitle: {
    ...typography.body,
    fontSize: 17,
    fontWeight: '700',
    color: colors.header,
  },
  rakatOf: {
    ...typography.small,
    fontWeight: '700',
    color: colors.accent,
    backgroundColor: colors.row,
    borderRadius: 10,
    overflow: 'hidden',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  step: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingTop: spacing.sm,
  },
  stepDivider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.divider,
    marginTop: spacing.xs,
  },
  stepFigure: {
    width: 68,
    height: 68,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepTitle: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text,
  },
  stepText: {
    ...typography.caption,
    fontSize: 14,
    lineHeight: 21,
    color: colors.text,
    marginTop: 2,
  },
  next: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.accent,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  nextLabel: {
    ...typography.small,
    fontSize: 12,
    color: 'rgba(255,255,255,0.85)',
  },
  nextTitle: {
    ...typography.body,
    fontWeight: '700',
    color: colors.white,
  },
});
