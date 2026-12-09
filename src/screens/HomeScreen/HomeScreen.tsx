import React, { useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  LocatingView,
  PrayerHero,
  PrayerTimeRow,
  SettingsSheet,
  SuhoorIftarCard,
} from '../../components';
import { Translations } from '../../i18n';
import { useLocation } from '../../hooks/useLocation';
import { useNotificationScheduler } from '../../hooks/useNotificationScheduler';
import { usePrayerState } from '../../hooks/usePrayerState';
import { PRAYERS } from '../../constants/prayers';
import { arcProgress } from '../../components/PrayerHero/scenes';
import { formatPlaceName } from '../../services/geocoding';
import { openPermissionSettings } from '../../services/notifications';
import { useSettings } from '../../settings';
import { colors, spacing } from '../../theme';
import { LocationStatus, UserLocation } from '../../types';
import { formatHijriDate } from '../../utils/hijri';
import {
  formatClock,
  formatCountdown,
  formatGregorianDate,
} from '../../utils/time';

export function HomeScreen() {
  const { location, status, refresh } = useLocation();

  if (!location) {
    return <LocatingView />;
  }
  return (
    <PrayerTimesView
      location={location}
      status={status}
      onRefreshLocation={refresh}
    />
  );
}

/** Konum durumu, başlıktaki şehir adının altında küçük bir satır olarak gösterilir */
function locationSubtitle(
  location: UserLocation,
  status: LocationStatus,
  t: Translations,
) {
  const isDefault = location.source === 'default';
  switch (status) {
    case 'locating':
      return t.location.updating;
    case 'denied':
      return isDefault ? t.location.deniedDefault : t.location.deniedCached;
    case 'unavailable':
      return isDefault
        ? t.location.unavailableDefault
        : t.location.unavailableCached;
    case 'ready':
      return undefined;
  }
}

interface PrayerTimesViewProps {
  location: UserLocation;
  status: LocationStatus;
  onRefreshLocation: () => void;
}

function PrayerTimesView({
  location,
  status,
  onRefreshLocation,
}: PrayerTimesViewProps) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { t, settings, togglePrayerNotification } = useSettings();
  const [settingsOpen, setSettingsOpen] = useState(false);

  const {
    now,
    utcOffsetMinutes,
    current,
    currentStartedAt,
    currentEndsAt,
    entries,
    suhoor,
    iftaar,
  } = usePrayerState(location);
  const notifications = useNotificationScheduler(location);

  const nextPrayer = PRAYERS[(PRAYERS.indexOf(current) + 1) % PRAYERS.length];

  const { atTime, reminder, perPrayer } = settings.notifications;
  const anyNotificationOn = atTime || reminder.enabled;

  const clock = (date: Date) => formatClock(date, utcOffsetMinutes, t.clock24h);
  const place = formatPlaceName(location.city, location.countryCode, t);
  const heroHeight = Math.min(440, Math.max(380, height * 0.5));

  // Güneş vakit içinde geçen süreye göre yay üzerinde ilerler
  const periodProgress =
    (now.getTime() - currentStartedAt.getTime()) /
    (currentEndsAt.getTime() - currentStartedAt.getTime());

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + spacing.xxl }}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <PrayerHero
          prayer={current}
          bodyProgress={arcProgress(current, periodProgress)}
          prayerName={t.prayers[current]}
          nextLabel={t.hero.next(t.prayers[nextPrayer])}
          countdown={formatCountdown(currentEndsAt.getTime() - now.getTime())}
          caption={t.hero.remaining}
          header={{
            location: place,
            subtitle: locationSubtitle(location, status, t),
            locationA11yLabel: t.location.refreshHint(place),
            settingsA11yLabel: t.settings.open,
            onPressLocation: onRefreshLocation,
            onPressSettings: () => setSettingsOpen(true),
          }}
          gregorianDate={formatGregorianDate(now, utcOffsetMinutes, t)}
          hijriDate={formatHijriDate(now, utcOffsetMinutes, t)}
          height={heroHeight}
        />

        <View style={styles.content}>
          <SuhoorIftarCard
            suhoor={clock(suhoor)}
            iftaar={clock(iftaar)}
            suhoorLabel={t.fasting.suhoor}
            iftaarLabel={t.fasting.iftaar}
          />
          <View style={styles.list}>
            {entries.map(entry => (
              <PrayerTimeRow
                key={entry.id}
                id={entry.id}
                name={t.prayers[entry.id]}
                time={clock(entry.time)}
                notificationEnabled={anyNotificationOn && perPrayer[entry.id]}
                isActive={entry.isCurrent}
                activeLabel={t.hero.now}
                notificationA11yLabel={t.notifications.toggleLabel(
                  t.prayers[entry.id],
                )}
                onToggleNotification={togglePrayerNotification}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      <SettingsSheet
        visible={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        notificationStatus={notifications.status}
        onOpenPermissionSettings={() =>
          openPermissionSettings(notifications.status)
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl + spacing.sm,
  },
  list: {
    marginTop: spacing.xl,
    gap: spacing.md,
  },
});
