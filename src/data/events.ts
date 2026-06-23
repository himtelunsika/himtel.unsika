// ==========================================
// EVENTS DATA
// ==========================================
// Edit this file to add, modify, or remove events.
// Changes will automatically appear on the Events section of the website.
// ==========================================
// HOW TO ADD A NEW EVENT:
// 1. Copy an existing event block
// 2. Paste it below
// 3. Change the values
// 4. Make sure the id is unique (use a number like "5", "6", etc.)
// ==========================================

import { Event } from '@/lib/types';

export const events: Event[] = [
  {
    id: '1',
    title: 'Seminar Nasional Elektro 2026',
    date: '2026-07-15',
    time: '09:00 - 16:00',
    location: 'Aula Utama Universitas',
    description: 'Seminar nasional dengan topik terbaru dalam teknologi elektro dan energi terbarukan.',
    category: 'seminar',
    // To add an event poster image:
    // 1. Save your image in: public/images/events/
    // 2. Uncomment the line below and change the path
    // image: '/images/events/seminar-nasional.jpg',
  },
  {
    id: '2',
    title: 'Workshop Arduino Advanced',
    date: '2026-07-22',
    time: '13:00 - 17:00',
    location: 'Lab Elektronika',
    description: 'Workshop hands-on untuk mempelajari proyek IoT menggunakan Arduino.',
    category: 'workshop',
    // To add an event poster image:
    // 1. Save your image in: public/images/events/
    // 2. Uncomment the line below and change the path
    // image: '/images/events/arduino-workshop.jpg',
  },
  {
    id: '3',
    title: 'Lomba Inovasi Elektro',
    date: '2026-08-05',
    time: '08:00 - 18:00',
    location: 'Gedung Serbaguna',
    description: 'Kompetisi inovasi teknologi elektro untuk mahasiswa seluruh Indonesia.',
    category: 'competition',
    // To add an event poster image:
    // 1. Save your image in: public/images/events/
    // 2. Uncomment the line below and change the path
    // image: '/images/events/lomba-inovasi.jpg',
  },
  {
    id: '4',
    title: 'Pengabdian Masyarakat',
    date: '2026-08-20',
    time: '07:00 - 14:00',
    location: 'Desa Binaan',
    description: 'Kegiatan sosial memberikan edukasi teknologi kepada masyarakat.',
    category: 'community',
    // To add an event poster image:
    // 1. Save your image in: public/images/events/
    // 2. Uncomment the line below and change the path
    // image: '/images/events/pengabdian.jpg',
  },

  // ==========================================
  // ADD NEW EVENT ABOVE THIS LINE
  // ==========================================
  // To add a new event, copy the template below:
  //
  // {
  //   id: '5',
  //   title: 'Your Event Title Here',
  //   date: '2026-MM-DD',
  //   time: 'HH:MM - HH:MM',
  //   location: 'Event Location',
  //   description: 'Brief description of the event.',
  //   category: 'seminar',  // Options: seminar, workshop, competition, community
  // },
  // ==========================================
];

// ==========================================
// CATEGORY INFORMATION
// ==========================================
// These categories are used to classify events.
// You can add more categories by using any of these four types:
// - seminar: Academic presentations and talks
// - workshop: Hands-on training sessions
// - competition: Contests and challenges
// - community: Social and community service activities
// ==========================================
