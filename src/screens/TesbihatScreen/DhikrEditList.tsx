import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ChevronIcon, CloseIcon, PlusIcon } from '../../components';
import { TesbihatItem } from '../../data/tesbihat';
import { useI18n } from '../../settings';
import { colors, radius, spacing, typography } from '../../theme';
import { dhikrText } from './dhikrText';

interface DhikrEditListProps {
  items: TesbihatItem[];
  /** Uygulamanın zikirleri değiştirildiyse "varsayılana dön" gösterilir */
  canReset: boolean;
  onEdit: (item: TesbihatItem) => void;
  onRemove: (item: TesbihatItem) => void;
  onAdd: () => void;
  onReset: () => void;
}

/** Gruptaki zikirleri düzenleme: sayıyı değiştir, sil, yeni zikir ekle */
export function DhikrEditList({
  items,
  canReset,
  onEdit,
  onRemove,
  onAdd,
  onReset,
}: DhikrEditListProps) {
  const { t } = useI18n();
  return (
    <View style={styles.container}>
      {items.length > 0 && (
        <View style={styles.card}>
          {items.map((item, index) => {
            const { reading } = dhikrText(item, t);
            return (
              <View
                key={item.id}
                style={[styles.row, index > 0 && styles.divider]}
              >
                <Pressable
                  onPress={() => onEdit(item)}
                  accessibilityRole="button"
                  accessibilityLabel={`${reading}, ${t.tesbihat.times(
                    item.target,
                  )}`}
                  style={({ pressed }) => [
                    styles.rowMain,
                    pressed && styles.pressed,
                  ]}
                >
                  <View style={styles.rowText}>
                    <Text style={styles.reading} numberOfLines={1}>
                      {reading}
                    </Text>
                    <Text style={styles.times}>
                      {t.tesbihat.times(item.target)}
                    </Text>
                  </View>
                  <ChevronIcon
                    direction="right"
                    size={14}
                    color={colors.textMuted}
                  />
                </Pressable>
                <Pressable
                  onPress={() => onRemove(item)}
                  accessibilityRole="button"
                  accessibilityLabel={t.tesbihat.remove(reading)}
                  hitSlop={8}
                  style={({ pressed }) => [
                    styles.remove,
                    pressed && styles.pressed,
                  ]}
                >
                  <CloseIcon size={16} color={colors.danger} />
                </Pressable>
              </View>
            );
          })}
        </View>
      )}

      <Pressable
        onPress={onAdd}
        accessibilityRole="button"
        style={({ pressed }) => [styles.add, pressed && styles.pressed]}
      >
        <PlusIcon size={18} color={colors.white} />
        <Text style={styles.addText}>{t.tesbihat.add}</Text>
      </Pressable>

      {canReset && (
        <Pressable onPress={onReset} accessibilityRole="button" hitSlop={8}>
          <Text style={styles.reset}>{t.tesbihat.resetDefaults}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: spacing.lg,
    gap: spacing.lg,
  },
  card: {
    borderRadius: radius.lg,
    backgroundColor: colors.card,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  divider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.divider,
  },
  rowMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    paddingLeft: spacing.lg,
  },
  rowText: {
    flex: 1,
  },
  reading: {
    ...typography.body,
    color: colors.text,
  },
  times: {
    ...typography.small,
    color: colors.textMuted,
    marginTop: 2,
  },
  remove: {
    padding: spacing.lg,
  },
  pressed: {
    opacity: 0.7,
  },
  add: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
  },
  addText: {
    ...typography.body,
    fontWeight: '600',
    color: colors.white,
  },
  reset: {
    ...typography.small,
    color: colors.accent,
    textAlign: 'center',
  },
});
