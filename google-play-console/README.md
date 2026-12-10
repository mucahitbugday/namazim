# Namazım · Google Play yayın paketi

Bu klasörde Play Console'a girilecek her şey hazır: mağaza metinleri, ekran görüntüleri, gizlilik politikası, form cevapları ve imzalı paket (.aab) üretme adımları.

```
google-play-console/
├── README.md                  ← bu rehber
├── forms.md                   ← Uygulama içeriği formlarının cevapları
├── store-listing/
│   ├── tr-TR/                 ← varsayılan dil
│   │   ├── title.txt              (en fazla 30 karakter)
│   │   ├── short-description.txt  (en fazla 80 karakter)
│   │   └── full-description.txt   (en fazla 4000 karakter)
│   └── en-US/                 ← İngilizce çeviri
├── release-notes/1.0.0.txt    ← "Bu sürümdeki yenilikler" (Play'in etiketli biçiminde, dil başına en fazla 500 karakter)
├── graphics/
│   ├── icon-512.png               Uygulama simgesi (512×512)
│   ├── feature-graphic-tr.png     Öne çıkan grafik (1024×500)
│   ├── feature-graphic-en.png
│   ├── phone-screenshots/tr-TR/   Telefon ekran görüntüleri (1080×1920, 9 adet)
│   └── phone-screenshots/en-US/
└── privacy-policy/index.html  ← yayınlanacak gizlilik politikası (TR + EN)
```

## Uygulamadaki özellikler (1.0.0)

| Özellik | Nerede |
|---|---|
| Namaz vakitleri, geri sayım, vakte göre değişen manzara | Ana ekran |
| Günün namazlarını işaretleme kartı | Ana ekran, vakit listesinin üstü |
| "… namazını kıldın mı?" sorusu (vakit çıkınca, bir kez) | Ana ekran, alttan açılan pencere |
| Namaz Takibim: aylık takvim, her gün için 5 nokta, vakti girmemiş namaz işaretlenemez | Sağ menü |
| Oruç Takibim: aylık takvimde oruç günleri | Sağ menü |
| Tesbihatlar: namazdan sonra / sabah / akşam / yatmadan önce hazır zikirler, zikirmatik, kendi zikirlerini ekleme-düzenleme-silme | Sağ menü |
| Aylık imsakiye (miladi / hicri) | Bir vakte dokununca |
| Kandil ve mübarek günler, açıklama ve bir gün önce hatırlatma | Ana ekrandaki sarı şerit |
| Birden fazla konum, vakit bildirimleri, dil | Konum adı ve ayarlar (dişli) |
| Sürüm bilgisi | Sağ menünün altı (`package.json` sürümünden gelir) |

---

## 1. İmzalı paketi üretin (bir kez anahtar, her sürümde paket)

**Anahtar (yalnızca bir kez):**

```powershell
npm run keystore
```

`keytool` anahtar şifresini sorar (en az 6 karakter; **ş, ğ, ı gibi Türkçe karakterler kullanmayın**) ve `android/app/release-key.keystore` dosyasını oluşturur. Dosya zaten varsa üzerine yazmaz. Anahtarın takma adı (alias) varsayılan olarak `mykey` olur.

