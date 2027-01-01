'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/utils/cn';

const drivers = [
  {
    id: 'architecture',
    label: '01 · Website Size & Pages',
    title: 'Number of Pages & Content Structure',
    summary:
      'Whether your project starts as a focused company website or a full multi-section website with dedicated pages for each service or course.',
    factors: [
      'Number of unique page layouts and dynamic detail pages',
      'Planning how your services and information are organised',
      'Search-friendly page titles, headings, and content clarity',
    ],
    cadence: 'Typical timeline: 2–6 weeks depending on website size',
  },
  {
    id: 'motion',
    label: '02 · Visual Style & Movement',
    title: 'Custom Design, Previews & Smooth Animations',
    summary:
      'How much bespoke visual storytelling your brand needs—from clean editorial transitions to interactive previews and custom video.',
    factors: [
      'Custom product or service demos built into key pages',
      'Smooth scroll transitions that highlight your best work',
      'Product photography, short brand videos, and visual guides',
    ],
    cadence: 'Planned together based on what fits your brand',
  },
  {
    id: 'integrations',
    label: '03 · Store & Business Tools',
    title: 'Online Ordering, Booking & Custom Forms',
    summary:
      'Any interactive tools your customers use on the site—such as shopping carts, enquiry forms, fee calculators, or editable catalogues.',
    factors: [
      'Product pages, variants, shopping cart & payment setup',
      'Reliable enquiry forms, email alerts, and spam protection',
      'Simple dashboard for your team to update text or items',
    ],
    cadence: 'Built for everyday reliability and easy updates',
  },
  {
    id: 'partnership',
    label: '04 · Launch & Ongoing Help',
    title: 'Testing, Launch & Continued Support',
    summary:
      'How closely we support you after launch for new campaign pages, seasonal updates, or fresh creative assets.',
    factors: [
      'Testing on mobile phones, tablets, laptops & search setup',
      'Clear handover guidance so your team knows how everything works',
      'Optional monthly support for updates and new pages',
    ],
    cadence: 'One-time launch or ongoing partnership',
  },
] as const;

export function ScopeDriversExplorer() {
  const [selectedId, setSelectedId] = useState<string>(drivers[0].id);
  const active = drivers.find((d) => d.id === selectedId) ?? drivers[0];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
      <div className="divide-y divide-[#080808]/12 border-y border-[#080808]/12 lg:col-span-5">
        {drivers.map((driver) => {
          const isSelected = driver.id === active.id;
          return (
            <button
              key={driver.id}
              type="button"
              onClick={() => setSelectedId(driver.id)}
              aria-pressed={isSelected}
              className={cn(
                'flex w-full items-center justify-between gap-4 py-5 text-left transition-colors',
                isSelected ? 'text-[#080808]' : 'text-[#44403A] hover:text-[#080808]'
              )}
            >
              <div>
                <p
                  className={cn(
                    'font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.2em]',
                    isSelected ? 'text-[#7C5E28]' : 'text-[#6F6A61]'
                  )}
                >
                  {driver.label}
                </p>
                <p className="mt-1 font-[family-name:var(--v2-font-editorial)] text-2xl sm:text-3xl">
                  {driver.title}
                </p>
              </div>
              <span
                aria-hidden="true"
                className={cn(
                  'h-2.5 w-2.5 shrink-0 rounded-full',
                  isSelected ? 'bg-[#7C5E28]' : 'bg-[#080808]/15'
                )}
              />
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl border border-[#080808]/15 bg-[#080808] p-8 text-[#F1EEE8] shadow-2xl lg:col-span-7 sm:p-10">
        <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.22em] text-[#C5A66A]">
          {active.label}
        </p>
        <h3 className="mt-3 font-[family-name:var(--v2-font-editorial)] text-3xl sm:text-4xl">
          {active.title}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-[#B8B3A8] sm:text-base">
          {active.summary}
        </p>

        <div className="mt-6 space-y-3 border-t border-[#F1EEE8]/12 pt-6">
          <p className="text-xs uppercase tracking-[0.18em] text-[#C5A66A]">
            What Is Included Here
          </p>
          <ul className="space-y-2.5 text-sm text-[#F1EEE8]">
            {active.factors.map((factor) => (
              <li key={factor} className="flex items-start gap-2.5">
                <Check size={14} className="mt-1 shrink-0 text-[#C5A66A]" aria-hidden="true" />
                <span>{factor}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 border-t border-[#F1EEE8]/12 pt-4 text-xs uppercase tracking-[0.18em] text-[#8A857C]">
          {active.cadence}
        </p>
      </div>
    </div>
  );
}
