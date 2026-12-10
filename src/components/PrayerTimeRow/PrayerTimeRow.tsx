import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { PrayerId } from '../../types';
import { PrayerTimeIcon, SpeakerIcon } from '../icons';

interface PrayerTimeRowProps {
  id: PrayerId;
  name: string;
  time: string;
  notificationEnabled: boolean;
  /** Şu an içinde bulunulan vakit */
  isActive?: boolean;
  /** Aktif vakit rozeti, ör. "Şimdi" */
  activeLabel?: string;
  notificationA11yLabel?: string;
  /** Satıra dokununca (ör. aylık vakitler ekranını aç) */
  onPress?: () => void;
  onToggleNotification?: (id: PrayerId) => void;
}

export function PrayerTimeRow({
  id,
  name,
  time,
  notificationEnabled,
  isActive = false,
  activeLabel,
  notificationA11yLabel,
  onPress,
  onToggleNotification,
}: PrayerTimeRowProps) {
  const tint = isActive ? colors.accent : colors.text;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.row,
        isActive && styles.rowActive,
        pressed && styles.rowPressed,
      ]}
    >
      <View style={styles.left}>
        <PrayerTimeIcon
          prayer={id}
          color={isActive ? colors.accent : colors.icon}
        />
        <Text style={[styles.name, { color: tint }, isActive && styles.bold]}>
          {name}
        </Text>
        {isActive && activeLabel && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{activeLabel}</Text>
          </View>
        )}
      </View>

      <View style={styles.right}>
        <Text style={[styles.time, { color: tint }, isActive && styles.bold]}>
          {time}
        </Text>
        <Pressable
          hitSlop={10}
          onPress={() => onToggleNotification?.(id)}
          accessibilityRole="switch"
          accessibilityState={{ checked: notificationEnabled }}
          accessibilityLabel={notificationA11yLabel ?? name}
        >
          <SpeakerIcon
            muted={!notificationEnabled}
            color={notificationEnabled ? colors.accent : colors.danger}
          />
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.row,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: 'transparent',
    paddingVertical: spacing.md + 2,
    paddingHorizontal: spacing.lg,
    shadowColor: colors.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  rowPressed: {
    opacity: 0.75,
  },
  rowActive: {
    backgroundColor: colors.white,
    borderColor: colors.accent,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  name: {
    ...typography.body,
  },
  bold: {
    fontWeight: '600',
  },
  badge: {
    backgroundColor: colors.accent,
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 1,
  },
  badgeText: {
    ...typography.small,
    fontSize: 11,
    color: colors.white,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxl,
  },
  time: {
    ...typography.body,
    fontVariant: ['tabular-nums'],
  },
});
