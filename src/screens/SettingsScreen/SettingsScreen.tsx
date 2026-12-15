import React, { ReactNode, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { AuthUser, useAuth } from '../../auth';
import { formatBackupTime, useBackup } from '../../backup';
import {
  AlertIcon,
  BellIcon,
  CheckIcon,
  CloudIcon,
  GlobeIcon,
  GoogleIcon,
  LogoutIcon,
  RestoreIcon,
  ScreenModal,
  SyncIcon,
  UserIcon,
} from '../../components';
import { APP_VERSION } from '../../constants/app';
import {
  getDeviceLanguage,
  LanguagePreference,
  TRANSLATIONS,
} from '../../i18n';
import {
  NotificationStatus,
  sendTestNotification,
} from '../../services/notifications';
import { REMINDER_OPTIONS, useI18n, useSettings } from '../../settings';
import { colors, radius, spacing, typography } from '../../theme';

/** Vurgu renginin açık tonu (ikon kutuları, seçili arka planlar) */
const ACCENT_TINT = 'rgba(29,168,164,0.12)';
const DANGER_TINT = '#FDECEE';

interface SettingsScreenProps {
  visible: boolean;
  onClose: () => void;
  notificationStatus: NotificationStatus;
  onOpenPermissionSettings: () => void;
}

/** Ayarlar: tam ekran sayfa (hesap, dil, bildirimler) */
export function SettingsScreen({
  visible,
  onClose,
  ...contentProps
}: SettingsScreenProps) {
  const { t } = useI18n();
  return (
    <ScreenModal
      visible={visible}
      onClose={onClose}
      title={t.settings.title}
      backLabel={t.settings.back}
    >
      {() => <SettingsContent {...contentProps} />}
    </ScreenModal>
  );
}

function SettingsContent({
  notificationStatus,
  onOpenPermissionSettings,
}: Omit<SettingsScreenProps, 'visible' | 'onClose'>) {
  const { settings, t, setLanguage, updateNotifications } = useSettings();
  const { user } = useAuth();
  const { atTime, reminder } = settings.notifications;
  const [testResult, setTestResult] = useState<'sent' | 'denied' | null>(null);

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
    <ScrollView
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Üst bandın devamı: hesap kartı bunun üzerine biner */}
      <View style={styles.heroBand} />
      <AccountHero />

      <SettingsCard
        icon={<GlobeIcon color={colors.accent} />}
        title={t.settings.languageSection}
      >
        {languageOptions.map(option => (
          <OptionRow
            key={option.value}
            label={option.label}
            selected={settings.language === option.value}
            onPress={() => setLanguage(option.value)}
          />
        ))}
      </SettingsCard>

      <SettingsCard
        icon={<BellIcon color={colors.accent} />}
        title={t.settings.notificationsSection}
      >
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
      </SettingsCard>

      {(showPermissionWarning || showExactAlarmWarning) && (
        <View style={styles.warning}>
          <View style={[styles.iconTile, styles.iconTileDanger]}>
            <AlertIcon color={colors.danger} />
          </View>
          <View style={styles.rowText}>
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
              <Text style={styles.warningAction}>
                {t.settings.openSettings}
              </Text>
            </Pressable>
          </View>
        </View>
      )}

      {user ? <SignOutCard /> : null}

      <Text style={styles.footer}>
        {t.menu.appName} · {t.menu.version(APP_VERSION)}
      </Text>
    </ScrollView>
  );
}

/**
 * Sayfanın başındaki hesap kartı: giriş yapılmamışsa misafir bilgisi ve
 * "Google ile giriş yap", giriş yapılmışsa profil ve bulut yedeği.
 */
function AccountHero() {
  const { t } = useI18n();
  const { user, ready, busy, error, signIn } = useAuth();

  if (!ready) {
    return (
      <View style={[styles.heroCard, styles.heroLoading]}>
        <ActivityIndicator color={colors.accent} />
      </View>
    );
  }

  if (user) {
    return (
      <View style={styles.heroCard}>
        <View style={styles.profileRow}>
          <ProfileAvatar user={user} />
          <View style={styles.rowText}>
            <Text style={styles.profileName} numberOfLines={1}>
              {user.name ?? user.email}
            </Text>
            {user.name ? (
              <Text style={styles.profileSubtitle} numberOfLines={1}>
                {user.email}
              </Text>
            ) : null}
            <View style={styles.googleTag}>
              <GoogleIcon size={11} />
              <Text style={styles.googleTagText}>{t.settings.signedInAs}</Text>
            </View>
          </View>
        </View>
        <BackupPanel />
      </View>
    );
  }

  return (
    <View style={styles.heroCard}>
      <View style={styles.profileRow}>
        <View style={styles.avatarRing}>
          <View style={[styles.avatar, styles.avatarGuest]}>
            <UserIcon size={30} color={colors.accent} />
          </View>
        </View>
        <View style={styles.rowText}>
          <Text style={styles.profileName}>{t.settings.guest}</Text>
          <Text style={styles.profileSubtitle}>{t.settings.guestHint}</Text>
        </View>
      </View>
      <Pressable
        onPress={signIn}
        disabled={busy}
        accessibilityRole="button"
        accessibilityLabel={t.settings.signInWithGoogle}
        accessibilityState={{ busy, disabled: busy }}
        style={({ pressed }) => [
          styles.googleButton,
          (pressed || busy) && styles.pressed,
        ]}
      >
        {busy ? (
          <ActivityIndicator size="small" color={colors.icon} />
        ) : (
          <GoogleIcon size={20} />
        )}
        <Text style={styles.googleLabel}>
          {busy ? t.settings.signingIn : t.settings.signInWithGoogle}
        </Text>
      </Pressable>
      {error ? (
        <Text style={styles.errorText}>
          {error === 'playServices'
            ? t.settings.playServicesMissing
            : t.settings.signInFailed}
        </Text>
      ) : null}
    </View>
  );
}

