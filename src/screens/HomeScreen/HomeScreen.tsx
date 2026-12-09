import React, { useMemo, useState } from 'react';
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
  BannerItem,
  PrayerTimeRow,
  ReligiousDayBanner,
  ReligiousDaySheet,
  SelectedReligiousEvent,
  SettingsSheet,
} from '../../components';
import { Translations } from '../../i18n';
import { useLocation } from '../../hooks/useLocation';
import { useNotificationScheduler } from '../../hooks/useNotificationScheduler';
import { usePrayerState } from '../../hooks/usePrayerState';
import { PRAYERS } from '../../constants/prayers';
import { arcProgress } from '../../components/PrayerHero/scenes';
import {
  eventName,
  getReligiousEvents,
  getUpcomingEvents,
  ReligiousEvent,
} from '../../religious';
import { formatPlaceName } from '../../services/geocoding';
import { openPermissionSettings } from '../../services/notifications';
import { useSettings } from '../../settings';
import { colors, spacing } from '../../theme';
import { LocationStatus, UserLocation } from '../../types';
import { dayKey, makeDay, noonOf } from '../../utils/calendar';
import { formatDayLabel } from '../../utils/dateLabels';
import { formatHijriDate } from '../../utils/hijri';
import { MonthlyScreen } from '../MonthlyScreen';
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
  const [monthlyOpen, setMonthlyOpen] = useState(false);
  const [religiousSheet, setReligiousSheet] =
    useState<SelectedReligiousEvent | null>(null);

  const {
    now,
    utcOffsetMinutes,
    current,
    currentStartedAt,
    currentEndsAt,
    entries,
  } = usePrayerState(location);
  const notifications = useNotificationScheduler(location);

  const nextPrayer = PRAYERS[(PRAYERS.indexOf(current) + 1) % PRAYERS.length];

  const { atTime, reminder, perPrayer } = settings.notifications;
  const anyNotificationOn = atTime || reminder.enabled;

  const clock = (date: Date) => formatClock(date, utcOffsetMinutes, t.clock24h);
  const place = formatPlaceName(location.city, location.countryCode, t);
  const heroHeight = Math.min(440, Math.max(380, height * 0.5));

  // Bugünkü ve yaklaşan dini gün/geceler (gün değişince yeniden hesaplanır)
  const todayKey = dayKey(now);
  const religious = useMemo(() => {
    const today = noonOf(new Date());
    return {
      today: getReligiousEvents(today).map(event => ({ event, date: today })),
      upcoming: getUpcomingEvents(today).slice(0, 2),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [todayKey]);

  const openReligious = (event: ReligiousEvent, date: Date) =>
    setReligiousSheet({ event, dateLabel: formatDayLabel(makeDay(date), t) });

  const bannerItems: BannerItem[] = [
    ...religious.today.map(({ event, date }) => ({
      key: `today-${event.id}`,
      text:
        event.kind === 'night'
          ? t.religious.tonight(eventName(event, t))
          : t.religious.today(eventName(event, t)),
      isToday: true,
      onPress: () => openReligious(event, date),
    })),
    ...religious.upcoming.map(event => ({
      key: `upcoming-${event.id}-${event.daysUntil}`,
      text:
        event.daysUntil === 1
          ? t.religious.tomorrow(eventName(event, t))
          : t.religious.inDays(event.daysUntil, eventName(event, t)),
      isToday: false,
      onPress: () => openReligious(event, event.date),
    })),
  ];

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
          <ReligiousDayBanner
            items={bannerItems}
            detailsLabel={t.religious.details}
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
                onPress={() => setMonthlyOpen(true)}
                onToggleNotification={togglePrayerNotification}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      <MonthlyScreen
        visible={monthlyOpen}
        onClose={() => setMonthlyOpen(false)}
        location={location}
        placeName={place}
      />

      <ReligiousDaySheet
        selected={religiousSheet}
        onClose={() => setReligiousSheet(null)}
      />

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
    gap: spacing.md,
  },
});
