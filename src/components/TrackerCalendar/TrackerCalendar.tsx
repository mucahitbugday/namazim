import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { CalendarDay } from '../../utils/calendar';
import { ChevronIcon } from '../icons';

interface TrackerCalendarProps {
  /** Ayın günleri (Miladi ay) */
  days: CalendarDay[];
  title: string;
  subtitle?: string;
  selectedKey: string;
  todayKey: string;
  /** Pazar ile başlayan kısa gün adları; takvim Pazartesi ile başlar */
  weekdaysShort: string[];
  prevLabel: string;
  nextLabel: string;
  canGoNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSelect: (day: CalendarDay) => void;
  /** Günün altındaki noktalar: her öğe için işaretli mi */
  marks: (key: string) => boolean[];
  /** Arka planı vurgulanacak günler (ör. Ramazan) */
  highlight?: (day: CalendarDay) => boolean;
  dayA11yLabel?: (day: CalendarDay) => string;
}

/** Ay görünümü: her günün altında, o gün işaretlenen öğeler kadar dolu nokta */
export function TrackerCalendar({
  days,
  title,
  subtitle,
  selectedKey,
  todayKey,
  weekdaysShort,
  prevLabel,
  nextLabel,
  canGoNext,
  onPrev,
  onNext,
  onSelect,
  marks,
  highlight,
  dayA11yLabel,
}: TrackerCalendarProps) {
  const leading = days.length ? (days[0].weekday + 6) % 7 : 0;
  const cells: (CalendarDay | null)[] = [
    ...Array<null>(leading).fill(null),
    ...days,
  ];
  while (cells.length % 7) {
    cells.push(null);
  }
  const mondayFirst = [...weekdaysShort.slice(1), weekdaysShort[0]];

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Pressable
          onPress={onPrev}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={prevLabel}
          style={styles.nav}
        >
          <ChevronIcon direction="left" color={colors.icon} />
        </Pressable>
        <View style={styles.titleBlock}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
        <Pressable
          onPress={onNext}
          disabled={!canGoNext}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={nextLabel}
          accessibilityState={{ disabled: !canGoNext }}
          style={[styles.nav, !canGoNext && styles.navDisabled]}
        >
          <ChevronIcon color={colors.icon} />
        </Pressable>
      </View>

      <View style={styles.row}>
        {mondayFirst.map(name => (
          <Text key={name} style={styles.weekday}>
            {name}
          </Text>
        ))}
      </View>

      <View style={styles.grid}>
        {cells.map((day, i) => {
          if (!day) {
            return <View key={`empty-${i}`} style={styles.cell} />;
          }
          const future = day.key > todayKey;
          const selected = day.key === selectedKey;
          const today = day.key === todayKey;
          const dayMarks = future ? [] : marks(day.key);
          const complete = dayMarks.length > 0 && dayMarks.every(Boolean);
          const dot = dayMarks.length > 3 ? 4 : 6;
          return (
            <Pressable
              key={day.key}
              onPress={() => onSelect(day)}
              disabled={future}
              accessibilityRole="button"
              accessibilityState={{ selected, disabled: future }}
              accessibilityLabel={dayA11yLabel?.(day)}
              style={styles.cell}
            >
              <View
                style={[
                  styles.day,
                  highlight?.(day) && styles.dayHighlight,
                  today && styles.dayToday,
                  selected && styles.daySelected,
                ]}
              >
                <Text
                  style={[
                    styles.dayText,
                    complete && styles.dayTextComplete,
                    future && styles.dayTextFuture,
                    selected && styles.dayTextSelected,
                  ]}
                >
                  {day.day}
                </Text>
                <View style={styles.dots}>
                  {dayMarks.map((on, j) => (
                    <View
                      key={j}
                      style={[
                        { width: dot, height: dot, borderRadius: dot / 2 },
                        styles.dot,
                        on && styles.dotOn,
                        selected && (on ? styles.dotOnSelected : styles.dotSelected),
                      ]}
                    />
                  ))}
                </View>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.card,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  nav: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  navDisabled: {
    opacity: 0.35,
  },
  titleBlock: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text,
  },
  subtitle: {
    ...typography.small,
    fontSize: 12,
    color: colors.textMuted,
  },
  row: {
    flexDirection: 'row',
    marginBottom: spacing.xs,
  },
  weekday: {
    ...typography.small,
    fontSize: 11,
    width: `${100 / 7}%`,
    textAlign: 'center',
    color: colors.textMuted,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cell: {
    width: `${100 / 7}%`,
    padding: 2,
  },
  day: {
    alignItems: 'center',
    paddingTop: spacing.xs + 2,
    paddingBottom: spacing.xs + 1,
    borderRadius: radius.sm,
    borderWidth: 1.5,
    borderColor: 'transparent',
    minHeight: 46,
  },
  dayHighlight: {
    backgroundColor: colors.holyBackground,
  },
  dayToday: {
    borderColor: colors.accent,
  },
  daySelected: {
    backgroundColor: colors.header,
    borderColor: colors.header,
  },
  dayText: {
    ...typography.small,
    fontSize: 14,
    color: colors.text,
  },
  dayTextComplete: {
    color: colors.accent,
    fontWeight: '700',
  },
  dayTextFuture: {
    color: colors.divider,
  },
  dayTextSelected: {
    color: colors.white,
  },
  dots: {
    flexDirection: 'row',
    gap: 2,
    marginTop: spacing.xs,
    minHeight: 6,
    alignItems: 'center',
  },
  dot: {
    backgroundColor: colors.divider,
  },
  dotOn: {
    backgroundColor: colors.accent,
  },
  dotSelected: {
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  dotOnSelected: {
    backgroundColor: '#7FE3DD',
  },
});
