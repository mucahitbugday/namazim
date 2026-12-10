import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { PrayerId } from '../../types';
import { CheckIcon, ChevronIcon } from '../icons';

export interface TrackerCardItem {
  id: PrayerId;
  name: string;
  checked: boolean;
  /** Vakti henüz girmediyse işaretlenemez */
  disabled: boolean;
}

interface TrackerCardProps {
  items: TrackerCardItem[];
  onToggle: (id: PrayerId) => void;
  onOpen: () => void;
  toggleLabel: (prayer: string) => string;
  openLabel: string;
}

/** Ana ekranda bugünün vakitleri için tek satırlık takip kartı */
export function TrackerCard({
  items,
  onToggle,
  onOpen,
  toggleLabel,
  openLabel,
}: TrackerCardProps) {
  return (
    <View style={styles.card}>
      {items.map(item => (
        <Pressable
          key={item.id}
          onPress={() => onToggle(item.id)}
          disabled={item.disabled}
          hitSlop={4}
          accessibilityRole="checkbox"
          accessibilityState={{
            checked: item.checked,
            disabled: item.disabled,
          }}
          accessibilityLabel={toggleLabel(item.name)}
          style={[styles.item, item.disabled && styles.disabled]}
        >
          <View style={[styles.box, item.checked && styles.boxOn]}>
            {item.checked && <CheckIcon size={13} />}
          </View>
          <Text
            style={[styles.label, item.checked && styles.labelOn]}
            numberOfLines={1}
          >
            {item.name}
          </Text>
        </Pressable>
      ))}
      <Pressable
        onPress={onOpen}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={openLabel}
        style={styles.open}
      >
        <ChevronIcon color={colors.icon} size={16} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm + 2,
    paddingLeft: spacing.sm,
    paddingRight: spacing.xs,
    borderRadius: radius.md,
    backgroundColor: colors.card,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
  },
  disabled: {
    opacity: 0.4,
  },
  box: {
    width: 24,
    height: 24,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: colors.divider,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxOn: {
    borderColor: colors.accent,
    backgroundColor: colors.accent,
  },
  label: {
    ...typography.small,
    fontSize: 12,
    color: colors.textMuted,
  },
  labelOn: {
    color: colors.accent,
    fontWeight: '600',
  },
  open: {
    width: 28,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'stretch',
  },
});
