export type PageView = 'home' | 'code' | 'systems' | 'team' | 'gallery';

export const NAV_LINKS: { id: PageView; label: string; path: string }[] = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'code', label: 'Code', path: '/code' },
  { id: 'systems', label: 'Systems', path: '/systems' },
  { id: 'team', label: 'Team', path: '/team' },
  { id: 'gallery', label: 'Gallery', path: '/gallery' },
];

export interface GalleryPhoto {
  id: number;
  url: string;
  fallbackUrl?: string;
  alt: string;
}

export interface TamuSystem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  logo: string;
  url: string;
  signupUrl?: string;
  signupLabel?: string;
  techStack: string[];
  highlights: string[];
  featured?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  fallbackAvatar?: string;
}

export const ALVIN_INFO = {
  name: 'Alvin',
  role: 'Software Engineer',
  title: 'C.E.O — Tamu Billing System',
  company: 'Tamu Tech',
  university: 'Kyambogo University',
  gradClass: 'Class of 2026',
  whatsappNumber: '256701792387',
  phoneDisplay: '+256 786 028401',
  tamuBillingUrl: 'https://tamu-wifi.com',
  tamuBillingSignupUrl: 'https://tamu-wifi.com/register',
  tamuPosUrl: 'https://pos.tamu-tech.com',
  tamuPosSignupUrl: 'https://pos.tamu-tech.com/auth/signup',
  snoamsUrl: 'http://stnoamawagalisss.ac.ug/e-services#snoams-app',
};

const MORE_CLASS_2026_FILES = [
  '/images/more/WhatsApp Image 2026-12-10 at 2.48.42 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.48.44 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.48.45 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.48.47 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.48.54 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.48.55 AM (1).jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.48.55 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.50.34 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.50.35 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.50.43 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.50.53 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.50.54 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.50.59 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.51.02 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.51.04 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.51.05 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.51.08 AM (1).jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.51.08 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.51.10 AM (1).jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.51.10 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.51.12 AM (1).jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.51.12 AM (2).jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.51.12 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.51.13 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.51.14 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.51.27 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.51.28 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.51.29 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.51.30 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.51.35 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.51.38 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.51.58 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.51.59 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.52.00 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.52.02 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.52.03 AM (1).jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.52.03 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.52.23 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.52.44 AM.jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.53.30 AM (2).jpeg',
  '/images/more/WhatsApp Image 2026-12-10 at 2.53.31 AM (1).jpeg',
];

const EXTRA_PICS_FILES = [
  '/pics/farid.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.26 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.27 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.27 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.29 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.30 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.30 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.31 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.31 AM (2).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.31 AM (3).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.31 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.32 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.32 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.46 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.47 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.47 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.55 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.56 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.56 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.57 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.57 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.58 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.58 AM (2).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.58 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.59 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.42.59 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.00 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.00 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.01 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.01 AM (2).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.01 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.02 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.03 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.03 AM (2).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.03 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.04 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.04 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.05 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.05 AM (2).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.05 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.06 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.06 AM (2).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.06 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.07 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.07 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.08 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.08 AM (2).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.08 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.09 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.10 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.10 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.11 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.11 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.12 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.13 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.14 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.14 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.16 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.18 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.19 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.22 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.23 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.27 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.29 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.31 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.33 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.34 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.34 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.35 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.36 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.37 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.37 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.38 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.38 AM (2).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.39 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.41 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.41 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.42 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.43 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.43.43 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.28 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.28 AM (3).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.28 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.29 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.29 AM (2).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.29 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.30 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.30 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.31 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.32 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.32 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.33 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.33 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.34 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.34 AM (2).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.34 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.35 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.36 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.36 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.37 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.37 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.38 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.38 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.39 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.39 AM (2).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.39 AM (3).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.39 AM (4).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.39 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.40 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.40 AM (2).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.40 AM (3).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.40 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.41 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.44 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.45 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.45 AM (2).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.45 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.46.46 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.47.21 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.47.21 AM (2).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.47.21 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.47.22 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.47.23 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.47.23 AM (2).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.47.23 AM (3).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.47.23 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.47.24 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.47.24 AM (2).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.47.24 AM (3).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.47.24 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.47.25 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.47.25 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.47.26 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.47.26 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.47.27 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.47.27 AM (2).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.47.27 AM.jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.47.28 AM (1).jpeg',
  '/pics/WhatsApp Image 2026-12-12 at 9.47.28 AM.jpeg',
];

const FEATURED_PHOTOS: GalleryPhoto[] = [
  { id: 1, url: encodeURI('/images/alvin 2.jpeg'), alt: 'Alvin Class of 2026 portrait' },
  { id: 2, url: encodeURI('/images/alvin1 (1).jpeg'), alt: 'Alvin smiling Class of 2026' },
  { id: 3, url: encodeURI('/images/alvin1 (3).jpeg'), alt: 'Alvin full graduation portrait' },
  { id: 4, url: '/images/optimized/1.jpg', fallbackUrl: '/images/1.jpeg', alt: 'Alvin KyU graduation portrait' },
  { id: 5, url: '/images/optimized/2.jpg', fallbackUrl: '/images/2.jpeg', alt: 'Joel Class of 2026 graduation portrait' },
  { id: 6, url: '/images/optimized/5.jpg', fallbackUrl: '/images/5.jpeg', alt: 'Alvin and Class of 2026 brothers' },
  { id: 7, url: '/images/optimized/4.jpg', fallbackUrl: '/images/4.jpeg', alt: 'Class of 2026 graduation trio' },
  { id: 8, url: '/images/optimized/6.jpg', fallbackUrl: '/images/6.jpeg', alt: 'Class of 2026 celebration' },
];

