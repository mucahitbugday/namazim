import { PRAYERS } from '../constants/prayers';
import { Translations } from '../i18n/types';
import { eventName, getReligiousEvents } from '../religious';
import { NotificationPreferences } from '../settings/types';
import { PrayerId, PrayerLocation } from '../types';
import { addDays } from '../utils/calendar';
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
/** Dini gün hatırlatması: bir önceki gün bu saatte */
export const RELIGIOUS_REMINDER_HOUR = 20;
/** Çok yakın (geçmek üzere) olanları kurma */
const MIN_LEAD_MS = 5_000;

export interface PlannedNotification {
  id: string;
  kind: 'atTime' | 'reminder' | 'religious';
  prayer?: PrayerId;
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

/** Kandil ve bayramlar için bir önceki akşam hatırlatmaları */
function buildReligiousReminders(
  now: Date,
  t: Translations,
  maxDays: number,
): PlannedNotification[] {
  const earliest = now.getTime() + MIN_LEAD_MS;
  const plan: PlannedNotification[] = [];
  for (let d = 1; d <= maxDays; d++) {
    const date = addDays(now, d);
    const eve = addDays(date, -1);
    eve.setHours(RELIGIOUS_REMINDER_HOUR, 0, 0, 0);
    if (eve.getTime() <= earliest) {
      continue;
    }
    for (const event of getReligiousEvents(date)) {
      // Bayramın yalnızca ilk günü hatırlatılır
      if (event.feastDay && event.feastDay > 1) {
        continue;
      }
      plan.push({
        id: `${dayKey(date)}-religious-${event.id}`,
        kind: 'religious',
        timestamp: eve.getTime(),
        title: t.religious.tomorrow(eventName(event, t)),
        body: t.religious.notificationBody,
        channelId: CHANNELS.reminder,
      });
    }
  }
  return plan;
}

/** Önümüzdeki günler için kurulacak bildirimleri (saf fonksiyon) hesaplar */
export function buildNotificationPlan({
  now,
  location,
  preferences,
  t,
  maxCount = MAX_SCHEDULED,
  maxDays = MAX_DAYS,
}: PlanInput): PlannedNotification[] {
  const { atTime, perPrayer, reminder, religiousDays } = preferences;

  // Dini gün hatırlatmaları azdır; limitte öncelik onlarda
  const religious = religiousDays
    ? buildReligiousReminders(now, t, maxDays)
    : [];

  const enabledPrayers = PRAYERS.filter(id => perPrayer[id]);
  const prayerPlan: PlannedNotification[] = [];
  const earliest = now.getTime() + MIN_LEAD_MS;

  if ((atTime || reminder.enabled) && enabledPrayers.length > 0) {
    for (let d = 0; d < maxDays; d++) {
      const day = new Date(now.getTime() + d * DAY);
      const offset = deviceUtcOffset(day);
      const times = getDailyPrayerTimes(location, day, offset);
      const key = dayKey(day);

      for (const id of enabledPrayers) {
        const prayerName = t.prayers[id];
        const start = times[id].getTime();

        if (atTime && start > earliest) {
          prayerPlan.push({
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
          prayerPlan.push({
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
  }

  const prayerSlots = Math.max(0, maxCount - religious.length);
  return [
    ...religious.slice(0, maxCount),
    ...prayerPlan
      .sort((a, b) => a.timestamp - b.timestamp)
      .slice(0, prayerSlots),
  ].sort((a, b) => a.timestamp - b.timestamp);
}
