'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ArrowUpRight, Check, Film, Layers, Monitor, ShoppingBag, Smartphone } from 'lucide-react';
import type { ServiceSlug } from '@/data/services';
import { cn } from '@/utils/cn';

export function ServiceDemonstration({ slug }: { slug: ServiceSlug }) {
  const [siteTab, setSiteTab] = useState<'dora' | 'aurastay'>('dora');
  const [productIdx, setProductIdx] = useState(0);
  const [bagCount, setBagCount] = useState(0);
  const [uiTab, setUiTab] = useState<'overview' | 'flows' | 'tokens'>('overview');
  const [brandSurface, setBrandSurface] = useState<'obsidian' | 'ivory'>('ivory');
  const [videoFormat, setVideoFormat] = useState<'widescreen' | 'reel'>('widescreen');

  if (slug === 'website-development') {
    const activeUrl =
      siteTab === 'dora' ? 'https://www.doraglobal.in' : 'https://hotel-management-lpu1.vercel.app';
    const desktopSrc =
      siteTab === 'dora' ? '/images/portfolio/dora-desktop.png' : '/images/portfolio/hospitality-desktop.png';

    return (
      <div className="overflow-hidden rounded-2xl border border-[#F1EEE8]/15 bg-[#0C0B0A] shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1EEE8]/10 bg-[#080808] px-4 py-3 text-xs">
          <div className="flex items-center gap-2">
            <Monitor size={14} className="text-[#C5A66A]" aria-hidden="true" />
            <span className="font-mono text-[11px] text-[#B8B3A8]">{activeUrl}</span>
          </div>
          <div className="flex gap-1.5 rounded-full border border-[#F1EEE8]/15 bg-[#121212] p-0.5">
            <button
              type="button"
              onClick={() => setSiteTab('dora')}
              className={cn(
                'rounded-full px-3 py-1 text-[11px] transition-colors',
                siteTab === 'dora'
                  ? 'bg-[#C5A66A] text-[#080808] font-medium'
                  : 'text-[#B8B3A8] hover:text-[#F1EEE8]'
              )}
            >
              Dora Research
            </button>
            <button
              type="button"
              onClick={() => setSiteTab('aurastay')}
              className={cn(
                'rounded-full px-3 py-1 text-[11px] transition-colors',
                siteTab === 'aurastay'
                  ? 'bg-[#C5A66A] text-[#080808] font-medium'
                  : 'text-[#B8B3A8] hover:text-[#F1EEE8]'
              )}
            >
              AuraStay Resort
            </button>
          </div>
        </div>

        <div className="relative aspect-[16/10] w-full bg-[#101010]">
          <Image
            src={desktopSrc}
            alt="Deployed responsive website preview"
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover object-top"
          />
          {siteTab === 'dora' && (
            <div className="pointer-events-none absolute right-4 bottom-4 hidden w-28 overflow-hidden rounded-xl border-2 border-[#080808] shadow-2xl sm:block">
              <div className="relative aspect-[9/19] w-full">
                <Image
                  src="/images/portfolio/dora-mobile.png"
                  alt="Mobile responsive layout"
                  fill
                  sizes="120px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (slug === 'ecommerce') {
    const editions = [
      { name: 'Signature Ceramic Vase', note: 'Handcrafted Matte Stone Finish' },
      { name: 'Home Fragrance Gift Set', note: 'Curated Four-Piece Presentation Box' },
      { name: 'Everyday Dining Collection', note: 'Durable Kiln-Fired Glaze' },
    ];
    const current = editions[productIdx];

    return (
      <div className="overflow-hidden rounded-2xl border border-[#F1EEE8]/15 bg-[#0C0B0A] text-[#F1EEE8] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#F1EEE8]/10 bg-[#080808] px-5 py-3 text-xs">
          <span className="font-[family-name:var(--v2-font-display)] uppercase tracking-[0.2em] text-[#C5A66A]">
            Online Store Demo
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#F1EEE8]">
            <ShoppingBag size={13} className="text-[#C5A66A]" aria-hidden="true" />
            <span>Cart ({bagCount})</span>
          </span>
        </div>

        <div className="grid sm:grid-cols-12">
          <div className="relative min-h-[240px] sm:col-span-6">
            <Image
              src="/images/services/ecommerce-storefront-showcase.webp"
              alt="Luxury D2C product showcase"
              fill
              sizes="(max-width: 1024px) 100vw, 30vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-between space-y-5 p-6 sm:col-span-6">
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#C5A66A]">
                Collection 01
              </p>
              <h4 className="font-[family-name:var(--v2-font-editorial)] text-3xl text-[#F1EEE8]">
                {current.name}
              </h4>
              <p className="text-xs text-[#B8B3A8]">{current.note}</p>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#8A857C]">
                Select Variant
              </p>
              <div className="flex flex-col gap-1.5">
                {editions.map((ed, idx) => (
                  <button
                    key={ed.name}
                    type="button"
                    onClick={() => setProductIdx(idx)}
                    className={cn(
                      'rounded-lg border px-3 py-2 text-left text-xs transition-colors',
                      productIdx === idx
                        ? 'border-[#C5A66A] bg-[#C5A66A]/15 text-[#F1EEE8]'
                        : 'border-[#F1EEE8]/10 bg-[#121212] text-[#B8B3A8] hover:border-[#F1EEE8]/25'
                    )}
                  >
                    {ed.name}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setBagCount((c) => c + 1)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C5A66A] py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#DFC793]"
            >
              <span>{bagCount > 0 ? 'Add Another to Cart' : 'Add to Cart'}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'ui-ux') {
    const tabPanels = {
      overview: {
        title: 'Clean Workspace & Easy Navigation',
        rows: [
          { label: 'Clear Screen Layout', status: 'Structured' },
          { label: 'Easy to Read & Navigate', status: 'Accessible' },
          { label: 'Phone, Tablet & Desktop', status: 'Responsive' },
        ],
      },
      flows: {
        title: 'Guided Booking & Sign-Up Steps',
        rows: [
          { label: 'Step 01 · Choose Service', status: 'Interactive' },
          { label: 'Step 02 · Helpful Form Hints', status: 'Instant Check' },
          { label: 'Step 03 · Quick Enquiry Sent', status: 'Confirmed' },
        ],
      },
      tokens: {
        title: 'Consistent Visual Style',
        rows: [
          { label: 'Brand Colours', status: 'Obsidian & Ivory' },
          { label: 'Readable Text Sizes', status: 'Every Screen' },
          { label: 'Smooth Page Feel', status: 'Light & Fast' },
        ],
      },
    };

    const panel = tabPanels[uiTab];

    return (
      <div className="overflow-hidden rounded-2xl border border-[#F1EEE8]/15 bg-[#0C0B0A] text-[#F1EEE8] shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1EEE8]/10 bg-[#080808] px-5 py-3 text-xs">
          <div className="flex items-center gap-2">
            <Layers size={14} className="text-[#C5A66A]" aria-hidden="true" />
            <span className="font-[family-name:var(--v2-font-display)] uppercase tracking-[0.18em]">
              App &amp; Portal Design
            </span>
          </div>
          <div className="flex gap-1.5">
            {(['overview', 'flows', 'tokens'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setUiTab(t)}
                className={cn(
                  'rounded-full px-3 py-1 text-[11px] capitalize transition-colors',
                  uiTab === t
                    ? 'bg-[#C5A66A] text-[#080808] font-medium'
                    : 'bg-[#151515] text-[#B8B3A8] hover:text-[#F1EEE8]'
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-12">
          <div className="space-y-4 p-6 sm:col-span-7">
            <p className="text-xs uppercase tracking-[0.18em] text-[#C5A66A]">Active Module</p>
            <h4 className="font-[family-name:var(--v2-font-editorial)] text-2xl text-[#F1EEE8]">
              {panel.title}
            </h4>
            <div className="space-y-2.5 pt-2">
              {panel.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-xl border border-[#F1EEE8]/10 bg-[#121212] px-4 py-3 text-xs"
                >
                  <span className="text-[#F1EEE8]">{row.label}</span>
                  <span className="inline-flex items-center gap-1 text-[#C5A66A]">
                    <Check size={12} aria-hidden="true" />
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative min-h-[220px] border-t border-[#F1EEE8]/10 sm:col-span-5 sm:border-t-0 sm:border-l">
            <Image
              src="/images/services/uiux-dashboard-environment.webp"
              alt="SaaS and portal dashboard interface across desktop and mobile screens"
              fill
              sizes="(max-width: 1024px) 100vw, 25vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'branding') {
    const isIvory = brandSurface === 'ivory';
    return (
      <div className="overflow-hidden rounded-2xl border border-[#F1EEE8]/15 bg-[#0C0B0A] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#F1EEE8]/10 bg-[#080808] px-5 py-3 text-xs">
          <span className="font-[family-name:var(--v2-font-display)] uppercase tracking-[0.18em] text-[#C5A66A]">
            Brand Style Preview
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setBrandSurface('ivory')}
              className={cn(
                'rounded-full px-3 py-1 text-[11px]',
                isIvory ? 'bg-[#F1EEE8] text-[#080808] font-medium' : 'text-[#B8B3A8]'
              )}
            >
              Light Surface
            </button>
            <button
              type="button"
              onClick={() => setBrandSurface('obsidian')}
              className={cn(
                'rounded-full px-3 py-1 text-[11px]',
                !isIvory ? 'bg-[#C5A66A] text-[#080808] font-medium' : 'text-[#B8B3A8]'
              )}
            >
              Dark Surface
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-12">
          <div className="relative min-h-[240px] sm:col-span-6">
            <Image
              src="/images/portfolio/cafe-menu-desktop.png"
              alt="Café Aroma brand direction"
              fill
              sizes="(max-width: 1024px) 100vw, 30vw"
              className="object-cover object-top"
            />
          </div>
          <div
            className={cn(
              'flex flex-col justify-between p-6 transition-colors sm:col-span-6',
              isIvory ? 'bg-[#F1EEE8] text-[#080808]' : 'bg-[#101010] text-[#F1EEE8]'
            )}
          >
            <span
              className={cn(
                'font-[family-name:var(--v2-font-display)] text-[11px] uppercase tracking-[0.2em]',
                isIvory ? 'text-[#7C5E28]' : 'text-[#C5A66A]'
              )}
            >
              Typography &amp; Palette
            </span>
            <div className="my-4 space-y-1">
              <p className="font-[family-name:var(--v2-font-editorial)] text-4xl leading-none">
                Brand Craft
              </p>
              <p className={cn('text-xs', isIvory ? 'text-[#44403A]' : 'text-[#B8B3A8]')}>
                Coordinated Fonts &amp; Colours
              </p>
            </div>
            <div className="grid grid-cols-4 gap-2">
              <div className="h-7 rounded bg-[#080808] border border-white/15" />
              <div className="h-7 rounded bg-[#C5A66A]" />
              <div className="h-7 rounded bg-[#F1EEE8] border border-black/15" />
              <div className="h-7 rounded bg-[#222222]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#F1EEE8]/15 bg-[#0C0B0A] text-[#F1EEE8] shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1EEE8]/10 bg-[#080808] px-5 py-3 text-xs">
        <div className="flex items-center gap-2">
          <Film size={14} className="text-[#C5A66A]" aria-hidden="true" />
          <span className="font-[family-name:var(--v2-font-display)] uppercase tracking-[0.18em]">
            Video Formats
          </span>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setVideoFormat('widescreen')}
            className={cn(
              'inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px]',
              videoFormat === 'widescreen'
                ? 'bg-[#C5A66A] text-[#080808] font-medium'
                : 'bg-[#151515] text-[#B8B3A8]'
            )}
          >
            <Monitor size={11} aria-hidden="true" />
            <span>16:9 Website Video</span>
          </button>
          <button
            type="button"
            onClick={() => setVideoFormat('reel')}
            className={cn(
              'inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px]',
              videoFormat === 'reel'
                ? 'bg-[#C5A66A] text-[#080808] font-medium'
                : 'bg-[#151515] text-[#B8B3A8]'
            )}
          >
            <Smartphone size={11} aria-hidden="true" />
            <span>9:16 Reel</span>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-center bg-[#080808] p-5">
        <div
          className={cn(
            'relative overflow-hidden rounded-xl border border-[#C5A66A]/35 transition-all duration-300',
            videoFormat === 'widescreen' ? 'aspect-[16/9] w-full' : 'aspect-[9/16] w-48'
          )}
        >
          <Image
            src="/images/services/video-creative-production.webp"
            alt="Cinema camera and dark studio lighting rig"
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-[#080808]/80 px-4 py-2.5 text-[11px]">
            <span className="text-[#C5A66A]">
              {videoFormat === 'widescreen' ? 'Website & Brand Film' : 'Instagram & YouTube Short'}
            </span>
            <span className="text-[#B8B3A8]">Full HD &amp; 4K</span>
          </div>
        </div>
      </div>
    </div>
  );
}
