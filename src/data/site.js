// Central place for all content & business info — edit here to rebrand.

export const site = {
  name: 'Kopi Senja',
  tagline: 'Tempatmu Menikmati Senja',
  // WhatsApp number in international format, no "+" or spaces.
  whatsapp: '6281234567890',
  whatsappMessage: 'Halo Kopi Senja! Saya ingin bertanya / reservasi.',
  phoneDisplay: '+62 812-3456-7890',
  email: 'halo@kopisenja.id',
  address: 'Jl. Senja Indah No. 17, Bandung, Jawa Barat 40123',
  mapsEmbed:
    'https://www.google.com/maps?q=Bandung&output=embed',
  mapsLink: 'https://maps.google.com/?q=Bandung',
  hours: [
    { day: 'Senin – Jumat', time: '08.00 – 23.00' },
    { day: 'Sabtu – Minggu', time: '09.00 – 24.00' },
  ],
  social: {
    instagram: 'https://instagram.com/',
    tiktok: 'https://tiktok.com/',
  },
}

export const navLinks = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Menu', href: '#menu' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'Lokasi', href: '#lokasi' },
]

export const menu = [
  {
    name: 'Senja Latte',
    desc: 'Espresso lembut dengan susu segar & sentuhan gula aren.',
    price: '28K',
    tag: 'Signature',
    image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=600&q=80',
  },
  {
    name: 'Es Kopi Susu',
    desc: 'Perpaduan kopi robusta-arabika dengan gula aren khas.',
    price: '22K',
    tag: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&q=80',
  },
  {
    name: 'Caramel Macchiato',
    desc: 'Manis karamel berlapis espresso dan foam susu creamy.',
    price: '32K',
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=600&q=80',
  },
  {
    name: 'V60 Single Origin',
    desc: 'Manual brew biji pilihan, fruity & clean aftertaste.',
    price: '30K',
    tag: 'Specialty',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
  },
  {
    name: 'Matcha Latte',
    desc: 'Matcha premium Jepang dengan susu lembut.',
    price: '30K',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600&q=80',
  },
  {
    name: 'Butter Croissant',
    desc: 'Croissant renyah berlapis mentega, dipanggang setiap pagi.',
    price: '25K',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80',
  },
]

export const gallery = [
  { src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80', alt: 'Suasana ruang duduk yang hangat' },
  { src: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800&q=80', alt: 'Barista meracik kopi' },
  { src: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80', alt: 'Secangkir kopi di meja kayu' },
  { src: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&q=80', alt: 'Interior cafe dengan tanaman' },
  { src: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800&q=80', alt: 'Pojok baca yang nyaman' },
  { src: 'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=800&q=80', alt: 'Latte art di atas meja' },
]

export const testimonials = [
  {
    name: 'Rani Pratiwi',
    role: 'Content Creator',
    quote:
      'Tempatnya cozy banget buat kerja seharian. Kopinya konsisten enak dan stafnya ramah. Jadi langganan!',
    avatar: 'https://i.pravatar.cc/120?img=47',
  },
  {
    name: 'Dimas Aryo',
    role: 'Mahasiswa',
    quote:
      'Es kopi susu gula arennya juara. Suasananya pas buat nugas bareng temen, wifinya kencang.',
    avatar: 'https://i.pravatar.cc/120?img=12',
  },
  {
    name: 'Sinta Maharani',
    role: 'Pegawai Swasta',
    quote:
      'Interiornya estetik dan adem. Cocok buat me time sambil baca buku sore-sore. Recommended!',
    avatar: 'https://i.pravatar.cc/120?img=32',
  },
]
