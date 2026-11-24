'use client';

import { useState, useMemo } from 'react';
import { Minus, Plus, Phone, MapPin, Calendar, ShieldCheck, MessageCircle, AlertCircle } from 'lucide-react';
import type { Product } from '@/types';
import { CITIES } from '@/lib/constants';
import { cn, formatPrice, generateWhatsAppLink, generateCallLink } from '@/lib/utils';
import { SITE_CONFIG } from '@/lib/constants';

interface ConfigurationFormProps {
  product: Product;
}

export function ConfigurationForm({ product }: ConfigurationFormProps) {
  const isComingSoon = Boolean(product.isComingSoon);

  const [quantity, setQuantity] = useState(1);
  const [city, setCity] = useState(CITIES[0]);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Rate card plans if available; otherwise standard duration plans
  const plans = useMemo(() => {
    if (product.plans && product.plans.length > 0) {
      return product.plans;
    }
    return [
      ...(product.dailyPrice !== undefined
        ? [{ key: '1day', label: '1 Day', price: product.dailyPrice, days: 1 }]
        : []),
      ...(product.fifteenDayPrice !== undefined
        ? [{ key: '15day', label: '15 Days', price: product.fifteenDayPrice, days: 15 }]
        : []),
      { key: '1', label: '1 Month', price: product.pricing.monthly, days: 30 },
      { key: '3', label: '3 Months', price: product.pricing.quarterly, days: 90 },
      ...(product.fourMonthPrice !== undefined
        ? [{ key: '4', label: '4 Months', price: product.fourMonthPrice, days: 120 }]
        : []),
      { key: '6', label: '6 Months', price: product.pricing.halfYearly, days: 180 },
      { key: '12', label: '12 Months', price: product.pricing.yearly, days: 360 },
    ];
  }, [product]);

  const defaultKey = useMemo(() => {
    const popular = plans.find((p) => p.isPopular);
    if (popular) return popular.key;
    if (plans.some((p) => p.key === '4')) return '4';
    if (plans.some((p) => p.key === '1')) return '1';
    return plans[0]?.key || '1';
  }, [plans]);

  const [duration, setDuration] = useState(defaultKey);
  const plan = plans.find((p) => p.key === duration) ?? plans[0] ?? { key: '1', label: '1 Month', price: product.pricing.monthly, days: 30 };

  const total = useMemo(() => plan.price * quantity, [plan, quantity]);
  const perDay = useMemo(() => Math.round(total / (plan.days || 30)), [total, plan.days]);

  if (isComingSoon) {
    return (
      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-md border border-gray-200 space-y-5">
        <div className="text-center py-4 bg-amber-50/60 rounded-xl border border-amber-200/60 p-4">
          <div className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
            <AlertCircle className="h-3.5 w-3.5" />
            Coming Soon
          </div>
          <h3 className="font-display font-bold text-lg text-gray-900 mb-1">Bookings Currently Paused</h3>
          <p className="text-xs text-gray-600 max-w-sm mx-auto leading-relaxed">
            This product is coming soon to our rental inventory. Enquiries and booking buttons are disabled for this item.
          </p>
        </div>

        {/* Grayed-out Disabled CTA Buttons */}
        <div className="space-y-2.5 pt-2">
          <button
            type="button"
            disabled
            className="w-full inline-flex items-center justify-center gap-2 bg-gray-200 text-gray-400 rounded-xl px-6 py-3.5 font-bold text-base cursor-not-allowed select-none"
          >
            <MessageCircle className="h-5 w-5" />
            Order on WhatsApp (Unavailable)
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled
              className="inline-flex items-center justify-center gap-2 bg-gray-100 text-gray-400 rounded-xl px-4 py-3 font-bold text-sm cursor-not-allowed select-none"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </button>
            <button
              type="button"
              disabled
              className="inline-flex items-center justify-center gap-2 bg-gray-100 text-gray-400 rounded-xl px-4 py-3 font-bold text-sm cursor-not-allowed select-none"
            >
              <Calendar className="h-4 w-4" />
              Send Enquiry
            </button>
          </div>
        </div>

        <p className="text-[11px] text-gray-400 text-center">
          Browse our active Split AC, Window AC, Inverter AC, or Tower AC collections for immediate availability.
        </p>
      </div>
    );
  }

  const whatsappMessage = `Hi ${SITE_CONFIG.name} Team! 🧊

I want to rent the following:

📦 Product: ${product.name}
🏷️ Brand: ${product.brand}
📊 Capacity: ${product.capacity}
🔢 Quantity: ${quantity}
⏱️ Package Plan: ${plan.label} (${formatPrice(plan.price)})
📍 City: ${city}
💰 Estimated Total: ${formatPrice(total)}
${plan.days > 1 ? `📅 Daily Equivalent: ${formatPrice(perDay)}/day\n` : ''}${product.deposit > 0 ? `🔒 Refundable Deposit: ${formatPrice(product.deposit)}\n` : ''}
Please confirm availability and share payment details.

---
Sent from: ${SITE_CONFIG.name} (${SITE_CONFIG.url})`;

  const handleWhatsApp = () => {
    if (!agreed) {
      setError('Please accept the Terms & Conditions to proceed.');
      return;
    }
    setError(null);
    window.open(generateWhatsAppLink(whatsappMessage, SITE_CONFIG.whatsapp), '_blank');
  };

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg border border-gray-100 space-y-5">
      <div>
        <h3 className="font-display font-bold text-lg text-gray-900 mb-3">Configure Your Rental</h3>

        {/* Duration */}
        <div>
          <label className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2 block">
            Rental Package Duration
          </label>
          <div
            className={cn(
              'grid gap-2',
              plans.length > 4 ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3'
            )}
          >
            {plans.map((d) => (
              <button
                key={d.key}
                type="button"
                onClick={() => setDuration(d.key)}
                className={cn(
                  'px-3 py-2.5 rounded-xl text-sm font-semibold transition-all border-2 text-left sm:text-center',
                  duration === d.key
                    ? 'bg-accent text-brand border-brand'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
                )}
              >
                <div>{d.label}</div>
                <div className="text-[11px] opacity-75">{formatPrice(d.price)}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Quantity */}
      <div>
        <label className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2 block">
          Quantity
        </label>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={quantity <= 1}
            className="h-10 w-10 rounded-xl bg-gray-100 hover:bg-gray-200 disabled:opacity-40 flex items-center justify-center text-gray-700"
            aria-label="Decrease quantity"
          >
            <Minus className="h-4 w-4" />
          </button>
          <div className="flex-1 text-center">
            <span className="font-display text-2xl font-bold text-gray-900">{quantity}</span>
            <span className="text-xs text-gray-500 ml-2">units</span>
          </div>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(10, q + 1))}
            disabled={quantity >= 10}
            className="h-10 w-10 rounded-xl bg-gray-100 hover:bg-gray-200 disabled:opacity-40 flex items-center justify-center text-gray-700"
            aria-label="Increase quantity"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* City */}
      <div>
        <label className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2 block">
          Delivery City
        </label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="input-base pl-10 pr-8 appearance-none bg-no-repeat bg-right cursor-pointer"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='12' viewBox='0 0 12 12' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M3 4.5L6 7.5L9 4.5' stroke='%236B7280' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")`,
              backgroundPosition: 'right 1rem center',
            }}
          >
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Price Summary */}
      <div className="bg-gray-900 rounded-2xl p-4 sm:p-5 text-white">
        <div className="flex justify-between items-baseline mb-2">
          <span className="text-sm opacity-90">Total for {plan.label}</span>
          <span className="font-display text-2xl sm:text-3xl font-extrabold">{formatPrice(total)}</span>
        </div>
        <div className="flex justify-between items-center text-xs sm:text-sm opacity-90">
          <span>≈ {formatPrice(perDay)}/day</span>
          {product.deposit > 0 && (
            <span className="bg-white/20 px-2 py-0.5 rounded-full font-bold">
              Refundable deposit {formatPrice(product.deposit)}
            </span>
          )}
        </div>
        {product.pricingNote && (
          <p className="mt-2 text-xs opacity-70">{product.pricingNote}</p>
        )}
      </div>

      {/* CTA Buttons */}
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={handleWhatsApp}
          className="w-full inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white rounded-xl px-6 py-3.5 font-bold text-base shadow-md transition-all active:scale-[0.98]"
        >
          <MessageCircle className="h-5 w-5" />
          Order on WhatsApp
        </button>
        <div className="grid grid-cols-2 gap-2">
          <a
            href={generateCallLink(SITE_CONFIG.phone)}
            className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-brand hover:text-white text-brand rounded-xl px-4 py-3 font-bold text-sm shadow-md transition-all"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
          <a
            href="#enquiry"
            className="inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-white rounded-xl px-4 py-3 font-bold text-sm shadow-md transition-all"
          >
            <Calendar className="h-4 w-4" />
            Send Enquiry
          </a>
        </div>
      </div>

      {/* Terms Checkbox */}
      <div>
        <label className="flex items-start gap-2 cursor-pointer group">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => {
              setAgreed(e.target.checked);
              if (e.target.checked) setError(null);
            }}
            className="mt-0.5 h-4 w-4 rounded border-gray-300 text-sky-600 focus:ring-sky-500 cursor-pointer flex-shrink-0"
          />
          <span className="text-xs text-gray-600 leading-relaxed">
            I agree to the{' '}
            <a href="/terms" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:underline font-semibold">
              Terms & Conditions
            </a>
            {' '}and{' '}
            <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:underline font-semibold">
              Privacy Policy
            </a>
            . I understand that submitting this enquiry does not guarantee availability.
          </span>
        </label>
        {error && (
          <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1">
            <ShieldCheck className="h-3 w-3" />
            {error}
          </p>
        )}
      </div>
    </div>
  );
}