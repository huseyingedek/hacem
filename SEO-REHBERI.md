# SEO Rehberi — Hacem-Al Prefabrik Yapı Dekorasyon

Bu dosya iki bölümden oluşuyor:

1. **Sitede yapılanlar** — kod tarafında hazır, ek işlem gerektirmez.
2. **Site dışında yapılması gerekenler** — yerel aramada sıralamayı asıl
   belirleyen kısım. Bunlar yazılımla yapılamaz, firmanın yapması gerekir.

---

## 1. Sitede yapılanlar

### Teknik temel

| Konu | Durum |
|---|---|
| Her sayfa için ayrı `<title>` ve açıklama | 27 sayfanın tamamında, tekrar yok |
| Başlık uzunlukları | Hepsi 60 karakterin altında (Google kesmiyor) |
| Açıklama uzunlukları | Hepsi 110–160 karakter aralığında |
| Canonical etiketi | Her sayfada, mutlak adresle |
| `sitemap.xml` | 27 URL + 17 görsel, otomatik üretiliyor |
| `robots.txt` | Tüm site taranabilir, sitemap adresi bildiriliyor |
| Dil | `<html lang="tr">`, şemada `inLanguage: tr-TR` |
| Mobil | Tüm sayfalar duyarlı; alt barda ara / WhatsApp / teklif |
| Hız | Fontlar self-host (dış istek yok), görseller `next/image` ile boyutlandırılmış, sayfalar statik üretiliyor |
| Sosyal paylaşım | OpenGraph + Twitter kartı, 1200×630 kapak görseli |

### Yapılandırılmış veri (schema.org)

Google'ın işletmeyi ve hizmetleri doğru anlaması için JSON-LD kullanılıyor.
Tüm bloklar birbirine `@id` ile bağlı tek bir graf oluşturuyor:

| Şema | Nerede | Ne işe yarıyor |
|---|---|---|
| `WebSite` | Tüm sayfalar | Site kimliği |
| `LocalBusiness` / `GeneralContractor` | Tüm sayfalar (`#organization`) | İşletme kartı: telefonlar, çalışma saatleri, hizmet bölgeleri, 8 hizmetin kataloğu |
| `Service` | Her hizmet sayfası | "Şu hizmeti şu illerde veriyoruz" |
| `ItemList` (il + hizmet) | Her bölge sayfası | "Adana'da dam izolasyonu" gibi kombinasyonlar — yerel aramanın en güçlü sinyali |
| `Product` | Her prefabrik model | Model adı, alan, oda sayısı, kurulum süresi |
| `FAQPage` | Ana sayfa, SSS, hizmet ve bölge sayfaları | Soru-cevap içeriği |
| `BreadcrumbList` | Tüm iç sayfalar | Arama sonucunda yol gösterimi |
| `ContactPage` | İletişim | — |

**Bilinçli olarak eklenmeyenler:**

- **Puan / yorum (`aggregateRating`)** — gerçek müşteri yorumu toplanmadan
  eklenirse Google yaptırım uygular. Yorumlar Google İşletme Profili'nde
  birikmeye başlayınca eklenebilir.
- **Açık sokak adresi** — firma müşteriyi ofiste ağırlamıyor, sahada çalışıyor.
  Bu tip işletmelerde (service-area business) uydurma adres yazmak zarar verir.
  Şemada yalnızca merkez il (Adana) belirtiliyor. Gerçek bir ofis varsa
  `src/lib/site.ts` içindeki `address` alanına yazılabilir.
- **Fiyat** — gerçek fiyat listesi olmadan `Offer` yazılmıyor.

### Hedeflenen aramalar

Sektörde gerçekte aranan kalıplar şunlar — sayfalar bunlara göre kurgulandı:

| Arama kalıbı | Hedef sayfa |
|---|---|
| anahtar teslim prefabrik ev + il/ilçe | Bölge sayfaları |
| prefabrik ev yapımı / kurulumu | `/hizmetlerimiz/prefabrik-evler` |
| prefabrik ev modelleri, 90 m² prefabrik ev | `/prefabrik-evler` ve model sayfaları |
| çatı tamiratı / çatı aktarma + il | Çatı hizmeti + bölge sayfaları |
| dam izolasyonu, mantolama, alçıpan + il | İlgili hizmet + bölge sayfaları |