/** Profil fotoğrafı (yoksa baş harf) ve köşesinde Google rozeti */
function ProfileAvatar({ user }: { user: AuthUser }) {
  const initial = (user.name ?? user.email).charAt(0).toUpperCase();
  return (
    <View style={styles.avatarRing}>
      {user.photo ? (
        <Image source={{ uri: user.photo }} style={styles.avatar} />
      ) : (
        <View style={[styles.avatar, styles.avatarFallback]}>
          <Text style={styles.avatarLetter}>{initial}</Text>
        </View>
      )}
      <View style={styles.avatarBadge}>
        <GoogleIcon size={13} />
      </View>
    </View>
  );
}

/** Hesap kartındaki bulut yedeği durumu ve işlemleri */
function BackupPanel() {
  const { t, language } = useSettings();
  const { status, lastBackupAt, backupNow, restoreFromCloud } = useBackup();

  const statusText =
    status === 'notConfigured'
      ? t.backup.notConfigured
      : status === 'connecting'
      ? t.backup.connecting
      : status === 'syncing'
      ? t.backup.syncing
      : status === 'awaitingChoice'
      ? t.backup.awaitingChoice
      : status === 'error'
      ? t.backup.failed
      : lastBackupAt
      ? t.backup.lastBackup(formatBackupTime(lastBackupAt, language))
      : t.backup.never;

  const canAct = status === 'idle' || status === 'error';
  const working = status === 'syncing' || status === 'connecting';

  const confirmRestore = () =>
    Alert.alert(t.backup.restoreConfirmTitle, t.backup.restoreConfirmMessage, [
      { text: t.backup.cancel, style: 'cancel' },
      {
        text: t.backup.restoreAction,
        style: 'destructive',
        onPress: async () => {
          const result = await restoreFromCloud();
          // Başarılı geri yüklemede uygulama yeniden kurulur; yalnızca sorunları bildir
          if (result === 'noBackup') {
            Alert.alert(t.backup.noBackup);
          } else if (result === 'failed') {
            Alert.alert(t.backup.restoreFailed);
          }
        },
      },
    ]);

  return (
    <View style={styles.backupPanel}>
      <View style={styles.backupHead}>
        <View style={[styles.iconTile, styles.iconTileLight]}>
          <CloudIcon
            color={status === 'error' ? colors.danger : colors.accent}
          />
        </View>
        <View style={styles.rowText}>
          <Text style={styles.backupTitle}>{t.backup.title}</Text>
          <Text
            style={[
              styles.backupStatus,
              status === 'error' && styles.backupError,
            ]}
          >
            {statusText}
          </Text>
        </View>
        {working ? (
          <ActivityIndicator size="small" color={colors.accent} />
        ) : null}
      </View>
      {canAct ? (
        <View style={styles.backupActions}>
          <ActionButton
            primary
            icon={<SyncIcon color={colors.white} />}
            label={t.backup.backupNow}
            onPress={backupNow}
          />
          <ActionButton
            icon={<RestoreIcon color={colors.accent} />}
            label={t.backup.restore}
            onPress={confirmRestore}
          />
        </View>
      ) : null}
    </View>
  );
}

function ActionButton({
  icon,
  label,
  onPress,
  primary,
}: {
  icon: ReactNode;
  label: string;
  onPress: () => void;
  primary?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.actionButton,
        primary ? styles.actionPrimary : styles.actionSecondary,
        pressed && styles.pressed,
      ]}
    >
      {icon}
      <Text
        style={[styles.actionText, primary && styles.actionTextPrimary]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function SignOutCard() {
  const { t } = useI18n();
  const { busy, signOut } = useAuth();
  return (
    <Pressable
      onPress={signOut}
      disabled={busy}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.card,
        styles.signOutCard,
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.iconTile, styles.iconTileDanger]}>
        <LogoutIcon color={colors.danger} />
      </View>
      <Text style={styles.signOutLabel}>{t.settings.signOut}</Text>
    </Pressable>
  );
}

