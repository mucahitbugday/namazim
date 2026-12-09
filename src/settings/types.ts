import { LanguagePreference } from '../i18n/types';
import { PrayerId } from '../types';

export const REMINDER_OPTIONS = [5, 10, 15, 20, 30, 45, 60] as const;

export interface NotificationPreferences {
  /** Vakit girdiğinde bildirim (genel anahtar) */
  atTime: boolean;
  /** Hangi vakitler bildirilecek (ana ekrandaki hoparlör simgesi) */
  perPrayer: Record<PrayerId, boolean>;
  /** Vakitten önce hatırlatma */
  reminder: { enabled: boolean; minutesBefore: number };
  /** Kandil ve bayramlardan bir gün önce akşam hatırlatma */
  religiousDays: boolean;
}

export interface AppSettings {
  language: LanguagePreference;
  notifications: NotificationPreferences;
}

export const DEFAULT_SETTINGS: AppSettings = {
  language: 'system',
  notifications: {
    atTime: true,
    perPrayer: {
      fajr: true,
      dhuhr: true,
      asr: true,
      maghrib: true,
      isha: true,
    },
    reminder: { enabled: false, minutesBefore: 15 },
    religiousDays: true,
  },
};
