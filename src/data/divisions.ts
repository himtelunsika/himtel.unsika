// ==========================================
// DIVISIONS DATA
// ==========================================
// Edit this file to update division information, members, and photos.
// Each division represents a team within the organization.
// ==========================================
// HOW TO UPDATE A DIVISION:
// 1. Find the division you want to update
// 2. Change the values (name, description, head, etc.)
// 3. Add member photos by saving images in public/images/members/
// ==========================================

import { Division } from '@/lib/types';

export const divisions: Division[] = [
  {
    id: '1',
    name: 'Ketua Umum',
    acronym: 'KETUA',
    icon: 'crown',  // Icon from Lucide Icons
    description: 'Memimpin dan mengkoordinasikan seluruh kegiatan organisasi',
    color: '#22C55E',

    // Division leadership
    headOfDivision: 'Nama Ketua Umum',
    memberCount: 1,

    // Work programs for this division
    workPrograms: [
      {
        name: 'Pengawasan Umum',
        description: 'Mengawasi jalannya seluruh program kerja',
        status: 'ongoing',
      },
    ],

    // Photo paths (uncomment when you have images)
    // headPhoto: '/images/members/nama-ketua.jpg',
    // image: '/images/divisions/ketua.jpg',
  },
  {
    id: '2',
    name: 'Wakil Ketua',
    acronym: 'WAKIL',
    icon: 'shield',
    description: 'Menggantikan ketua dan membantu koordinasi organisasi',
    color: '#4ADE80',

    headOfDivision: 'Nama Wakil Ketua',
    memberCount: 1,

    workPrograms: [
      {
        name: 'Koordinasi Divisi',
        description: 'Membantu mengkoordinasikan kerja sama antar divisi',
        status: 'ongoing',
      },
    ],

    // headPhoto: '/images/members/nama-wakil.jpg',
    // image: '/images/divisions/wakil-ketua.jpg',
  },
  {
    id: '3',
    name: 'Sekretaris',
    acronym: 'SEKRETARIS',
    icon: 'fileText',
    description: 'Mengelola dokumentasi dan administrasi organisasi',
    color: '#6EE7B7',

    headOfDivision: 'Nama Sekretaris',
    memberCount: 3,

    workPrograms: [
      {
        name: 'Dokumentasi Kegiatan',
        description: 'Merekam dan menyimpan dokumentasi semua kegiatan',
        status: 'ongoing',
      },
      {
        name: 'Surat Menyurat',
        description: 'Mengelola surat masuk dan surat keluar',
        status: 'ongoing',
      },
    ],

    // headPhoto: '/images/members/nama-sekretaris.jpg',
    // image: '/images/divisions/sekretaris.jpg',
  },
  {
    id: '4',
    name: 'Bendahara',
    acronym: 'BENDAHARA',
    icon: 'wallet',
    description: 'Mengelola keuangan dan laporan kas organisasi',
    color: '#86EFAC',

    headOfDivision: 'Nama Bendahara',
    memberCount: 2,

    workPrograms: [
      {
        name: 'Laporan Kas',
        description: 'Menyusun laporan keuangan bulanan',
        status: 'ongoing',
      },
    ],

    // headPhoto: '/images/members/nama-bendahara.jpg',
    // image: '/images/divisions/bendahara.jpg',
  },
  {
    id: '5',
    name: 'Divisi Kaderisasi',
    acronym: 'KADERISASI',
    icon: 'users',
    description: 'Mengelola perekrutan dan pengembangan anggota baru',
    color: '#22C55E',

    headOfDivision: 'Nama Kepala Divisi Kaderisasi',
    memberCount: 8,

    workPrograms: [
      {
        name: 'LKMM 2026',
        description: 'Latihan Keterampilan Manajemen Mahasiswa',
        status: 'completed',
      },
      {
        name: 'Orientasi Anggota Baru',
        description: 'Program orientasi untuk anggota baru',
        status: 'upcoming',
        targetDate: 'September 2026',
      },
    ],

    // headPhoto: '/images/members/nama-kaderisasi.jpg',
    // image: '/images/divisions/kaderisasi.jpg',
  },
  {
    id: '6',
    name: 'Divisi PSDM',
    acronym: 'PSDM',
    icon: 'graduationCap',
    description: 'Pengembangan SDM dan pelatihan keterampilan anggota',
    color: '#4ADE80',

    headOfDivision: 'Nama Kepala Divisi PSDM',
    memberCount: 10,

    workPrograms: [
      {
        name: 'Workshop Arduino',
        description: 'Pelatihan mikrokontroler dan IoT',
        status: 'ongoing',
      },
      {
        name: 'Seminar Teknologi',
        description: 'Menghadirkan pemateri dari industri',
        status: 'upcoming',
        targetDate: 'Oktober 2026',
      },
    ],

    // headPhoto: '/images/members/nama-psdm.jpg',
    // image: '/images/divisions/psdm.jpg',
  },
  {
    id: '7',
    name: 'Divisi humas',
    acronym: 'HUMAS',
    icon: 'megaphone',
    description: 'Hubungan masyarakat dan komunikasi internal-eksternal',
    color: '#6EE7B7',

    headOfDivision: 'Nama Kepala Divisi HUMAS',
    memberCount: 6,

    workPrograms: [
      {
        name: 'Sosial Media Management',
        description: 'Mengelola akun media sosial organisasi',
        status: 'ongoing',
      },
      {
        name: 'Kerja Sama External',
        description: 'Membangun kerja sama dengan pihak luar',
        status: 'ongoing',
      },
    ],

    // headPhoto: '/images/members/nama-humas.jpg',
    // image: '/images/divisions/humas.jpg',
  },
  {
    id: '8',
    name: 'Divisi Riset dan Teknologi',
    acronym: 'RISET & TEK',
    icon: 'flaskConical',
    description: 'Penelitian dan pengembangan teknologi elektro',
    color: '#86EFAC',

    headOfDivision: 'Nama Kepala Divisi Riset',
    memberCount: 8,

    workPrograms: [
      {
        name: 'Lomba Inovasi Elektro',
        description: 'Mengadakan kompetisi inovasi teknologi',
        status: 'upcoming',
        targetDate: 'Agustus 2026',
      },
      {
        name: 'Research Group',
        description: 'Kelompok riset untuk topik tertentu',
        status: 'ongoing',
      },
    ],

    // headPhoto: '/images/members/nama-riset.jpg',
    // image: '/images/divisions/riset.jpg',
  },
  {
    id: '9',
    name: 'Divisi Kewirausahaan',
    acronym: 'KWU',
    icon: 'briefcase',
    description: 'Pengembangan jiwa kewirausahaan anggota',
    color: '#22C55E',

    headOfDivision: 'Nama Kepala Divisi KWU',
    memberCount: 7,

    workPrograms: [
      {
        name: 'Pelatihan Bisnis',
        description: 'Workshop kewirausahaan untuk anggota',
        status: 'upcoming',
        targetDate: 'November 2026',
      },
    ],

    // headPhoto: '/images/members/nama-kwu.jpg',
    // image: '/images/divisions/kwu.jpg',
  },

  // ==========================================
  // ADD NEW DIVISION ABOVE THIS LINE
  // ==========================================
  // To add a new division, copy the template below:
  //
  // {
  //   id: '10',
  //   name: 'Divisi Baru',
  //   acronym: 'BARU',
  //   icon: 'users',  // See available icons below
  //   description: 'Deskripsi divisi baru',
  //   color: '#22C55E',
  //   headOfDivision: 'Nama Kepala Divisi',
  //   memberCount: 5,
  //   workPrograms: [
  //     {
  //       name: 'Program Kerja 1',
  //       description: 'Deskripsi program',
  //       status: 'upcoming',
  //     },
  //   ],
  //   // headPhoto: '/images/members/nama.jpg',
  //   // image: '/images/divisions/baru.jpg',
  // },
  // ==========================================
];