/** Başlığında ikon olan ayar grubu */
function SettingsCard({
  icon,
  title,
  children,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.iconTile}>{icon}</View>
        <Text style={styles.cardTitle} accessibilityRole="header">
          {title}
        </Text>
      </View>
      {children}
    </View>
  );
}

function OptionRow({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.option,
        selected && styles.optionSelected,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.rowLabel, selected && styles.rowLabelSelected]}>
        {label}
      </Text>
      <View style={[styles.check, selected && styles.checkSelected]}>
        {selected && <CheckIcon size={14} color={colors.white} />}
      </View>
    </Pressable>
  );
}

function SwitchRow({
  label,
  hint,
  value,
  onValueChange,
}: {
  label: string;
  hint?: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}) {
  return (
    <View style={[styles.row, styles.divider]}>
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

const cardShadow = {
  shadowColor: colors.shadow,
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.12,
  shadowRadius: 12,
  elevation: 2,
} as const;

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxl,
  },
  heroBand: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 72,
    backgroundColor: colors.header,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  heroCard: {
    backgroundColor: colors.white,
    borderRadius: 24,
    padding: spacing.xl,
    marginBottom: spacing.xl,
    gap: spacing.lg,
    ...cardShadow,
    shadowOpacity: 0.2,
    shadowRadius: 18,
    elevation: 6,
  },
  heroLoading: {
    minHeight: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  avatarRing: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: ACCENT_TINT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 62,
    height: 62,
    borderRadius: 31,
  },
  avatarFallback: {
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    ...typography.title,
    color: colors.white,
  },
  avatarGuest: {
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...cardShadow,
    shadowOpacity: 0.2,
    elevation: 3,
  },
  profileName: {
    ...typography.heading,
    fontSize: 19,
    color: colors.text,
  },
  profileSubtitle: {
    ...typography.caption,
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
  },
  googleTag: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 5,
    marginTop: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: colors.row,
  },
  googleTagText: {
    ...typography.small,
    fontSize: 11,
    color: colors.textMuted,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    minHeight: 52,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: '#DADCE0',
    backgroundColor: colors.white,
  },
  googleLabel: {
    ...typography.body,
    color: '#1F1F1F',
    fontWeight: '600',
  },
  errorText: {
    ...typography.caption,
    color: colors.danger,
  },
  backupPanel: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.md,
  },
  backupHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  backupTitle: {
    ...typography.body,
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  backupStatus: {
    ...typography.caption,
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 1,
  },
  backupError: {
    color: colors.danger,
  },
  backupActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    minHeight: 42,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
  },
  actionPrimary: {
    backgroundColor: colors.accent,
  },
  actionSecondary: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.divider,
  },
  actionText: {
    ...typography.small,
    fontWeight: '600',
    color: colors.accent,
    flexShrink: 1,
  },
  actionTextPrimary: {
    color: colors.white,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xs,
    marginBottom: spacing.lg,
    ...cardShadow,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  cardTitle: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text,
  },
  iconTile: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    backgroundColor: ACCENT_TINT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconTileLight: {
    backgroundColor: colors.white,
  },
  iconTileDanger: {
    backgroundColor: DANGER_TINT,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    marginHorizontal: -spacing.xs,
    marginBottom: spacing.xs,
    borderRadius: radius.sm,
  },
  optionSelected: {
    backgroundColor: ACCENT_TINT,
  },
  check: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.divider,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkSelected: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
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
    fontSize: 15,
    color: colors.text,
  },
  rowLabelSelected: {
    color: colors.accent,
    fontWeight: '600',
  },
  actionLabel: {
    ...typography.body,
    color: colors.accent,
    fontWeight: '600',
  },
  hint: {
    ...typography.caption,
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  pressed: {
    opacity: 0.6,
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
    paddingHorizontal: spacing.md + 2,
    paddingVertical: spacing.xs + 3,
    borderRadius: 999,
    backgroundColor: colors.row,
  },
  chipSelected: {
    backgroundColor: colors.accent,
  },
  chipText: {
    ...typography.small,
    color: colors.text,
  },
  chipTextSelected: {
    color: colors.white,
    fontWeight: '600',
  },
  warning: {
    flexDirection: 'row',
    gap: spacing.md,
    backgroundColor: DANGER_TINT,
    borderRadius: 20,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  warningText: {
    ...typography.caption,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  warningAction: {
    ...typography.body,
    fontSize: 15,
    color: colors.danger,
    fontWeight: '600',
  },
  signOutCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingBottom: spacing.md,
  },
  signOutLabel: {
    ...typography.body,
    color: colors.danger,
    fontWeight: '600',
  },
  footer: {
    ...typography.small,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});