export const SLIDER_PHOTOS: GalleryPhoto[] = [
  FEATURED_PHOTOS[0],
  FEATURED_PHOTOS[1],
  FEATURED_PHOTOS[2],
  FEATURED_PHOTOS[3],
  FEATURED_PHOTOS[4],
  FEATURED_PHOTOS[5],
  FEATURED_PHOTOS[6],
  FEATURED_PHOTOS[7],
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  ...FEATURED_PHOTOS,
  ...[...MORE_CLASS_2026_FILES, ...EXTRA_PICS_FILES].map((path, idx) => ({
    id: FEATURED_PHOTOS.length + idx + 1,
    url: encodeURI(path),
    alt:
      path === '/pics/farid.jpeg'
        ? 'Farid Class of 2026 graduation portrait'
        : `Class of 2026 Memory ${idx + 1}`,
  })),
];

export const TAMU_SYSTEMS: TamuSystem[] = [
  {
    id: 'tamu-billing',
    name: 'Tamu Billing System',
    tagline: 'Pan-African WiFi Hotspot & ISP Billing Platform',
    description:
      'Automated ISP and WiFi hotspot billing engineered for MikroTik RouterOS, TP-Link Omada, Ubiquiti UniFi, and FreeRADIUS AAA with instant vouchers and Mobile Money collections.',
    logo: '/images/systems/tamu-billing-logo.png',
    url: ALVIN_INFO.tamuBillingUrl,
    signupUrl: ALVIN_INFO.tamuBillingSignupUrl,
    signupLabel: 'Sign Up — Tamu Billing',
    techStack: ['React', 'JavaScript', 'TypeScript', 'FreeRADIUS', 'MikroTik API'],
    highlights: [
      'MikroTik, Omada & FreeRADIUS AAA',
      'Automated Captive Portal & Vouchers',
      'MTN MoMo, Airtel Money & Lapter Pay',
    ],
    featured: true,
  },
  {
    id: 'tamupos',
    name: 'TamuPOS',
    tagline: 'Cloud & 100% Offline Point of Sale Suite',
    description:
      'East Africa’s modern Point of Sale, Inventory, Kitchen Display (KDS), URA EFRIS & Accounting platform tailored for 20+ business categories — built to stay fast online and offline.',
    logo: '/images/systems/tamupos-logo.png',
    url: ALVIN_INFO.tamuPosUrl,
    signupUrl: ALVIN_INFO.tamuPosSignupUrl,
    signupLabel: 'Sign Up — TamuPOS',
    techStack: ['React', 'TypeScript', 'Offline PWA', 'Tailwind CSS', 'Supabase'],
    highlights: [
      '20+ Specialized Business POS Suites',
      '100% Offline-First Sync & Thermal Printing',
      'URA EFRIS, KDS & Multi-Branch Control',
    ],
  },
  {
    id: 'snoams',
    name: 'SNOAMS System',
    tagline: 'St. Noa Mawaggali S.S.S E-Services Platform',
    description:
      'Complete digital school management and e-services platform connecting students, parents, and school administrators for academic records, fee tracking, and real-time school portals.',
    logo: '/images/systems/snoams-logo.png',
    url: ALVIN_INFO.snoamsUrl,
    signupLabel: 'Explore SNOAMS',
    techStack: ['React', 'JavaScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    highlights: [
      'Student & Parent E-Services Portal',
      'Digital Academic Records & Reports',
      'Streamlined Fee & Notice Management',
    ],
  },
];

// Only the three graduating Tamu leaders: Alvin (CEO), Farid (General Manager), and Joel (HR).
// You can rename or replace their individual portrait files anytime.
export const GRADUATING_TEAM: TeamMember[] = [
  {
    id: 'alvin',
    name: 'Alvin',
    role: 'CEO, Tamu • Software Engineer',
    bio: 'Leading vision and software engineering as CEO of Tamu — architecting React and JavaScript systems, steering Tamu Billing System and TamuPOS, and building impactful digital solutions.',
    avatar: encodeURI('/images/alvin 2.jpeg'),
    fallbackAvatar: '/images/optimized/1.jpg',
  },
  {
    id: 'farid',
    name: 'Farid',
    role: 'General Manager, Tamu • Class of 2026',
    bio: 'Directing daily operations, strategy, and live deployments as General Manager of Tamu — ensuring reliable execution and strong growth across Uganda.',
    avatar: '/pics/farid.jpeg',
    fallbackAvatar: '/images/team/farid.png',
  },
  {
    id: 'joel',
    name: 'Joel',
    role: 'HR, Tamu • Class of 2026',
    bio: 'Championing people, talent, and team culture as HR for Tamu — driving collaboration and organizational excellence through every Tamu milestone and the Class of 2026 journey.',
    avatar: '/images/optimized/2.jpg',
    fallbackAvatar: '/images/2.jpeg',
  },
];
