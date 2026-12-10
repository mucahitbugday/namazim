import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { CheckIcon } from '../../components';
import { TesbihatItem } from '../../data/tesbihat';
import { useI18n } from '../../settings';
import { colors, radius, spacing, typography } from '../../theme';
import { dhikrText, shortName } from './dhikrText';

interface DhikrCounterProps {
  items: TesbihatItem[];
  counts: number[];
  index: number;
  onSelect: (index: number) => void;
  onTap: () => void;
  onResetCurrent: () => void;
  onRestart: () => void;
}

const RING_SIZE = 200;
const RING_STROKE = 10;

/** Bir gruptaki zikirleri sırayla sayan zikirmatik */
export function DhikrCounter({
  items,
  counts,
  index,
  onSelect,
  onTap,
  onResetCurrent,
  onRestart,
}: DhikrCounterProps) {
  const { t } = useI18n();
  const item = items[index];
  const count = counts[index];
  const text = dhikrText(item, t);
  const allDone = items.every((x, i) => counts[i] >= x.target);

  const r = (RING_SIZE - RING_STROKE) / 2;
  const circumference = 2 * Math.PI * r;
  const progress = Math.min(1, count / item.target);

  return (
    <>
      {items.length > 1 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          {items.map((x, i) => {
            const complete = counts[i] >= x.target;
            const active = i === index;
            return (
              <Pressable
                key={x.id}
                onPress={() => onSelect(i)}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
                style={[
                  styles.chip,
                  complete && styles.chipDone,
                  active && styles.chipActive,
                ]}
              >
                {complete && (
                  <CheckIcon
                    size={12}
                    color={active ? colors.white : colors.accent}
                  />
                )}
                <Text
                  style={[styles.chipText, active && styles.chipTextActive]}
                >
                  {shortName(dhikrText(x, t).reading)}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      )}

      <View style={styles.card}>
        {text.arabic ? <Text style={styles.arabic}>{text.arabic}</Text> : null}
        <Text style={[styles.reading, !text.arabic && styles.readingOnly]}>
          {text.reading}
        </Text>
        {text.meaning ? (
          <Text style={styles.meaning}>{text.meaning}</Text>
        ) : null}
      </View>

      <Pressable
        onPress={onTap}
        accessibilityRole="button"
        accessibilityLabel={`${t.tesbihat.tap}: ${count}/${item.target}`}
        style={({ pressed }) => [styles.counter, pressed && styles.pressed]}
      >
        <Svg width={RING_SIZE} height={RING_SIZE}>
          <Circle
            cx={RING_SIZE / 2}
            cy={RING_SIZE / 2}
            r={r}
            stroke={colors.divider}
            strokeWidth={RING_STROKE}
            fill={colors.card}
          />
          <Circle
            cx={RING_SIZE / 2}
            cy={RING_SIZE / 2}
            r={r}
            stroke={colors.accent}
            strokeWidth={RING_STROKE}
            strokeLinecap="round"
            fill="none"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={circumference * (1 - progress)}
            transform={`rotate(-90 ${RING_SIZE / 2} ${RING_SIZE / 2})`}
          />
        </Svg>
        <View style={styles.counterText}>
          <Text style={styles.count}>{count}</Text>
          <Text style={styles.target}>/ {item.target}</Text>
          <Text style={styles.tapHint}>{t.tesbihat.tap}</Text>
        </View>
      </Pressable>

      {allDone && <Text style={styles.done}>{t.tesbihat.done}</Text>}

      <View style={styles.actions}>
        <Pressable
          onPress={onResetCurrent}
          accessibilityRole="button"
          style={({ pressed }) => [styles.action, pressed && styles.pressed]}
        >
          <Text style={styles.actionText}>{t.tesbihat.reset}</Text>
        </Pressable>
        <Pressable
          onPress={onRestart}
          accessibilityRole="button"
          style={({ pressed }) => [styles.action, pressed && styles.pressed]}
        >
          <Text style={styles.actionText}>{t.tesbihat.restart}</Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  chips: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.divider,
  },
  chipDone: {
    borderColor: colors.accent,
  },
  chipActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  chipText: {
    ...typography.small,
    color: colors.text,
  },
  chipTextActive: {
    color: colors.white,
  },
  card: {
    marginHorizontal: spacing.lg,
    padding: spacing.xl,
    borderRadius: radius.lg,
    backgroundColor: colors.card,
    alignItems: 'center',
    gap: spacing.sm,
  },
  arabic: {
    fontSize: 26,
    lineHeight: 46,
    color: colors.text,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  reading: {
    ...typography.body,
    color: colors.accent,
    textAlign: 'center',
  },
  readingOnly: {
    ...typography.heading,
    color: colors.text,
  },
  meaning: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
  },
  counter: {
    alignSelf: 'center',
    width: RING_SIZE,
    height: RING_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.8,
  },
  counterText: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  count: {
    fontSize: 56,
    fontWeight: '300',
    color: colors.text,
  },
  target: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: -spacing.xs,
  },
  tapHint: {
    ...typography.small,
    fontSize: 11,
    color: colors.textMuted,
    marginTop: spacing.sm,
  },
  done: {
    ...typography.body,
    color: colors.accent,
    textAlign: 'center',
    marginHorizontal: spacing.xl,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
  },
  action: {
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.divider,
    backgroundColor: colors.card,
  },
  actionText: {
    ...typography.small,
    color: colors.text,
  },
});
