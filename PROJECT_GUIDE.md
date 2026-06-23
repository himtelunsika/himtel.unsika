# HIMTEL Website - Project Guide

**Panduan untuk Committee Baru**

Dokumen ini dibuat untuk membantu anggota committee baru dalam mengelola website Himpunan Mahasiswa Teknik Elektro (HIMTEL) tanpa perlu memahami kode program.

---

## 📁 Struktur Folder

```
src/
├── data/                    ← FOLDER YANG BISA DIEDIT
│   ├── events.ts           ← Edit acara
│   ├── calendar.ts         ← Edit jadwal kalender
│   ├── divisions.ts        ← Edit informasi divisi
│   ├── timeline.ts         ← Edit program kerja
│   ├── statistics.ts       ← Edit statistik
│   └── organization.ts     ← Edit info organisasi & kontak
│
├── app/components/         ← FOLDER UNTUK PROGRAMMER
│   └── components/
│       ├── HeroSection.tsx
│       ├── EventsSection.tsx
│       ├── EventCalendar.tsx
│       ├── DivisionsSection.tsx
│       ├── TimelineSection.tsx
│       ├── StatisticsSection.tsx
│       ├── Navigation.tsx
│       └── Footer.tsx
│
└── lib/
    └── types.ts            ← Jangan edit (untuk programmer)
```

```
public/
└── images/                 ← FOLDER UNTUK GAMBAR
    ├── divisions/          ← Foto divisi
    ├── members/           ← Foto anggota
    └── events/            ← Poster acara
```

---

## 🎯 File yang Boleh Diedit (Non-Programmer)

### 1. **events.ts** - Mengelola Acara
   Lokasi: `src/data/events.ts`

   **Cara menambahkan acara baru:**
   ```typescript
   // Cari bagian ini di file:
   {
     id: '5',
     title: 'Judul Acara Baru',
     date: '2026-12-25',
     time: '09:00 - 17:00',
     location: 'Lokasi Acara',
     description: 'Deskripsi singkat acara.',
     category: 'seminar',  // atau: workshop, competition, community
   },
   ```

   **Tips:**
   - `id` harus unik (gunakan angka: 5, 6, 7, dst)
   - `date` format: YYYY-MM-DD (Tahun-Bulan-Tanggal)
   - `category` pilihan: seminar, workshop, competition, community

---

### 2. **calendar.ts** - Mengelola Jadwal Kalender
   Lokasi: `src/data/calendar.ts`

   **Cara menambahkan event kalender:**
   ```typescript
   {
     id: '7',
     title: 'Nama Event',
     date: '2026-12-25',
     color: '#22C55E',  // Warna untuk kalender
   },
   ```

   **Pilihan warna:**
   - `#22C55E` - Hijau utama
   - `#4ADE80` - Hijau muda
   - `#6EE7B7` - Teal
   - `#3B82F6` - Biru (untuk meeting)
   - `#F59E0B` - Orange (untuk event penting)
   - `#EF4444` - Merah (urgent)

---

### 3. **divisions.ts** - Mengelola Divisi
   Lokasi: `src/data/divisions.ts`

   **Cara mengedit divisi:**
   ```typescript
   {
     id: '5',
     name: 'Nama Divisi Baru',
     acronym: 'SINGKATAN',
     icon: 'users',  // Lihat daftar icon di bawah
     description: 'Apa yang dilakukan divisi ini.',
     color: '#22C55E',
     headOfDivision: 'Nama Kepala Divisi',
     memberCount: 10,
     workPrograms: [
       {
         name: 'Nama Program',
         description: 'Deskripsi program',
         status: 'ongoing',  // completed, ongoing, upcoming
       },
     ],
   },
   ```

   **Daftar Icon:**
   - `crown` - Untuk leadership (Ketua)
   - `shield` - Untuk wakil leadership
   - `fileText` - Untuk sekretaris
   - `wallet` - Untuk bendahara
   - `users` - Untuk divisi dengan banyak anggota
   - `graduationCap` - Untuk divisi pendidikan
   - `megaphone` - Untuk humas
   - `flaskConical` - Untuk riset/teknologi
   - `briefcase` - Untuk kewirausahaan

---

