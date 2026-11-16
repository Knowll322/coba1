# ECO II · Retro-Futurist Lookbook

Landing page lookbook mode retro-futuristik: empat bab editorial, katalog busana, dan interaksi kursor serta audio atmosferik.

> **Jenis proyek:** Proyek pribadi

## Ringkasan

ECO II adalah landing page lookbook untuk fiktif atelier busana mode retro-futuristik yang disajikan sebagai satu narasi editorial utuh. Halaman dibagi menjadi empat bab — Liftoff, The Machine, Deep Current, dan Transmission — yang masing-masing membawa palet dan tata letak berbeda. Seluruh isi lookbook berasal dari data terstruktur di `src/data/lookbookData.ts`, sementara animasi, transisi bab, dan audio dibuat dengan React, Framer Motion, dan Web Audio API.

## Fitur

- Empat bab naratif dengan tata letak berbeda: grid lookbook, runway horizontal, spread bertingkat, dan manifesto penutup (`src/components/chapters/`).
- Katalog delapan look dengan metadata editorial, bahan, spesifikasi, dan koordinat, berasal dari satu sumber data (`src/data/lookbookData.ts`).
- Inspector look fullscreen dengan navigasi panah kiri dan kanan serta tombol Escape untuk menutup (`src/components/ui/ModalLook.tsx`).
- Kursor kustom yang berubah mode mengikuti elemen yang didekati pengguna (`src/hooks/useCursor.tsx`, `src/components/ui/CustomCursor.tsx`).
- Audio atmosferik yang disintesis Web Audio API, lengkap dengan drone latar, klik retro, dan frequency sweep, serta tombol mute di navigasi (`src/hooks/useSoundEffects.ts`).
- Pergantian warna latar halaman mengikuti progres scroll, dari emas matahari ke arang kosmik (`src/App.tsx`).
- Filter duotone dan film grain yang dibuat lewat SVG `feColorMatrix` serta `feTurbulence` di `index.html`.
- Efek confetti berwarna merek saat formulir langganan di bab Transmission terkirim (`src/components/chapters/Chapter04Transmission.tsx`).

## Teknologi

![React](https://img.shields.io/badge/React-61DAFB-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6-3178C6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-646CFF-646CFF?style=for-the-badge&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4-06B6D4?style=for-the-badge&logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-0055FF-0055FF?style=for-the-badge&logo=framer)
![Lucide](https://img.shields.io/badge/Lucide-F56565-F56565?style=for-the-badge&logo=lucide)

## Cara Menjalankan

```bash
# 1. Instalasi dependensi
npm install

# 2. Development server
npm run dev
```

Perintah lain yang tersedia:

```bash
npm run build    # type-check dengan tsc lalu build produksi
npm run preview  # pratinjau hasil build
npm run lint     # oxlint
```

## Struktur Proyek

```
retro_fashion/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   └── types/
├── .oxlintrc.json
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Catatan

- Font diambil dari Google Fonts, sehingga halaman memerlukan koneksi internet untuk tampilan utuh.
- Sebagian aset gambar dan video katalog berasal dari CDN pihak ketiga (Unsplash dan 21st.dev), bukan aset lokal.
- `src/components/ascii/AsciiStudioModal.tsx` beserta mesin render ASCII di `src/lib/asciiVignetteBloomEngine.ts` sudah tersedia, tetapi belum dipasang di halaman utama.
- Palet kustom Tailwind (emas, oranye-merah, teal, arang, magenta, krem) didefinisikan di `tailwind.config.js`.

## Lisensi

MIT License — lihat [LICENSE](LICENSE)
