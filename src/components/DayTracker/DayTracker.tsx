import React, { ReactNode, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import type { DayLogState } from '../../hooks/useDayLog';
import { useI18n } from '../../settings';
import { colors, spacing, typography } from '../../theme';
import {
  CalendarDay,
  dayKey,
  firstDayOfMonth,
  makeDay,
  monthDays,
  noonOf,
  shiftMonth,
} from '../../utils/calendar';
import { formatHijriRange } from '../../utils/dateLabels';
import { TrackerCalendar } from '../TrackerCalendar';
import { DayChecklist } from './DayChecklist';

export interface DayTrackerItem<Id extends string> {
  id: Id;
  label: string;
  renderIcon?: (checked: boolean) => ReactNode;
}

interface DayTrackerProps<Id extends string> {
  state: DayLogState<Id>;
  items: DayTrackerItem<Id>[];
  /** Seçili günün durumu, ör. "3/5 vakit kılındı" */
  progressText: (done: number, total: number) => string;
  /** Ayın özeti; possible: bugüne kadarki işaretlenebilir öğe sayısı */
  monthSummary: (done: number, possible: number) => string;
  toggleLabel: (label: string) => string;
  highlightDay?: (day: CalendarDay) => boolean;
  dayNote?: (day: CalendarDay) => string | undefined;
  /** Öğe o gün henüz işaretlenemiyorsa nedeni (ör. "vakti girmedi"), yoksa undefined */
  lockReason?: (dayKey: string, id: Id) => string | undefined;
}

/**
 * Takip ekranlarının ortak gövdesi: aylık takvim (günlerin altında noktalar),
 * ay özeti ve seçili günün işaretlenebilir listesi.
 */
export function DayTracker<Id extends string>({
  state,
  items,
  progressText,
  monthSummary,
  toggleLabel,
  highlightDay,
  dayNote,
  lockReason,
}: DayTrackerProps<Id>) {
  const { t } = useI18n();
  const { log, toggle } = state;
  const today = noonOf(new Date());
  const todayKey = dayKey(today);

  const [monthStart, setMonthStart] = useState(() =>
    firstDayOfMonth('gregorian', today),
  );
  const [selected, setSelected] = useState(today);
  const days = useMemo(() => monthDays('gregorian', monthStart), [monthStart]);
  const first = days[0];
  const last = days[days.length - 1];
  const isCurrentMonth = days.some(d => d.key === todayKey);

  // Ay değişince ayın içindeki en son seçilebilir gün seçilir
  const goMonth = (delta: 1 | -1) => {
    const target = shiftMonth('gregorian', monthStart, delta);
    const targetDays = monthDays('gregorian', target);
    const pick = targetDays.some(d => d.key === todayKey)
      ? today
      : targetDays[targetDays.length - 1].date;
    setMonthStart(target);
    setSelected(pick);
  };

  const doneOf = (key: string) => log?.[key] ?? [];
  const marks = (key: string) => {
    const done = doneOf(key);
    return items.map(item => done.includes(item.id));
  };

  const past = days.filter(d => d.key <= todayKey);
  const monthDone = past.reduce((sum, d) => sum + doneOf(d.key).length, 0);
  // Bugün vakti henüz gelmemiş öğeler ay toplamına sayılmaz
  const monthPossible = past.reduce(
    (sum, d) => sum + items.filter(item => !lockReason?.(d.key, item.id)).length,
    0,
  );

  const selectedDay = makeDay(selected);
  const selectedDone = doneOf(selectedDay.key);
  const dayTitle =
    selectedDay.key === todayKey
      ? t.tracker.today
      : `${selectedDay.day} ${t.calendar.monthNames[selectedDay.month]}`;
  const daySubtitle = `${t.date.weekdays[selectedDay.weekday]} · ${
    selectedDay.hijri.day
  } ${t.date.hijriMonths[selectedDay.hijri.month - 1]} ${
    selectedDay.hijri.year
  }`;

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <TrackerCalendar
        days={days}
        title={`${t.calendar.monthNames[first.month]} ${first.year}`}
        subtitle={formatHijriRange(first, last, t)}
        selectedKey={selectedDay.key}
        todayKey={todayKey}
        weekdaysShort={t.calendar.weekdaysShort}
        prevLabel={t.calendar.prevMonth}
        nextLabel={t.calendar.nextMonth}
        canGoNext={!isCurrentMonth}
        onPrev={() => goMonth(-1)}
        onNext={() => goMonth(1)}
        onSelect={day => setSelected(day.date)}
        marks={marks}
        highlight={highlightDay}
        dayA11yLabel={day =>
          `${day.day} ${t.calendar.monthNames[day.month]}: ${progressText(
            doneOf(day.key).length,
            items.length,
          )}`
        }
      />

      <Text style={styles.summary}>
        {monthSummary(monthDone, monthPossible)}
      </Text>

      <DayChecklist
        title={dayTitle}
        subtitle={daySubtitle}
        note={dayNote?.(selectedDay)}
        progressText={progressText(selectedDone.length, items.length)}
        disabled={!log}
        items={items.map(item => {
          const checked = selectedDone.includes(item.id);
          return {
            id: item.id,
            label: item.label,
            checked,
            icon: item.renderIcon?.(checked),
            locked: lockReason?.(selectedDay.key, item.id),
          };
        })}
        onToggle={id => toggle(selectedDay.key, id)}
        toggleLabel={toggleLabel}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  summary: {
    ...typography.small,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: -spacing.sm,
  },
});