Not: "prefabrik ev yapımı" (hizmet) ile "prefabrik ev modelleri" (katalog)
ayrı sayfalar; başlıkları ve içerikleri bilerek farklı tutuldu ki birbirinin
sırasını yemesin.

---

## 2. Site dışında yapılması gerekenler

Yerel aramada (haritada çıkmak, "yakınımdaki prefabrik ev" sonuçları)
site kodu tek başına yetmez. Önem sırasına göre:

### 2.1 Google İşletme Profili — en önemlisi

`business.google.com` üzerinden ücretsiz açılır.

- **İşletme türü:** "Hizmet bölgesi" seçilmeli (adres gizli kalır, dört il
  hizmet bölgesi olarak girilir).
- **Kategori:** Birincil "Prefabrik ev üreticisi" veya "Müteahhit";
  ikincil olarak "Çatı ustası", "Yalıtım müteahhidi", "Boyacı".
- **Telefon:** Sitedeki numaranın birebir aynısı — `0530 239 66 78`.
- **Web sitesi:** `https://hacemalyapidekorasyon.com`
- **Fotoğraf:** Kendi iş fotoğraflarından en az 10–15 tane. Stok fotoğraf
  yüklenmemeli.
- **Doğrulama:** Google kartla/telefonla doğrulama ister, tamamlanmalı.

### 2.2 Yorum toplamak

Yerel sıralamada ikinci en güçlü etken. İş teslim edilirken müşteriden
Google yorumu istemek, uzun vadede her şeyden çok işe yarar. Yorumlara
cevap yazmak da sayılıyor.

### 2.3 Google Search Console

`search.google.com/search-console` → siteyi ekleyin, `sitemap.xml` adresini
bildirin. Hangi aramadan kaç tıklama geldiğini buradan görürsünüz.

### 2.4 Bilgi tutarlılığı (NAP)

İsim, telefon ve bölge bilgisi **her yerde birebir aynı** yazılmalı:
site, Google profili, Instagram, Armut/Sahibinden gibi ilan siteleri.
Tek harf farkı bile Google'ın iki ayrı işletme sanmasına yol açabiliyor.

### 2.5 Gerçek iş fotoğrafları

Şu an sitedeki fotoğraflar stok (Pexels). Firmanın kendi işleri —
özellikle öncesi/sonrası çekimleri — hem dönüşümü hem sıralamayı yükseltir.
`public/gorseller/` klasöründeki dosyaların üzerine aynı adla kaydetmek yeterli.

### 2.6 Sosyal hesaplar

Instagram/Facebook açılırsa `src/lib/site.ts` içindeki `social` alanına
yazın; şemaya `sameAs` olarak otomatik eklenir.

---

## 3. Yayına almadan önce doğrulanması gerekenler

Sitede şu an benim yazdığım, **firma tarafından teyit edilmesi gereken**
ifadeler var. Doğru değilse mutlaka kaldırılmalı — yapılandırılmış veri ve
sayfa içeriği doğrulanabilir olmalıdır, aksi hâlde güven kaybı yaşanır:

| İfade | Nerede | Teyit |
|---|---|---|
| "TSE belgeli 1. sınıf malzeme" | Ana sayfa, hizmet sayfaları | ? |
| "Yazılı işçilik garantisi" | Üst şerit, ana sayfa, hero | ? |
| "Örnek projemiz: …" cümleleri | Bölge sayfaları | ? |
| Çalışma saatleri (Pzt–Cmt 08:00–20:00) | Şema, iletişim | ? |
| Kuruluş yılı | Hakkımızda | ? |

---

## 4. Yayından sonra

1. Search Console'a sitemap bildir.
2. Google İşletme Profili'ni doğrulat.
3. İlk ay: hangi aramalarda göründüğünü Search Console'dan izle.
4. Çok gelen ama tıklanmayan aramalar varsa o sayfanın başlık/açıklamasını
   güncelle (`src/lib/services.ts`, `regions.ts` veya sayfanın `pageMeta`'sı).
