import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag } from 'lucide-react';
import type { Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import { getFeaturedPrice } from '@/lib/featured';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const href = `/rent/${product.category}/${product.subCategory}/${product.slug}`;
  const price = formatPrice(getFeaturedPrice(product));
  const isComingSoon = Boolean(product.isComingSoon);

  const primaryPlan = product.plans?.find((p) => p.isPopular) || product.plans?.[0];
  const displayPrice = primaryPlan ? formatPrice(primaryPlan.price) : price;
  const planLabel = primaryPlan ? primaryPlan.label : 'month';
  const monthlyEquivalent = primaryPlan && primaryPlan.days > 30
    ? Math.round(primaryPlan.price / (primaryPlan.days / 30))
    : null;

  return (
    <Link
      href={href}
      className={`group block bg-white border border-gray-200 rounded-lg overflow-hidden transition-shadow hover:shadow-md ${className || ''}`}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] bg-gray-50 overflow-hidden">
        <Image
          src={product.images[0]}
          alt={`${product.name} for rent`}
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
          {product.name}
        </h3>
        {isComingSoon ? (
          <div className="mb-2">
            <span className="inline-block text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200/80 px-2 py-0.5 rounded-md">
              Coming Soon
            </span>
          </div>
        ) : (
          <div className="mb-2">
            <div className="flex items-baseline gap-1">
              <span className="text-base font-bold text-gray-900">{displayPrice}</span>
              <span className="text-xs text-gray-500">/ {planLabel}</span>
            </div>
            {monthlyEquivalent !== null && (
              <div className="text-[11px] text-gray-500 font-medium">
                ≈ {formatPrice(monthlyEquivalent)}/mo
              </div>
            )}
          </div>
        )}
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">{product.brand}</span>
          {isComingSoon ? (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-400">
              Unavailable
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-900 group-hover:text-red-600 transition-colors">
              <ShoppingBag className="h-3.5 w-3.5" />
              Rent
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}