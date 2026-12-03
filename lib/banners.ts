/**
 * Homepage Promotional Banners
 * ============================
 *
 * Uses the designed promotional banners stored in `/public/banner/`.
 * The `<BannerCarousel />` renders the full banner graphics at their native
 * landscape aspect ratio so embedded headlines, offers, and CTAs stay uncropped.
 */

export interface Banner {
  /** Unique stable id used as React key. */
  id: string;
  /** Background image URL under /public/banner/. */
  image: string;
  /** Accessible alt text & title. */
  title?: string;
  /** Supporting copy — kept for metadata/aria. */
  subtitle?: string;
  /** CTA button label — kept for future overlay toggle. */
  ctaText?: string;
  /** Destination route when clicking the banner. */
  ctaLink?: string;
  /** Optional badge — kept for future overlay toggle. */
  badge?: string;
}

/**
 * Autoplay interval (ms) for the banner carousel.
 */
export const BANNER_AUTOPLAY_MS = 4500;

export const BANNERS: Banner[] = [
  {
    id: 'ac-rental-welcome-offer',
    image: '/banner/AC%20Rental%20Welcome%20Offer.png',
    title: 'All Type of AC on Rent — Welcome Offer',
    subtitle: 'Split, Window, Portable, Tower, Ductable & Cassette AC rentals.',
    ctaText: 'Rent AC Now',
    ctaLink: '/rent/air-conditioners',
    badge: 'Welcome Offer',
  },
  {
    id: 'cooler-rental-summer-offer',
    image: '/banner/Cooler%20Rentals%20Summer%20Offer%20Banner.png',
    title: 'All Type of Cooler on Rent — Summer Welcome Offer',
    subtitle: 'Desert & Jumbo coolers for home and events.',
    ctaText: 'Rent Cooler Now',
    ctaLink: '/rent/air-coolers',
    badge: 'Summer Offer',
  },
  {
    id: 'complete-ac-solutions',
    image: '/banner/Complete%20AC%20Solutions%20by%20RENTBIGBAZAR.png',
    title: 'AC Services — Complete AC Solutions',
    subtitle: 'Repair, installation, gas refilling, deep cleaning & AMC.',
    ctaText: 'Book AC Service',
    ctaLink: '/service/air-conditioners',
    badge: '24x7 Support',
  },
  {
    id: 'fridge-rental-summer-offer',
    image: '/banner/Fridge%20Rentals_%20Welcome%20Summer%20Offer.png',
    title: 'All Type of Fridge on Rent — Summer Welcome Offer',
    subtitle: 'Single door, double door & side-by-side refrigerator rentals.',
    ctaText: 'View Refrigerators',
    ctaLink: '/rent/refrigerators',
    badge: 'Welcome Offer',
  },
  {
    id: 'refrigerator-services',
    image: '/banner/Refrigerator%20Services%20Professional%20Care%20Banner.png',
    title: 'Refrigerator Services — Complete Care',
    subtitle: 'Repair, installation, gas refilling & annual maintenance.',
    ctaText: 'Book Fridge Service',
    ctaLink: '/service/refrigerators',
    badge: 'Service',
  },
  {
    id: 'washing-machine-rental-offer',
    image: '/banner/Washing%20Machine%20Rental%20Welcome%20Offer.png',
    title: 'All Type of Washing Machine on Rent — Welcome Offer',
    subtitle: 'Semi-automatic, top load & front load washing machines.',
    ctaText: 'View Washing Machines',
    ctaLink: '/rent/washing-machines',
    badge: 'Welcome Offer',
  },
  {
    id: 'washing-machine-services',
    image: '/banner/Washing%20Machine%20Services%20by%20RentBigBazar.png',
    title: 'Washing Machine Services — Complete Care',
    subtitle: 'Repair, installation, drum cleaning & AMC.',
    ctaText: 'Book Washer Service',
    ctaLink: '/service/washing-machines',
    badge: 'Service',
  },
  {
    id: 'ac-technician-partner-program',
    image: '/banner/AC%20Technician%20Partner%20Program%20Banner.png',
    title: 'AC Technicians Wanted — Partner Program',
    subtitle: 'Join our technician partner network for regular AC service leads.',
    ctaText: 'Register Now',
    ctaLink: '/contact/technician',
    badge: 'Partner Program',
  },
  {
    id: 'ac-technician-recruitment',
    image: '/banner/AC%20Technician%20Partner%20Recruitment%20Banner.png',
    title: 'AC Technicians Wanted — Get Regular AC Service Work',
    subtitle: 'Technician Premium & Unlimited General Leads packages.',
    ctaText: 'Register Now',
    ctaLink: '/contact/technician',
    badge: 'Partner Network',
  },
  {
    id: 'fridge-technicians-wanted',
    image: '/banner/Fridge%20Technicians%20Wanted.png',
    title: 'Fridge Technicians Wanted — Get Regular Service Work',
    subtitle: 'Join our technician partner network for fridge repair & maintenance.',
    ctaText: 'Register Now',
    ctaLink: '/contact/technician',
    badge: 'Partner Program',
  },
  {
    id: 'washing-machine-technicians-wanted',
    image: '/banner/Washing%20Machine%20Technicians%20Wanted%20Banner.png',
    title: 'Washing Machine Technicians Wanted — Partner Program',
    subtitle: 'Join our partner network for washing machine service leads.',
    ctaText: 'Register Now',
    ctaLink: '/contact/technician',
    badge: 'Partner Program',
  },
];
