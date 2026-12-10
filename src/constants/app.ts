import packageJson from '../../package.json';

/**
 * Uygulama sürümü. Tek kaynak package.json'daki "version" alanıdır;
 * Android derlemesi de versionName'i oradan okur (android/app/build.gradle).
 */
export const APP_VERSION: string = packageJson.version;