### 4. **timeline.ts** - Mengelola Program Kerja
   Lokasi: `src/data/timeline.ts`

   **Cara menambahkan program kerja:**
   ```typescript
   {
     id: '6',
     title: 'Nama Program Kerja',
     description: 'Deskripsi program.',
     date: 'Desember 2026',
     status: 'upcoming',  // completed, ongoing, upcoming
   },
   ```

---

### 5. **statistics.ts** - Mengelola Statistik
   Lokasi: `src/data/statistics.ts`

   **Cara mengedit statistik:**
   ```typescript
   {
     id: '5',
     value: 100,
     label: 'Nama Statistik',
     suffix: '+',
     icon: 'trophy',
   },
   ```

   **Pilihan Icon:**
   - `users` - Untuk jumlah anggota
   - `calendar` - Untuk jumlah acara
   - `trophy` - Untuk pencapaian
   - `handshake` - Untuk kemitraan

---

### 6. **organization.ts** - Mengelola Info Organisasi
   Lokasi: `src/data/organization.ts`

   **Mengedit informasi kontak:**
   ```typescript
   contact: {
     address: 'Alamat lengkap\nGedung & Lantai',
     email: 'email@domain.com',
     phone: '+62 812 3456 7890',
   },
   ```

   **Mengedit social media:**
   ```typescript
   socialLinks: [
     { icon: 'Globe2', href: 'https://website.com', label: 'Website' },
     { icon: 'MessageCircle', href: 'https://t.me/channel', label: 'Telegram' },
     { icon: 'Mail', href: 'mailto:email@domain.com', label: 'Email' },
     { icon: 'Video', href: 'https://youtube.com/channel', label: 'YouTube' },
   ],
   ```

---

## 🖼️ Cara Menambahkan Gambar

### Langkah 1: Simpan Gambar
   - Foto anggota: `public/images/members/nama.jpg`
   - Foto divisi: `public/images/divisions/nama.jpg`
   - Poster acara: `public/images/events/nama.jpg`

### Langkah 2: Update Data File
   ```typescript
   // Di divisions.ts, uncomment dan edit:
   headPhoto: '/images/members/john-doe.jpg',
   image: '/images/divisions/kaderisasi.jpg',

   // Di events.ts, uncomment dan edit:
   image: '/images/events/seminar-2026.jpg',
   ```

### Rekomendasi Ukuran Gambar:
   - Foto anggota: 400x400 pixel (persegi)
   - Foto divisi: 800x600 pixel (landscape)
   - Poster acara: 1200x630 pixel (landscape)

---

## ⚠️ File yang JANGAN Diedit

### Jangan Edit:
- `src/lib/types.ts` - Definisi tipe data
- `src/app/components/*.tsx` - Komponen UI
- `src/app/page.tsx` - Halaman utama
- `src/app/layout.tsx` - Layout website
- `src/app/globals.css` - Styling global
- `postcss.config.mjs` - Konfigurasi CSS
- `next.config.mjs` - Konfigurasi Next.js
- `tsconfig.json` - Konfigurasi TypeScript
- `package.json` - Daftar dependency

### Kapan Harus Hubungi Programmer:
- Jika ingin mengubah warna/tema website
- Jika ingin menambah fitur baru
- Jika ada error yang tidak bisa diselesaikan
- Jika ingin mengubah layout/struktur halaman

---

## 🚀 Cara Menjalankan Website

### Development (untuk development):
```bash
npm run dev
```
Buka http://localhost:3000

### Build untuk Production:
```bash
npm run build
```

### Jalankan Production Build:
```bash
npm run start
```

---

## 📝 Checklist Perubahan

Sebelum committing perubahan:
- [ ] Sudah测试 perubahan di local?
- [ ] Gambar sudah di-compress?
- [ ] Tidak ada informasi yang salah?
- [ ] Format tanggal sudah benar (YYYY-MM-DD)?

---

## 🆘 Troubleshooting

### Gambar tidak muncul?
1. Pastikan path gambar benar
2. Pastikan file ada di folder `public/images/`
3. Path harus dimulai dengan `/images/...`

### Website tidak bisa build?
1. Cek apakah ada syntax error di file .ts
2. Pastikan koma dan kurung kurawal lengkap
3. Jalankan `npm install` jika perlu

### Error lainnya?
Hubungi committee yang bertanggung jawab atas website.

---

## 📞 Kontak

Untuk pertanyaan tentang website:
- Email: hme@universitas.ac.id
- Telegram: [link grup]

---

*Terakhir diupdate: Juni 2026*
