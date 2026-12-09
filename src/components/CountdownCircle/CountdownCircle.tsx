import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, typography } from '../../theme';

interface CountdownCircleProps {
  /** Şu anki vakit, ör. "Öğle" */
  prayerName: string;
  /** Sonraki vakit satırı, ör. "Sonraki vakit: İkindi" */
  nextLabel: string;
  /** Sonraki vakte kalan süre, 24 saat biçiminde "01:33:12" */
  countdown: string;
  /** Ör. "Kalan süre" */
  caption: string;
  size?: number;
}

/** Hero ortasındaki buzlu cam efektli sayaç dairesi */
export function CountdownCircle({
  prayerName,
  nextLabel,
  countdown,
  caption,
  size = 236,
}: CountdownCircleProps) {
  const inner = size * 0.8;
  return (
    <View
      accessibilityRole="timer"
      accessibilityLabel={`${prayerName}. ${nextLabel}. ${caption} ${countdown}`}
      style={[
        styles.outer,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      <View
        style={[
          styles.inner,
          { width: inner, height: inner, borderRadius: inner / 2 },
        ]}
      >
        <Text style={styles.name} numberOfLines={1}>
          {prayerName}
        </Text>
        <Text style={styles.next} numberOfLines={1}>
          {nextLabel}
        </Text>
        <Text style={styles.countdown} adjustsFontSizeToFit numberOfLines={1}>
          {countdown}
        </Text>
        <Text style={styles.caption}>{caption}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  inner: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.45)',
  },
  name: {
    ...typography.title,
    fontSize: 26,
    color: colors.white,
  },
  next: {
    ...typography.small,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 2,
  },
  countdown: {
    ...typography.title,
    fontSize: 30,
    fontWeight: '700',
    color: '#2B2F36',
    marginTop: 8,
    fontVariant: ['tabular-nums'],
    letterSpacing: 1,
  },
  caption: {
    ...typography.caption,
    fontSize: 12,
    color: colors.white,
    marginTop: 2,
  },
});
