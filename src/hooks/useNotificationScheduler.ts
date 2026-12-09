import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { buildNotificationPlan } from '../services/notificationPlan';
import {
  applyNotificationPlan,
  getNotificationStatus,
  NotificationStatus,
  requestNotificationPermission,
} from '../services/notifications';
import { useSettings } from '../settings';
import { PrayerLocation } from '../types';

/**
 * Konum, dil veya bildirim tercihleri değiştiğinde ve uygulama öne geldiğinde
 * önümüzdeki günlerin vakit bildirimlerini yeniden kurar.
 */
export function useNotificationScheduler(location: PrayerLocation) {
  const { settings, t } = useSettings();
  const [status, setStatus] = useState<NotificationStatus>({
    permission: 'unknown',
    exactAlarms: true,
  });
  const lastSignature = useRef('');
  const queue = useRef(Promise.resolve());
  const [foregroundTick, setForegroundTick] = useState(0);

  const { latitude, longitude, countryCode } = location;
  const preferences = settings.notifications;

  useEffect(() => {
    const subscription = AppState.addEventListener('change', state => {
      if (state === 'active') {
        setForegroundTick(n => n + 1);
      }
    });
    return () => subscription.remove();
  }, []);

  useEffect(() => {
    queue.current = queue.current
      .then(async () => {
        const plan = buildNotificationPlan({
          now: new Date(),
          location: { latitude, longitude, countryCode },
          preferences,
          t,
        });

        const current = plan.length
          ? await requestNotificationPermission()
          : await getNotificationStatus();
        setStatus(current);
        if (plan.length && current.permission === 'denied') {
          return;
        }

        const signature = plan
          .map(p => `${p.id}@${p.timestamp}:${p.title}`)
          .join('|');
        if (signature === lastSignature.current) {
          return;
        }
        await applyNotificationPlan(plan, t);
        lastSignature.current = signature;
      })
      .catch(error => console.warn('[notifications] scheduling failed', error));
  }, [latitude, longitude, countryCode, preferences, t, foregroundTick]);

  const refreshStatus = useCallback(async () => {
    setStatus(await getNotificationStatus());
  }, []);

  return { status, refreshStatus };
}
