#!/usr/bin/env node
/**
 * Play Store'a yüklenecek imzalı Android App Bundle (.aab) üretir.
 *
 *   npm run bundle
 *
 * Çıktı: google-play-console/release/namazim-<sürüm>-<versionCode>.aab
 */
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const ANDROID = path.join(ROOT, 'android');
const PROPERTIES = path.join(ANDROID, 'keystore.properties');
const OUT_DIR = path.join(ROOT, 'google-play-console', 'release');

function fail(message) {
  console.error(`\n✖ ${message}\n`);
  process.exit(1);
}

if (!fs.existsSync(PROPERTIES)) {
  fail('Yükleme anahtarı bulunamadı. Önce `npm run key` çalıştırın.');
}
const storeFile = /^storeFile=(.+)$/m.exec(
  fs.readFileSync(PROPERTIES, 'utf8'),
)?.[1];
if (!storeFile || !fs.existsSync(path.join(ANDROID, storeFile.trim()))) {
  fail(
    `keystore.properties içindeki anahtar dosyası (${storeFile}) bulunamadı.`,
  );
}

const gradle = fs.readFileSync(
  path.join(ANDROID, 'app', 'build.gradle'),
  'utf8',
);
const versionCode = /versionCode\s+(\d+)/.exec(gradle)?.[1];
const versionName = /versionName\s+"([^"]+)"/.exec(gradle)?.[1];

console.log(`\nNamazım ${versionName} (${versionCode}) derleniyor…\n`);

const gradlew = process.platform === 'win32' ? 'gradlew.bat' : './gradlew';
const result = spawnSync(gradlew, ['bundleRelease'], {
  cwd: ANDROID,
  stdio: 'inherit',
  shell: process.platform === 'win32',
});
if (result.status !== 0) {
  fail('Derleme başarısız oldu (yukarıdaki Gradle çıktısına bakın).');
}

const aab = path.join(
  ANDROID,
  'app',
  'build',
  'outputs',
  'bundle',
  'release',
  'app-release.aab',
);
if (!fs.existsSync(aab)) {
  fail(`Beklenen çıktı bulunamadı: ${aab}`);
}
fs.mkdirSync(OUT_DIR, { recursive: true });
const target = path.join(OUT_DIR, `namazim-${versionName}-${versionCode}.aab`);
fs.copyFileSync(aab, target);

console.log(`
✔ Hazır: ${path.relative(ROOT, target)}

  Play Console → Test ve yayınla → Yeni sürüm oluştur → bu dosyayı yükleyin.
  Sonraki yüklemede android/app/build.gradle içindeki versionCode'u bir artırın.
`);
