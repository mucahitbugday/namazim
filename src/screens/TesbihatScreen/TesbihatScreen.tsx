import React, { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  Vibration,
  View,
} from 'react-native';
import { ScreenModal } from '../../components';
import {
  TESBIHAT_GROUP_IDS,
  TesbihatGroupId,
  TesbihatItem,
} from '../../data/tesbihat';
import { useTesbihat } from '../../hooks/useTesbihat';
import { useI18n } from '../../settings';
import { colors, radius, spacing, typography } from '../../theme';
import { isModified } from '../../utils/tesbihat';
import { DhikrCounter } from './DhikrCounter';
import { DhikrEditList } from './DhikrEditList';
import { DhikrForm, DhikrFormSheet } from './DhikrFormSheet';
import { dhikrText } from './dhikrText';

interface TesbihatScreenProps {
  visible: boolean;
  onClose: () => void;
}

/** Zikir grupları (namaz sonrası, sabah, akşam, yatmadan önce, kendi zikirlerin) */
export function TesbihatScreen({ visible, onClose }: TesbihatScreenProps) {
  const { t } = useI18n();
  return (
    <ScreenModal
      visible={visible}
      onClose={onClose}
      title={t.menu.tesbihat}
      backLabel={t.tesbihat.back}
    >
      {() => <TesbihatContent />}
    </ScreenModal>
  );
}

const countKey = (group: TesbihatGroupId, item: TesbihatItem) =>
  `${group}:${item.id}`;

function TesbihatContent() {
  const { t } = useI18n();
  const tesbihat = useTesbihat();
  const [group, setGroup] = useState<TesbihatGroupId>('afterPrayer');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<DhikrForm>(null);
  // Sayaçlar grup değiştirilince kaybolmaz; ekran kapanınca sıfırlanır
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [indexes, setIndexes] = useState<
    Partial<Record<TesbihatGroupId, number>>
  >({});

  if (!tesbihat.groups) {
    return null;
  }
  const items = tesbihat.groups[group];
  const index = Math.min(indexes[group] ?? 0, Math.max(0, items.length - 1));
  const groupCounts = items.map(x => counts[countKey(group, x)] ?? 0);

  const setIndex = (value: number) =>
    setIndexes(current => ({ ...current, [group]: value }));
  const setCount = (item: TesbihatItem, value: number) =>
    setCounts(current => ({ ...current, [countKey(group, item)]: value }));

  const tap = () => {
    const item = items[index];
    const count = groupCounts[index];
    if (count >= item.target) {
      return;
    }
    setCount(item, count + 1);
    if (count + 1 >= item.target) {
      Vibration.vibrate(80);
      if (index < items.length - 1) {
        setIndex(index + 1);
      }
    }
  };

  const restart = () => {
    setCounts(current => {
      const next = { ...current };
      items.forEach(x => delete next[countKey(group, x)]);
      return next;
    });
    setIndex(0);
  };

  const confirmRemove = (item: TesbihatItem) => {
    const name = dhikrText(item, t).reading;
    Alert.alert(t.tesbihat.removeTitle, t.tesbihat.removeMessage(name), [
      { text: t.tesbihat.cancel, style: 'cancel' },
      {
        text: t.tesbihat.removeConfirm,
        style: 'destructive',
        onPress: () => tesbihat.remove(group, item.id),
      },
    ]);
  };

  return (
    <>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.groups}
        >
          {TESBIHAT_GROUP_IDS.map(id => {
            const active = id === group;
            return (
              <Pressable
                key={id}
                onPress={() => setGroup(id)}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
                style={[styles.group, active && styles.groupActive]}
              >
                <Text
                  style={[styles.groupText, active && styles.groupTextActive]}
                >
                  {t.tesbihat.groups[id]}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.groupHeader}>
          <Text style={styles.groupHint}>{t.tesbihat.groupHints[group]}</Text>
          <Pressable
            onPress={() => setEditing(!editing)}
            accessibilityRole="button"
            hitSlop={8}
            style={({ pressed }) => [
              styles.editButton,
              editing && styles.editButtonActive,
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.editText, editing && styles.editTextActive]}>
              {editing ? t.tesbihat.finishEdit : t.tesbihat.edit}
            </Text>
          </Pressable>
        </View>

        {editing ? (
          <DhikrEditList
            items={items}
            canReset={isModified(tesbihat.groups, group)}
            onEdit={item => setForm({ item })}
            onRemove={confirmRemove}
            onAdd={() => setForm({})}
            onReset={() => tesbihat.reset(group)}
          />
        ) : items.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>
              {group === 'mine' ? t.tesbihat.emptyMine : t.tesbihat.emptyGroup}
            </Text>
            <Pressable
              onPress={() => setForm({})}
              accessibilityRole="button"
              style={({ pressed }) => [styles.emptyAdd, pressed && styles.pressed]}
            >
              <Text style={styles.emptyAddText}>{t.tesbihat.add}</Text>
            </Pressable>
          </View>
        ) : (
          <DhikrCounter
            items={items}
            counts={groupCounts}
            index={index}
            onSelect={setIndex}
            onTap={tap}
            onResetCurrent={() => setCount(items[index], 0)}
            onRestart={restart}
          />
        )}
      </ScrollView>

      <DhikrFormSheet
        form={form}
        onClose={() => setForm(null)}
        onSave={(input, item) => {
          if (item) {
            tesbihat.update(group, item.id, input);
          } else {
            tesbihat.add(group, input);
          }
          setForm(null);
        }}
      />
    </>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingVertical: spacing.lg,
    gap: spacing.lg,
    alignItems: 'stretch',
  },
  groups: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  group: {
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.lg,
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.divider,
  },
  groupActive: {
    backgroundColor: colors.header,
    borderColor: colors.header,
  },
  groupText: {
    ...typography.small,
    color: colors.text,
  },
  groupTextActive: {
    color: colors.white,
  },
  groupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginHorizontal: spacing.lg,
    marginTop: -spacing.xs,
  },
  groupHint: {
    ...typography.small,
    flex: 1,
    color: colors.textMuted,
  },
  editButton: {
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  editButtonActive: {
    backgroundColor: colors.accent,
  },
  editText: {
    ...typography.small,
    color: colors.accent,
  },
  editTextActive: {
    color: colors.white,
  },
  pressed: {
    opacity: 0.75,
  },
  empty: {
    marginHorizontal: spacing.lg,
    padding: spacing.xl,
    borderRadius: radius.lg,
    backgroundColor: colors.card,
    alignItems: 'center',
    gap: spacing.lg,
  },
  emptyText: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
  },
  emptyAdd: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xxl,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
  },
  emptyAddText: {
    ...typography.body,
    fontWeight: '600',
    color: colors.white,
  },
});
