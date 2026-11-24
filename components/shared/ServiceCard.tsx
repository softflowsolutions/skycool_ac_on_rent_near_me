import Link from 'next/link';
import Image from 'next/image';
import { Wrench } from 'lucide-react';
import type { Service } from '@/types';
import { formatPrice } from '@/lib/utils';

interface ServiceCardProps {
  service: Service;
  className?: string;
}

export function ServiceCard({ service, className }: ServiceCardProps) {
  const href = `/service/${service.category}/${service.subCategory}/${service.slug}`;
  const isComingSoon = Boolean(service.isComingSoon);

  return (
    <Link
      href={href}
      className={`group block bg-white border border-gray-200 rounded-lg overflow-hidden transition-shadow hover:shadow-md ${className || ''}`}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] bg-gray-50 overflow-hidden">
        <Image
          src={service.images[0]}
          alt={service.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
          loading="lazy"
        />
        {isComingSoon && (
          <div className="absolute top-2 right-2 bg-amber-600/95 text-white text-[11px] font-bold px-2 py-0.5 rounded shadow">
            Coming Soon
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3.5">
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 mb-1 leading-snug min-h-[2.5rem] group-hover:text-gray-700">
          {service.name}
        </h3>
        <p className="text-xs text-gray-500 mb-2 line-clamp-2 min-h-[2rem]">
          {service.description}
        </p>
        {isComingSoon ? (
          <div className="mb-2">
            <span className="inline-block text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200/80 px-2 py-0.5 rounded-md">
              Coming Soon
            </span>
          </div>
        ) : (
          <div className="flex items-baseline gap-1 mb-2">
            <span className="text-base font-bold text-gray-900">₹{service.startingPrice}</span>
            <span className="text-xs text-gray-500">onwards</span>
          </div>
        )}
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-500">{service.duration}</span>
          {isComingSoon ? (
            <span className="inline-flex items-center gap-1 font-semibold text-gray-400">
              Unavailable
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 font-semibold text-gray-900 group-hover:text-red-600 transition-colors">
              <Wrench className="h-3.5 w-3.5" />
              Book
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}