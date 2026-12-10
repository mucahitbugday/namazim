import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { ChevronIcon, CrescentIcon } from '../icons';

export interface BannerItem {
  key: string;
  /** "Bu gece Mevlid Kandili" / "Yarın Ramazan Bayramı" */
  text: string;
  /** Bugün mü (vurgulu) yoksa yaklaşan mı */
  isToday: boolean;
  onPress: () => void;
}

interface ReligiousDayBannerProps {
  items: BannerItem[];
  detailsLabel: string;
}

/** Ana ekranda bugünkü ve yaklaşan dini gün/geceler */
export function ReligiousDayBanner({
  items,
  detailsLabel,
}: ReligiousDayBannerProps) {
  if (items.length === 0) {
    return null;
  }
  return (
    <View style={styles.container}>
      {items.map(item => (
        <Pressable
          key={item.key}
          onPress={item.onPress}
          accessibilityRole="button"
          accessibilityHint={detailsLabel}
          style={[styles.card, item.isToday ? styles.today : styles.upcoming]}
        >
          <View style={[styles.icon, item.isToday && styles.iconToday]}>
            <CrescentIcon
              size={18}
              color={item.isToday ? colors.white : colors.holy}
            />
          </View>
          <Text
            style={[styles.text, item.isToday && styles.textToday]}
            numberOfLines={2}
          >
            {item.text}
          </Text>
          <ChevronIcon
            size={16}
            direction="right"
            color={item.isToday ? colors.white : colors.holy}
          />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: radius.md,
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.lg,
  },
  today: {
    backgroundColor: colors.holy,
  },
  upcoming: {
    backgroundColor: colors.holyBackground,
    borderWidth: 1,
    borderColor: '#F1D9A6',
  },
  icon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  iconToday: {
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  text: {
    ...typography.body,
    flex: 1,
    color: colors.text,
  },
  textToday: {
    color: colors.white,
    fontWeight: '600',
  },
});
