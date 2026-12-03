'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BANNERS, BANNER_AUTOPLAY_MS } from '@/lib/banners';
import { cn } from '@/lib/utils';

export function BannerCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCurrent((p) => (p + 1) % BANNERS.length);
    }, BANNER_AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, []);

  const prev = () => setCurrent((p) => (p - 1 + BANNERS.length) % BANNERS.length);
  const next = () => setCurrent((p) => (p + 1) % BANNERS.length);

  return (
    <section className="container-app pt-2">
      <div className="group relative aspect-[2117/743] w-full rounded-lg overflow-hidden border border-gray-200 bg-white shadow-sm">
        {BANNERS.map((b, idx) => {
          const active = idx === current;
          const slide = (
            <Image
              src={b.image}
              alt={b.title ?? ''}
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-contain bg-white"
              loading={idx === 0 ? 'eager' : 'lazy'}
              priority={idx === 0}
            />
          );

          return (
            <div
              key={b.id}
              className={cn(
                'absolute inset-0 transition-opacity duration-700',
                active ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              )}
              aria-hidden={!active}
            >
              {b.ctaLink ? (
                <Link href={b.ctaLink} className="block w-full h-full">
                  {slide}
                </Link>
              ) : (
                slide
              )}
            </div>
          );
        })}

        {/* Prev / Next arrows */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous banner"
          className="hidden sm:flex absolute left-2.5 top-1/2 -translate-y-1/2 z-20 h-9 w-9 items-center justify-center rounded-full bg-white/85 hover:bg-white text-gray-800 shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next banner"
          className="hidden sm:flex absolute right-2.5 top-1/2 -translate-y-1/2 z-20 h-9 w-9 items-center justify-center rounded-full bg-white/85 hover:bg-white text-gray-800 shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Dot indicators */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-sm">
          {BANNERS.map((b, idx) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`Show banner ${idx + 1}`}
              className={cn(
                'h-1.5 rounded-full transition-all',
                idx === current ? 'w-5 bg-white' : 'w-1.5 bg-white/55 hover:bg-white/80'
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
