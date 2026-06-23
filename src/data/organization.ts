// ==========================================
// ORGANIZATION INFORMATION DATA
// ==========================================
// Edit this file to update organization contact info,
// social media links, and basic information.
// ==========================================
// HOW TO UPDATE CONTACT INFO:
// 1. Find the section you want to update
// 2. Change the values
// 3. Changes will appear in the Footer
// ==========================================

import { OrganizationInfo } from '@/lib/types';

export const organizationInfo: OrganizationInfo = {
  // ==========================================
  // BASIC INFORMATION
  // ==========================================
  name: 'Himpunan Mahasiswa Teknik Elektro',
  shortName: 'HIMTEL',
  tagline: 'Inovasi, Kolaborasi, dan Pengembangan Teknologi',
  description: `Organisasi mahasiswa yang berfokus pada pengembangan teknologi elektro,
inovasi, dan kolaborasi antar anggota untuk menciptakan lulusan yang
berkualitas dan berdaya saing.`,

  // Year the organization was established
  established: '2015',

  // ==========================================
  // CONTACT INFORMATION
  // ==========================================
  contact: {
    address: `Gedung Teknik Elektro, Lantai 2
Universitas
Indonesia`,
    email: 'hme@universitas.ac.id',
    phone: '+62 812 3456 7890',
  },

  // ==========================================
  // SOCIAL MEDIA LINKS
  // ==========================================
  // To add social media, copy the template:
  // { icon: 'IconName', href: 'https://...', label: 'Description' },
  //
  // Available icons:
  // - Globe2     : Website
  // - MessageCircle : Telegram/WhatsApp
  // - Mail        : Email
  // - Video       : YouTube
  socialLinks: [
    {
      icon: 'Globe2',
      href: '#',
      label: 'Website',
    },
    {
      icon: 'MessageCircle',
      href: '#',
      label: 'Telegram',
    },
    {
      icon: 'Mail',
      href: 'mailto:hme@universitas.ac.id',
      label: 'Email',
    },
    {
      icon: 'Video',
      href: '#',
      label: 'YouTube',
    },
  ],

  // ==========================================
  // QUICK LINKS (Navigation)
  // ==========================================
  // Links shown in the footer navigation
  quickLinks: [
    { label: 'Beranda', href: '#' },
    { label: 'Acara', href: '#events' },
    { label: 'Divisi', href: '#divisions' },
    { label: 'Program', href: '#program' },
    { label: 'Tentang', href: '#about' },
  ],

  // ==========================================
  // HOW TO ADD SOCIAL MEDIA
  // ==========================================
  // To add a new social media link:
  // 1. Add a new object to socialLinks array:
  //
  // {
  //   icon: 'IconName',      // Icon from available options
  //   href: 'https://...',   // Your social media URL
  //   label: 'Instagram',    // Display name
  // },
  //
  // 2. Example for Instagram:
  // {
  //   icon: 'Instagram',
  //   href: 'https://instagram.com/hme.official',
  //   label: 'Instagram',
  // },
  //
  // Note: If you need a different icon that's not available,
  // contact the developer to add it.
  // ==========================================
};

// ==========================================
// FOOTER BOTTOM TEXT
// ==========================================
// The footer automatically shows:
// - Copyright year (current year)
// - Organization name
// - "Made with ⚡ by HME Team"
// ==========================================
