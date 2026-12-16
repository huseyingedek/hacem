# Görsel Rehberi — Gerçek Fotoğraflarla Değiştirme

Sitedeki tüm görseller şu an **özel çizilmiş vektör illüstrasyonlardır**.
Gerçek fotoğraflarla değiştirmek için 3 adım:

1. Fotoğrafı aşağıdaki **tam dosya adıyla** `public/gorseller/` klasörüne kaydedin
   (uzantı `.jpg` veya `.webp` olabilir).
2. `src/lib/images.ts` dosyasını açın, ilgili satırda uzantıyı değiştirin:
   `"/gorseller/model-75.svg"` → `"/gorseller/model-75.jpg"`
3. `npm run dev` ile kontrol edin.

İstediğiniz kadarını değiştirebilirsiniz — değiştirmediğiniz görseller illüstrasyon
olarak kalmaya devam eder, site bozulmaz.

---

## Teknik kurallar

| Konu | Değer |
|---|---|
| Format | `.webp` tercih edin (daha küçük), olmazsa `.jpg` |
| Dosya boyutu | Her fotoğraf **300 KB altı** olmalı (sıkıştırma: squoosh.app veya tinypng.com) |
| Renk | Yatay (landscape) çekim, gündüz, net ışık |
| Yazı | Fotoğrafın üzerinde yazı/logo/filigran olmamalı |
| En-boy oranı | Tabloda yazan oranı tutturun; tutmazsa Next.js kırpar, konu dışarıda kalabilir |

**Ücretsiz ve ticari kullanıma uygun kaynaklar:** pexels.com · unsplash.com · pixabay.com
(üçü de atıf zorunluluğu olmadan ticari kullanıma izin verir — indirirken lisansı teyit edin).

> Google Görseller'den indirmeyin. Oradaki fotoğrafların çoğu telifli, firmaya ceza gelebilir.

---

## 1. Ana sayfa ve genel

| Dosya adı | Ölçü (oran) | Nerede | Ne göstermeli | Arama terimleri |
|---|---|---|---|---|
| `hero-ana.jpg` | 1920×1080 (16:9) | Ana sayfa üst büyük görsel | Modern müstakil/prefabrik ev, dış görünüm, arkada doğa veya dağ. Sol tarafı sade olsun — üstüne yazı geliyor. | `prefabricated house exterior` · `modular home` · `modern cabin mountains` |
| `hakkimizda.jpg` | 1200×840 (10:7) | Hakkımızda sayfası | Şantiye veya montaj anı; baretli ekip, vinç, yapım hâlindeki ev | `construction site crew` · `modular home construction` · `builders working` |

## 2. Prefabrik ev modelleri (6 adet)

Hepsi **1200×840 (10:7)**, model vitrininde ve model detay sayfasında kullanılır.

| Dosya adı | Model | Ne göstermeli | Arama terimleri |
|---|---|---|---|
| `model-50.jpg` | 50 m² 1+1 Bağ Evi | Küçük, kompakt tek katlı ev / tiny house | `tiny house exterior` · `small prefab cabin` |
| `model-75.jpg` | 75 m² 2+1 Yayla Evi | Verandalı tek katlı ev, yeşillik içinde | `small house with porch` · `cabin veranda` |
| `model-90.jpg` | 90 m² 2+1 Geniş Veranda | Geniş camlı, terası öne çıkan tek katlı ev | `modern bungalow large windows` · `house terrace view` |
| `model-105.jpg` | 105 m² 3+1 Aile Evi | Daha geniş tek katlı aile evi, düzgün bahçe | `single storey family house` · `bungalow exterior` |
| `model-140.jpg` | 140 m² 4+1 Dubleks | İki katlı modern villa | `two story modern house` · `modern villa exterior` |
| `model-180.jpg` | 180 m² 5+1 Dubleks | Büyük iki katlı villa, teraslı | `large modern villa` · `two story house terrace` |