// ==========================================
// AVAILABLE ICONS
// ==========================================
// Use these icon names in the 'icon' field:
// - crown        (King/Royal - for leadership)
// - shield       (Protection - for vice leadership)
// - fileText     (Documents - for secretariat)
// - wallet       (Money - for treasury)
// - users        (People - for member divisions)
// - graduationCap (Education - for education divisions)
// - megaphone    (Announcement - for public relations)
// - flaskConical (Science - for research/tech)
// - briefcase    (Business - for entrepreneurship)
// ==========================================

// ==========================================
// AVAILABLE COLORS
// ==========================================
// Use these hex color codes for the 'color' field:
// - #22C55E  Green (primary)
// - #4ADE80  Light Green
// - #6EE7B7  Teal
// - #86EFAC  Light Teal
// ==========================================

// ==========================================
// HOW TO ADD PHOTOS
// ==========================================
// 1. Save member photos in: public/images/members/
//    Example: public/images/members/john-doe.jpg
//
// 2. Save division photos in: public/images/divisions/
//    Example: public/images/divisions/kaderisasi.jpg
//
// 3. Uncomment the headPhoto or image field
//    and update the path
//
// 4. Recommended photo sizes:
//    - Member photos: 400x400 pixels (square)
//    - Division photos: 800x600 pixels (landscape)
// ==========================================
