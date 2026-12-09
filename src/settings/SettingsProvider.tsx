import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  Language,
  LanguagePreference,
  resolveLanguage,
  Translations,
  TRANSLATIONS,
} from '../i18n';
import { storage } from '../services/storage';
import { PrayerId } from '../types';
import {
  AppSettings,
  DEFAULT_SETTINGS,
  NotificationPreferences,
} from './types';

interface SettingsContextValue {
  settings: AppSettings;
  language: Language;
  t: Translations;
  setLanguage: (language: LanguagePreference) => void;
  updateNotifications: (patch: Partial<NotificationPreferences>) => void;
  togglePrayerNotification: (id: PrayerId) => void;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

/** Uygulama ayarları (dil, bildirimler); cihazda saklanır */
export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    let active = true;
    storage.loadSettings().then(saved => {
      if (saved && active) {
        setSettings(saved);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const update = useCallback((updater: (prev: AppSettings) => AppSettings) => {
    setSettings(prev => {
      const next = updater(prev);
      storage.saveSettings(next);
      return next;
    });
  }, []);

  const value = useMemo<SettingsContextValue>(() => {
    const language = resolveLanguage(settings.language);
    return {
      settings,
      language,
      t: TRANSLATIONS[language],
      setLanguage: preference =>
        update(prev => ({ ...prev, language: preference })),
      updateNotifications: patch =>
        update(prev => ({
          ...prev,
          notifications: { ...prev.notifications, ...patch },
        })),
      togglePrayerNotification: id =>
        update(prev => {
          const n = prev.notifications;
          // Hiçbir bildirim açık değilken bir vakit açılırsa vakit bildirimi de açılır
          if (!n.atTime && !n.reminder.enabled) {
            return {
              ...prev,
              notifications: {
                ...n,
                atTime: true,
                perPrayer: { ...n.perPrayer, [id]: true },
              },
            };
          }
          return {
            ...prev,
            notifications: {
              ...n,
              perPrayer: { ...n.perPrayer, [id]: !n.perPrayer[id] },
            },
          };
        }),
    };
  }, [settings, update]);

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings(): SettingsContextValue {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used inside <SettingsProvider>');
  }
  return context;
}

/** Kısayol: yalnızca çeviriler gerektiğinde */
export function useI18n() {
  const { t, language } = useSettings();
  return { t, language };
}
