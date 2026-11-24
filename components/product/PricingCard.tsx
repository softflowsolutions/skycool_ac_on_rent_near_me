import { Truck, Shield, AlertCircle } from 'lucide-react';
import type { Product } from '@/types';
import { formatPrice } from '@/lib/utils';

interface PricingCardProps {
  product: Product;
}

export function PricingCard({ product }: PricingCardProps) {
  if (product.isComingSoon) {
    return (
      <div className="bg-white border border-amber-200 rounded-lg p-4 sm:p-5">
        <div className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold px-3 py-1 rounded-full mb-3">
          <AlertCircle className="h-3.5 w-3.5" />
          Coming Soon
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Currently Unavailable</h3>
        <p className="text-sm text-gray-600 leading-relaxed mb-4">
          This product is currently out of stock or coming soon to our rental inventory. We are not accepting bookings or rental enquiries for this item at this time.
        </p>
        <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded-lg border border-gray-100">
          Check back later or explore our active AC and cooler rentals available with immediate delivery.
        </div>
      </div>
    );
  }

  // Use explicit product plans from rate card if available
  const hasCustomPlans = Boolean(product.plans && product.plans.length > 0);

  const displayPlans = hasCustomPlans
    ? product.plans!
    : [
        { key: '1', label: '1 Month', days: 30, price: product.pricing.monthly },
        { key: '3', label: '3 Months', days: 90, price: product.pricing.quarterly },
        ...(product.fourMonthPrice !== undefined
          ? [{ key: '4', label: '4 Months', days: 120, price: product.fourMonthPrice }]
          : []),
        { key: '6', label: '6 Months', days: 180, price: product.pricing.halfYearly },
        { key: '12', label: '12 Months', days: 360, price: product.pricing.yearly },
      ];

  const primaryPlan = displayPlans.find((p) => p.isPopular) || displayPlans[0];

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-5">
      <div className="flex items-baseline gap-2 mb-1">
        <span className="text-3xl sm:text-4xl font-bold text-gray-900">
          {formatPrice(primaryPlan.price)}
        </span>
        <span className="text-sm text-gray-500">
          / {primaryPlan.label}
        </span>
      </div>
      {primaryPlan.days > 30 && (
        <div className="text-xs text-gray-500 font-medium mb-2">
          ≈ {formatPrice(Math.round(primaryPlan.price / (primaryPlan.days / 30)))}/month equivalent
        </div>
      )}

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-600 mb-4 pb-4 border-b border-gray-200">
        <span className="flex items-center gap-1">
          <Truck className="h-3.5 w-3.5" />
          {product.pricingNote?.includes('Installation included')
            ? 'Installation Included'
            : 'Transportation Extra / Applicable'}
        </span>
        <span className="flex items-center gap-1">
          <Shield className="h-3.5 w-3.5" />
          {product.deposit > 0
            ? `Refundable Deposit ${formatPrice(product.deposit)}`
            : 'Zero Deposit'}
        </span>
      </div>

      <div className="space-y-1.5">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Available Rental Packages
        </p>
        {displayPlans.map((plan) => (
          <div
            key={plan.key}
            className={`flex items-center justify-between py-2 px-3 rounded-md transition-colors ${
              plan.isPopular ? 'bg-amber-50/70 border border-amber-200/60' : 'hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-900">{plan.label}</span>
              {plan.isPopular && (
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-amber-200 text-amber-900">
                  Best Value
                </span>
              )}
            </div>
            <div className="text-right">
              <div className="text-sm font-bold text-gray-900">{formatPrice(plan.price)}</div>
              {plan.days > 1 && (
                <div className="text-[10px] text-gray-500">
                  ≈ {formatPrice(Math.round(plan.price / plan.days))}/day
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {product.pricingNote && (
        <p className="mt-3 text-xs text-gray-500 border-t border-gray-100 pt-3">
          ℹ️ {product.pricingNote}
        </p>
      )}
    </div>
  );
}
