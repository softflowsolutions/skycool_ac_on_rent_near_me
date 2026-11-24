export interface ProductPlan {
  key: string;
  label: string;
  price: number;
  days: number;
  isPopular?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  subCategory: string;
  brand: string;
  images: string[];
  description: string;
  longDescription: string;
  specifications: Record<string, string>;
  pricing: {
    monthly: number;
    quarterly: number;
    halfYearly: number;
    yearly: number;
  };
  /** Day-based hire rate (Portable AC, Tower AC, Coolers). Absent for monthly-only items. */
  dailyPrice?: number;
  /** 15-day hire rate. Absent otherwise. */
  fifteenDayPrice?: number;
  /** 1-month hire rate (Tower AC, Cassette AC, Coolers). */
  oneMonthPrice?: number;
  /** 2-month hire rate (Tower AC, Cassette AC). */
  twoMonthPrice?: number;
  /** 3-month hire rate (Tower AC, Cassette AC). */
  threeMonthPrice?: number;
  /** 4-month package rate (Window AC, Split AC, Portable AC, Coolers). */
  fourMonthPrice?: number;
  /** 6-month package rate. */
  sixMonthPrice?: number;
  /** 12-month package rate. */
  twelveMonthPrice?: number;
  /** Explicit package plans configured from client sheet. */
  plans?: ProductPlan[];
  /** Short note rendered under the plan table, e.g. "Transport extra". */
  pricingNote?: string;
  deposit: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  /** Marked "Coming Soon" when not in active sheet or stock. */
  isComingSoon?: boolean;
  tags: string[];
  features: string[];
  energyRating: string;
  warranty: string;
  capacity: string;
  type: string;
}

/**
 * Top-level rent category slug. The Home Appliances brief lists 10 main
 * categories plus a `combo` placeholder; legacy `'ac' | 'fridge'` are kept
 * so the older `/rent/ac` and `/rent/fridge` URLs continue to render.
 *
 * `Service.category` deliberately does NOT use this union — services are
 * only ever grouped under `'ac'` (cool/heat) or `'fridge'` (cold storage).
 */
export type ProductCategory =
  | 'air-conditioners'
  | 'air-coolers'
  | 'washing-machines'
  | 'refrigerators'
  | 'inverters'
  | 'geysers'
  | 'water-purifiers'
  | 'microwaves-ovens'
  | 'room-heaters'
  | 'induction-cooktops'
  | 'combo'
  | 'ac'
  | 'fridge';

/**
 * Slugs accepted on `/service/[category]`. The new appliance URLs use the
 * full Home Appliances slugs (`air-conditioners`, `refrigerators`, etc.).
 * Legacy `'ac'` and `'fridge'` are kept so older links keep resolving.
 */
export type ServiceCategorySlug =
  | 'air-conditioners'
  | 'air-coolers'
  | 'washing-machines'
  | 'refrigerators'
  | 'inverters'
  | 'geysers'
  | 'water-purifiers'
  | 'microwaves-ovens'
  | 'room-heaters'
  | 'induction-cooktops'
  | 'ac'
  | 'fridge';

export interface Service {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategorySlug;
  subCategory: string;
  description: string;
  longDescription: string;
  startingPrice: number;
  images: string[];
  features: string[];
  duration: string;
  warranty: string;
  rating: number;
  reviewCount: number;
  /** Marked "Coming Soon" when not present in the active client sheet. */
  isComingSoon?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  rating: number;
  text: string;
  avatar?: string;
  product?: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'rental' | 'service' | 'payments' | 'general';
}

export interface Enquiry {
  name: string;
  phone: string;
  email: string;
  address: string;
  category: 'rent' | 'service';
  subCategory: string;
  parentCategory?: string;
  product: string;
  quantity?: number;
  duration?: string;
  preferredDate?: string;
  preferredTime?: string;
  message?: string;
  city?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  parent: string | null;
  icon: string;
  description?: string;
  image?: string;
}