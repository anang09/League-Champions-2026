# Trending Global — Liga Champions UEFA 2026 (Live Auto-Update & Berita)

Portal berita dan pusat statistik langsung **Liga Champions UEFA 2026** (`trending-global.space`) dengan pembaruan otomatis menggunakan **Football-Data.org API v4** (`CL`), integrasi **Google AdSense** (`ca-pub-1195464297538058`), serta halaman **About Us**, **Contact Us** (`trending-global@mail.com`), dan **Privacy Policy** resmi.

## Fitur Utama
- **Pembaruan Otomatis (Auto-Update 90 Detik)**: Mengambil klasemen resmi 36 klub *League Phase*, jadwal & hasil pertandingan (otomatis dikonversi ke **WIB**), serta daftar **Top Skor** dari `api.football-data.org/v4/competitions/CL` menggunakan token API `51b0ceb4d9bd4dbe934a80b436a8b1ef`.
- **Bebas Masalah CORS di Vercel**: Dilengkapi endpoint *Serverless Proxy* ringan `api/ucl.js` (gratis pada paket **Vercel Hobby**) dengan *Edge Caching* 90 detik agar aman dari batas *rate-limit* 10 req/menit.
- **Google AdSense Siap Tayang**: Skrip AdSense pada `<head>` `index.html`, berkas `public/ads.txt`, serta slot iklan responsif.
- **Informasi Redaksi & Privasi Lengkap**: Bagian **About Us**, **Contact Us** (`trending-global@mail.com`), dan jendela baca penuh **Privacy Policy** sesuai dokumen TermsFeed.

## Struktur Folder Wajib Saat Upload ke GitHub

Pastikan folder `api/`, `public/`, dan `src/` terunggah utuh ke repositori GitHub:

```text
├── api/
│   └── ucl.js
├── public/
│   └── ads.txt
├── src/
│   ├── components/
│   │   ├── AdSenseUnit.tsx
│   │   ├── ArticleModal.tsx
│   │   ├── BottomLegalAndContact.tsx
│   │   ├── NewsHeader.tsx
│   │   ├── NewsSidebar.tsx
│   │   ├── ReaderEngagement.tsx
│   │   └── UclLiveHub.tsx
│   ├── data/
│   │   ├── uclEditorialData.ts
│   │   └── uclLiveSeed.json
│   ├── services/
│   │   └── uclApiService.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .nvmrc
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Deploy di Vercel (Gratis / Hobby Plan)
1. Unggah seluruh berkas dan folder di atas ke repositori GitHub.
2. Import repositori ke **Vercel** -> klik **Deploy** (pengaturan `vite` dan rute `/api/ucl` otomatis terbaca dari `vercel.json`).
3. Opsional: Anda juga dapat menambahkan *Environment Variable* `FOOTBALL_DATA_API_KEY` di pengaturan Vercel jika kelak mengganti token API.
