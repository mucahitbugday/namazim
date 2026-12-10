import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import {
  ChevronIcon,
  MonthRow,
  MonthTable,
  ReligiousDaySheet,
  SegmentedControl,
  SelectedReligiousEvent,
  WeekStrip,
} from '../../components';
import { PRAYERS } from '../../constants/prayers';
import { eventName, getReligiousEvents } from '../../religious';
import { getDailyPrayerTimes } from '../../services/prayerTimes';
import { useI18n } from '../../settings';
import { colors, spacing, typography } from '../../theme';
import { PrayerLocation } from '../../types';
import {
  addDays,
  CalendarDay,
  CalendarView,
  dayKey,
  monthDays,
  noonOf,
  shiftMonth,
  weekDays,
} from '../../utils/calendar';
import {
  formatDayLabel,
  formatGregorianRange,
  formatHijriRange,
} from '../../utils/dateLabels';
import { deviceUtcOffset, formatClock } from '../../utils/time';

interface MonthlyScreenProps {
  visible: boolean;
  onClose: () => void;
  location: PrayerLocation;
  placeName: string;
}

/** Aylık namaz vakitleri: üstte hafta şeridi, altta ayın günleri */
export function MonthlyScreen({
  visible,
  onClose,
  location,
  placeName,
}: MonthlyScreenProps) {
  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaProvider>
        {visible && (
          <MonthlyContent
            onClose={onClose}
            location={location}
            placeName={placeName}
          />
        )}
      </SafeAreaProvider>
    </Modal>
  );
}

