import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { eventName, ReligiousEvent } from '../../religious';
import { useI18n } from '../../settings';
import { colors, radius, spacing, typography } from '../../theme';
import { BottomSheet } from '../BottomSheet';
import { CrescentIcon } from '../icons';

export interface SelectedReligiousEvent {
  event: ReligiousEvent;
  /** "Cumartesi, 14 Eylül 2024 · 11 Rebiülevvel 1446" */
  dateLabel: string;
}

interface ReligiousDaySheetProps {
  selected: SelectedReligiousEvent | null;
  onClose: () => void;
}

/** Dini gün/gecenin anlamı ve önemi */
export function ReligiousDaySheet({
  selected,
  onClose,
}: ReligiousDaySheetProps) {
  const { t } = useI18n();
  const event = selected?.event;

  return (
    <BottomSheet
      visible={!!selected}
      onClose={onClose}
      title={event ? eventName(event, t) : ''}
      closeLabel={t.settings.close}
    >
      {event && selected && (
        <View style={styles.content}>
          <View style={styles.meta}>
            <CrescentIcon size={14} />
            <Text style={styles.kind}>
              {event.kind === 'night'
                ? t.religious.nightLabel
                : t.religious.dayLabel}
            </Text>
          </View>
          <Text style={styles.date}>{selected.dateLabel}</Text>
          <View style={styles.card}>
            <Text style={styles.description}>
              {t.religious.descriptions[event.id]}
            </Text>
          </View>
        </View>
      )}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: spacing.lg,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  kind: {
    ...typography.small,
    color: colors.holy,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  date: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.lg,
  },
  description: {
    ...typography.body,
    fontWeight: '400',
    lineHeight: 23,
    color: colors.text,
  },
});
