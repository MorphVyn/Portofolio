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

**GitHub Pages (otomatis):** workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) membuild dan
mempublish situs setiap ada push ke `main`. Aktifkan sekali di GitHub: **Settings → Pages → Source → GitHub Actions**.
Situs tampil di `https://morphvyn.github.io/Portofolio/`.

Base path (`/Portofolio`) diatur otomatis oleh workflow. Untuk mencoba build seperti di Pages secara lokal
(PowerShell): `$env:NEXT_PUBLIC_BASE_PATH="/Portofolio"; npm run build`, lalu sajikan folder `out/` di bawah `/Portofolio/`.

**Vercel / Netlify:** import repo, langsung jalan tanpa base path.
