/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SİTEDEKİ TÜM GÖRSELLER
 * ─────────────────────────────────────────────────────────────────────────────
 *  Görselleri değiştirmek için: yeni fotoğrafı `public/gorseller/` klasörüne
 *  aynı adla kaydedin — kodda hiçbir şey değiştirmenize gerek kalmaz.
 *  Farklı bir ad kullanacaksanız aşağıdaki ilgili satırı güncelleyin.
 *
 *  Şu an kullanılan fotoğraflar Pexels'ten alınmıştır (ücretsiz, ticari
 *  kullanıma açık, atıf gerektirmez). Firmanın kendi iş fotoğrafları
 *  geldiğinde aynı adlarla üzerine yazmanız yeterlidir.
 *
 *  Hangi dosyanın hangi ölçüde ve neyi göstermesi gerektiği
 *  proje kökündeki GORSEL-REHBERI.md dosyasında tablo halinde yazılıdır.
 *
 *  harita.svg ve logo.svg vektördür; fotoğrafla değiştirilmemelidir.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const images = {
  /** Ana sayfa hero arka planı — 1920×1080 (16:9) */
  hero: "/gorseller/hero-ana.jpg",

  /** Hakkımızda sayfası — 1200×840 (10:7) */
  hakkimizda: "/gorseller/hakkimizda.jpg",

  /** 4 il hizmet haritası — vektör kalmalı */
  harita: "/gorseller/harita.svg",

  /** Öncesi & sonrası karşılaştırması — 1600×1000 (16:10), aynı mekân olmalı */
  oncesi: "/gorseller/oncesi.jpg",
  sonrasi: "/gorseller/sonrasi.jpg",

  /** Prefabrik ev modelleri — 1200×840 (10:7) */
  model: {
    "50-m2-1-1-bag-evi": "/gorseller/model-50.jpg",
    "75-m2-2-1-yayla-evi": "/gorseller/model-75.jpg",
    "90-m2-2-1-veranda": "/gorseller/model-90.jpg",
    "105-m2-3-1-aile-evi": "/gorseller/model-105.jpg",
    "140-m2-4-1-dubleks-villa": "/gorseller/model-140.jpg",
    "180-m2-5-1-dubleks": "/gorseller/model-180.jpg",
  },

  /** Hizmet sayfaları — 1200×825 (16:11) */
  hizmet: {
    "prefabrik-evler": "/gorseller/hizmet-prefabrik.jpg",
    "cati-ve-cati-tamirati": "/gorseller/hizmet-cati.jpg",
    "dam-izolasyonu": "/gorseller/hizmet-izolasyon.jpg",
    "isi-yalitimi-mantolama": "/gorseller/hizmet-mantolama.jpg",
    "alcipan-asma-tavan": "/gorseller/hizmet-alcipan.jpg",
    "alci-siva": "/gorseller/hizmet-siva.jpg",
    "boya-badana": "/gorseller/hizmet-boya.jpg",
    "tadilat-anahtar-teslim": "/gorseller/hizmet-tadilat.jpg",
  },
} as const;
