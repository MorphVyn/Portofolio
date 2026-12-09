# Portfolio — Ricky Satria Atmaja

Dibangun dengan **Next.js (App Router, JavaScript)** dan di-export jadi HTML statis.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # hasil statis di folder out/
```

## Edit konten

Semua isi (profil, project, pengalaman, skill, kontak) ada di [`data/portfolio.js`](data/portfolio.js).
Nambah project cukup tambah satu objek ke array `projects` — pilih `theme` (`data`, `donate`, `eco`, `iot`, `ticket`)
dan `icon` (`database`, `heart`, `drop`, `chip`, `ticket`).

## Struktur

```
app/          layout.js (font, metadata), page.js, globals.css
components/   satu komponen per section + Preloader, StarsBackground, Reveal (animasi scroll & decode)
data/         portfolio.js — sumber konten
public/       CV (PDF)
```

## Deploy

- **Vercel / Netlify**: import repo, langsung jalan.
- **GitHub Pages** (di subpath `/Portofolio`): build dengan `NEXT_PUBLIC_BASE_PATH=/Portofolio npm run build`, lalu publish folder `out/`.
