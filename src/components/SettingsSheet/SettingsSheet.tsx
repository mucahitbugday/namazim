import React, { ReactNode, useEffect, useState } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import {
  getDeviceLanguage,
  LanguagePreference,
  TRANSLATIONS,
} from '../../i18n';
import {
  NotificationStatus,
  sendTestNotification,
} from '../../services/notifications';
import { REMINDER_OPTIONS, useSettings } from '../../settings';
import { colors, radius, spacing, typography } from '../../theme';
import { BottomSheet } from '../BottomSheet';

interface SettingsSheetProps {
  visible: boolean;
  onClose: () => void;
  notificationStatus: NotificationStatus;
  onOpenPermissionSettings: () => void;
}

export function SettingsSheet({
  visible,
  onClose,
  notificationStatus,
  onOpenPermissionSettings,
}: SettingsSheetProps) {
  const { settings, t, setLanguage, updateNotifications } = useSettings();
  const { atTime, reminder } = settings.notifications;
  const [testResult, setTestResult] = useState<'sent' | 'denied' | null>(null);

  useEffect(() => {
    if (!visible) {
      setTestResult(null);
    }
  }, [visible]);

  const sendTest = async () => {
    const status = await sendTestNotification(t);
    setTestResult(status.permission === 'denied' ? 'denied' : 'sent');
  };

  const anyEnabled =
    atTime || reminder.enabled || settings.notifications.religiousDays;

  const languageOptions: Array<{ value: LanguagePreference; label: string }> = [
    {
      value: 'system',
      label: t.settings.systemLanguage(
        TRANSLATIONS[getDeviceLanguage()].languageName,
      ),
    },
    { value: 'tr', label: TRANSLATIONS.tr.languageName },
    { value: 'en', label: TRANSLATIONS.en.languageName },
  ];

  const showPermissionWarning =
    anyEnabled && notificationStatus.permission === 'denied';
  const showExactAlarmWarning =
    anyEnabled &&
    Platform.OS === 'android' &&
    notificationStatus.permission !== 'denied' &&
    !notificationStatus.exactAlarms;

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title={t.settings.title}
      closeLabel={t.settings.close}
    >
      <Section title={t.settings.languageSection}>
        {languageOptions.map((option, index) => (
          <RadioRow
            key={option.value}
            label={option.label}
            selected={settings.language === option.value}
            onPress={() => setLanguage(option.value)}
            divider={index > 0}
          />
        ))}
      </Section>

      <Section title={t.settings.notificationsSection}>
        <SwitchRow
          label={t.settings.atTime}
          hint={t.settings.atTimeHint}
          value={atTime}
          onValueChange={value => updateNotifications({ atTime: value })}
        />
        <SwitchRow
          label={t.settings.reminder}
          hint={t.settings.reminderHint}
          value={reminder.enabled}
          onValueChange={value =>
            updateNotifications({ reminder: { ...reminder, enabled: value } })
          }
          divider
        />
        <View style={[styles.chips, !reminder.enabled && styles.disabled]}>
          {REMINDER_OPTIONS.map(minutes => (
            <Chip
              key={minutes}
              label={t.settings.minutes(minutes)}
              selected={reminder.minutesBefore === minutes}
              disabled={!reminder.enabled}
              onPress={() =>
                updateNotifications({
                  reminder: { ...reminder, minutesBefore: minutes },
                })
              }
            />
          ))}
        </View>
        <SwitchRow
          label={t.religious.reminderToggle}
          hint={t.religious.reminderHint}
          value={settings.notifications.religiousDays}
          onValueChange={value => updateNotifications({ religiousDays: value })}
          divider
        />
        {/* <Pressable
          onPress={sendTest}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.row,
            styles.divider,
            pressed && styles.pressed,
          ]}
        >
          <View style={styles.rowText}>
            <Text style={styles.actionLabel}>
              {t.settings.testNotification}
            </Text>
            <Text style={styles.hint}>
              {testResult === 'sent'
                ? t.settings.testNotificationSent
                : testResult === 'denied'
                ? t.settings.permissionDenied
                : t.settings.testNotificationHint}
            </Text>
          </View>
        </Pressable> */}
      </Section>

      {(showPermissionWarning || showExactAlarmWarning) && (
        <View style={styles.warning}>
          <Text style={styles.warningText}>
            {showPermissionWarning
              ? t.settings.permissionDenied
              : t.settings.exactAlarmOff}
          </Text>
          <Pressable
            onPress={onOpenPermissionSettings}
            accessibilityRole="button"
            hitSlop={8}
          >
            <Text style={styles.warningAction}>{t.settings.openSettings}</Text>
          </Pressable>
        </View>
      )}
    </BottomSheet>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.card}>{children}</View>
    </View>
  );
}

function RadioRow({
  label,
  selected,
  onPress,
  divider,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
  divider?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      style={[styles.row, divider && styles.divider]}
    >
      <Text style={[styles.rowLabel, selected && styles.rowLabelSelected]}>
        {label}
      </Text>
      <View style={[styles.radio, selected && styles.radioSelected]}>
        {selected && <View style={styles.radioDot} />}
      </View>
    </Pressable>
  );
}

function SwitchRow({
  label,
  hint,
  value,
  onValueChange,
  divider,
}: {
  label: string;
  hint?: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  divider?: boolean;
}) {
  return (
    <View style={[styles.row, divider && styles.divider]}>
      <View style={styles.rowText}>
        <Text style={styles.rowLabel}>{label}</Text>
        {hint ? <Text style={styles.hint}>{hint}</Text> : null}
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ true: colors.accent, false: colors.divider }}
        thumbColor={colors.white}
        accessibilityLabel={label}
      />
    </View>
  );
}

function Chip({
  label,
  selected,
  disabled,
  onPress,
}: {
  label: string;
  selected: boolean;
  disabled?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="radio"
      accessibilityState={{ selected, disabled }}
      style={[styles.chip, selected && styles.chipSelected]}
    >
      <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.small,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: spacing.sm,
    marginLeft: spacing.xs,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md + 2,
    gap: spacing.md,
  },
  divider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.divider,
  },
  rowText: {
    flex: 1,
  },
  rowLabel: {
    ...typography.body,
    color: colors.text,
  },
  actionLabel: {
    ...typography.body,
    color: colors.accent,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.6,
  },
  rowLabelSelected: {
    color: colors.accent,
    fontWeight: '600',
  },
  hint: {
    ...typography.caption,
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.divider,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: colors.accent,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.accent,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    paddingBottom: spacing.lg,
  },
  disabled: {
    opacity: 0.4,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.divider,
    backgroundColor: colors.white,
  },
  chipSelected: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  chipText: {
    ...typography.small,
    color: colors.text,
  },
  chipTextSelected: {
    color: colors.white,
  },
  warning: {
    backgroundColor: '#FDECEE',
    borderRadius: radius.md,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    gap: spacing.sm,
  },
  warningText: {
    ...typography.caption,
    color: colors.text,
  },
  warningAction: {
    ...typography.body,
    color: colors.danger,
    fontWeight: '600',
  },
});
