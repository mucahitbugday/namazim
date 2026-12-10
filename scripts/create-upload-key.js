#!/usr/bin/env node
/**
 * Play Store yükleme anahtarı (upload key) oluşturur.
 *
 *   npm run key
 *
 * Yalnızca şifre sorulur. Oluşanlar (ikisi de git'e eklenmez):
 *   android/app/namazim-upload.keystore  → anahtar dosyası
 *   android/keystore.properties          → Gradle'ın imzalarken okuduğu ayarlar
 *
 * ÖNEMLİ: Bu iki dosyayı ve şifreyi güvenli bir yere yedekleyin. Anahtar
 * kaybolursa Play Console'dan "yükleme anahtarı sıfırlama" istemek gerekir.
 */
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const ANDROID = path.join(ROOT, 'android');
const KEYSTORE_NAME = 'namazim-upload.keystore';
const KEYSTORE = path.join(ANDROID, 'app', KEYSTORE_NAME);
const PROPERTIES = path.join(ANDROID, 'keystore.properties');
const ALIAS = 'namazim-upload';
const DNAME = 'CN=Namazim, OU=Mobile, O=Namazim, L=Istanbul, ST=Istanbul, C=TR';
const MIN_LENGTH = 8;

function fail(message) {
  console.error(`\n✖ ${message}\n`);
  process.exit(1);
}

function findKeytool() {
  const exe = process.platform === 'win32' ? 'keytool.exe' : 'keytool';
  const homes = [process.env.JAVA_HOME, process.env.ANDROID_STUDIO_JDK].filter(
    Boolean,
  );
  if (process.platform === 'win32') {
    homes.push('C:\\Program Files\\Android\\Android Studio\\jbr');
  } else if (process.platform === 'darwin') {
    homes.push('/Applications/Android Studio.app/Contents/jbr/Contents/Home');
  }
  for (const home of homes) {
    const candidate = path.join(home, 'bin', exe);
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return 'keytool'; // PATH'te olduğu varsayılır
}

let pipedLines = null;

/** Etkileşimsiz girişte (ör. yönlendirilmiş stdin) satırları sırayla verir */
async function readPipedLine() {
  if (!pipedLines) {
    let data = '';
    process.stdin.setEncoding('utf8');
    for await (const chunk of process.stdin) {
      data += chunk;
    }
    pipedLines = data.split(/\r?\n/);
  }
  return pipedLines.shift() ?? '';
}

/** Şifreyi ekranda göstermeden okur */
function askHidden(question) {
  process.stdout.write(question);
  if (!process.stdin.isTTY) {
    return readPipedLine().then(line => {
      process.stdout.write('\n');
      return line;
    });
  }
  return new Promise(resolve => {
    const stdin = process.stdin;
    let value = '';
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding('utf8');
    const onData = char => {
      switch (char) {
        case '\r':
        case '\n':
        case '\u0004':
          stdin.setRawMode(false);
          stdin.pause();
          stdin.removeListener('data', onData);
          process.stdout.write('\n');
          resolve(value);
          break;
        case '\u0003': // Ctrl+C
          process.stdout.write('\n');
          process.exit(130);
          break;
        case '\u0008':
        case '\u007f': // Backspace
          if (value.length > 0) {
            value = value.slice(0, -1);
            process.stdout.write('\b \b');
          }
          break;
        default:
          value += char;
          process.stdout.write('*'.repeat(char.length));
      }
    };
    stdin.on('data', onData);
  });
}

async function main() {
  console.log('\nNamazım · Play Store yükleme anahtarı\n');

  if (fs.existsSync(KEYSTORE)) {
    fail(
      `${path.relative(ROOT, KEYSTORE)} zaten var. Mevcut anahtarın üzerine ` +
        'yazılmaz (yayınlanmış uygulamanın güncellemeleri bu anahtarla ' +
        'imzalanmalı). Yeniden oluşturmak istiyorsanız önce dosyayı yedekleyip silin.',
    );
  }

  const password = await askHidden(`Şifre (en az ${MIN_LENGTH} karakter): `);
  if (password.length < MIN_LENGTH) {
    fail(`Şifre en az ${MIN_LENGTH} karakter olmalı.`);
  }
  // PKCS12 anahtarları yalnızca ASCII şifre kabul eder
  if (!/^[\x20-\x7e]+$/.test(password)) {
    fail(
      'Şifrede ş, ğ, ı, ö, ü, ç gibi Türkçe karakterler kullanılamaz. ' +
        'İngilizce harf, rakam ve sembol kullanın.',
    );
  }
  if (password.includes('\\') || password.trim() !== password) {
    fail('Şifre ters eğik çizgi (\\) içeremez, boşlukla başlayıp bitemez.');
  }
  const again = await askHidden('Şifre (tekrar): ');
  if (again !== password) {
    fail('Şifreler eşleşmiyor.');
  }

  // Şifre komut satırında görünmesin diye ortam değişkeniyle verilir
  const result = spawnSync(
    findKeytool(),
    [
      '-genkeypair',
      '-noprompt',
      '-storetype',
      'PKCS12',
      '-keystore',
      KEYSTORE,
      '-alias',
      ALIAS,
      '-keyalg',
      'RSA',
      '-keysize',
      '2048',
      '-validity',
      '10000',
      '-dname',
      DNAME,
      '-storepass:env',
      'NAMAZIM_KEY_PASSWORD',
      '-keypass:env',
      'NAMAZIM_KEY_PASSWORD',
    ],
    {
      stdio: ['ignore', 'pipe', 'pipe'],
      env: { ...process.env, NAMAZIM_KEY_PASSWORD: password },
      encoding: 'utf8',
    },
  );

  if (result.error) {
    fail(
      'keytool çalıştırılamadı. Java (JDK 17+) kurulu olmalı ve JAVA_HOME ' +
        `ayarlanmış olmalı.\n  ${result.error.message}`,
    );
  }
  if (result.status !== 0) {
    fail(`keytool hata verdi:\n${result.stdout}${result.stderr}`);
  }

  fs.writeFileSync(
    PROPERTIES,
    [
      "# npm run key ile oluşturuldu. Git'e EKLEMEYİN, güvenli bir yere yedekleyin.",
      `storeFile=app/${KEYSTORE_NAME}`,
      `keyAlias=${ALIAS}`,
      `storePassword=${password}`,
      `keyPassword=${password}`,
      '',
    ].join('\n'),
    'utf8',
  );

  console.log(`
✔ Yükleme anahtarı oluşturuldu
  Anahtar : ${path.relative(ROOT, KEYSTORE)}
  Ayarlar : ${path.relative(ROOT, PROPERTIES)}
  Alias   : ${ALIAS}

  Bu iki dosyayı ve şifreyi güvenli bir yere yedekleyin.
  Sıradaki adım: npm run bundle
`);
}

main();
