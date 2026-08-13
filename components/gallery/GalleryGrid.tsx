'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ImageIcon } from 'lucide-react';
import { GALLERY_IMAGES, GALLERY_CATEGORIES } from '@/lib/gallery';

export function GalleryGrid() {
  const [active, setActive] = useState<string>('all');

  const filtered =
    active === 'all'
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === active);

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-6 lg:mb-8 justify-center">
        {GALLERY_CATEGORIES.map((cat) => {
          const isActive = active === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`text-xs sm:text-sm font-semibold rounded-full px-4 py-2 border transition-colors ${
                isActive
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-gray-900'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <ImageIcon className="h-10 w-10 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 text-sm">
            No photos in this category yet — check back soon.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filtered.map((img) => (
            <figure
              key={img.src}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden group"
            >
              <div className="relative aspect-[4/3] bg-gray-100">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <figcaption className="p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-gray-900">{img.caption}</p>
                  {img.tag && (
                    <p className="text-xs text-gray-500 mt-0.5">{img.tag}</p>
                  )}
                </div>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-sky-600 bg-sky-50 rounded-full px-2 py-0.5">
                  {img.category}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </>
  );
}
