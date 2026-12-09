import { PrayerId } from '../types';

export type Language = 'tr' | 'en';
/** "system" => telefon dili */
export type LanguagePreference = 'system' | Language;

export const SUPPORTED_LANGUAGES: Language[] = ['tr', 'en'];
/** Telefon dili desteklenmiyorsa kullanılacak dil */
export const DEFAULT_LANGUAGE: Language = 'tr';

export interface Translations {
  /** Dilin kendi adıyla gösterimi, ör. "Türkçe" */
  languageName: string;
  /** Saat biçimi: true => 13:05, false => 1:05 PM */
  clock24h: boolean;
  prayers: Record<PrayerId, string>;
  hero: { remaining: string; now: string; next: (prayer: string) => string };
  fasting: { suhoor: string; iftaar: string };
  date: { weekdays: string[]; months: string[]; hijriMonths: string[] };
  countries: Record<string, string>;
  location: {
    findingTitle: string;
    findingCaption: string;
    updating: string;
    deniedDefault: string;
    deniedCached: string;
    unavailableDefault: string;
    unavailableCached: string;
    refreshHint: (place: string) => string;
  };
  settings: {
    title: string;
    open: string;
    close: string;
    languageSection: string;
    systemLanguage: (current: string) => string;
    notificationsSection: string;
    atTime: string;
    atTimeHint: string;
    reminder: string;
    reminderHint: string;
    minutes: (n: number) => string;
    permissionDenied: string;
    exactAlarmOff: string;
    openSettings: string;
  };
  notifications: {
    channelPrayer: string;
    channelReminder: string;
    atTimeTitle: (prayer: string) => string;
    atTimeBody: (prayer: string) => string;
    reminderTitle: (prayer: string, minutes: number) => string;
    reminderBody: (prayer: string, time: string) => string;
    toggleLabel: (prayer: string) => string;
  };
}