function MonthlyContent({
  onClose,
  location,
  placeName,
}: Omit<MonthlyScreenProps, 'visible'>) {
  const { t } = useI18n();
  const insets = useSafeAreaInsets();
  const listRef = useRef<FlatList<MonthRow>>(null);

  const [view, setView] = useState<CalendarView>('gregorian');
  const [selected, setSelected] = useState(() => noonOf(new Date()));
  const [sheet, setSheet] = useState<SelectedReligiousEvent | null>(null);

  const todayKey = dayKey(new Date());
  const selectedKey = dayKey(selected);

  const days = useMemo(() => monthDays(view, selected), [view, selected]);
  const week = useMemo(() => weekDays(selected), [selected]);

  const rows = useMemo<MonthRow[]>(
    () =>
      days.map(day => {
        const offset = deviceUtcOffset(day.date);
        const times = getDailyPrayerTimes(location, day.date, offset);
        const weekday = t.calendar.weekdaysShort[day.weekday];
        const hijriLabel = `${day.hijri.day} ${
          t.date.hijriMonths[day.hijri.month - 1]
        }`;
        const gregorianLabel = `${day.day} ${
          t.calendar.monthsShort[day.month]
        }`;
        const events = getReligiousEvents(day.date);
        return {
          day,
          primary:
            view === 'gregorian'
              ? `${day.day} ${weekday}`
              : `${day.hijri.day} ${weekday}`,
          secondary: view === 'gregorian' ? hijriLabel : gregorianLabel,
          event: events.length
            ? events.map(e => eventName(e, t)).join(' · ')
            : undefined,
          times: PRAYERS.map(id =>
            formatClock(times[id], deviceUtcOffset(times[id]), t.clock24h),
          ),
        };
      }),
    [days, location, t, view],
  );

  // Seçili gün tabloda görünür olsun
  useEffect(() => {
    const index = rows.findIndex(r => r.day.key === selectedKey);
    if (index < 0) {
      return;
    }
    const frame = requestAnimationFrame(() =>
      listRef.current?.scrollToIndex({
        index,
        viewPosition: 0.3,
        animated: true,
      }),
    );
    return () => cancelAnimationFrame(frame);
  }, [rows, selectedKey]);

  const first = days[0];
  const last = days[days.length - 1];
  const title =
    view === 'gregorian'
      ? `${t.calendar.monthNames[first.month]} ${first.year}`
      : `${t.date.hijriMonths[first.hijri.month - 1]} ${first.hijri.year}`;
  const subtitle =
    view === 'gregorian'
      ? formatHijriRange(first, last, t)
      : formatGregorianRange(first, last, t);

  const openEvent = (day: CalendarDay) => {
    const [event] = getReligiousEvents(day.date);
    if (event) {
      setSheet({ event, dateLabel: formatDayLabel(day, t) });
    }
  };

  const goMonth = (delta: 1 | -1) => {
    const target = shiftMonth(view, selected, delta);
    const inMonth = monthDays(view, target).some(d => d.key === todayKey);
    setSelected(inMonth ? noonOf(new Date()) : target);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={[styles.header, { paddingTop: insets.top + spacing.sm }]}>
        <View style={styles.topBar}>
          <Pressable
            onPress={onClose}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={t.calendar.back}
            style={styles.back}
          >
            <ChevronIcon direction="left" size={22} />
          </Pressable>
          <View style={styles.titleBlock}>
            <Text style={styles.screenTitle}>{t.calendar.title}</Text>
            <Text style={styles.place} numberOfLines={1}>
              {placeName}
            </Text>
          </View>
          <View style={styles.back} />
        </View>

        <View style={styles.monthNav}>
          <Pressable
            onPress={() => goMonth(-1)}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={t.calendar.prevMonth}
          >
            <ChevronIcon direction="left" />
          </Pressable>
          <View style={styles.monthTitle}>
            <Text style={styles.month}>{title}</Text>
            <Text style={styles.monthSub}>{subtitle}</Text>
          </View>
          <Pressable
            onPress={() => goMonth(1)}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={t.calendar.nextMonth}
          >
            <ChevronIcon direction="right" />
          </Pressable>
        </View>

        <SegmentedControl<CalendarView>
          value={view}
          onChange={setView}
          options={[
            { value: 'gregorian', label: t.calendar.gregorian },
            { value: 'hijri', label: t.calendar.hijri },
          ]}
        />

        {/* <View style={styles.week}>
          <WeekStrip
            days={week}
            selectedKey={selectedKey}
            todayKey={todayKey}
            weekdaysShort={t.calendar.weekdaysShort}
            hasEvent={day => getReligiousEvents(day.date).length > 0}
            onSelect={day => {
              setSelected(day.date);
              openEvent(day);
            }}
            onPrevWeek={() => setSelected(d => addDays(d, -7))}
            onNextWeek={() => setSelected(d => addDays(d, 7))}
            prevLabel={t.calendar.prevWeek}
            nextLabel={t.calendar.nextWeek}
          />
        </View> */}
      </View>

      <MonthTable
        ref={listRef}
        rows={rows}
        columns={PRAYERS.map(id => t.prayers[id])}
        dayColumnLabel={t.calendar.day}
        todayLabel={t.calendar.today}
        selectedKey={selectedKey}
        todayKey={todayKey}
        bottomInset={insets.bottom + spacing.lg}
        onPressRow={row => {
          setSelected(row.day.date);
          openEvent(row.day);
        }}
      />

      <ReligiousDaySheet selected={sheet} onClose={() => setSheet(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.header,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    gap: spacing.md,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  back: {
    width: 32,
  },
  titleBlock: {
    flex: 1,
    alignItems: 'center',
  },
  screenTitle: {
    ...typography.heading,
    fontSize: 18,
    color: colors.white,
  },
  place: {
    ...typography.small,
    color: 'rgba(255,255,255,0.75)',
  },
  monthNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
  },
  monthTitle: {
    alignItems: 'center',
  },
  month: {
    ...typography.body,
    fontSize: 17,
    fontWeight: '600',
    color: colors.white,
  },
  monthSub: {
    ...typography.small,
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
  },
  week: {
    marginTop: spacing.xs,
  },
});
