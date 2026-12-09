import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../../theme';
import { LocationIcon, MenuIcon, SettingsIcon } from '../icons';

export interface HeaderProps {
  location: string;
  /** Konum durumu, ör. "Konum güncelleniyor…" */
  subtitle?: string;
  locationA11yLabel?: string;
  settingsA11yLabel?: string;
  onPressLocation?: () => void;
  onPressSettings?: () => void;
  onPressMenu?: () => void;
}

export function Header({
  location,
  subtitle,
  locationA11yLabel,
  settingsA11yLabel,
  onPressLocation,
  onPressSettings,
  onPressMenu,
}: HeaderProps) {
  return (
    <View style={styles.container}>
      <Pressable
        style={styles.locationBlock}
        onPress={onPressLocation}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={locationA11yLabel ?? location}
      >
        <View style={styles.location}>
          <LocationIcon />
          <Text style={styles.locationText} numberOfLines={1}>
            {location}
          </Text>
        </View>
        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </Pressable>
      <View style={styles.actions}>
        <Pressable
          onPress={onPressSettings}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={settingsA11yLabel}
        >
          <SettingsIcon />
        </Pressable>
        {/* <Pressable onPress={onPressMenu} hitSlop={8}>
          <MenuIcon />
        </Pressable> */}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  locationBlock: {
    flexShrink: 1,
    marginRight: spacing.lg,
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  locationText: {
    ...typography.body,
    color: colors.white,
  },
  subtitle: {
    ...typography.small,
    fontSize: 11,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
    marginLeft: 30,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xl,
  },
});
