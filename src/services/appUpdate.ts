import {
  fetchAndActivate,
  getRemoteConfig,
  getString,
} from '@react-native-firebase/remote-config';
import { isFirebaseConfigured } from '../backup/cloudBackup';
import { Language } from '../i18n';
import { UpdateConfig } from '../utils/appPrompts';

/**
 * Firebase konsolu → Remote Config'te tanımlanan parametreler (hepsi metin):
 * - latest_version: mağazadaki en yeni sürüm, ör. "1.1.0"
 *   (package.json "version" ile aynı biçimde)
 * - min_version: bundan eski sürümlerde güncelleme zorunlu olur (boş bırakılabilir)
 * - update_notes_tr / update_notes_en: yenilikler, her satır bir madde
 *   (satır sonu, "\n" ya da "|" ile ayrılır)
 */
export const REMOTE_KEYS = {
  latestVersion: 'latest_version',
  minVersion: 'min_version',
  notes: (language: Language) => `update_notes_${language}`,
} as const;

/** Ağ yavaşsa açılışı bekletmemek için üst sınır */
const FETCH_TIMEOUT_MS = 8000;

/**
 * Sunucudaki sürüm bilgisini okur. Firebase ayarlı değilse ya da hiç bilgi
 * alınamadıysa null döner. İnternet yoksa en son alınan değerler kullanılır.
 */
export async function fetchUpdateConfig(
  language: Language,
): Promise<UpdateConfig | null> {
  if (!isFirebaseConfigured()) {
    return null;
  }
  try {
    const config = getRemoteConfig();
    let timer: ReturnType<typeof setTimeout> | undefined;
    await Promise.race([
      fetchAndActivate(config).catch(() => false),
      new Promise<void>(resolve => {
        timer = setTimeout(() => resolve(), FETCH_TIMEOUT_MS);
      }),
    ]);
    clearTimeout(timer);
    const latestVersion = getString(config, REMOTE_KEYS.latestVersion);
    if (!latestVersion) {
      return null;
    }
    return {
      latestVersion,
      minVersion: getString(config, REMOTE_KEYS.minVersion),
      notes:
        getString(config, REMOTE_KEYS.notes(language)) ||
        getString(config, REMOTE_KEYS.notes('tr')),
    };
  } catch {
    return null;
  }
}
