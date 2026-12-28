// Sitedeki tüm etkinlikler. Yeni etkinlik eklemek için listeye bir kayıt eklemek yeterlidir.
const TURLER = {
  konser: "Konser",
  seminer: "Seminer",
  festival: "Festival",
  tiyatro: "Tiyatro",
};

const ETKINLIKLER = [
  {
    id: "kis-aksami-akustik",
    tur: "konser",
    ad: "Kış Akşamı Akustik",
    tarih: "2027-01-23T20:30:00+03:00",
    bitis: "2027-01-23T22:30:00+03:00",
    mekan: "Liman Sahne",
    sehir: "İstanbul",
    fiyat: 450,
    sanatci: "Deniz Yolu Topluluğu",
    ozet: "Gitar, çello ve iki sesle sakin bir kış konseri.",
    aciklama:
      "Deniz Yolu Topluluğu, sevilen parçalarını bu gece amfisiz düzenlemelerle çalıyor. Konser iki bölümden oluşuyor ve arada 20 dakikalık bir mola var. Salon küçük olduğu için her koltuk sahneye yakın.",
    yorum: {
      yazan: "Elif K.",
      puan: 5,
      metin: "Ses dengesi çok iyiydi, en arkadan bile her şey net duyuluyordu.",
    },
  },
  {
    id: "yapay-zeka-ve-tasarim",
    tur: "seminer",
    ad: "Yapay Zekâ ve Tasarım",
    tarih: "2027-02-06T14:00:00+03:00",
    bitis: "2027-02-06T17:00:00+03:00",
    mekan: "Kuzey Konferans Salonu",
    sehir: "Ankara",
    fiyat: 200,
    sanatci: "Kuzey Tasarım Atölyesi",
    ozet: "Tasarımcılar için bol örnekli, uygulamalı bir seminer.",
    aciklama:
      "Yapay zekâ araçlarının tasarım sürecinde nerede işe yaradığını, nerede yetersiz kaldığını örnek projeler üzerinden konuşuyoruz. Son bir saat soru ve cevaplara ayrıldı. Ön bilgi gerekmiyor.",
    yorum: {
      yazan: "Mert A.",
      puan: 4,
      metin:
        "Örnekler gerçek projelerdendi. Soru bölümü biraz daha uzun olabilirdi.",
    },
  },
  {
    id: "bekleme-odasi",
    tur: "tiyatro",
    ad: "Bekleme Odası",
    tarih: "2027-02-19T20:00:00+03:00",
    bitis: "2027-02-19T21:30:00+03:00",
    mekan: "Eski Fabrika Sahnesi",
    sehir: "İzmir",
    fiyat: 350,
    sanatci: "Köşe Tiyatrosu",
    ozet: "Aynı odada sırasını bekleyen dört yabancının kara komedisi.",
    aciklama:
      "Dört yabancı, neyi beklediklerini bilmeden aynı odada buluşur. Köşe Tiyatrosu'nun yeni oyunu tek perde ve 90 dakika sürüyor. Oyun başladıktan sonra salona seyirci alınmıyor.",
    yorum: {
      yazan: "Selin T.",
      puan: 5,
      metin: "Oyuncuların uyumu harikaydı, 90 dakika nasıl geçti anlamadım.",
    },
  },
  {
    id: "sehir-orkestrasi-bahar",
    tur: "konser",
    ad: "Şehir Orkestrası: Bahar",
    tarih: "2027-03-20T20:00:00+03:00",
    bitis: "2027-03-20T22:00:00+03:00",
    mekan: "Meydan Konser Salonu",
    sehir: "Ankara",
    fiyat: 300,
    sanatci: "Meydan Şehir Orkestrası",
    ozet: "Baharın gelişini 60 kişilik orkestrayla karşılayın.",
    aciklama:
      "Orkestra, bahar temalı klasik eserlerden oluşan bir program sunuyor. Konserden 30 dakika önce fuayede eserleri tanıtan kısa bir söyleşi yapılacak.",
    yorum: {
      yazan: "Hakan D.",
      puan: 5,
      metin:
        "Konser öncesi söyleşi sayesinde eserleri çok daha iyi takip ettim.",
    },
  },
  {
    id: "bagimsiz-yayincilik",
    tur: "seminer",
    ad: "Bağımsız Yayıncılık 101",
    tarih: "2027-04-10T11:00:00+03:00",
    bitis: "2027-04-10T15:00:00+03:00",
    mekan: "Rıhtım Kültür Evi",
    sehir: "İzmir",
    fiyat: 150,
    sanatci: "Rıhtım Yayın Kolektifi",
    ozet: "Kendi derginizi çıkarmak için bilmeniz gereken her şey.",
    aciklama:
      "Bütçe, tasarım, baskı ve dağıtım başlıklarını küçük bir derginin gerçek süreci üzerinden inceliyoruz. Katılımcılar kendi yayınları için bir sayfalık plan hazırlayarak ayrılıyor.",
    yorum: {
      yazan: "Ayşe N.",
      puan: 4,
      metin: "Bütçe kısmı çok açıklayıcıydı, notlarımı hâlâ kullanıyorum.",
    },
  },
  {
    id: "kiyi-muzik-festivali",
    tur: "festival",
    ad: "Kıyı Müzik Festivali",
    tarih: "2027-06-11T16:00:00+03:00",
    bitis: "2027-06-13T23:30:00+03:00",
    mekan: "Kumsal Parkı",
    sehir: "Antalya",
    fiyat: 1200,
    sanatci: "Kıyı Festival Ekibi",
    ozet: "Deniz kenarında üç gün, iki sahne, açık hava.",
    aciklama:
      "Üç gün boyunca iki sahnede yirmiden fazla grup çalıyor. Bilet üç günü de kapsıyor. Alanda ücretsiz su noktaları, gölgelik dinlenme alanları ve bisiklet parkı bulunuyor.",
    yorum: {
      yazan: "Can B.",
      puan: 4,
      metin:
        "Program ve ortam çok iyiydi. Akşam girişinde biraz sıra bekledik.",
    },
  },
  {
    id: "yaz-gecesi-masali",
    tur: "tiyatro",
    ad: "Yaz Gecesi Masalı",
    tarih: "2027-07-03T21:00:00+03:00",
    bitis: "2027-07-03T22:45:00+03:00",
    mekan: "Bahçe Açık Hava Sahnesi",
    sehir: "İstanbul",
    fiyat: 400,
    sanatci: "Köşe Tiyatrosu",
    ozet: "Ağaçların altında, canlı müzikli bir aile oyunu.",
    aciklama:
      "Kaybolan bir yıldızı arayan iki kardeşin hikâyesi, canlı müzik eşliğinde açık havada sahneleniyor. Yedi yaş ve üzeri için uygundur. Akşam serinliği için yanınıza ince bir hırka alın.",
    yorum: {
      yazan: "Zeynep Ö.",
      puan: 5,
      metin: "Çocuklarla gittik, müzikler günlerce dilimizden düşmedi.",
    },
  },
  {
    id: "sokak-lezzetleri-festivali",
    tur: "festival",
    ad: "Sokak Lezzetleri Festivali",
    tarih: "2027-09-18T12:00:00+03:00",
    bitis: "2027-09-19T22:00:00+03:00",
    mekan: "Eski Hal Meydanı",
    sehir: "İzmir",
    fiyat: 100,
    sanatci: "Eski Hal Dayanışması",
    ozet: "Kırk tezgâh, açık mutfaklar ve akşam müziği.",
    aciklama:
      "İki gün boyunca kırk tezgâhta farklı şehirlerin sokak yemekleri pişiyor. Öğleden sonraları açık mutfak gösterileri, akşamları küçük konserler var. Yiyecekler bilete dahil değildir.",
    yorum: {
      yazan: "Burak S.",
      puan: 4,
      metin: "Çeşit çok fazlaydı, erken gitmek iyi fikir.",
    },
  },
];

