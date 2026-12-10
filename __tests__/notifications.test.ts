import { TRANSLATIONS } from '../src/i18n';
import { getDeviceLanguage } from '../src/i18n/deviceLanguage';
import {
  buildNotificationPlan,
  MAX_SCHEDULED,
} from '../src/services/notificationPlan';
import {
  DEFAULT_SETTINGS,
  NotificationPreferences,
} from '../src/settings/types';

const ISTANBUL = { latitude: 41.0082, longitude: 28.9784, countryCode: 'TR' };
const now = new Date('2024-09-12T09:00:00Z'); // İstanbul 12:00 (öğleden önce)

const prefs = (
  patch: Partial<NotificationPreferences> = {},
): NotificationPreferences => ({
  ...DEFAULT_SETTINGS.notifications,
  ...patch,
});

describe('buildNotificationPlan', () => {
  it('schedules only future prayer-time notifications, in order', () => {
    const plan = buildNotificationPlan({
      now,
      location: ISTANBUL,
      preferences: prefs(),
      t: TRANSLATIONS.tr,
      maxDays: 1,
    });
    // Bugün öğle, ikindi, akşam, yatsı kaldı (imsak geçti)
    expect(plan.map(p => p.prayer)).toEqual([
      'dhuhr',
      'asr',
      'maghrib',
      'isha',
    ]);
    expect(
      plan.every(p => p.kind === 'atTime' && p.timestamp > now.getTime()),
    ).toBe(true);
    expect(plan[0].title).toBe('Öğle vakti');
  });

  it('adds reminders N minutes before', () => {
    const plan = buildNotificationPlan({
      now,
      location: ISTANBUL,
      preferences: prefs({ reminder: { enabled: true, minutesBefore: 15 } }),
      t: TRANSLATIONS.tr,
      maxDays: 1,
    });
    const at = plan.find(p => p.prayer === 'asr' && p.kind === 'atTime')!;
    const pre = plan.find(p => p.prayer === 'asr' && p.kind === 'reminder')!;
    expect(at.timestamp - pre.timestamp).toBe(15 * 60_000);
    expect(pre.title).toBe('İkindi vaktine 15 dk kaldı');
  });

  it('respects per-prayer switches and master switches', () => {
    const plan = buildNotificationPlan({
      now,
      location: ISTANBUL,
      preferences: prefs({ perPrayer: { ...prefs().perPrayer, asr: false } }),
      t: TRANSLATIONS.en,
      maxDays: 1,
    });
    expect(plan.some(p => p.prayer === 'asr')).toBe(false);

    const none = buildNotificationPlan({
      now,
      location: ISTANBUL,
      preferences: prefs({ atTime: false, religiousDays: false }),
      t: TRANSLATIONS.en,
    });
    expect(none).toEqual([]);
  });

  it('stays under the iOS pending-notification limit with unique ids', () => {
    const plan = buildNotificationPlan({
      now,
      location: ISTANBUL,
      preferences: prefs({ reminder: { enabled: true, minutesBefore: 10 } }),
      t: TRANSLATIONS.en,
    });
    expect(plan.length).toBe(MAX_SCHEDULED);
    expect(new Set(plan.map(p => p.id)).size).toBe(plan.length);
  });
});

describe('device language', () => {
  it.each([
    ['tr-TR', 'tr'],
    ['en-US', 'en'],
    ['en_GB', 'en'],
    ['de-DE', 'tr'], // desteklenmeyen dil => Türkçe
    [undefined, 'tr'],
  ])('%s => %s', (locale, expected) => {
    expect(getDeviceLanguage(locale)).toBe(expected);
  });
});

describe('sendTestNotification', () => {
  const notifee = require('react-native-notify-kit').default;
  const { AuthorizationStatus } = require('react-native-notify-kit');
  const { sendTestNotification } = require('../src/services/notifications');

  beforeEach(() => jest.clearAllMocks());

  it('shows a notification right away on the prayer channel', async () => {
    const status = await sendTestNotification(TRANSLATIONS.tr);
    expect(status.permission).toBe('granted');
    expect(notifee.displayNotification).toHaveBeenCalledWith(
      expect.objectContaining({
        title: TRANSLATIONS.tr.notifications.testTitle,
        android: expect.objectContaining({
          channelId: 'prayer-times',
          smallIcon: 'ic_notification',
        }),
      }),
    );
  });

  it('does not send when permission is denied', async () => {
    notifee.requestPermission.mockResolvedValueOnce({
      authorizationStatus: AuthorizationStatus.DENIED,
    });
    const status = await sendTestNotification(TRANSLATIONS.tr);
    expect(status.permission).toBe('denied');
    expect(notifee.displayNotification).not.toHaveBeenCalled();
  });
});
