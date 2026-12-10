import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useI18n } from '../../settings';
import { colors, radius, spacing, typography } from '../../theme';
import { PrayedPrompt } from '../../utils/prayedPrompt';
import { BottomSheet } from '../BottomSheet';
import { PrayerTimeIcon } from '../icons';

interface PrayedPromptSheetProps {
  /** null: panel kapalı */
  prompt: PrayedPrompt | null;
  onAnswer: (prompt: PrayedPrompt, prayed: boolean) => void;
  /** Cevap vermeden kapatıldı */
  onDismiss: (prompt: PrayedPrompt) => void;
}

/** Vakti çıkan namaz için "kıldın mı?" sorusu */
export function PrayedPromptSheet({
  prompt,
  onAnswer,
  onDismiss,
}: PrayedPromptSheetProps) {
  const { t } = useI18n();
  // Kapanış animasyonu sürerken içerik kaybolmasın
  const [shown, setShown] = useState(prompt);
  useEffect(() => {
    if (prompt) {
      setShown(prompt);
    }
  }, [prompt]);

  const timeName = shown ? t.prayers[shown.id] : '';
  const prayerName = shown ? t.prayedPrompt.prayerNames[shown.id] : '';

  return (
    <BottomSheet
      visible={prompt !== null}
      onClose={() => shown && onDismiss(shown)}
      title={t.prayedPrompt.title}
      closeLabel={t.prayedPrompt.later}
    >
      {shown && (
        <View style={styles.content}>
          <View style={styles.icon}>
            <PrayerTimeIcon prayer={shown.id} size={34} color={colors.accent} />
          </View>
          <Text style={styles.ended}>{t.prayedPrompt.ended(timeName)}</Text>
          <Text style={styles.question}>
            {t.prayedPrompt.question(prayerName)}
          </Text>

          <View style={styles.actions}>
            <Pressable
              onPress={() => onAnswer(shown, false)}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.button,
                styles.secondary,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.secondaryText}>{t.prayedPrompt.no}</Text>
            </Pressable>
            <Pressable
              onPress={() => onAnswer(shown, true)}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.button,
                styles.primary,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.primaryText}>{t.prayedPrompt.yes}</Text>
            </Pressable>
          </View>
          <Text style={styles.hint}>{t.prayedPrompt.hint}</Text>
        </View>
      )}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    paddingTop: spacing.md,
    gap: spacing.sm,
  },
  icon: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
    marginBottom: spacing.xs,
  },
  ended: {
    ...typography.small,
    color: colors.textMuted,
  },
  question: {
    ...typography.heading,
    color: colors.text,
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.lg,
    alignSelf: 'stretch',
  },
  button: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md + 2,
    borderRadius: radius.md,
  },
  secondary: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.divider,
  },
  primary: {
    backgroundColor: colors.accent,
  },
  pressed: {
    opacity: 0.8,
  },
  secondaryText: {
    ...typography.body,
    color: colors.text,
  },
  primaryText: {
    ...typography.body,
    fontWeight: '600',
    color: colors.white,
  },
  hint: {
    ...typography.small,
    fontSize: 12,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});
