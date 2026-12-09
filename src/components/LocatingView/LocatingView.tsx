import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useI18n } from '../../settings';
import { colors, spacing, typography } from '../../theme';
import { LocationIcon } from '../icons';

/** İlk açılışta, kayıtlı konum yokken GPS beklenirken gösterilir */
export function LocatingView() {
  const { t } = useI18n();
  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <LocationIcon size={34} color={colors.accent} />
      </View>
      <Text style={styles.title}>{t.location.findingTitle}</Text>
      <Text style={styles.caption}>{t.location.findingCaption}</Text>
      <ActivityIndicator color={colors.accent} style={styles.spinner} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    padding: spacing.xxl,
  },
  iconWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.heading,
    color: colors.text,
  },
  caption: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  spinner: {
    marginTop: spacing.xxl,
  },
});
