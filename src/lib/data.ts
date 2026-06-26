export interface SpecimenFact {
  label: string;
  value: string;
  detail: string;
}

export interface ScaleComparison {
  title: string;
  value: string;
  text: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  text: string;
}

export interface GalleryPlate {
  plate: string;
  src: string;
  alt: string;
  caption: string;
  year: string;
}

export const heroImage = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/Illustration%20of%20the%20Brontosaurus%20by%20Charles%20R.%20Knight.jpg?width=1800",
  alt: "Charles R. Knight tomonidan chizilgan Brontosaurus rekonstruksiyasi",
};

export const specimenFacts: SpecimenFact[] = [
  {
    label: "Davr",
    value: "Yura, kech bosqich",
    detail: "≈152–151 mln yil avval",
  },
  {
    label: "Uzunlik",
    value: "21–23 metr",
    detail: "boshdan dum uchigacha",
  },
  {
    label: "Og'irlik",
    value: "15–17 tonna",
    detail: "≈ 2 ta katta fil",
  },
  {
    label: "Ozuqa",
    value: "O'simlikxo'r",
    detail: "fern va xvoyali barglar",
  },
  {
    label: "Makon",
    value: "Morrison formatsiyasi",
    detail: "hozirgi Vayoming, Yuta, Kolorado",
  },
  {
    label: "Topilgan",
    value: "1879-yil",
    detail: "Komo Blaff, Vayoming",
  },
];

export const scaleComparisons: ScaleComparison[] = [
  {
    title: "Bo'yin uzunligi",
    value: "≈ 6–7 metr",
    text: "Ikkita shahar avtobusini ketma-ket qo'ysangiz, taxminan shu uzunlikka yetadi.",
  },
  {
    title: "Bosh hajmi",
    value: "≈ 50 sm",
    text: "23 metrlik tana uchun kulgili darajada kichkina — miya og'irligi 300–450 grammdan oshmagan.",
  },
  {
    title: "Yurak",
    value: "≈ 80 kg",
    text: "Qonni bo'yin orqali bosh darajasigacha — yerdan 9 metr balandlikka — yetkazish uchun ulkan nasos kerak bo'lgan.",
  },
  {
    title: "Dum zarbasi",
    value: "Qamchidek",
    text: "Ingichka, uzun dumini qamchidek silkitib, dushmanlarni ovoz va zarba bilan qaytargan deb taxmin qilinadi.",
  },
];

export const namingTimeline: TimelineEvent[] = [
  {
    year: "1877",
    title: "Birinchi suyaklar",
    text: "Othniel Charlz Marsh ilk qoldiqlarga asoslanib Apatosaurus ajax turini ta'riflaydi.",
  },
  {
    year: "1879",
    title: "Momaqaldiroq tug'iladi",
    text: "Marsh yana bir, kattaroq skelet topadi va uni Brontosaurus excelsus — yunoncha 'bronte' (momaqaldiroq) va 'sauros' (kaltakesak) — deb ataydi.",
  },
  {
    year: "1903",
    title: "Bahsli xulosa",
    text: "Paleontolog Elmer Riggs ikki skelet aslida bir turga tegishli ekanini ko'rsatadi: Brontosaurus — Apatosaurusning voyaga yetgan nusxasi, xolos.",
  },
  {
    year: "1903–2015",
    title: "Bir asrlik soya",
    text: "Ilmiy nom rasmiy ravishda bekor qilinadi, ammo 'Brontosaurus' ommabop madaniyatda yashashda davom etadi.",
  },
  {
    year: "2015",
    title: "Qaytib keldi",
    text: "Belgiyalik olimlar guruhi suyak tuzilishidagi nozik farqlarni qayta tahlil qiladi — Brontosaurus mustaqil tur sifatida rasman tiklanadi.",
  },
];

export const habitatImage = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/Brontosaurus%20by%20Charles%20R.%20Knight%20New-York%20tribune.jpg?width=1400",
  alt: "Charles R. Knightning Brontosaurusni yashash makonida tasvirlagan rekonstruksiyasi",
};

export const galleryPlates: GalleryPlate[] = [
  {
    plate: "I",
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Brontosaurus%20skeleton%201880s.jpg?width=1400",
    alt: "1880-yillarda qazib olingan Brontosaurus skeleti",
    caption:
      "Vayoming konlaridan qazib olingan ilk to'liq skeletlardan biri, 1880-yillar.",
    year: "1880-y.",
  },
  {
    plate: "II",
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Apatosaurus%20at%20the%20CMNH%2004.jpg?width=1400",
    alt: "Muzeyda namoyish etilgan Apatosaurus/Brontosaurus skeleti montaji",
    caption:
      "Bugungi kunda muzeylarda saqlanayotgan, to'liq tiklab montaj qilingan skelet.",
    year: "Bugun",
  },
];

export const habitatText = {
  title: "Morrison formatsiyasi — Yura o'rmoni",
  paragraphs: [
    "152 million yil avval hozirgi Vayoming, Yuta va Kolorado o'rnida keng tekisliklar, sayoz daryolar va baland konifer o'rmonlari yoyilgan edi. Iqlim issiq va quruq, lekin mavsumiy yomg'irlar tufayli o'simlik dunyosi serhosil bo'lgan.",
    "Brontosaurus bu yerda yolg'iz emas edi — Allosaurus, Diplodocus, Stegosaurus va Camarasaurus bilan bir ekotizimni baham ko'rgan. Ulkan sauropodlar to'da bo'lib harakatlanib, kuniga bir necha yuz kilogramm o'simlik iste'mol qilgan.",
  ],
};
