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
Nambah project cukup tambah satu objek ke array `projects`. Set `current: true` supaya tampil besar di
"What I'm building now", pilih `icon` (`database`, `heart`, `drop`, `chip`, `ticket`, `shirt`, `flame`),
dan isi `repo: null` kalau repository-nya private.

## Struktur

```
app/          layout.js (font, metadata), page.js, globals.css
components/   satu komponen per section + Crest (ilustrasi pelat di hero)
              + CockpitGate (intro pintu kokpit, sekali per tab; buka tab baru untuk melihatnya lagi)
data/         portfolio.js — sumber konten
public/       CV (PDF)
```

## Deploy

- **Vercel / Netlify**: import repo, langsung jalan.
- **GitHub Pages** (di subpath `/Portofolio`): build dengan `NEXT_PUBLIC_BASE_PATH=/Portofolio npm run build`, lalu publish folder `out/`.
