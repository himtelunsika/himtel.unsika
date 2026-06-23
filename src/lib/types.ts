// ==========================================
// DATA TYPES FOR HME WEBSITE
// ==========================================
// These types define the structure of all content on the website.
// You don't need to understand this file to edit content.
// ==========================================

// ==========================================
// EVENT TYPES
// ==========================================
// Event categories: seminar, workshop, competition, community
// ==========================================
export interface Event {
  id: string;
  title: string;
  date: string;         // Format: YYYY-MM-DD (e.g., "2026-07-15")
  time: string;         // Format: HH:MM - HH:MM (e.g., "09:00 - 16:00")
  location: string;      // Where the event takes place
  description: string;  // Short description of the event
  category: 'seminar' | 'workshop' | 'competition' | 'community';
  image?: string;       // Optional: Event poster image (e.g., "/images/events/seminar2026.jpg")
}

// ==========================================
// CALENDAR EVENT TYPES
// ==========================================
// These events appear on the calendar page
// ==========================================
export interface CalendarEvent {
  id: string;
  title: string;        // Event name
  date: string;         // Format: YYYY-MM-DD
  color: string;        // Hex color code for calendar display (e.g., "#22C55E")
}

// ==========================================
// DIVISION TYPES
// ==========================================
// Each division has its own team and activities
// ==========================================
export interface DivisionMember {
  name: string;
  role: string;         // e.g., "Koordinator", "Anggota"
  photo?: string;       // Path to photo (e.g., "/images/members/john-doe.jpg")
}

export interface WorkProgram {
  name: string;
  description: string;
  status: 'completed' | 'ongoing' | 'upcoming';
  targetDate?: string;  // Optional target completion date
}

export interface Division {
  id: string;
  name: string;         // Full division name (e.g., "Divisi Kaderisasi")
  acronym: string;      // Short name (e.g., "KADERISASI")
  icon: string;         // Icon name from Lucide Icons library
                        // Available icons: crown, shield, fileText, wallet, users,
                        // graduationCap, megaphone, flaskConical, briefcase
  description: string;  // What this division does
  color: string;        // Theme color in hex (e.g., "#22C55E")

  // NEW: Extended division information
  headOfDivision: string;     // Name of division leader
  memberCount: number;        // Number of active members
  workPrograms: WorkProgram[]; // List of programs this division runs

  // Image paths (place images in public/images/divisions/)
  image?: string;            // Division group photo
  headPhoto?: string;        // Photo of division head
}

// ==========================================
// TIMELINE/PROGRAM TYPES
// ==========================================
// Organization-wide programs and activities
// ==========================================
export interface TimelineItem {
  id: string;
  title: string;
  description: string;
  date: string;         // Display date (e.g., "Januari 2026")
  status: 'completed' | 'ongoing' | 'upcoming';
}

// ==========================================
// STATISTICS TYPES
// ==========================================
// Numbers displayed on the statistics section
// ==========================================
export interface Statistic {
  id: string;
  value: number;        // The number to display
  label: string;       // Description below the number
  suffix?: string;      // Optional suffix like "+" or "%"
  icon: 'users' | 'calendar' | 'trophy' | 'handshake';
}

// ==========================================
// ORGANIZATION INFO TYPES
// ==========================================
// Contact details and organization information
// ==========================================
export interface SocialLink {
  icon: 'Globe2' | 'MessageCircle' | 'Mail' | 'Video';
  href: string;
  label: string;
}

export interface QuickLink {
  label: string;
  href: string;
}

export interface ContactInfo {
  address: string;
  email: string;
  phone: string;
}

export interface OrganizationInfo {
  name: string;         // Full organization name
  shortName: string;   // Abbreviation (e.g., "HME")
  tagline: string;      // Short description
  description: string;  // Full about text
  established: string;  // Year established (e.g., "2015")
  contact: ContactInfo;
  socialLinks: SocialLink[];
  quickLinks: QuickLink[];
}
