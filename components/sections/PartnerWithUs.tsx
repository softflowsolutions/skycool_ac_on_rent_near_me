import Link from 'next/link';
import { Wrench, Building2, ArrowRight, Briefcase, Users, TrendingUp } from 'lucide-react';

const cards = [
  {
    icon: Wrench,
    title: 'Register as a Technician',
    description:
      'Join our nationwide network of certified technicians. Get steady AC & fridge repair jobs, weekly payouts, and co-branded marketing.',
    href: '/contact/technician',
    cta: 'Apply as Technician',
    benefits: [
      { icon: Briefcase, text: 'Continuous job flow' },
      { icon: TrendingUp, text: 'Weekly payouts' },
      { icon: Users, text: 'Pan-India network' },
    ],
  },
  {
    icon: Building2,
    title: 'Register as a Vendor',
    description:
      'Partner with us for appliance rentals, AMC services, and installation. Scale your business with our brand and fulfilment support.',
    href: '/contact/vendor',
    cta: 'Apply as Vendor',
    benefits: [
      { icon: Briefcase, text: 'Steady offtake' },
      { icon: TrendingUp, text: 'Fast onboarding' },
      { icon: Users, text: 'Marketing co-funding' },
    ],
  },
];

export function PartnerWithUs() {
  return (
    <section className="bg-gray-50 py-12 sm:py-16 lg:py-20">
      <div className="container-app">
        <div className="text-center mb-10 lg:mb-12">
          <p className="text-xs font-medium uppercase tracking-widest text-red-600 mb-2">
            Partner With Us
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 tracking-tight">
            Grow Your Business with AC on Rent Near Me
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
            Whether you are a certified technician or a rental vendor, partner
            with India&apos;s most trusted appliance rental platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 max-w-5xl mx-auto">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="bg-white border border-gray-200 rounded-lg p-5 sm:p-6 flex flex-col"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-gray-900 mb-3">
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="font-semibold text-lg text-gray-900 mb-1.5">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  {card.description}
                </p>
                <ul className="space-y-1.5 mb-5">
                  {card.benefits.map((b) => {
                    const BIcon = b.icon;
                    return (
                      <li key={b.text} className="flex items-center gap-2 text-sm text-gray-700">
                        <BIcon className="h-4 w-4 text-sky-600 flex-shrink-0" />
                        <span>{b.text}</span>
                      </li>
                    );
                  })}
                </ul>
                <Link
                  href={card.href}
                  className="mt-auto inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white rounded-md px-4 py-2.5 font-semibold text-sm transition-colors"
                >
                  {card.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
