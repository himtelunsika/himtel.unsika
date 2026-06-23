// ==========================================
// CALENDAR EVENTS DATA
// ==========================================
// Edit this file to manage all events shown on the Calendar page.
// Each event will appear as a colored dot on the calendar.
// ==========================================
// HOW TO ADD A NEW CALENDAR EVENT:
// 1. Copy an existing event block
// 2. Paste it below
// 3. Change the values
// 4. Make sure the id is unique
// ==========================================

import { CalendarEvent } from '@/lib/types';

export const calendarEvents: CalendarEvent[] = [
  {
    id: '1',
    title: 'Workshop Arduino',
    date: '2026-07-22',
    color: '#22C55E',  // Green
  },
  {
    id: '2',
    title: 'Seminar Nasional',
    date: '2026-07-15',
    color: '#4ADE80',  // Light Green
  },
  {
    id: '3',
    title: 'Lomba Inovasi',
    date: '2026-08-05',
    color: '#6EE7B7',  // Teal
  },
  {
    id: '4',
    title: 'Pengabdian Masyarakat',
    date: '2026-08-20',
    color: '#22C55E',  // Green
  },
  {
    id: '5',
    title: 'Meeting Bulanan',
    date: '2026-07-01',
    color: '#4ADE80',  // Light Green
  },
  {
    id: '6',
    title: 'Pelantikan Anggota Baru',
    date: '2026-07-10',
    color: '#6EE7B7',  // Teal
  },

  // ==========================================
  // ADD NEW CALENDAR EVENT ABOVE THIS LINE
  // ==========================================
  // To add a new calendar event, copy the template below:
  //
  // {
  //   id: '7',
  //   title: 'Your Event Name',
  //   date: '2026-MM-DD',  // Use format: YYYY-MM-DD
  //   color: '#22C55E',     // Pick a color from the options below
  // },
  // ==========================================
];

// ==========================================
// AVAILABLE COLORS
// ==========================================
// Use these hex color codes for consistency:
// - #22C55E  Green (primary color)
// - #4ADE80  Light Green (secondary color)
// - #6EE7B7  Teal (accent color)
// - #F59E0B  Orange (for important events)
// - #EF4444  Red (for urgent events)
// - #3B82F6  Blue (for meetings)
// ==========================================

// ==========================================
// CALENDAR VIEW SETTINGS
// ==========================================
// The calendar shows events in two views:
// 1. Month view (default) - Shows all events in a month grid
// 2. Week view - Shows events in a weekly schedule
// Users can switch between views using the buttons on the calendar.
// ==========================================
