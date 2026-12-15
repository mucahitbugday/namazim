import { Linking, Share } from 'react-native';

/** Google Play'deki paket adı (android/app/build.gradle → applicationId) */
export const PLAY_STORE_PACKAGE = 'com.kunduzsoft.namazim';
export const PLAY_STORE_URL = `https://play.google.com/store/apps/details?id=${PLAY_STORE_PACKAGE}`;
const PLAY_STORE_APP_URL = `market://details?id=${PLAY_STORE_PACKAGE}`;

/**
 * Uygulamanın mağaza sayfasını açar (güncelleme ve değerlendirme için).
 * Play Store yüklü değilse sayfa tarayıcıda açılır.
 */
export async function openStorePage(): Promise<void> {
  try {
    await Linking.openURL(PLAY_STORE_APP_URL);
  } catch {
    try {
      await Linking.openURL(PLAY_STORE_URL);
    } catch {
      // Açılamazsa yapılacak bir şey yok
    }
  }
}

/** Sistemin paylaşım menüsünü mağaza bağlantısıyla açar */
export async function shareApp(message: string, title: string): Promise<void> {
  try {
    await Share.share({ message, title }, { dialogTitle: title });
  } catch {
    // Kullanıcı vazgeçti ya da paylaşım açılamadı
  }
}
