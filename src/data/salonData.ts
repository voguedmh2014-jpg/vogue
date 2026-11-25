import { BRANCHES, INSTAGRAM } from '../config/site';

export interface ServiceCategory {
  title: string;
  items: string[];
}

export interface GalleryItem {
  id: string;
  caption: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  objectPosition: string;
}

export interface ReviewItem {
  quote: string;
  author: string;
}

export interface StatItem {
  target: number;
  decimals: number;
  label: string;
}

export const NAV_LINKS = [
  { id: 'services', label: 'SERVICES', href: '#services' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'gallery', label: 'GALLERY', href: '#gallery' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
] as const;

export const PHONE_PRIMARY = {
  display: BRANCHES[0].phoneDisplay,
  href: BRANCHES[0].phoneHref,
  whatsapp: BRANCHES[0].whatsappUrl,
};

export const PHONE_SECONDARY = {
  display: BRANCHES[1].phoneDisplay,
  href: BRANCHES[1].phoneHref,
};

export interface BranchCallOption {
  id: string;
  label: string;
  display: string;
  href: string;
}

export const BRANCH_CALL_OPTIONS: BranchCallOption[] = BRANCHES.map((branch) => ({
  id: branch.id,
  label: branch.name,
  display: branch.phoneIntl,
  href: branch.phoneHref,
}));

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    title: 'Hair',
    items: [
      'Haircut & Styling',
      'Colouring',
      'Hair Spa',
      'Straightening & Smoothing',
      "Children's Cuts",
    ],
  },
  {
    title: 'Skin',
    items: [
      'Facial',
      'Aroma Facial',
      'Clean-up',
      'Eyebrow Shaping',
      'Bridal Makeup',
    ],
  },
  {
    title: 'Hands and Feet',
    items: ['Manicure', 'Pedicure', 'Nail Extensions'],
  },
  {
    title: 'Relax',
    items: ['Head Massage', 'Foot Massage', 'Beard Grooming'],
  },
];

export const ABOUT_PARAGRAPHS = [
  'Vogue-DMH is a unisex salon in Kadri, Mangaluru, built on a simple belief: great grooming begins with understanding.',
  "For over 14 years, we've combined skilled hands, honest advice and a personal approach to help you look and feel your best.",
] as const;

export const ABOUT_STATS: StatItem[] = [
  { target: 4.5, decimals: 1, label: 'GOOGLE RATING' },
  { target: 14, decimals: 0, label: 'YEARS' },
  { target: 245, decimals: 0, label: 'REVIEWS' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'mens-styling',
    caption: "MEN'S STYLING",
    image: '/assets/gallery-mens-styling.avif',
    width: 1083,
    height: 1452,
    alt: 'Man in profile facing right with curly top, skin fade, and groomed beard',
    objectPosition: '50% 42%',
  },
  {
    id: 'haircut',
    caption: 'HAIRCUT',
    image: '/assets/gallery-haircut.avif',
    width: 291,
    height: 326,
    alt: 'Woman with shoulder-length chestnut waves and fresh layered haircut',
    objectPosition: '50% 44%',
  },
  {
    id: 'hair-colour',
    caption: 'HAIR COLOUR',
    image: '/assets/gallery-hair-colour.avif',
    width: 964,
    height: 1631,
    alt: 'Back view of long glossy chestnut waves with copper highlights',
    objectPosition: '50% 64%',
  },
  {
    id: 'nail-extensions',
    caption: 'NAIL EXTENSIONS',
    image: '/assets/gallery-nail-extensions.avif',
    width: 1086,
    height: 1448,
    alt: 'Hands showcasing glossy pink nail extensions with silver glitter tips',
    objectPosition: '50% 88%',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    quote: '“They actually took the time to understand what I wanted.”',
    author: 'GAUTHAM D.',
  },
  {
    quote: '“My hair feels soft, smooth, and healthy after the treatment.”',
    author: 'SHRAVYA R RAJ',
  },
  {
    quote: '“Had a haircut spa facial and the experience was 10/10.”',
    author: 'JESSICA JERALD SERRAO',
  },
];

export interface SalonLocation {
  id: string;
  branch: string;
  lines: readonly string[];
  mapsUrl: string;
}

export const LOCATIONS: SalonLocation[] = BRANCHES.map((branch) => ({
  id: branch.id,
  branch: branch.name,
  lines: branch.addressLines,
  mapsUrl: branch.mapsUrl,
}));

export const INSTAGRAM_URL = INSTAGRAM.url;
