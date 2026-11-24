/**
 * Homepage Promotional Banners
 * ============================
 *
 * The `<BannerCarousel />` now shows clean product photos with NO
 * overlay text or CTA button — those would be baked into the source
 * image, not rendered by the carousel. Pick images that already
 * look clean on their own (the existing /images/products/ set works).
 *
 * Title/subtitle/cta fields are kept here for future use (e.g. an
 * overlay layer that you can toggle on with one prop change).
 */

export interface Banner {
  /** Unique stable id used as React key. */
  id: string;
  /** Background image URL — should be a clean product photo. */
  image: string;
  /** Headline — not currently rendered. Kept for future overlay toggle. */
  title?: string;
  /** Supporting copy — not currently rendered. */
  subtitle?: string;
  /** CTA button label — not currently rendered. */
  ctaText?: string;
  /** CTA button link — not currently rendered. */
  ctaLink?: string;
  /** Optional badge — not currently rendered. */
  badge?: string;
}

/**
 * Autoplay interval (ms) for the banner carousel.
 */
export const BANNER_AUTOPLAY_MS = 4500;

export const BANNERS: Banner[] = [
  {
    id: 'summer-sale-2026',
    image: '/images/product_images_v2/AC/1.5%20ton%20split.png',
    title: 'Summer Sale 2026',
    subtitle:
      'Cool your home for less. Get premium AC rentals this summer.',
    ctaText: 'Rent Now',
    ctaLink: '/rent',
    badge: 'Limited Time',
  },
  {
    id: 'zero-deposit',
    image: '/images/product_images_v2/AC/1%20Ton.png',
    title: 'Zero Deposit on ACs',
    subtitle: 'Premium Split & Inverter ACs on zero deposit with warranty coverage.',
    ctaText: 'Explore Rentals',
    ctaLink: '/rent',
    badge: 'New',
  },
  {
    id: 'ac-service-299',
    image: '/images/newproductimages/ac-repair.jpeg',
    title: 'AC Service @ ₹299',
    subtitle: 'Same-day AC repair by certified technicians.',
    ctaText: 'Book Service',
    ctaLink: '/service',
    badge: 'Top Rated',
  },
  {
    id: 'air-coolers',
    image: '/images/product_images_v2/cooler/65L.png',
    title: 'Air Coolers on Rent',
    subtitle: 'Desert & Jumbo Coolers from 20L to 120L starting ₹1,000/month.',
    ctaText: 'View Coolers',
    ctaLink: '/rent/air-coolers',
    badge: 'Best Value',
  },
  {
    id: 'amc-plans',
    image: '/images/product_images_v2/AC/1.5%20Ton%20windo.png',
    title: 'Window AC Rentals',
    subtitle: 'Energy-efficient window AC rentals on flexible seasonal packages.',
    ctaText: 'See Window ACs',
    ctaLink: '/rent/air-conditioners/window-ac',
    badge: 'Popular',
  },
];
