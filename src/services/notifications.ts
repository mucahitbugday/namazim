import notifee, {
  AlarmType,
  AndroidImportance,
  AndroidNotificationSetting,
  AuthorizationStatus,
  TriggerType,
} from 'react-native-notify-kit';
import { Platform } from 'react-native';
import { colors } from '../theme';
import { Translations } from '../i18n/types';
import { CHANNELS, PlannedNotification } from './notificationPlan';

export type NotificationPermission = 'granted' | 'denied' | 'unknown';

export interface NotificationStatus {
  permission: NotificationPermission;
  /** Android 12+: tam zamanlı alarm izni (yoksa bildirimler birkaç dk gecikebilir) */
  exactAlarms: boolean;
}

function toStatus(
  settings: Awaited<ReturnType<typeof notifee.getNotificationSettings>>,
): NotificationStatus {
  const { authorizationStatus } = settings;
  const permission: NotificationPermission =
    authorizationStatus === AuthorizationStatus.AUTHORIZED ||
    authorizationStatus === AuthorizationStatus.PROVISIONAL
      ? 'granted'
      : authorizationStatus === AuthorizationStatus.DENIED
      ? 'denied'
      : 'unknown';
  const exactAlarms =
    Platform.OS !== 'android' ||
    settings.android?.alarm !== AndroidNotificationSetting.DISABLED;
  return { permission, exactAlarms };
}

export async function getNotificationStatus(): Promise<NotificationStatus> {
  return toStatus(await notifee.getNotificationSettings());
}

/** İzin henüz sorulmadıysa sorar (Android 13+ / iOS); daha önce reddedildiyse sormaz */
export async function requestNotificationPermission(): Promise<NotificationStatus> {
  return toStatus(await notifee.requestPermission());
}

export async function openPermissionSettings(status: NotificationStatus) {
  if (status.permission !== 'granted') {
    await notifee.openNotificationSettings();
  } else if (!status.exactAlarms) {
    await notifee.openAlarmPermissionSettings();
  }
}

async function ensureChannels(t: Translations) {
  if (Platform.OS !== 'android') {
    return;
  }
  await notifee.createChannel({
    id: CHANNELS.prayer,
    name: t.notifications.channelPrayer,
    importance: AndroidImportance.HIGH,
    sound: 'default',
  });
  await notifee.createChannel({
    id: CHANNELS.reminder,
    name: t.notifications.channelReminder,
    importance: AndroidImportance.DEFAULT,
    sound: 'default',
  });
}

/**
 * Vakit bildirimiyle aynı kanaldan hemen bir deneme bildirimi gösterir.
 * İzin henüz sorulmadıysa önce sorar; izin yoksa bildirim gönderilmez.
 */
export async function sendTestNotification(
  t: Translations,
): Promise<NotificationStatus> {
  const status = await requestNotificationPermission();
  if (status.permission === 'denied') {
    return status;
  }
  await ensureChannels(t);
  await notifee.displayNotification({
    id: 'test',
    title: t.notifications.testTitle,
    body: t.notifications.testBody,
    android: {
      channelId: CHANNELS.prayer,
      smallIcon: 'ic_notification',
      color: colors.accent,
      pressAction: { id: 'default' },
    },
    ios: { sound: 'default' },
  });
  return status;
}

/** Önceki planı iptal edip yenisini kurar */
export async function applyNotificationPlan(
  plan: PlannedNotification[],
  t: Translations,
) {
  await notifee.cancelTriggerNotifications();
  if (plan.length === 0) {
    return;
  }
  await ensureChannels(t);
  for (const item of plan) {
    await notifee.createTriggerNotification(
      {
        id: item.id,
        title: item.title,
        body: item.body,
        android: {
          channelId: item.channelId,
          smallIcon: 'ic_notification',
          color: colors.accent,
          pressAction: { id: 'default' },
        },
        ios: { sound: 'default' },
      },
      {
        type: TriggerType.TIMESTAMP,
        timestamp: item.timestamp,
        // İzin yoksa kütüphane kendiliğinden tam olmayan alarma düşer
        alarmManager: { type: AlarmType.SET_EXACT_AND_ALLOW_WHILE_IDLE },
      },
    );
  }
}
