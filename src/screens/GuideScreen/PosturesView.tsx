import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Gender, POSTURE_IDS, POSTURE_TEXT, PostureId } from '../../guide';
import { useGuideGender } from '../../hooks/useGuideGender';
import { useI18n } from '../../settings';
import { colors, radius, spacing, typography } from '../../theme';
import { PostureFigure } from './PostureFigure';
import { GenderToggle, NoteBox, shared } from './shared';

/** Namazın hareketleri: her hareket için erkek ve kadın çizimi ve ayrıntıları */
export function PosturesView({ only }: { only?: PostureId }) {
  const { t } = useI18n();
  const ids = only ? [only] : POSTURE_IDS;
  return (
    <>
      <GenderToggle />
      <Text style={styles.legend}>{t.guide.figureLegend}</Text>
      {ids.map((id, index) => (
        <PostureCard key={id} id={id} number={only ? undefined : index + 1} />
      ))}
    </>
  );
}

function PostureCard({ id, number }: { id: PostureId; number?: number }) {
  const { t, language } = useI18n();
  const [gender, setGender] = useGuideGender();
  const text = POSTURE_TEXT[language][id];

  return (
    <View style={shared.card}>
      <View style={styles.header}>
        {number ? (
          <View style={styles.number}>
            <Text style={styles.numberText}>{number}</Text>
          </View>
        ) : null}
        <Text style={styles.title} accessibilityRole="header">
          {text.title}
        </Text>
      </View>
      <Text style={styles.summary}>{text.summary}</Text>

      <View style={styles.figures}>
        {(['male', 'female'] as Gender[]).map(option => {
          const selected = option === gender;
          return (
            <Pressable
              key={option}
              onPress={() => setGender(option)}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              accessibilityLabel={`${text.name}: ${
                option === 'male' ? t.guide.male : t.guide.female
              }`}
              style={[styles.figure, selected && styles.figureSelected]}
            >
              <PostureFigure posture={id} gender={option} size={124} />
              <Text
                style={[
                  styles.figureLabel,
                  selected && styles.figureLabelSelected,
                ]}
              >
                {option === 'male' ? t.guide.male : t.guide.female}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.detailsTitle}>
        {gender === 'male' ? t.guide.forMen : t.guide.forWomen}
      </Text>
      {text.details[gender].map((line, index) => (
        <View key={index} style={styles.detail}>
          <View style={styles.dot} />
          <Text style={styles.detailText}>{line}</Text>
        </View>
      ))}
      {text.shafii ? (
        <NoteBox tone="shafii" title={t.guide.shafiiTitle} text={text.shafii} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  legend: {
    ...typography.caption,
    fontSize: 13,
    lineHeight: 19,
    color: colors.textMuted,
    paddingHorizontal: spacing.xs,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  number: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberText: {
    ...typography.small,
    fontWeight: '700',
    color: colors.white,
  },
  title: {
    ...typography.body,
    fontSize: 17,
    fontWeight: '700',
    color: colors.header,
    flex: 1,
  },
  summary: {
    ...typography.caption,
    lineHeight: 21,
    color: colors.text,
  },
  figures: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginVertical: spacing.xs,
  },
  figure: {
    flex: 1,
    alignItems: 'center',
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: 'transparent',
    backgroundColor: colors.card,
    paddingTop: spacing.xs,
    paddingBottom: spacing.sm,
  },
  figureSelected: {
    borderColor: colors.accent,
    backgroundColor: colors.white,
  },
  figureLabel: {
    ...typography.small,
    color: colors.textMuted,
  },
  figureLabelSelected: {
    color: colors.accent,
    fontWeight: '700',
  },
  detailsTitle: {
    ...typography.small,
    fontWeight: '700',
    color: colors.header,
    marginTop: spacing.xs,
  },
  detail: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.accent,
    marginTop: 8,
  },
  detailText: {
    ...typography.caption,
    fontSize: 14,
    lineHeight: 21,
    color: colors.text,
    flex: 1,
  },
});