> Altı fotoğrafın **birbirine yakın tarzda** olması önemli (hepsi gündüz, hepsi benzer
> açı). Karışık tarzda fotoğraflar sayfayı dağınık gösterir.

## 3. Hizmet görselleri (8 adet)

Hepsi **1200×825 (16:11)**, hizmet kartlarında ve hizmet detay sayfasının üstünde.

| Dosya adı | Hizmet | Ne göstermeli | Arama terimleri |
|---|---|---|---|
| `hizmet-prefabrik.jpg` | Prefabrik ev yapımı | Vinçle panel kaldırma, montaj hâlindeki prefabrik yapı | `prefab house assembly` · `modular home crane` |
| `hizmet-cati.jpg` | Çatı yapımı / tamiratı | Çatıda çalışan usta, kiremit veya çatı iskeleti | `roof construction worker` · `roof tiles installation` |
| `hizmet-izolasyon.jpg` | Dam izolasyonu | Teras çatıda membran serme, şaloma ile yapıştırma | `roof waterproofing membrane` · `bitumen roofing torch` |
| `hizmet-mantolama.jpg` | Isı yalıtımı / mantolama | Dış cepheye EPS/taşyünü levha montajı, iskele | `external wall insulation` · `facade insulation boards` |
| `hizmet-alcipan.jpg` | Alçıpan / asma tavan | Alçıpan tavan montajı veya bitmiş gizli ışıklı tavan | `drywall ceiling installation` · `suspended ceiling led` |
| `hizmet-siva.jpg` | Alçı ve sıva | Mala ile duvar sıvama, yakın çekim | `plastering wall trowel` · `plasterer working` |
| `hizmet-boya.jpg` | Boya badana | Rulo ile duvar boyama | `painting wall roller` · `house painter interior` |
| `hizmet-tadilat.jpg` | Anahtar teslim tadilat | Tadilat hâlindeki iç mekân; merdiven, alet, yarı bitmiş duvar | `home renovation interior` · `apartment renovation work` |

## 4. Öncesi & sonrası (2 adet)

| Dosya adı | Ölçü (oran) | Ne göstermeli |
|---|---|---|
| `oncesi.jpg` | 1600×1000 (16:10) | Tadilat öncesi eski, yıpranmış, boyasız iç mekân |
| `sonrasi.jpg` | 1600×1000 (16:10) | Yenilenmiş, aydınlık, bitmiş hâli |

⚠️ **Bu ikisi aynı mekânın iki hâli olmalı.** Farklı iki stok fotoğraf koyarsanız
kaydırma efekti anlamsız görünür ve müşteri fark eder. Gerçek bir öncesi/sonrası
çiftiniz yoksa bu bölümü siteden kaldırmak daha doğru olur — söyleyin, kaldırayım.

## 5. Değiştirilmemesi gerekenler

| Dosya | Neden |
|---|---|
| `harita.svg` | 4 il hizmet haritası — vektör olmalı, fotoğraf uymaz |
| `logo.svg` | Marka logosu |
| `og-kapak.png` | WhatsApp/Facebook paylaşım görseli. Markalı tasarım; isterseniz 1200×630 kendi görselinizle değiştirin |

---

## Toplam: 18 fotoğraf

Hepsini birden bulmak zorunda değilsiniz. Öncelik sırası:

1. **`hero-ana`** — siteye giren ilk olarak bunu görüyor
2. **6 model fotoğrafı** — satışa en çok etki eden sayfa
3. **8 hizmet fotoğrafı**
4. `hakkimizda`, `oncesi` / `sonrasi`

İleride Hayda abinin kendi iş fotoğrafları geldiğinde aynı dosya adlarıyla üzerine
yazmanız yeterli — stok fotoğraflar kendiliğinden değişmiş olur. Kendi işlerinizin
fotoğrafı her zaman stok fotoğraftan daha iyi dönüşüm sağlar.
