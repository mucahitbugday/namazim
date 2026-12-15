import packageJson from '../../package.json';

/**
 * Uygulama sürümü. Tek kaynak package.json'daki "version" alanıdır;
 * Android derlemesi de versionName'i oradan okur (android/app/build.gradle).
 */
export const APP_VERSION: string = packageJson.version;

/**
 * Google ile giriş için Google Cloud Console'daki "Web application" türündeki
 * OAuth istemci kimliği (…apps.googleusercontent.com). Boş bırakılırsa giriş
 * yine çalışır (profil ve e-posta alınır) ancak sunucu için idToken üretilmez.
 * Android'de ayrıca paket adı + SHA-1 ile bir "Android" OAuth istemcisi
 * tanımlı olmalıdır; yoksa giriş DEVELOPER_ERROR ile başarısız olur.
 */
export const GOOGLE_WEB_CLIENT_ID = '790376979926-uauu04dnqpda0korrgekb5qn6fle6pme.apps.googleusercontent.com';
