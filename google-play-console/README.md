# Namazım · Google Play yayın paketi

Bu klasörde Play Console'a girilecek her şey hazır: mağaza metinleri, görseller, gizlilik politikası, form cevapları ve imzalı paket (.aab) üretme adımları.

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
├── release-notes/1.0.0.txt    ← "Bu sürümdeki yenilikler" (Play'in etiketli biçiminde)
├── graphics/
│   ├── icon-512.png               Uygulama simgesi (512×512)
│   ├── feature-graphic-tr.png     Öne çıkan grafik (1024×500)
│   ├── feature-graphic-en.png
│   ├── phone-screenshots/tr-TR/   Telefon ekran görüntüleri (1080×1920)
│   └── phone-screenshots/en-US/
├── privacy-policy/index.html  ← yayınlanacak gizlilik politikası (TR + EN)
└── release/                   ← `npm run bundle` çıktısı (.aab, git'e eklenmez)
```

---

## 1. İmzalı paketi üretin (bir kez anahtar, her sürümde paket)

```powershell
npm run key
```

Yalnızca şifre sorar (en az 8 karakter; **ş, ğ, ı gibi Türkçe karakterler kullanılamaz**). Şunları oluşturur:

- `android/app/namazim-upload.keystore`: yükleme anahtarı
- `android/keystore.properties`: Gradle'ın imzalarken okuduğu ayarlar

> **Bu iki dosyayı ve şifreyi mutlaka yedekleyin** (ör. parola yöneticisi + şifreli bulut). İkisi de git'e eklenmez. Anahtar kaybolursa Play Console'dan yükleme anahtarı sıfırlama istemeniz gerekir.

```powershell
npm run bundle
```

İmzalı paketi `google-play-console/release/namazim-1.0.0-1.aab` olarak üretir.

**Sonraki sürümlerde:** `android/app/build.gradle` içinde `versionCode`'u bir artırın (2, 3, …) ve `versionName`'i güncelleyin (1.0.1, 1.1.0, …), sonra yeniden `npm run bundle` çalıştırın.

---

## 2. Play Console'da uygulamayı oluşturun

[play.google.com/console](https://play.google.com/console) → **Uygulama oluştur**

| Alan | Değer |
|---|---|
| Uygulama adı | `Namazım: Namaz Vakitleri` |
| Varsayılan dil | Türkçe – tr-TR |
| Uygulama mı, oyun mu? | Uygulama |
| Ücretsiz mi, ücretli mi? | Ücretsiz |

Beyanları işaretleyip oluşturun. Paket adı ilk yüklemede `com.namazim` olarak sabitlenir ve sonradan değiştirilemez.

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
| Telefon ekran görüntüleri | `graphics/phone-screenshots/tr-TR/` içindekilerin hepsi, sırasıyla |

Tablet ekran görüntüleri isteğe bağlıdır; boş bırakılabilir.

**Çeviri ekleyin:** aynı sayfada *Çevirileri yönet → Kendi çevirilerimi ekle → İngilizce (ABD) – en-US* seçin ve `en-US` klasöründeki metinleri, `feature-graphic-en.png` ile `phone-screenshots/en-US/` görsellerini girin.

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

---

## 5. Uygulama içeriği formları

**Politika → Uygulama içeriği** altındaki her bölümün cevapları [`forms.md`](forms.md) dosyasında. Kısaca:

- Reklam yok · Hesap yok · Veri toplanmıyor
- İçerik derecelendirmesi: herkese uygun (IARC 3+ / PEGI 3)
- Hedef kitle: 18 yaş ve üzeri (çocuklara yönelik değil)

---

## 6. Test ve yayın

> **Yeni kişisel geliştirici hesapları için:** Google, 13 Kasım 2023'ten sonra açılan kişisel hesaplarda üretime çıkmadan önce **en az 12 test kullanıcısıyla 14 gün kesintisiz kapalı test** yapılmasını şart koşuyor. Kuruluş (şirket) hesaplarında bu şart yok.

1. **Test ve yayınla → Test → Kapalı test** → *Kanal oluştur* (ör. "Aile ve arkadaşlar").
2. *Testçiler*: e-posta listesi oluşturun, en az 12 Gmail adresi ekleyin.
3. *Yeni sürüm oluştur* → **Play Uygulama İmzalama**'yı kabul edin (Google'ın yönettiği imzalama anahtarı önerilir).
4. `release/namazim-1.0.0-1.aab` dosyasını yükleyin.
5. Sürüm notları: `release-notes/1.0.0.txt` içeriğini olduğu gibi yapıştırın (dil etiketleri dahil).
6. *Kaydet → İncele → Kapalı teste başlat*.
7. Testçilere katılım bağlantısını gönderin; 14 gün boyunca uygulamayı yüklü tutmaları gerekir.
8. 14 gün sonra **Kontrol paneli → Üretime erişim başvurusu** yapın; onaydan sonra aynı paketi **Üretim** kanalına yükseltin.

**Ülkeler:** Üretim → Ülkeler/bölgeler → tüm ülkeler (uygulama dünya genelinde çalışır).

---

## Yayın öncesi kontrol listesi

- [ ] `npm run key` çalıştırıldı, anahtar ve şifre yedeklendi
- [ ] `npm run bundle` ile `.aab` üretildi
- [ ] Gizlilik politikası URL'si yayında ve açılıyor
- [ ] Mağaza girişi (TR + EN) dolduruldu, görseller yüklendi
- [ ] İletişim e-postası girildi
- [ ] Uygulama içeriği formlarının hepsi tamamlandı (`forms.md`)
- [ ] Kapalı test kanalı oluşturuldu, 12 testçi eklendi (kişisel hesapsa)
- [ ] Sürüm incelemeye gönderildi

## Bilinmesi gerekenler

- **Paket adı:** `com.namazim`. 10 Aralık 2026 itibarıyla Play'de bu adla yayında bir uygulama yok. Yine de başka bir geliştirici bu adı yayınlamadan ayırmışsa ilk yüklemede Play hata verir; o durumda `android/app/build.gradle` içindeki `applicationId`'yi değiştirmek gerekir (ör. `com.<adınız>.namazim`).
- **Tam zamanlı alarm izni (`SCHEDULE_EXACT_ALARM`):** Bildirim kütüphanesi bu izni ekliyor. Ayrı bir Play beyanı gerektirmez (beyan yalnızca `USE_EXACT_ALARM` için isteniyor). Android 14 ve üstünde izin varsayılan olarak kapalıdır; uygulama ayarlarda kullanıcıyı uyarıyor, izin verilmezse bildirimler birkaç dakika gecikebilir.
- **Arka planda konum yok:** Uygulama yalnızca açıkken konum alır; Play'in arka plan konum beyanı gerekmez.
- **iOS:** Bu klasör yalnızca Google Play içindir. Görünen ad ve ikon iOS'ta da güncellendi; App Store için ayrı bir hazırlık gerekir.
