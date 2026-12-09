import { NativeModules, Platform } from 'react-native';
import {
  DEFAULT_LANGUAGE,
  Language,
  LanguagePreference,
  SUPPORTED_LANGUAGES,
} from './types';

/** Telefonun dil etiketi, ör. "tr-TR" */
export function getDeviceLocale(): string | undefined {
  try {
    const locale = Intl.DateTimeFormat().resolvedOptions().locale;
    if (locale) {
      return locale;
    }
  } catch {
    // Intl yoksa platform sabitlerine bakılır
  }
  if (Platform.OS === 'ios') {
    const s = NativeModules.SettingsManager?.settings;
    return s?.AppleLocale ?? s?.AppleLanguages?.[0];
  }
  return NativeModules.I18nManager?.localeIdentifier;
}

/** Telefon dili destekleniyorsa onu, değilse Türkçe'yi döndürür */
export function getDeviceLanguage(locale = getDeviceLocale()): Language {
  const code = locale?.toLowerCase().split(/[-_]/)[0];
  return SUPPORTED_LANGUAGES.find(l => l === code) ?? DEFAULT_LANGUAGE;
}

export function resolveLanguage(preference: LanguagePreference): Language {
  return preference === 'system' ? getDeviceLanguage() : preference;
}
