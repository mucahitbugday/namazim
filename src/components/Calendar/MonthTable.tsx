import React, { forwardRef } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../../theme';
import { CalendarDay } from '../../utils/calendar';
import { CrescentIcon } from '../icons';

export interface MonthRow {
  day: CalendarDay;
  /** Sol sütun: üst satır, ör. "12 Per" */
  primary: string;
  /** Sol sütun: diğer takvimdeki tarih, ör. "9 Rebiülevvel" */
  secondary: string;
  /** Dini gün/gece adı */
  event?: string;
  times: string[];
}

interface MonthTableProps {
  rows: MonthRow[];
  columns: string[];
  dayColumnLabel: string;
  todayLabel: string;
  selectedKey: string;
  todayKey: string;
  onPressRow: (row: MonthRow) => void;
  bottomInset: number;
}

export const ROW_HEIGHT = 62;

/** Sol tarafta ayın günleri, sütunlarda vakitler */
export const MonthTable = forwardRef<FlatList<MonthRow>, MonthTableProps>(
  function MonthTableInner(
    {
      rows,
      columns,
      dayColumnLabel,
      todayLabel,
      selectedKey,
      todayKey,
      onPressRow,
      bottomInset,
    },
    ref,
  ) {
    return (
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Text style={[styles.headerCell, styles.dayCell]}>
            {dayColumnLabel}
          </Text>
          {columns.map(column => (
            <Text
              key={column}
              style={[styles.headerCell, styles.timeCell]}
              numberOfLines={1}
            >
              {column}
            </Text>
          ))}
        </View>

        <FlatList
          ref={ref}
          data={rows}
          keyExtractor={row => row.day.key}
          getItemLayout={(_, index) => ({
            length: ROW_HEIGHT,
            offset: ROW_HEIGHT * index,
            index,
          })}
          contentContainerStyle={{ paddingBottom: bottomInset }}
          renderItem={({ item }) => (
            <Row
              row={item}
              selected={item.day.key === selectedKey}
              today={item.day.key === todayKey}
              todayLabel={todayLabel}
              onPress={() => onPressRow(item)}
            />
          )}
          extraData={selectedKey}
        />
      </View>
    );
  },
);

function Row({
  row,
  selected,
  today,
  todayLabel,
  onPress,
}: {
  row: MonthRow;
  selected: boolean;
  today: boolean;
  todayLabel: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.row,
        row.event && styles.rowHoly,
        selected && styles.rowSelected,
        today && styles.rowToday,
      ]}
      accessibilityRole="button"
      accessibilityLabel={[row.primary, row.secondary, row.event, ...row.times]
        .filter(Boolean)
        .join(', ')}
    >
      <View style={styles.dayCell}>
        <View style={styles.primaryLine}>
          <Text style={[styles.primary, today && styles.todayText]}>
            {row.primary}
          </Text>
          {today && <Text style={styles.todayBadge}>{todayLabel}</Text>}
        </View>
        <Text style={styles.secondary} numberOfLines={1}>
          {row.secondary}
        </Text>
        {row.event ? (
          <View style={styles.eventLine}>
            <CrescentIcon size={11} />
            <Text style={styles.event} numberOfLines={1}>
              {row.event}
            </Text>
          </View>
        ) : null}
      </View>
      {row.times.map((time, i) => (
        <Text
          key={i}
          style={[styles.time, styles.timeCell, today && styles.todayText]}
        >
          {time}
        </Text>
      ))}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.card,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.divider,
  },
  headerCell: {
    ...typography.small,
    fontSize: 12,
    color: colors.textMuted,
  },
  dayCell: {
    width: 108,
    paddingRight: spacing.xs,
  },
  timeCell: {
    flex: 1,
    textAlign: 'center',
  },
  row: {
    height: ROW_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.divider,
    borderLeftWidth: 3,
    borderLeftColor: 'transparent',
  },
  rowHoly: {
    backgroundColor: colors.holyBackground,
  },
  rowSelected: {
    backgroundColor: '#D6EFF2',
  },
  rowToday: {
    borderLeftColor: colors.accent,
  },
  primaryLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  primary: {
    ...typography.body,
    fontSize: 15,
    color: colors.text,
  },
  todayText: {
    color: colors.accent,
    fontWeight: '700',
  },
  todayBadge: {
    ...typography.small,
    fontSize: 10,
    color: colors.white,
    backgroundColor: colors.accent,
    borderRadius: 6,
    paddingHorizontal: 5,
    overflow: 'hidden',
  },
  secondary: {
    ...typography.small,
    fontSize: 11,
    color: colors.textMuted,
  },
  eventLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  event: {
    ...typography.small,
    fontSize: 10,
    color: colors.holy,
    fontWeight: '600',
    flexShrink: 1,
  },
  time: {
    ...typography.small,
    fontSize: 13,
    color: colors.text,
    fontVariant: ['tabular-nums'],
  },
});
