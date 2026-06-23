// ==========================================
// TIMELINE / PROGRAM KERJA DATA
// ==========================================
// Edit this file to update the organization's program timeline.
// This timeline shows past, current, and upcoming activities.
// ==========================================
// HOW TO UPDATE THE TIMELINE:
// 1. Find the item you want to update
// 2. Change the values
// 3. Update the status: 'completed', 'ongoing', or 'upcoming'
// ==========================================

import { TimelineItem } from '@/lib/types';

export const timelineItems: TimelineItem[] = [
  {
    id: '1',
    title: 'LKMM (Latihan Keterampilan Manajemen Mahasiswa)',
    description: 'Program pelatihan dasar organisasi untuk calon anggota HME',
    date: 'Januari 2026',
    status: 'completed',
  },
  {
    id: '2',
    title: 'Seminar Nasional Elektro',
    description: 'Seminar dengan pemateri profesional dari industri dan akademisi',
    date: 'Maret 2026',
    status: 'completed',
  },
  {
    id: '3',
    title: 'Workshop Arduino & IoT',
    description: 'Pelatihan teknis tentang mikrokontroler dan Internet of Things',
    date: 'Mei 2026',
    status: 'ongoing',
  },
  {
    id: '4',
    title: 'Lomba Inovasi Elektro',
    description: 'Kompetisi proyek inovasi teknologi elektro',
    date: 'Agustus 2026',
    status: 'upcoming',
  },
  {
    id: '5',
    title: 'Pengabdian Masyarakat',
    description: 'Kontribusi nyata kepada masyarakat sekitar kampus',
    date: 'Oktober 2026',
    status: 'upcoming',
  },

  // ==========================================
  // ADD NEW TIMELINE ITEM ABOVE THIS LINE
  // ==========================================
  // To add a new timeline item, copy the template below:
  //
  // {
  //   id: '6',
  //   title: 'Nama Program Kerja',
  //   description: 'Deskripsi singkat program kerja ini.',
  //   date: 'Bulan Tahun',
  //   status: 'upcoming',  // Options:
  //                        // 'completed'  = Sudah selesai
  //                        // 'ongoing'    = Sedang berjalan
  //                        // 'upcoming'   = Akan datang
  // },
  // ==========================================
];

// ==========================================
// STATUS MEANINGS
// ==========================================
// completed (Selesai)
//   - Program kerja yang sudah berhasil dilaksanakan
//   - Akan ditampilkan dengan tanda centang hijau
//
// ongoing (Berlangsung)
//   - Program kerja yang sedang dilaksanakan
//   - Akan ditampilkan dengan tanda jam
//
// upcoming (Akan Datang)
//   - Program kerja yang belum waktunya dilaksanakan
//   - Akan ditampilkan dengan tanda lingkaran
// ==========================================

// ==========================================
// TIMELINE DISPLAY SETTINGS
// ==========================================
// The timeline shows items in order (oldest first).
// Status colors:
// - Completed: Green (#22C55E)
// - Ongoing: Light Green (#4ADE80)
// - Upcoming: Gray (#94A3B8)
// ==========================================
