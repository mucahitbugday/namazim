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
  LocationSheet,
  PrayerHero,
  BannerItem,
  PrayerTimeRow,
  ReligiousDayBanner,
  ReligiousDaySheet,
  SelectedReligiousEvent,
  SideMenu,
  SideMenuItem,
  TrackerCard,
  PrayedPromptSheet,
  AppUpdateSheet,
  RateAppSheet,
} from '../../components';
import { Translations } from '../../i18n';
import { useLocation } from '../../hooks/useLocation';
import { useNotificationScheduler } from '../../hooks/useNotificationScheduler';
import { usePrayerState } from '../../hooks/usePrayerState';
import { usePrayerTracker } from '../../hooks/useDayLog';
import { usePrayedPrompt } from '../../hooks/usePrayedPrompt';
import { useAppUpdate, useRatePrompt } from '../../hooks/useAppPrompts';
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
import { LocationStatus, PrayerPhase, UserLocation } from '../../types';
import { dayKey, makeDay, noonOf } from '../../utils/calendar';
import { formatDayLabel } from '../../utils/dateLabels';
import { formatHijriDate } from '../../utils/hijri';
import { MonthlyScreen } from '../MonthlyScreen';
import { TesbihatScreen } from '../TesbihatScreen';
import { FastingScreen } from '../FastingScreen';
import { TrackerScreen } from '../TrackerScreen';
import { SettingsScreen } from '../SettingsScreen';
import { GuideScreen } from '../GuideScreen';
import {
  formatClock,
  formatCountdown,
  formatGregorianDate,
} from '../../utils/time';

/** Hero yüksekliği sınırları (durum çubuğu hariç) */
const HERO_MIN = 300;
const HERO_MAX = 500;
const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export function HomeScreen() {
  const locations = useLocation();

  if (!locations.location) {
    return <LocatingView />;
  }
  return (
    <PrayerTimesView location={locations.location} locations={locations} />
  );
}

/**
 * Konum arka planda sessizce güncellenir; başlıkta yalnızca hiç gerçek konum
 * alınamadığında (varsayılan konum) kullanıcının yapabileceği bir şey gösterilir.
 */
function locationSubtitle(
  location: UserLocation,
  status: LocationStatus,
  t: Translations,
) {
  if (location.source !== 'default') {
    return undefined;
  }
  switch (status) {
    case 'denied':
      return t.location.deniedDefault;
    case 'unavailable':
      return t.location.unavailableDefault;
    default:
      return undefined;
  }
}

interface PrayerTimesViewProps {
  location: UserLocation;
  locations: ReturnType<typeof useLocation>;
}

