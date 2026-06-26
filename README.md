# Brontosaurus — Momaqaldiroq kaltakesak

Yura davrining ulkan sauropodi haqidagi bir sahifali, ilmiy-badiiy uslubdagi sayt.

## Texnologiyalar

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** — scroll animatsiyalari va sahifa yuklanish sekvensiyasi
- **Lucide React** — ikonkalar (fallback holatlar uchun)
- Shriftlar: Fraunces (display), Work Sans (matn), JetBrains Mono (yorliqlar) — Google Fonts orqali `@import`

## Ishga tushirish

```bash
npm install
npm run dev
```

`http://localhost:3000` manzilini brauzerda oching.

## Build

```bash
npm run build
npm start
```

## Tuzilma

```
src/
  app/            — layout, global CSS, asosiy sahifa
  components/     — Nav, Hero, FieldNotes, Anatomy, Naming, Habitat, Gallery, Footer, ThunderLine
  lib/data.ts     — barcha matn va rasm manbalari (tipizatsiya bilan)
```

## Rasmlar haqida

Barcha tasvirlar **Wikimedia Commons**'ning jamoat mulki (public domain) arxividan — asosan Charles R. Knightning 1897-yildagi mashhur rekonstruksiyasi va 1880-yillardagi skelet fotosuratlari. Rasmlar `next/image` orqali to'g'ridan-to'g'ri Wikimedia serveridan yuklanadi (internet aloqasi kerak). Agar biror rasm yuklanmasa, dizayn avtomatik ravishda nozik fallback (ikonka) ko'rinishiga o'tadi — sahifa buzilmaydi.

Boshqa/o'z rasmlaringizni ishlatish uchun `src/lib/data.ts` faylidagi `src` maydonlarini almashtiring.
