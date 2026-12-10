import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing, typography } from '../../theme';
import { PrayerId } from '../../types';
import { CountdownCircle } from '../CountdownCircle';
import { Header, HeaderProps } from '../Header';
import { SceneBackground } from './SceneBackground';

interface PrayerHeroProps {
  prayer: PrayerId;
  /** Güneş/ayın gökyüzü yayındaki konumu (0-1) */
  bodyProgress: number;
  prayerName: string;
  nextLabel: string;
  countdown: string;
  caption: string;
  header: HeaderProps;
  gregorianDate: string;
  hijriDate: string;
  height: number;
}

/** Mevcut vaktin sahnesi, geri sayımı ve tarihleri */
export function PrayerHero({
  prayer,
  bodyProgress,
  prayerName,
  nextLabel,
  countdown,
  caption,
  header,
  gregorianDate,
  hijriDate,
  height,
}: PrayerHeroProps) {
  const insets = useSafeAreaInsets();
  // Kısa ekranlarda daire de küçülür (başlık + tarih satırı ≈ 120 dp)
  const circleSize = Math.min(236, Math.max(184, height - 124));

  return (
    <View style={[styles.container, { height: height + insets.top }]}>
      <SceneBackground prayer={prayer} bodyProgress={bodyProgress} />

      <View style={[styles.content, { paddingTop: insets.top }]}>
        <Header {...header} />

        <View style={styles.center}>
          <CountdownCircle
            prayerName={prayerName}
            nextLabel={nextLabel}
            countdown={countdown}
            caption={caption}
            size={circleSize}
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.date}>{gregorianDate}</Text>
          <Text style={styles.date}>{hijriDate}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    borderBottomLeftRadius: radius.hero,
    borderBottomRightRadius: radius.hero,
  },
  content: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xxl,
    paddingBottom: spacing.xxl,
  },
  date: {
    ...typography.small,
    color: colors.white,
  },
});
