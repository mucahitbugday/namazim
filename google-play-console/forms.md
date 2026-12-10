# Uygulama içeriği formları · cevaplar

Play Console → **Politika → Uygulama içeriği**. Her bölümü aşağıdaki gibi doldurun.

## Gizlilik politikası
Yayınladığınız `privacy-policy/index.html` adresini girin (bkz. README, adım 4).

## Reklamlar
**Hayır, uygulamamda reklam yok.**

## Uygulama erişimi
**Tüm işlevler özel erişim gerekmeden kullanılabilir.** (Giriş/hesap yok.)

## İçerik derecelendirmesi
*Anketi başlat* → e-posta adresinizi girin → kategori: **Diğer tüm uygulama türleri** (Referans, haber veya eğitim değil).

| Soru | Cevap |
|---|---|
| Şiddet | Hayır |
| Cinsellik | Hayır |
| Dil (küfür vb.) | Hayır |
| Kontrollü madde (uyuşturucu, alkol, tütün) | Hayır |
| Kumar / şans oyunları | Hayır |
| Kullanıcılar birbiriyle etkileşim kurabiliyor / içerik paylaşabiliyor mu? | Hayır |
| Kullanıcının konumunu diğer kullanıcılarla paylaşıyor mu? | Hayır |
| Dijital ürün satın alma | Hayır |
| Web tarayıcısı / arama motoru mu? | Hayır |
| Yalnızca haber/eğitim içeriği mi? | Hayır |

Beklenen sonuç: **IARC 3+ / PEGI 3 / Herkes**.

## Hedef kitle ve içerik
- Hedef yaş grupları: **18 ve üzeri** (yalnızca bunu seçin)
- "Uygulamanız istemeden çocukların ilgisini çekebilir mi?" → **Hayır**

> Çocuk yaş gruplarını seçmek "Aileler" politikasını ve ek incelemeyi tetikler; namaz vakti uygulaması için gerekmez.

## Haber uygulaması
**Hayır.**

## Veri güvenliği (Data safety)

| Soru | Cevap |
|---|---|
| Uygulamanız gerekli kullanıcı veri türlerinden herhangi birini topluyor veya paylaşıyor mu? | **Hayır** |

Gerekçe (Play'in tanımına göre): Konum yalnızca cihaz üzerinde işlenir ve cihazdan dışarı gönderilmez. Namaz/oruç takibi kayıtları ve kullanıcının eklediği zikirler de yalnızca cihazda (AsyncStorage) saklanır; sunucu yoktur ve Android yedeklemesi kapalıdır (`allowBackup="false"`). Google, *yalnızca cihazda işlenen ve sunucuya gönderilmeyen* verileri "toplanan veri" saymaz. Uygulamada analiz, çökme raporlama veya reklam SDK'sı yoktur.

"Hayır" seçildiğinde şifreleme ve silme talebi soruları sorulmaz. Önizlemede "Veri toplanmıyor · Üçüncü taraflarla veri paylaşılmıyor" görünmelidir.

> Gelecekte Firebase Analytics, Crashlytics, reklam veya sunucuya istek atan bir özellik eklerseniz bu formu güncellemeniz gerekir.

## Devlet uygulaması
**Hayır.**

## Finansal özellikler
**Uygulamam finansal özellik sunmuyor.**

## Sağlık
**Uygulamamda sağlık özelliği yok.**

## İzin beyanları
Ayrı bir beyan gerekmez:

| İzin | Neden | Beyan |
|---|---|---|
| `ACCESS_FINE_LOCATION` / `ACCESS_COARSE_LOCATION` | Vakitleri bulunduğunuz yere göre hesaplamak (yalnızca uygulama açıkken) | Gerekmez (arka plan konumu yok) |
| `POST_NOTIFICATIONS` | Vakit bildirimleri | Gerekmez |
| `SCHEDULE_EXACT_ALARM` | Bildirimlerin vaktinde gelmesi | Gerekmez (`USE_EXACT_ALARM` kullanılmıyor) |
| `RECEIVE_BOOT_COMPLETED` | Telefon yeniden başlayınca bildirimleri yeniden kurmak | Gerekmez |
| `VIBRATE` | Tesbihat sayacı hedefe ulaşınca kısa titreşim | Gerekmez |
