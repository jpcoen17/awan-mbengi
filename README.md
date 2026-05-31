# Awan Mbengi Jogja — Website Resmi

**Coffee & Tea with Soul Since 2007**

## 🚀 Cara Menjalankan

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## 📋 Halaman

| Halaman | URL |
|---------|-----|
| Home | `/` |
| Menu | `/menu` |
| Gallery | `/gallery` |
| Tentang Kami | `/about` |
| Reservasi | `/reservasi` |
| Kontak | `/contact` |

## 📱 Fitur Reservasi (WhatsApp)

Form reservasi di halaman `/reservasi` akan mengirim semua data (nama, nomor WA, tanggal, waktu, jumlah tamu, area, catatan) langsung ke WhatsApp Awan Mbengi dalam format pesan yang terstruktur.

**Ganti nomor WhatsApp** di file-file berikut jika perlu:
- `components/ui/WhatsAppButton.tsx`
- `app/reservasi/page.tsx`
- `app/contact/page.tsx`
- `components/sections/LocationSection.tsx`
- `components/layout/Footer.tsx`

## 🛠 Tech Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Lenis Smooth Scroll
- Lucide React

## 📍 Info Bisnis

- **Lokasi**: Jl. Kaliurang KM 9, Gondangan, Sardonoharjo, Ngaglik, Sleman, DIY 55581
- **Jam Buka**: 07.05 – 01.00 WIB (setiap hari)
- **Instagram**: @awanmbengijogja
- **Rating**: 4.5 ⭐ (1.455 ulasan Google)