Sonra `android/keystore.properties` dosyasını elle oluşturun (git'e eklenmez):

```properties
storeFile=app/release-key.keystore
storePassword=<şifre>
keyAlias=mykey
keyPassword=<şifre>
```

> **Keystore dosyasını ve şifreyi mutlaka yedekleyin** (ör. parola yöneticisi + şifreli bulut). İkisi de git'e eklenmez. Anahtar kaybolursa Play Console'dan yükleme anahtarı sıfırlama istemeniz gerekir. `keystore.properties` yoksa release paketi debug anahtarıyla imzalanır ve Play kabul etmez.

**Paket (her sürümde):**

```powershell
npm run abb
```

İmzalı paket `android/app/build/outputs/bundle/release/app-release.aab` olarak üretilir. Telefonda denemek için `npm run apk` (APK üretir) veya `npm run ins` (APK üretip bağlı telefona kurar) kullanılabilir.

**Sonraki sürümlerde:**

- `package.json` içindeki `version`'u güncelleyin (1.0.1, 1.1.0, …). Uygulamanın `versionName`'i ve sağ menüdeki "Sürüm" yazısı buradan otomatik gelir.
- `android/app/build.gradle` içinde `versionCode`'u bir artırın (2, 3, …).
- `release-notes/` altına yeni sürümün notlarını ekleyin, sonra yeniden `npm run abb` çalıştırın.

---

## 2. Play Console'da uygulamayı oluşturun

[play.google.com/console](https://play.google.com/console) → **Uygulama oluştur**

| Alan | Değer |
|---|---|
| Uygulama adı | `Namazım: Namaz Vakitleri` |
| Varsayılan dil | Türkçe – tr-TR |
| Uygulama mı, oyun mu? | Uygulama |
| Ücretsiz mi, ücretli mi? | Ücretsiz |

Beyanları işaretleyip oluşturun. Paket adı ilk yüklemede `com.kunduzsoft.namazim` olarak sabitlenir ve sonradan değiştirilemez.

---

## 3. Mağaza girişi

**Büyüme → Mağaza varlığı → Ana mağaza girişi**

| Alan | Dosya |
|---|---|
| Uygulama adı | `store-listing/tr-TR/title.txt` |
| Kısa açıklama | `store-listing/tr-TR/short-description.txt` |
| Tam açıklama | `store-listing/tr-TR/full-description.txt` |
| Uygulama simgesi | `graphics/icon-512.png` |
| Öne çıkan grafik | `graphics/feature-graphic-tr.png` |
| Telefon ekran görüntüleri | `graphics/phone-screenshots/tr-TR/` içinden **01–08**, sırasıyla (aşağıdaki tabloya bakın) |

Tablet ekran görüntüleri isteğe bağlıdır; boş bırakılabilir.

**Çeviri ekleyin:** aynı sayfada *Çevirileri yönet → Kendi çevirilerimi ekle → İngilizce (ABD) – en-US* seçin ve `en-US` klasöründeki metinleri, `feature-graphic-en.png` ile `phone-screenshots/en-US/` görsellerini girin.

### Ekran görüntüleri

Play telefon için **en fazla 8** ekran görüntüsü kabul eder. Klasörde 9 görsel var; ilk 8'ini yükleyin. Menüyü göstermek isterseniz `09-menu.png`'yi `07-monthly.png` ya da `08-religious.png` yerine kullanın. Her görselde üstte bir başlık ve kısa açıklama, altta uygulamanın gerçek ekranı vardır (1080×1920, en-boy oranı 16:9).

| # | Dosya | Başlık (TR / EN) | Ne gösteriyor |
|---|---|---|---|
| 01 | `01-home.png` | Namaz vakitleri bir bakışta / Prayer times at a glance | Ana ekran: geri sayım, vakte göre değişen manzara, miladi + hicri tarih, kandil şeridi, günün namaz takip kartı ve vakit listesi |
| 02 | `02-tracker.png` | Namazlarını takip et / Track your prayers | Namaz Takibim: aylık takvimde her günün 5 noktası, aylık özet, bugünün vakitleri; vakti girmemiş namazlar kilitli ("Vakti henüz girmedi") |
| 03 | `03-prompt.png` | Vakit çıkınca sorar / Asks when a prayer time ends | "Sabah namazını kıldın mı?" penceresi: "Evet, kıldım" / "Kılmadım" |
| 04 | `04-fasting.png` | Oruçlarını takip et / Track your fasts | Oruç Takibim: oruç günleri takvimde, aylık özet, bugün "Oruç tuttum" |
| 05 | `05-tesbihat.png` | Tesbihat ve zikirmatik / Tasbihat and dhikr counter | Namazdan sonra tesbihatı: gruplar, Arapça metin, okunuş ve anlam, halka şeklinde sayaç (21/33) |
| 06 | `06-mine-form.png` | Kendi zikirlerini ekle / Add your own dhikr | Zikirlerim düzenleme listesi ve "Zikri düzenle" formu: okunuş, Arapça, anlam, okunma sayısı |
| 07 | `07-monthly.png` | Aylık imsakiye / Monthly timetable | Aylık vakit çizelgesi, miladi/hicri seçimi, bugün vurgulu |
| 08 | `08-religious.png` | Kandil ve mübarek günler / Holy days and nights | "Üç Ayların Başlangıcı" açıklama penceresi |
| 09 | `09-menu.png` | Hepsi tek menüde / Everything in one menu | Sağdan açılan menü: Namaz Takibim, Oruç Takibim, Tesbihatlar ve sürüm bilgisi |

Görüntüler 10 Aralık 2026'da gerçek bir telefonda (İstanbul, örnek takip kayıtları ve örnek zikirlerle) alındı ve başlıklı çerçeveye yerleştirildi. Uygulamanın ekranları değişirse yeniden alınmalıdır.

**Mağaza ayarları** (Büyüme → Mağaza varlığı → Mağaza ayarları):

| Alan | Değer |
|---|---|
| Kategori | Yaşam tarzı (Lifestyle) |
| Etiketler | Din, Takvim (isteğe bağlı) |
| E-posta adresi | Kullanıcıların ulaşabileceği bir e-posta (zorunlu, mağazada görünür) |
| Web sitesi | Varsa |

---

## 4. Gizlilik politikasını yayınlayın

Konum izni kullanan uygulamalar için **herkese açık bir gizlilik politikası URL'si zorunludur.** `privacy-policy/` klasöründeki `index.html` ve `icon.png` dosyalarını herhangi bir yerde yayınlayın. En kolay yol GitHub Pages:

1. GitHub'da herkese açık bir depo oluşturun (ör. `namazim-privacy`).
2. `index.html` ve `icon.png` dosyalarını yükleyin.
3. *Settings → Pages → Branch: main* seçip kaydedin.
4. Birkaç dakika sonra `https://<kullanıcı-adınız>.github.io/namazim-privacy/` adresi açılır.

Bu adresi **Politika → Uygulama içeriği → Gizlilik politikası** alanına girin.

> Politika; namaz/oruç takibi kayıtlarının ve eklenen zikirlerin de yalnızca cihazda saklandığını belirtecek şekilde güncellendi. Daha önce yayınladıysanız yeni `index.html`'i tekrar yükleyin.

---

## 5. Uygulama içeriği formları

**Politika → Uygulama içeriği** altındaki her bölümün cevapları [`forms.md`](forms.md) dosyasında. Kısaca:

- Reklam yok · Hesap yok · Veri toplanmıyor (takip kayıtları ve zikirler de yalnızca cihazda)
- İçerik derecelendirmesi: herkese uygun (IARC 3+ / PEGI 3)
- Hedef kitle: 18 yaş ve üzeri (çocuklara yönelik değil)

---

## 6. Test ve yayın

> **Yeni kişisel geliştirici hesapları için:** Google, 13 Kasım 2023'ten sonra açılan kişisel hesaplarda üretime çıkmadan önce **en az 12 test kullanıcısıyla 14 gün kesintisiz kapalı test** yapılmasını şart koşuyor. Kuruluş (şirket) hesaplarında bu şart yok.

1. **Test ve yayınla → Test → Kapalı test** → *Kanal oluştur* (ör. "Aile ve arkadaşlar").
2. *Testçiler*: e-posta listesi oluşturun, en az 12 Gmail adresi ekleyin.
3. *Yeni sürüm oluştur* → **Play Uygulama İmzalama**'yı kabul edin (Google'ın yönettiği imzalama anahtarı önerilir).
4. `android/app/build/outputs/bundle/release/app-release.aab` dosyasını yükleyin.
5. Sürüm notları: `release-notes/1.0.0.txt` içeriğini olduğu gibi yapıştırın (dil etiketleri dahil).
6. *Kaydet → İncele → Kapalı teste başlat*.
7. Testçilere katılım bağlantısını gönderin; 14 gün boyunca uygulamayı yüklü tutmaları gerekir.
8. 14 gün sonra **Kontrol paneli → Üretime erişim başvurusu** yapın; onaydan sonra aynı paketi **Üretim** kanalına yükseltin.

**Ülkeler:** Üretim → Ülkeler/bölgeler → tüm ülkeler (uygulama dünya genelinde çalışır).

---

## Yayın öncesi kontrol listesi

- [ ] `npm run keystore` çalıştırıldı, `android/keystore.properties` oluşturuldu, anahtar ve şifre yedeklendi
- [ ] `package.json` sürümü ve `versionCode` doğru
- [ ] `npm run abb` ile `.aab` üretildi
- [ ] Gizlilik politikası URL'si yayında ve güncel sürüm açılıyor
- [ ] Mağaza girişi (TR + EN) dolduruldu, 8'er ekran görüntüsü yüklendi
- [ ] İletişim e-postası girildi
- [ ] Uygulama içeriği formlarının hepsi tamamlandı (`forms.md`)
- [ ] Kapalı test kanalı oluşturuldu, 12 testçi eklendi (kişisel hesapsa)
- [ ] Sürüm incelemeye gönderildi

## Bilinmesi gerekenler

- **Paket adı (uygulama kimliği):** `com.kunduzsoft.namazim`. `android/app/build.gradle` içindeki `applicationId` ve `namespace` ile Kotlin paketi (`android/app/src/main/java/com/kunduzsoft/namazim/`) bu adı kullanır. Play'e ilk yüklemeden sonra değiştirilemez; değiştirilirse Play bunu ayrı bir uygulama sayar.
- **Tam zamanlı alarm izni (`SCHEDULE_EXACT_ALARM`):** Bildirim kütüphanesi bu izni ekliyor. Ayrı bir Play beyanı gerektirmez (beyan yalnızca `USE_EXACT_ALARM` için isteniyor). Android 14 ve üstünde izin varsayılan olarak kapalıdır; uygulama ayarlarda kullanıcıyı uyarıyor, izin verilmezse bildirimler birkaç dakika gecikebilir.
- **Titreşim (`VIBRATE`):** Tesbihat sayacı hedefe ulaşınca kısa titreşim için. Beyan gerektirmez.
- **Arka planda konum yok:** Uygulama yalnızca açıkken konum alır; Play'in arka plan konum beyanı gerekmez.
- **iOS:** Bu klasör yalnızca Google Play içindir. Görünen ad ve ikon iOS'ta da güncellendi; App Store için ayrı bir hazırlık gerekir.
