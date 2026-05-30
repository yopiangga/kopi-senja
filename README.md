# Kopi Senja — Website Company Profile Coffeeshop

Website company profile yang modern, clean, dan responsive untuk coffeeshop, dibangun dengan **React + Vite + Tailwind CSS**. Tema cozy & warm sesuai brief.

![Kopi Senja](https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=1000&q=80)

## ✨ Fitur

- ✅ **Responsive** penuh (mobile, tablet, desktop)
- ✅ Landing page modern & clean dengan tema *cozy / warm coffeeshop*
- ✅ Section lengkap: **Hero, Tentang, Menu Unggulan, Galeri, Testimoni, Lokasi & Kontak, Footer**
- ✅ **Tombol WhatsApp** mengambang + CTA di beberapa section
- ✅ **Animasi ringan** (scroll-reveal via IntersectionObserver, hover, float) — hemat performa, tanpa library berat, menghormati `prefers-reduced-motion`
- ✅ **SEO basic**: meta description, Open Graph, Twitter Card, JSON-LD (LocalBusiness), `robots.txt`, `sitemap.xml`, semantic HTML
- ✅ Siap **deploy** (Vercel / Netlify / static host)

## 🚀 Menjalankan secara lokal

```bash
npm install     # install dependencies
npm run dev     # jalankan dev server (http://localhost:5173)
npm run build   # build untuk produksi → folder dist/
npm run preview # preview hasil build
```

Butuh Node.js 18+.

## 🎨 Kustomisasi

Hampir semua konten ada di satu tempat: **`src/data/site.js`**

- `site.whatsapp` — nomor WhatsApp (format internasional, mis. `6281234567890`)
- `site.address`, `site.email`, `site.phoneDisplay`, `site.hours`
- `site.mapsEmbed` & `site.mapsLink` — ganti dengan link Google Maps lokasi asli
- `menu`, `gallery`, `testimonials` — daftar item

Warna & font tema diatur di **`tailwind.config.js`** (palet `coffee`, `cream`, `espresso`).
Meta SEO ada di **`index.html`**.

> Gambar saat ini memakai URL Unsplash sebagai placeholder. Ganti dengan foto asli coffeeshop (taruh di `public/` lalu rujuk `/namafile.jpg`).

## ☁️ Deploy

**Vercel / Netlify** — hubungkan repo, framework terdeteksi otomatis:
- Build command: `npm run build`
- Output directory: `dist`

File `vercel.json` & `public/_redirects` sudah disiapkan untuk SPA routing.

Deploy manual (mis. ke static hosting / GitHub Pages): jalankan `npm run build`, lalu unggah isi folder `dist/`.

## 🗂 Struktur

```
src/
├─ components/      # Navbar, Hero, About, Menu, Gallery, Testimonials, Contact, Footer, WhatsAppButton, Icons
├─ data/site.js     # semua konten & info bisnis
├─ hooks/           # useScrollReveal (animasi scroll)
├─ App.jsx
├─ main.jsx
└─ index.css        # Tailwind + style komponen
```

## 📝 Tech Stack

React 18 · Vite 6 · Tailwind CSS 3 · Inline SVG icons (tanpa dependency tambahan)
