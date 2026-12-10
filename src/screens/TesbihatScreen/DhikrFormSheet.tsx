import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { BottomSheet } from '../../components';
import { MAX_TARGET, TesbihatItem } from '../../data/tesbihat';
import { useI18n } from '../../settings';
import { colors, radius, spacing, typography } from '../../theme';
import { CustomDhikrInput } from '../../utils/tesbihat';
import { dhikrText } from './dhikrText';

/** null: kapalı; item yoksa yeni zikir eklenir */
export type DhikrForm = { item?: TesbihatItem } | null;

interface DhikrFormSheetProps {
  form: DhikrForm;
  onClose: () => void;
  onSave: (input: CustomDhikrInput, item?: TesbihatItem) => void;
}

const TARGET_PRESETS = [3, 7, 10, 33, 99, 100];

/** Zikir ekleme ve düzenleme formu */
export function DhikrFormSheet({ form, onClose, onSave }: DhikrFormSheetProps) {
  const { t } = useI18n();
  // Kapanış animasyonu sürerken içerik kaybolmasın
  const [shown, setShown] = useState(form);
  useEffect(() => {
    if (form) {
      setShown(form);
    }
  }, [form]);

  const title = shown?.item ? t.tesbihat.form.editTitle : t.tesbihat.form.addTitle;
  return (
    <BottomSheet
      visible={form !== null}
      onClose={onClose}
      title={title}
      closeLabel={t.tesbihat.form.close}
    >
      {shown && (
        <DhikrFields
          // Her açılışta form, düzenlenen zikirle baştan doldurulur
          key={shown.item?.id ?? 'new'}
          item={shown.item}
          onSave={input => onSave(input, shown.item)}
        />
      )}
    </BottomSheet>
  );
}

function DhikrFields({
  item,
  onSave,
}: {
  item?: TesbihatItem;
  onSave: (input: CustomDhikrInput) => void;
}) {
  const { t } = useI18n();
  const initial = item ? dhikrText(item, t) : undefined;
  const builtIn = item?.kind === 'default';
  const [reading, setReading] = useState(initial?.reading ?? '');
  const [arabic, setArabic] = useState(initial?.arabic ?? '');
  const [meaning, setMeaning] = useState(initial?.meaning ?? '');
  const [target, setTarget] = useState(String(item?.target ?? 33));

  const count = Number.parseInt(target, 10);
  const valid =
    reading.trim().length > 0 && count >= 1 && count <= MAX_TARGET;

  return (
    <View style={styles.form}>
      {builtIn ? (
        <View style={styles.builtIn}>
          <Text style={styles.builtInReading}>{reading}</Text>
          <Text style={styles.note}>{t.tesbihat.form.defaultNote}</Text>
        </View>
      ) : (
        <>
          <Field label={t.tesbihat.form.reading}>
            <TextInput
              value={reading}
              onChangeText={setReading}
              placeholder={t.tesbihat.form.readingPlaceholder}
              placeholderTextColor={colors.textMuted}
              style={styles.input}
              accessibilityLabel={t.tesbihat.form.reading}
              autoFocus={!item}
              maxLength={300}
            />
          </Field>
          <Field label={t.tesbihat.form.arabic}>
            <TextInput
              value={arabic}
              onChangeText={setArabic}
              style={[styles.input, styles.arabic]}
              accessibilityLabel={t.tesbihat.form.arabic}
              multiline
              maxLength={1000}
            />
          </Field>
          <Field label={t.tesbihat.form.meaning}>
            <TextInput
              value={meaning}
              onChangeText={setMeaning}
              style={[styles.input, styles.multiline]}
              accessibilityLabel={t.tesbihat.form.meaning}
              multiline
              maxLength={1000}
            />
          </Field>
        </>
      )}

      <Field label={t.tesbihat.form.target}>
        <View style={styles.presets}>
          {TARGET_PRESETS.map(value => {
            const active = count === value;
            return (
              <Pressable
                key={value}
                onPress={() => setTarget(String(value))}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                style={[styles.preset, active && styles.presetActive]}
              >
                <Text
                  style={[styles.presetText, active && styles.presetTextActive]}
                >
                  {value}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <TextInput
          value={target}
          onChangeText={value => setTarget(value.replace(/[^0-9]/g, ''))}
          keyboardType="number-pad"
          style={styles.input}
          accessibilityLabel={t.tesbihat.form.target}
          maxLength={4}
        />
      </Field>

      <Pressable
        onPress={() =>
          onSave({ reading, arabic, meaning, target: count })
        }
        disabled={!valid}
        accessibilityRole="button"
        accessibilityState={{ disabled: !valid }}
        style={({ pressed }) => [
          styles.save,
          !valid && styles.saveDisabled,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.saveText}>{t.tesbihat.form.save}</Text>
      </Pressable>
    </View>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    paddingTop: spacing.md,
    gap: spacing.lg,
  },
  field: {
    gap: spacing.sm,
  },
  label: {
    ...typography.small,
    color: colors.textMuted,
  },
  input: {
    ...typography.body,
    color: colors.text,
    backgroundColor: colors.card,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.divider,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
  },
  arabic: {
    fontSize: 20,
    minHeight: 56,
    textAlign: 'right',
    writingDirection: 'rtl',
    textAlignVertical: 'top',
  },
  multiline: {
    minHeight: 72,
    textAlignVertical: 'top',
  },
  builtIn: {
    padding: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    gap: spacing.sm,
  },
  builtInReading: {
    ...typography.body,
    color: colors.text,
  },
  note: {
    ...typography.small,
    color: colors.textMuted,
  },
  presets: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  preset: {
    minWidth: 48,
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.divider,
    backgroundColor: colors.card,
  },
  presetActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  presetText: {
    ...typography.small,
    color: colors.text,
  },
  presetTextActive: {
    color: colors.white,
  },
  save: {
    alignItems: 'center',
    paddingVertical: spacing.md + 2,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
  },
  saveDisabled: {
    opacity: 0.4,
  },
  pressed: {
    opacity: 0.8,
  },
  saveText: {
    ...typography.body,
    fontWeight: '600',
    color: colors.white,
  },
});
