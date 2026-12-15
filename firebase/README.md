# Firebase bulut yedekleme

Google ile giriş yapan kullanıcının verileri Firestore'da **kullanıcı başına tek
bir belge** olarak saklanır: `userBackups/{userId}`. Her veri için ayrı
koleksiyon açılmaz; belge, aşağıdaki JSON'un kendisidir (anahtarlar İngilizce).

```json
{
  "userId": "Firebase uid",
  "email": "kullanici@gmail.com",
  "schemaVersion": 1,
  "appVersion": "1.0.0",
  "updatedAt": "2026-12-15T11:05:00.000Z",
  "settings": { "language": "system", "notifications": { "...": "..." } },
  "places": { "selectedId": "current", "saved": [] },
  "prayerTracker": { "2026-12-15": ["fajr", "dhuhr"] },
  "fastingTracker": { "2026-12-15": ["fast"] },
  "tesbihat": { "...": [] },
  "missedPrayers": []
}
```

- Biçim ve doğrulama: `src/backup/backupData.ts`
- Firestore / Firebase Auth erişimi: `src/backup/cloudBackup.ts`
- Otomatik yedekleme (veri değişince 3 sn sonra), ilk girişte "bulutta yedek
  bulundu" sorusu, geri yükleme: `src/backup/BackupProvider.tsx`

Misafir kullanıcıda hiçbir şey buluta gönderilmez. Firebase ayarlanmadan önce
uygulama normal çalışır; ayarlar ekranında "Bulut yedekleme henüz ayarlanmadı"
yazar.

## Ayarlar

Yapılanlar:

- Firebase projesi `namazim-302d4`, Android uygulaması `com.kunduzsoft.namazim`
- `android/app/google-services.json` eklendi
- Google Services Gradle eklentisi bağlandı (`android/build.gradle` ve
  `android/app/build.gradle`)
- `GOOGLE_WEB_CLIENT_ID` (`src/constants/app.ts`), google-services.json
  içindeki web istemcisiyle (client_type 3) aynı

Firebase Console'da kalanlar:

1. **SHA-1 parmak izleri** (Proje ayarları → Genel → Android uygulaması →
   "Parmak izi ekle"). Uygulamayı imzalayan anahtarın SHA-1'i burada kayıtlı
   değilse Google ile giriş `DEVELOPER_ERROR` ile başarısız olur.
   - Release anahtarı (`npm run apk` bununla imzalar):
     ```
     keytool -list -v -keystore android/app/release-key.keystore
     ```
   - Debug anahtarı (`npm run android`):
     `5E:8F:16:06:2E:A3:CD:2C:4A:0D:54:78:76:BA:A6:F3:8C:AB:F6:25`
   - Play'e yüklendikten sonra: Play Console → Uygulama bütünlüğü → Uygulama
     imzalama sayfasındaki "Uygulama imzalama anahtarı sertifikası" SHA-1'i
     (Play'den indirilen uygulama bu anahtarla imzalanır).
   - Parmak izi ekledikten sonra `google-services.json` yeniden indirilip
     `android/app/` içindekinin yerine konmalı.
2. **Authentication → Sign-in method → Google** etkin olmalı.
3. **Firestore Database → Kurallar**: bu klasördeki
   [`firestore.rules`](firestore.rules) içeriğini yapıştırıp yayınlayın.
4. `npm run apk` ile yeniden derleyin.

iOS tarafı henüz ayarlanmadı (`GoogleService-Info.plist` ve pod ayarları
gerekir).
