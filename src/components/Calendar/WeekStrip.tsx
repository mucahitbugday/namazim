import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../../theme';
import { CalendarDay } from '../../utils/calendar';
import { ChevronIcon } from '../icons';

interface WeekStripProps {
  days: CalendarDay[];
  selectedKey: string;
  todayKey: string;
  weekdaysShort: string[];
  /** O gün dini gün/gece varsa nokta gösterilir */
  hasEvent: (day: CalendarDay) => boolean;
  onSelect: (day: CalendarDay) => void;
  onPrevWeek: () => void;
  onNextWeek: () => void;
  prevLabel: string;
  nextLabel: string;
}

/** Üstte haftanın günleri: gün adı, Miladi ve Hicri gün numarası */
export function WeekStrip({
  days,
  selectedKey,
  todayKey,
  weekdaysShort,
  hasEvent,
  onSelect,
  onPrevWeek,
  onNextWeek,
  prevLabel,
  nextLabel,
}: WeekStripProps) {
  return (
    <View style={styles.container}>
      <Pressable
        onPress={onPrevWeek}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={prevLabel}
        style={styles.arrow}
      >
        <ChevronIcon direction="left" />
      </Pressable>

      {days.map(day => {
        const selected = day.key === selectedKey;
        const today = day.key === todayKey;
        return (
          <Pressable
            key={day.key}
            onPress={() => onSelect(day)}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            style={styles.day}
          >
            <Text style={styles.weekday}>{weekdaysShort[day.weekday]}</Text>
            <View
              style={[
                styles.circle,
                today && styles.circleToday,
                selected && styles.circleSelected,
              ]}
            >
              <Text style={[styles.number, selected && styles.numberSelected]}>
                {day.day}
              </Text>
            </View>
            <Text style={styles.hijri}>{day.hijri.day}</Text>
            <View style={[styles.dot, hasEvent(day) && styles.dotVisible]} />
          </Pressable>
        );
      })}

      <Pressable
        onPress={onNextWeek}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={nextLabel}
        style={styles.arrow}
      >
        <ChevronIcon direction="right" />
      </Pressable>
    </View>
  );
}

const CIRCLE = 34;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  arrow: {
    paddingHorizontal: 2,
  },
  day: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  weekday: {
    ...typography.small,
    fontSize: 11,
    color: 'rgba(255,255,255,0.75)',
  },
  circle: {
    width: CIRCLE,
    height: CIRCLE,
    borderRadius: CIRCLE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  circleToday: {
    borderColor: 'rgba(255,255,255,0.7)',
  },
  circleSelected: {
    backgroundColor: colors.white,
    borderColor: colors.white,
  },
  number: {
    ...typography.body,
    color: colors.white,
    fontVariant: ['tabular-nums'],
  },
  numberSelected: {
    color: colors.header,
    fontWeight: '700',
  },
  hijri: {
    ...typography.small,
    fontSize: 10,
    color: 'rgba(255,255,255,0.6)',
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    marginTop: spacing.xs - 3,
  },
  dotVisible: {
    backgroundColor: colors.holy,
  },
});
