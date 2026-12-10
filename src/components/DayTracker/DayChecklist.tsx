import React, { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { CheckIcon } from '../icons';

export interface ChecklistItem<Id extends string> {
  id: Id;
  label: string;
  checked: boolean;
  icon?: ReactNode;
  /** Doluysa öğe henüz işaretlenemez (ör. vakti girmedi); metin satırda gösterilir */
  locked?: string;
}

interface DayChecklistProps<Id extends string> {
  title: string;
  subtitle?: string;
  /** Ör. Ramazan ayı */
  note?: string;
  progressText: string;
  items: ChecklistItem<Id>[];
  disabled?: boolean;
  onToggle: (id: Id) => void;
  toggleLabel: (label: string) => string;
}

/** Seçili günün öğeleri: ilerleme çubuğu ve işaretlenebilir satırlar */
export function DayChecklist<Id extends string>({
  title,
  subtitle,
  note,
  progressText,
  items,
  disabled = false,
  onToggle,
  toggleLabel,
}: DayChecklistProps<Id>) {
  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <View style={styles.headingText}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
        {note ? (
          <View style={styles.note}>
            <Text style={styles.noteText}>{note}</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.progressCard}>
        <Text style={styles.progressText}>{progressText}</Text>
        {items.length > 1 && (
          <View style={styles.segments}>
            {items.map(item => (
              <View
                key={item.id}
                style={[styles.segment, item.checked && styles.segmentDone]}
              />
            ))}
          </View>
        )}
      </View>

      {items.map(item => {
        // Yanlışlıkla işaretlenmiş kilitli öğenin işareti kaldırılabilir
        const locked = Boolean(item.locked) && !item.checked;
        const rowDisabled = disabled || locked;
        return (
          <Pressable
            key={item.id}
            onPress={() => onToggle(item.id)}
            disabled={rowDisabled}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: item.checked, disabled: rowDisabled }}
            accessibilityLabel={toggleLabel(item.label)}
            accessibilityHint={locked ? item.locked : undefined}
            style={({ pressed }) => [
              styles.row,
              item.checked && styles.rowChecked,
              locked && styles.rowLocked,
              pressed && styles.rowPressed,
            ]}
          >
            {item.icon}
            <View style={styles.rowText}>
              <Text
                style={[styles.rowName, item.checked && styles.rowNameChecked]}
              >
                {item.label}
              </Text>
              {locked && <Text style={styles.rowHint}>{item.locked}</Text>}
            </View>
            <View style={[styles.check, item.checked && styles.checkOn]}>
              {item.checked && <CheckIcon size={14} />}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm + 2,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  headingText: {
    flex: 1,
  },
  title: {
    ...typography.heading,
    fontSize: 18,
    color: colors.text,
  },
  subtitle: {
    ...typography.small,
    color: colors.textMuted,
    marginTop: 2,
  },
  note: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm + 2,
    borderRadius: radius.sm,
    backgroundColor: colors.holyBackground,
  },
  noteText: {
    ...typography.small,
    fontSize: 12,
    color: colors.holy,
  },
  progressCard: {
    padding: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    gap: spacing.md,
  },
  progressText: {
    ...typography.body,
    fontSize: 15,
    color: colors.text,
  },
  segments: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  segment: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.divider,
  },
  segmentDone: {
    backgroundColor: colors.accent,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md + 2,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  rowChecked: {
    borderColor: colors.accent,
  },
  rowPressed: {
    backgroundColor: colors.row,
  },
  rowLocked: {
    opacity: 0.55,
  },
  rowText: {
    flex: 1,
  },
  rowName: {
    ...typography.body,
    color: colors.text,
  },
  rowHint: {
    ...typography.small,
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  rowNameChecked: {
    color: colors.accent,
    fontWeight: '600',
  },
  check: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: colors.divider,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkOn: {
    borderColor: colors.accent,
    backgroundColor: colors.accent,
  },
});
