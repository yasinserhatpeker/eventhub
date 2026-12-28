// Sitedeki tüm etkinlikler. Yeni etkinlik eklemek için EVENTS listesine bir kayıt eklemek yeterlidir.
const EVENT_TYPES = {
  konser: "Konser",
  seminer: "Seminer",
  festival: "Festival",
  tiyatro: "Tiyatro",
};

const EVENTS = [
  {
    id: "kis-aksami-akustik",
    type: "konser",
    name: "Kış Akşamı Akustik",
    start: "2027-01-23T20:30:00+03:00",
    end: "2027-01-23T22:30:00+03:00",
    venue: "Liman Sahne",
    city: "İstanbul",
    price: 450,
    performer: "Deniz Yolu Topluluğu",
    summary: "Gitar, çello ve iki sesle sakin bir kış konseri.",
    description:
      "Deniz Yolu Topluluğu, sevilen parçalarını bu gece amfisiz düzenlemelerle çalıyor. Konser iki bölümden oluşuyor ve arada 20 dakikalık bir mola var. Salon küçük olduğu için her koltuk sahneye yakın.",
    review: {
      author: "Elif K.",
      rating: 5,
      text: "Ses dengesi çok iyiydi, en arkadan bile her şey net duyuluyordu.",
    },
  },
  {
    id: "yapay-zeka-ve-tasarim",
    type: "seminer",
    name: "Yapay Zekâ ve Tasarım",
    start: "2027-02-06T14:00:00+03:00",
    end: "2027-02-06T17:00:00+03:00",
    venue: "Kuzey Konferans Salonu",
    city: "Ankara",
    price: 200,
    performer: "Kuzey Tasarım Atölyesi",
    summary: "Tasarımcılar için bol örnekli, uygulamalı bir seminer.",
    description:
      "Yapay zekâ araçlarının tasarım sürecinde nerede işe yaradığını, nerede yetersiz kaldığını örnek projeler üzerinden konuşuyoruz. Son bir saat soru ve cevaplara ayrıldı. Ön bilgi gerekmiyor.",
    review: {
      author: "Mert A.",
      rating: 4,
      text: "Örnekler gerçek projelerdendi. Soru bölümü biraz daha uzun olabilirdi.",
    },
  },
  {
    id: "bekleme-odasi",
    type: "tiyatro",
    name: "Bekleme Odası",
    start: "2027-02-19T20:00:00+03:00",
    end: "2027-02-19T21:30:00+03:00",
    venue: "Eski Fabrika Sahnesi",
    city: "İzmir",
    price: 350,
    performer: "Köşe Tiyatrosu",
    summary: "Aynı odada sırasını bekleyen dört yabancının kara komedisi.",
    description:
      "Dört yabancı, neyi beklediklerini bilmeden aynı odada buluşur. Köşe Tiyatrosu'nun yeni oyunu tek perde ve 90 dakika sürüyor. Oyun başladıktan sonra salona seyirci alınmıyor.",
    review: {
      author: "Selin T.",
      rating: 5,
      text: "Oyuncuların uyumu harikaydı, 90 dakika nasıl geçti anlamadım.",
    },
  },
  {
    id: "sehir-orkestrasi-bahar",
    type: "konser",
    name: "Şehir Orkestrası: Bahar",
    start: "2027-03-20T20:00:00+03:00",
    end: "2027-03-20T22:00:00+03:00",
    venue: "Meydan Konser Salonu",
    city: "Ankara",
    price: 300,
    performer: "Meydan Şehir Orkestrası",
    summary: "Baharın gelişini 60 kişilik orkestrayla karşılayın.",
    description:
      "Orkestra, bahar temalı klasik eserlerden oluşan bir program sunuyor. Konserden 30 dakika önce fuayede eserleri tanıtan kısa bir söyleşi yapılacak.",
    review: {
      author: "Hakan D.",
      rating: 5,
      text: "Konser öncesi söyleşi sayesinde eserleri çok daha iyi takip ettim.",
    },
  },
  {
    id: "bagimsiz-yayincilik",
    type: "seminer",
    name: "Bağımsız Yayıncılık 101",
    start: "2027-04-10T11:00:00+03:00",
    end: "2027-04-10T15:00:00+03:00",
    venue: "Rıhtım Kültür Evi",
    city: "İzmir",
    price: 150,
    performer: "Rıhtım Yayın Kolektifi",
    summary: "Kendi derginizi çıkarmak için bilmeniz gereken her şey.",
    description:
      "Bütçe, tasarım, baskı ve dağıtım başlıklarını küçük bir derginin gerçek süreci üzerinden inceliyoruz. Katılımcılar kendi yayınları için bir sayfalık plan hazırlayarak ayrılıyor.",
    review: {
      author: "Ayşe N.",
      rating: 4,
      text: "Bütçe kısmı çok açıklayıcıydı, notlarımı hâlâ kullanıyorum.",
    },
  },
  {
    id: "kiyi-muzik-festivali",
    type: "festival",
    name: "Kıyı Müzik Festivali",
    start: "2027-06-11T16:00:00+03:00",
    end: "2027-06-13T23:30:00+03:00",
    venue: "Kumsal Parkı",
    city: "Antalya",
    price: 1200,
    performer: "Kıyı Festival Ekibi",
    summary: "Deniz kenarında üç gün, iki sahne, açık hava.",
    description:
      "Üç gün boyunca iki sahnede yirmiden fazla grup çalıyor. Bilet üç günü de kapsıyor. Alanda ücretsiz su noktaları, gölgelik dinlenme alanları ve bisiklet parkı bulunuyor.",
    review: {
      author: "Can B.",
      rating: 4,
      text: "Program ve ortam çok iyiydi. Akşam girişinde biraz sıra bekledik.",
    },
  },
  {
    id: "yaz-gecesi-masali",
    type: "tiyatro",
    name: "Yaz Gecesi Masalı",
    start: "2027-07-03T21:00:00+03:00",
    end: "2027-07-03T22:45:00+03:00",
    venue: "Bahçe Açık Hava Sahnesi",
    city: "İstanbul",
    price: 400,
    performer: "Köşe Tiyatrosu",
    summary: "Ağaçların altında, canlı müzikli bir aile oyunu.",
    description:
      "Kaybolan bir yıldızı arayan iki kardeşin hikâyesi, canlı müzik eşliğinde açık havada sahneleniyor. Yedi yaş ve üzeri için uygundur. Akşam serinliği için yanınıza ince bir hırka alın.",
    review: {
      author: "Zeynep Ö.",
      rating: 5,
      text: "Çocuklarla gittik, müzikler günlerce dilimizden düşmedi.",
    },
  },
  {
    id: "sokak-lezzetleri-festivali",
    type: "festival",
    name: "Sokak Lezzetleri Festivali",
    start: "2027-09-18T12:00:00+03:00",
    end: "2027-09-19T22:00:00+03:00",
    venue: "Eski Hal Meydanı",
    city: "İzmir",
    price: 100,
    performer: "Eski Hal Dayanışması",
    summary: "Kırk tezgâh, açık mutfaklar ve akşam müziği.",
    description:
      "İki gün boyunca kırk tezgâhta farklı şehirlerin sokak yemekleri pişiyor. Öğleden sonraları açık mutfak gösterileri, akşamları küçük konserler var. Yiyecekler bilete dahil değildir.",
    review: {
      author: "Burak S.",
      rating: 4,
      text: "Çeşit çok fazlaydı, erken gitmek iyi fikir.",
    },
  },
];

