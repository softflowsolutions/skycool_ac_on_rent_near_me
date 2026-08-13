import { Camera } from 'lucide-react';
import { Breadcrumb } from '@/components/shared/Breadcrumb';
import { CTASection } from '@/components/sections/CTASection';
import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import { SEO } from '@/lib/seo';

export const metadata = SEO.gallery;

export default function GalleryPage() {
  return (
    <>
      <section className="bg-gray-50">
        <div className="container-app py-8 lg:py-12">
          <Breadcrumb items={[{ label: 'Gallery' }]} />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 bg-highlight text-white text-xs font-semibold uppercase tracking-wider rounded-full px-3 py-1.5 mb-4">
              <Camera className="h-3.5 w-3.5" />
              Photo gallery
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-3">
              Real Warehouse &amp; Product Photos
            </h1>
            <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed">
              Look around our warehouse, see the products we actually rent out,
              and meet the team that delivers them. No stock photos — what
              you see here is what you get.
            </p>
          </div>
        </div>
      </section>

      <section className="container-app py-10 lg:py-14">
        <GalleryGrid />
      </section>

      <CTASection />
    </>
  );
}