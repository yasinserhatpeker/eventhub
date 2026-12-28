# EventHub

Konser, seminer, festival ve tiyatro etkinliklerini bir araya getiren, çok sayfalı bir etkinlik ve bilet yönetim uygulaması. Framework kullanılmadan HTML, CSS ve JavaScript ile yazıldı.

**Canlı uygulama:** https://yasinserhatpeker.github.io/eventhub/

![Dalgaların üzerinde batan güneş çizimi](img/paylasim.jpg)

## Özellikler

- **Etkinlik listesi:** Yaklaşan etkinlikler tarihe göre sıralanır, tarihi geçenler listeden kendiliğinden kalkar.
- **Türe göre filtreleme:** Liste sayfa yenilenmeden süzülür. Seçilen tür adrese yazıldığı için bağlantı paylaşılabilir.
- **Dinamik detay sayfası:** Tek HTML dosyası, adresteki `id` değerine göre doğru etkinliği gösterir.
- **Favoriler:** Seçimler tarayıcıda (`localStorage`) saklanır.
- **Bilet alma:** Adet seçilince toplam tutar hesaplanır ve işlem sonunda onay mesajı gösterilir.
- **Blog:** Beş konuda toplam 8.126 kelimelik SEO uyumlu makale.

## PageSpeed sonuçları

13 sayfanın her biri 28 Aralık 2026'da Google PageSpeed Insights ile ölçüldü. Hepsi aynı puanları aldı.

|          | Performans | Erişilebilirlik | En iyi uygulamalar | SEO |
| -------- | :--------: | :-------------: | :----------------: | :-: |
| Mobil    |    100     |       100       |        100         | 100 |
| Masaüstü |    100     |       100       |        100         | 100 |

Bu sonuçlar için CSS sayfaların içine yazıldı, görseller iki boyutta WebP olarak hazırlandı ve ilk ekranda görünmeyen görsellere lazy loading uygulandı.

## SEO

Her sayfada özgün meta title ve description, canonical adresi, OpenGraph etiketleri ve Schema.org yapısal verisi bulunur.

| Şema           | Kullanıldığı yer                 |
| -------------- | -------------------------------- |
| Event, Review  | Etkinlik detay sayfası           |
| Article        | Blog makaleleri                  |
| FAQPage        | Ana sayfa                        |
| Organization   | Ana sayfa, Hakkımızda, İletişim  |
| BreadcrumbList | Ana sayfa dışındaki tüm sayfalar |

## Dosya yapısı

```text
eventhub/
├── index.html                 Ana sayfa
├── etkinlikler.html           Etkinlik listesi ve filtre
├── etkinlik-detay.html        Dinamik etkinlik detay sayfası
├── blog.html                  Blog ve duyurular
├── blog-*.html                Beş makale
├── hakkimizda.html            Hakkımızda
├── iletisim.html              İletişim
├── gizlilik-politikasi.html   Gizlilik Politikası
├── kvkk.html                  KVKK Aydınlatma Metni
├── etkinlikler.js             Etkinlik verisi, kartlar ve favoriler
└── img/                       Görseller
```

CSS ve sayfaya özel JavaScript inline yazıldı. Üç sayfanın ortak kullandığı etkinlik verisi, aynı kodu tekrarlamamak için `etkinlikler.js` dosyasında tutuldu.

## Çalıştırma

Kurulum veya derleme adımı yoktur. Projeyi indirip `index.html` dosyasını tarayıcıda açmanız yeterli.

```bash
git clone https://github.com/yasinserhatpeker/eventhub.git
```

## Yeni etkinlik ekleme

1. `etkinlikler.js` içindeki `EVENTS` listesine yeni bir kayıt ekleyin.
2. Etkinliğin görselini `img` klasörüne `<id>.webp` (960×600) ve `<id>-480.webp` (480×300) adlarıyla kaydedin.

Liste, filtre ve detay sayfası yeni etkinliği kendiliğinden gösterir.

## Notlar

- Projede sunucu yoktur. Bilet alma ve iletişim formu simülasyon olarak çalışır, ödeme alınmaz ve veri gönderilmez.
- Etkinlikler ve yorumlar örnek verilerdir.