// Tarihi geçmemiş etkinlikler, en yakından uzağa
const YAKLASANLAR = ETKINLIKLER.filter(
  (e) => new Date(e.bitis) >= new Date(),
).sort((a, b) => new Date(a.tarih) - new Date(b.tarih));

const tarihYaz = (t, secenek) =>
  new Date(t).toLocaleString("tr-TR", {
    timeZone: "Europe/Istanbul",
    ...secenek,
  });

// Favoriler tarayıcıda (localStorage) saklanır
const favorileriOku = () =>
  JSON.parse(localStorage.getItem("favoriler") || "[]");

function favoriButonu(e) {
  const secili = favorileriOku().includes(e.id);
  return `<button class="favori" type="button" data-id="${e.id}" aria-pressed="${secili}" aria-label="${e.ad}: favorilere ekle"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 20.5 4.2 12.8a5 5 0 0 1 7.1-7.1l.7.7.7-.7a5 5 0 0 1 7.1 7.1z"/></svg></button>`;
}

document.addEventListener("click", (olay) => {
  const buton = olay.target.closest(".favori");
  if (!buton) return;
  const id = buton.dataset.id;
  const favoriler = favorileriOku();
  const ekle = !favoriler.includes(id);
  localStorage.setItem(
    "favoriler",
    JSON.stringify(
      ekle ? [...favoriler, id] : favoriler.filter((f) => f !== id),
    ),
  );
  buton.setAttribute("aria-pressed", ekle);
});

// Ana sayfa ve etkinlikler sayfasındaki kart. İlk ekranda görünenler hemen, diğerleri lazy yüklenir.
function kart(e, hemen = false) {
  return `<li class="kart">
    <img src="img/${e.id}-480.webp" srcset="img/${e.id}-480.webp 480w, img/${e.id}.webp 960w" sizes="(max-width: 640px) 92vw, (max-width: 1000px) 45vw, 370px" width="480" height="300" alt="${e.ad} afişi" loading="${hemen ? "eager" : "lazy"}">
    ${favoriButonu(e)}
    <div class="kart-alt">
      <time datetime="${e.tarih}"><b>${tarihYaz(e.tarih, { day: "numeric" })}</b>${tarihYaz(e.tarih, { month: "short" })}</time>
      <div>
        <h3><a href="etkinlik-detay.html?id=${e.id}">${e.ad}</a></h3>
        <p>${TURLER[e.tur]}, ${e.sehir}</p>
        <p>${e.fiyat.toLocaleString("tr-TR")} TL</p>
      </div>
    </div>
  </li>`;
}
