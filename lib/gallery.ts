/**
 * Gallery image registry.
 *
 * To add or edit gallery images, drop JPGs/PNGs into
 * `public/images/gallery/` and add (or edit) an entry below.
 * Each image renders as a card on the `/gallery` page.
 *
 * Fields:
 *   src     — path under `public/`, e.g. '/images/gallery/warehouse-1.jpg'
 *   alt     — short description for screen readers and SEO
 *   caption — short label shown on the tile
 *   category — 'warehouse' | 'product' | 'team' | 'delivery'  (used for tab filters)
 *   tag     — optional short tag shown as a chip (e.g. 'Pune', '1.5 Ton Split')
 */
export type GalleryCategory = 'warehouse' | 'product' | 'team' | 'delivery';

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  tag?: string;
}

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: '/images/gallery/warehouse-1.jpg',
    alt: 'AC on Rent Near Me warehouse — pallet of split AC units',
    caption: 'Warehouse — Split AC inventory',
    category: 'warehouse',
    tag: 'Pune HQ',
  },
  {
    src: '/images/gallery/warehouse-2.jpg',
    alt: 'AC on Rent Near Me warehouse — fridge stock',
    caption: 'Warehouse — Fridge stock',
    category: 'warehouse',
    tag: 'Pune HQ',
  },
  {
    src: '/images/gallery/warehouse-3.jpg',
    alt: 'Warehouse packing bay with delivery-ready units',
    caption: 'Packing & dispatch bay',
    category: 'warehouse',
    tag: 'Dispatch',
  },
  {
    src: '/images/gallery/product-split-1.5.jpg',
    alt: '1.5 ton split AC unit',
    caption: '1.5 Ton Split AC',
    category: 'product',
    tag: '1.5 Ton Split',
  },
  {
    src: '/images/gallery/product-window.jpg',
    alt: 'Window AC unit ready for delivery',
    caption: 'Window AC',
    category: 'product',
    tag: '1 Ton Window',
  },
  {
    src: '/images/gallery/product-fridge-double.jpg',
    alt: 'Double-door refrigerator',
    caption: 'Double-door Fridge',
    category: 'product',
    tag: 'Double Door',
  },
  {
    src: '/images/gallery/delivery-1.jpg',
    alt: 'Delivery van unloading an AC at a customer location',
    caption: 'Delivery in progress',
    category: 'delivery',
    tag: 'On-site',
  },
  {
    src: '/images/gallery/delivery-2.jpg',
    alt: 'Technician installing a split AC at a customer home',
    caption: 'Installation at customer site',
    category: 'delivery',
    tag: 'Install',
  },
  {
    src: '/images/gallery/team-1.jpg',
    alt: 'AC on Rent Near Me operations team',
    caption: 'Operations team',
    category: 'team',
    tag: 'Team',
  },
];

export const GALLERY_CATEGORIES: { id: GalleryCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'warehouse', label: 'Warehouse' },
  { id: 'product', label: 'Products' },
  { id: 'delivery', label: 'Delivery' },
  { id: 'team', label: 'Team' },
];