function PrayerTimesView({ location, locations }: PrayerTimesViewProps) {
  const { status } = locations;
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { t, language, settings, togglePrayerNotification } = useSettings();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);
  const [monthlyOpen, setMonthlyOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuScreen, setMenuScreen] = useState<SideMenuItem | null>(null);
  const [religiousSheet, setReligiousSheet] =
    useState<SelectedReligiousEvent | null>(null);

  const {
    now,
    utcOffsetMinutes,
    current,
    currentStartedAt,
    currentEndsAt,
    phase,
    countdownTo,
    entries,
  } = usePrayerState(location);
  const notifications = useNotificationScheduler(location);
  const prayed = usePrayedPrompt({ current, phase, currentStartedAt });
  const appUpdate = useAppUpdate(language);
  const rate = useRatePrompt();
  const updateShown =
    appUpdate.offer !== null && appUpdate.offer.kind !== 'none';
  // Başka bir panel ya da ekran açıkken soru beklemede kalır
  const otherOverlayOpen =
    updateShown ||
    settingsOpen ||
    locationsOpen ||
    monthlyOpen ||
    menuOpen ||
    menuScreen !== null ||
    religiousSheet !== null;

  const phaseName = (id: PrayerPhase) =>
    id === 'sunrise' ? t.hero.sunrise : t.prayers[id];

  const { atTime, reminder, perPrayer } = settings.notifications;
  const anyNotificationOn = atTime || reminder.enabled;

  const clock = (date: Date) => formatClock(date, utcOffsetMinutes, t.clock24h);
  const place = formatPlaceName(location.city, location.countryCode, t);
  // Ana ekran kaymadan sığsın: hero, alttaki liste ölçüldükten sonra kalan alanı kullanır
  const [contentHeight, setContentHeight] = useState(0);
  const bottomPadding = insets.bottom + spacing.lg;
  const heroHeight = contentHeight
    ? clamp(
        height - insets.top - contentHeight - bottomPadding,
        HERO_MIN,
        HERO_MAX,
      )
    : clamp(height * 0.45, HERO_MIN, HERO_MAX);

  // Bugünkü ve yaklaşan dini gün/geceler (gün değişince yeniden hesaplanır)
  const todayKey = dayKey(now);
  const tracker = usePrayerTracker();
  const todayDone = tracker.log?.[todayKey] ?? [];
  const religious = useMemo(() => {
    const today = noonOf(new Date());
    return {
      today: getReligiousEvents(today).map(event => ({ event, date: today })),
      upcoming: getUpcomingEvents(today).slice(0, 1),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [todayKey]);

  const openReligious = (event: ReligiousEvent, date: Date) =>
    setReligiousSheet({ event, dateLabel: formatDayLabel(makeDay(date), t) });

  // Yer kaplamasın diye tek kart: bugünkü, yoksa en yakın yaklaşan gün/gece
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
  ].slice(0, 1);

  // Güneş vakit içinde geçen süreye göre yay üzerinde ilerler
  const periodProgress =
    (now.getTime() - currentStartedAt.getTime()) /
    (currentEndsAt.getTime() - currentStartedAt.getTime());

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        contentContainerStyle={{ paddingBottom: bottomPadding }}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <PrayerHero
          prayer={current}
          bodyProgress={arcProgress(current, periodProgress)}
          prayerName={phaseName(phase)}
          nextLabel={t.hero.next(phaseName(countdownTo.id))}
          countdown={formatCountdown(countdownTo.at.getTime() - now.getTime())}
          caption={t.hero.remaining}
          header={{
            location: place,
            subtitle: locationSubtitle(location, status, t),
            locationA11yLabel: t.location.refreshHint(place),
            settingsA11yLabel: t.settings.open,
            onPressLocation: () => setLocationsOpen(true),
            onPressSettings: () => setSettingsOpen(true),
            onPressMenu: () => setMenuOpen(true),
          }}
          gregorianDate={formatGregorianDate(now, utcOffsetMinutes, t)}
          hijriDate={formatHijriDate(now, utcOffsetMinutes, t)}
          height={heroHeight}
        />

        <View
          style={styles.content}
          onLayout={e => setContentHeight(e.nativeEvent.layout.height)}
        >
          <ReligiousDayBanner
            items={bannerItems}
            detailsLabel={t.religious.details}
          />
          <View style={styles.tracker}>
            <TrackerCard
              items={entries.map(entry => ({
                id: entry.id,
                name: t.prayers[entry.id],
                checked: todayDone.includes(entry.id),
                disabled: !tracker.log || entry.time > now,
              }))}
              onToggle={id => tracker.toggle(todayKey, id)}
              onOpen={() => setMenuScreen('tracker')}
              toggleLabel={t.tracker.toggle}
              openLabel={t.menu.tracker}
            />
          </View>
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

      <SideMenu
        visible={menuOpen}
        onClose={() => setMenuOpen(false)}
        onSelect={item => {
          setMenuOpen(false);
          setMenuScreen(item);
        }}
      />

      <TrackerScreen
        visible={menuScreen === 'tracker'}
        onClose={() => setMenuScreen(null)}
        today={{ now, times: entries, formatTime: clock }}
      />

      <FastingScreen
        visible={menuScreen === 'fasting'}
        onClose={() => setMenuScreen(null)}
      />

      <TesbihatScreen
        visible={menuScreen === 'tesbihat'}
        onClose={() => setMenuScreen(null)}
      />

      <GuideScreen
        visible={menuScreen === 'guide'}
        onClose={() => setMenuScreen(null)}
      />

      <ReligiousDaySheet
        selected={religiousSheet}
        onClose={() => setReligiousSheet(null)}
      />

      <PrayedPromptSheet
        prompt={otherOverlayOpen ? null : prayed.prompt}
        onAnswer={prayed.answer}
        onDismiss={prayed.dismiss}
      />

      {/* Önce güncelleme, sonra "kıldın mı?"; değerlendirme en son ve yalnızca
          güncelleme kontrolü bitip gösterilecek bir şey yoksa sorulur */}
      <AppUpdateSheet
        offer={appUpdate.offer}
        onUpdate={appUpdate.update}
        onLater={appUpdate.later}
      />

      <RateAppSheet
        visible={
          rate.ask &&
          appUpdate.offer !== null &&
          !otherOverlayOpen &&
          prayed.prompt === null
        }
        onAnswer={rate.answer}
      />

      <LocationSheet
        visible={locationsOpen}
        onClose={() => setLocationsOpen(false)}
        gpsLocation={locations.gpsLocation}
        status={status}
        places={locations.places}
        selectedId={locations.selectedId}
        onSelect={locations.select}
        onAdd={locations.addPlace}
        onRemove={locations.removePlace}
      />

      <SettingsScreen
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
    paddingTop: spacing.xl,
  },
  list: {
    gap: spacing.sm + 2,
  },
  tracker: {
    marginBottom: spacing.md,
  },
});
