import { PRAYERS } from '../constants/prayers';
import { Translations } from '../i18n/types';
import { NotificationPreferences } from '../settings/types';
import { PrayerId, PrayerLocation } from '../types';
import { DAY, deviceUtcOffset, formatClock } from '../utils/time';
import { getDailyPrayerTimes } from './prayerTimes';

export const CHANNELS = {
  prayer: 'prayer-times',
  reminder: 'prayer-reminders',
} as const;

/**
 * iOS en fazla 64 bekleyen yerel bildirime izin verir; biraz pay bırakıyoruz.
 * Uygulama her açıldığında plan ileriye doğru yenilenir.
 */
export const MAX_SCHEDULED = 60;
export const MAX_DAYS = 7;
/** Çok yakın (geçmek üzere) olanları kurma */
const MIN_LEAD_MS = 5_000;

export interface PlannedNotification {
  id: string;
  kind: 'atTime' | 'reminder';
  prayer: PrayerId;
  timestamp: number;
  title: string;
  body: string;
  channelId: string;
}

interface PlanInput {
  now: Date;
  location: PrayerLocation;
  preferences: NotificationPreferences;
  t: Translations;
  maxCount?: number;
  maxDays?: number;
}

const dayKey = (date: Date) =>
  `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(
    date.getDate(),
  ).padStart(2, '0')}`;

/** Önümüzdeki günler için kurulacak bildirimleri (saf fonksiyon) hesaplar */
export function buildNotificationPlan({
  now,
  location,
  preferences,
  t,
  maxCount = MAX_SCHEDULED,
  maxDays = MAX_DAYS,
}: PlanInput): PlannedNotification[] {
  const { atTime, perPrayer, reminder } = preferences;
  const enabledPrayers = PRAYERS.filter(id => perPrayer[id]);
  if ((!atTime && !reminder.enabled) || enabledPrayers.length === 0) {
    return [];
  }

  const plan: PlannedNotification[] = [];
  const earliest = now.getTime() + MIN_LEAD_MS;

  for (let d = 0; d < maxDays; d++) {
    const day = new Date(now.getTime() + d * DAY);
    const offset = deviceUtcOffset(day);
    const times = getDailyPrayerTimes(location, day, offset);
    const key = dayKey(day);

    for (const id of enabledPrayers) {
      const prayerName = t.prayers[id];
      const start = times[id].getTime();

      if (atTime && start > earliest) {
        plan.push({
          id: `${key}-${id}-at`,
          kind: 'atTime',
          prayer: id,
          timestamp: start,
          title: t.notifications.atTimeTitle(prayerName),
          body: t.notifications.atTimeBody(prayerName),
          channelId: CHANNELS.prayer,
        });
      }

      const reminderAt = start - reminder.minutesBefore * 60_000;
      if (reminder.enabled && reminderAt > earliest) {
        plan.push({
          id: `${key}-${id}-pre`,
          kind: 'reminder',
          prayer: id,
          timestamp: reminderAt,
          title: t.notifications.reminderTitle(
            prayerName,
            reminder.minutesBefore,
          ),
          body: t.notifications.reminderBody(
            prayerName,
            formatClock(times[id], offset, t.clock24h),
          ),
          channelId: CHANNELS.reminder,
        });
      }
    }
  }

  return plan.sort((a, b) => a.timestamp - b.timestamp).slice(0, maxCount);
}