// Tarihi geçmemiş etkinlikler, en yakından uzağa
const UPCOMING_EVENTS = EVENTS.filter(
  (e) => new Date(e.end) >= new Date(),
).sort((a, b) => new Date(a.start) - new Date(b.start));

const formatDate = (date, options) =>
  new Date(date).toLocaleString("tr-TR", {
    timeZone: "Europe/Istanbul",
    ...options,
  });

// Favoriler tarayıcıda (localStorage) saklanır
const readFavorites = () =>
  JSON.parse(localStorage.getItem("favorites") || "[]");

function favoriteButton(e) {
  const isFavorite = readFavorites().includes(e.id);
  return `<button class="favorite" type="button" data-id="${e.id}" aria-pressed="${isFavorite}" aria-label="${e.name}: favorilere ekle"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 20.5 4.2 12.8a5 5 0 0 1 7.1-7.1l.7.7.7-.7a5 5 0 0 1 7.1 7.1z"/></svg></button>`;
}

document.addEventListener("click", (event) => {
  const button = event.target.closest(".favorite");
  if (!button) return;
  const id = button.dataset.id;
  const favorites = readFavorites();
  const shouldAdd = !favorites.includes(id);
  localStorage.setItem(
    "favorites",
    JSON.stringify(
      shouldAdd ? [...favorites, id] : favorites.filter((f) => f !== id),
    ),
  );
  button.setAttribute("aria-pressed", shouldAdd);
});

// Ana sayfa ve etkinlikler sayfasındaki kart. İlk ekranda görünen görseller hemen, diğerleri lazy yüklenir.
function renderCard(e, eager = false) {
  return `<li class="card">
    <img src="img/${e.id}-480.webp" srcset="img/${e.id}-480.webp 480w, img/${e.id}.webp 960w" sizes="(max-width: 640px) 92vw, (max-width: 1000px) 45vw, 370px" width="480" height="300" alt="${e.name} afişi" loading="${eager ? "eager" : "lazy"}">
    ${favoriteButton(e)}
    <div class="card-body">
      <time datetime="${e.start}"><b>${formatDate(e.start, { day: "numeric" })}</b>${formatDate(e.start, { month: "short" })}</time>
      <div>
        <h3><a href="etkinlik-detay.html?id=${e.id}">${e.name}</a></h3>
        <p>${EVENT_TYPES[e.type]}, ${e.city}</p>
        <p>${e.price.toLocaleString("tr-TR")} TL</p>
      </div>
    </div>
  </li>`;
}
