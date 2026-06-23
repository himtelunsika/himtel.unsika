// ==========================================
// STATISTICS DATA
// ==========================================
// Edit this file to update the statistics displayed on the website.
// These numbers appear in the "Pencapaian Kami" (Achievements) section.
// ==========================================
// HOW TO UPDATE STATISTICS:
// 1. Find the statistic you want to update
// 2. Change the value and/or label
// 3. The number will animate automatically
// ==========================================

import { Statistic } from '@/lib/types';

export const statistics: Statistic[] = [
  {
    id: '1',
    value: 150,
    label: 'Active Members',
    suffix: '+',
    icon: 'users',  // Icon: Users (group of people)
  },
  {
    id: '2',
    value: 25,
    label: 'Total Events',
    suffix: '+',
    icon: 'calendar',  // Icon: Calendar (events)
  },
  {
    id: '3',
    value: 12,
    label: 'Achievements',
    suffix: '',
    icon: 'trophy',  // Icon: Trophy (achievements)
  },
  {
    id: '4',
    value: 8,
    label: 'Partnerships',
    suffix: '',
    icon: 'handshake',  // Icon: Handshake (partnerships)
  },

  // ==========================================
  // ADD NEW STATISTIC ABOVE THIS LINE
  // ==========================================
  // To add a new statistic, copy the template below:
  //
  // {
  //   id: '5',
  //   value: 100,
  //   label: 'Your Statistic Label',
  //   suffix: '+',       // Optional: '+', '%', etc.
  //   icon: 'trophy',    // See available icons below
  // },
  // ==========================================
];

// ==========================================
// AVAILABLE ICONS
// ==========================================
// Choose the icon that best represents your statistic:
// - users      : For member counts
// - calendar   : For event counts
// - trophy     : For achievements/awards
// - handshake  : For partnerships/collaborations
// ==========================================

// ==========================================
// ICON COLORS
// ==========================================
// Each icon is displayed with a matching color:
// - users      : Green (#22C55E)
// - calendar   : Light Green (#4ADE80)
// - trophy     : Teal (#6EE7B7)
// - handshake  : Green (#22C55E)
// ==========================================

// ==========================================
// ABOUT SECTION TEXT
// ==========================================
// The statistics section also has an "about" text.
// To change this text, edit:
// src/data/organization.ts
// Look for the 'established' field
// ==========================================
