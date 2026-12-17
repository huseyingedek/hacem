# Hacem-Al Prefabrik Yapı Dekorasyon — Kurumsal Web Sitesi

Adana, Mersin, Niğde ve Aksaray'da hizmet veren **Hacem-Al Prefabrik Yapı Dekorasyon**
için hazırlanmış çok sayfalı, SEO odaklı, animasyonlu kurumsal web sitesi.

- **Framework:** Next.js 16 (App Router, React 19, TypeScript)
- **Tasarım:** Tailwind CSS v4 + Motion (Framer Motion) + Lucide ikonlar
- **Fontlar:** Inter + Plus Jakarta Sans — **self-host** (dışarıdan font çekilmez, hız ve KVKK için)
- **Çıktı:** 20 sayfa statik üretilir (SSG); Vercel'de saniyeler içinde yayına alınır

---

## 1. Hızlı başlangıç

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # üretim derlemesi
npm start        # derlenmiş siteyi çalıştır
```

Node.js 20+ gereklidir.

---

## 2. Sayfa yapısı (20 sayfa)

| Yol | Sayfa |
|---|---|
| `/` | Ana sayfa |
| `/hizmetlerimiz` | Hizmetler listesi |
| `/hizmetlerimiz/prefabrik-evler` | Prefabrik ev yapımı ve kurulumu |
| `/hizmetlerimiz/cati-ve-cati-tamirati` | Çatı yapımı ve tamiratı |
| `/hizmetlerimiz/dam-izolasyonu` | Dam izolasyonu / su yalıtımı |
| `/hizmetlerimiz/isi-yalitimi-mantolama` | Isı yalıtımı / mantolama |
| `/hizmetlerimiz/alcipan-asma-tavan` | Alçıpan ve asma tavan |
| `/hizmetlerimiz/alci-siva` | Alçı ve sıva |
| `/hizmetlerimiz/boya-badana` | Boya badana |
| `/hizmetlerimiz/tadilat-anahtar-teslim` | Anahtar teslim tadilat |
| `/prefabrik-evler` | Model vitrini (filtreli) |
| `/prefabrik-evler/[model]` | 4 model detay sayfası |
| `/hizmet-bolgeleri` | Bölgeler |
| `/hizmet-bolgeleri/[sehir]` | Adana / Mersin / Niğde / Aksaray |
| `/hakkimizda` | Hakkımızda |
| `/sss` | Sık sorulan sorular |
| `/iletisim` | İletişim |
| `/teklif-al` | Keşif / teklif süreci |
| `/gizlilik-politikasi` | KVKK aydınlatma metni |

Ayrıca otomatik üretilenler: `/sitemap.xml`, `/robots.txt`, `/icon.svg`, 404 sayfası.

---

## 3. İçeriği nereden değiştireceksiniz?

**Tüm metinler tek bir yerde toplandı** — kod dosyalarına girmeden güncelleyebilirsiniz:

| Dosya | İçerik |
|---|---|
| `src/lib/site.ts` | **Firma adı, telefonlar, e-posta, domain, çalışma saatleri, sosyal medya** |
| `src/lib/services.ts` | 8 hizmetin tüm metni, özellikleri, süreç adımları, SSS'leri, SEO başlıkları |
| `src/lib/models.ts` | 6 prefabrik model: alan, oda planı, süre, özellikler |
| `src/lib/regions.ts` | 4 il: ilçe listeleri, öne çıkan hizmetler, bölge metinleri |
| `src/lib/faq.ts` | Genel sık sorulan sorular |

### Telefon numarasını değiştirmek
`src/lib/site.ts` içindeki `phones` dizisini düzenleyin. Numara; üst çubuk, header,
footer, mobil alt bar, WhatsApp linkleri ve schema.org verisinin tamamına otomatik yansır.

```ts
phones: [
  { label: "0530 239 66 78", tel: "+905302396678", wa: "905302396678", primary: true },
  { label: "0506 702 72 68", tel: "+905067027268", wa: "905067027268", primary: false },
],
```

---

## 4. Görseller — gerçek fotoğraflarla değiştirme

`public/gorseller/` klasöründeki tüm görseller **bu proje için özel üretilmiş vektör
illüstrasyonlardır**. Telif sorunu yoktur, firmanın malıdır ve her ekranda net görünür.

Gerçek fotoğraflara geçmek için:

1. Fotoğrafı aynı dosya adıyla `public/gorseller/` içine kaydedin (`.jpg` / `.webp`)
2. **`src/lib/images.ts`** dosyasında o satırın uzantısını değiştirin

```ts
hero: "/gorseller/hero-ana.svg",   →   hero: "/gorseller/hero-ana.jpg",
```

Sitedeki **tüm görsel yolları bu tek dosyada** toplanmıştır. İstediğiniz kadarını
değiştirebilirsiniz; değiştirmedikleriniz illüstrasyon olarak kalır.

> Hangi dosya, hangi ölçüde, neyi göstermeli ve nereden bulunur —
> hepsi **`GORSEL-REHBERI.md`** dosyasında tablo halinde yazılıdır (18 fotoğraf).

## 5. İletişim / teklif akışı

Sitede **form yoktur**. Her sayfada doğrudan arama ve WhatsApp butonları bulunur:

- Üst çubuk, header, footer ve mobil alt barda iki telefon numarası
- Her hizmet, model ve şehir sayfasının yan sütununda **iletişim kutusu**
  (`src/components/ContactCard.tsx`) — hizmetin/modelin adıyla hazırlanmış WhatsApp mesajı
- Ana sayfa ve `/teklif-al` sayfasında "aradıktan sonra nasıl ilerliyor" süreç anlatımı

WhatsApp mesaj şablonlarını değiştirmek için `src/lib/site.ts` içindeki `defaultWaText`
ve sayfalardaki `waText` değerlerine bakın.

> İleride form istenirse `ContactCard` bileşeninin yerine form eklenebilir; sayfa
> düzenleri buna hazır bırakıldı.

## 6. SEO — nelerin hazır olduğu

- Her sayfada benzersiz `title` + `meta description` + `canonical`
- Open Graph ve Twitter Card etiketleri (`og-kapak.png` ile)
- **Schema.org JSON-LD:** `LocalBusiness` / `GeneralContractor`, `Service`, `Product`,
  `FAQPage`, `BreadcrumbList`, `ItemList`, `ContactPage`
- Otomatik `sitemap.xml` ve `robots.txt`
- Yerel SEO için şehir + ilçe sayfaları (4 il, 38 ilçe adı)
- Semantik HTML: sayfa başına tek `h1`, doğru başlık hiyerarşisi, tüm görsellerde `alt`
- `lang="tr"`, mobil uyumlu, erişilebilirlik (skip link, `aria-*`, klavye desteği)
- Statik üretim → çok hızlı yüklenme (Core Web Vitals)

### Yayına aldıktan sonra yapılacaklar
1. **Google Search Console**'a `hacemalyapidekorasyon.com` ekleyin, `sitemap.xml` gönderin.
2. **Google Business Profile** (Haritalar) kaydı açın — yerel aramalarda en çok bunu etkiler.
   Site adresini, telefonu ve hizmet bölgelerini birebir aynı yazın.
3. Doğrulama kodu gerekirse `src/app/layout.tsx` içindeki `metadata`ya ekleyin:
   ```ts
   verification: { google: "DOGRULAMA-KODU" },
   ```

---

## 7. Yayına alma

### Vercel (önerilen, ücretsiz)
1. Projeyi GitHub'a yükleyin.
2. [vercel.com](https://vercel.com) → **Add New Project** → repoyu seçin → Deploy.
3. **Settings → Domains** → `hacemalyapidekorasyon.com` ekleyin.
4. Alan adı panelinizde Vercel'in verdiği DNS kayıtlarını girin.

Ek ayar gerekmez; Next.js otomatik algılanır.

### Statik hosting (cPanel / paylaşımlı sunucu)
```bash
STATIC_EXPORT=1 npx next build
```
`out/` klasörünün içeriğini sunucuya yükleyin. (Bu modda Next.js görsel
optimizasyonu ve güvenlik başlıkları devre dışı kalır; Vercel tercih edin.)

---

## 8. Proje yapısı

```
src/
  app/                 # sayfalar (App Router)
  components/          # Header, Footer, Hero, ContactCard, BeforeAfter…
  lib/                 # TÜM İÇERİK ve SEO yardımcıları
public/gorseller/      # görseller
```

Marka renkleri `src/app/globals.css` içindeki `@theme` bloğunda:
lacivert `navy-*` ve turuncu `brand-*`.
