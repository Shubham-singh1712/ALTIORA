'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Film,
  Layers,
  Monitor,
  Palette,
  ShoppingBag,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { getServiceBySlug } from '@/data/services';
import { visualAssets } from '@/data/assets';
import { tokens } from '@/styles/tokens';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { PageContainer } from '@/components/layout/PageContainer';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { RevealWrapper } from '@/components/animations/RevealWrapper';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/utils/cn';

const websiteExamples = [
  {
    id: 'dora',
    classification: 'Client Work',
    tone: 'gold' as const,
    name: 'Dora Global Research',
    sector: 'Market Research & Consulting',
    url: 'https://www.doraglobal.in',
    caseHref: '/work/dora-global-research',
    desktopSrc: visualAssets.doraDesktop.src,
    desktopAlt: visualAssets.doraDesktop.alt,
    mobileSrc: visualAssets.doraMobile.src,
    mobileAlt: visualAssets.doraMobile.alt,
    highlight: 'Clear service & industry pages designed so global clients understand capabilities quickly.',
  },
  {
    id: 'cafe',
    classification: 'Studio Product',
    tone: 'ivory' as const,
    name: 'Café Aroma & QR Menu',
    sector: 'Hospitality & Dining',
    url: 'https://cafe-menu-sooty-omega.vercel.app',
    caseHref: '/work/cafe-digital-menu-system',
    desktopSrc: visualAssets.cafeMenuDesktop.src,
    desktopAlt: visualAssets.cafeMenuDesktop.alt,
    mobileSrc: visualAssets.cafeMenuMobile.src,
    mobileAlt: visualAssets.cafeMenuMobile.alt,
    highlight: 'Warm dining website paired with a touchless mobile QR menu and WhatsApp enquiry buttons.',
  },
  {
    id: 'aurastay',
    classification: 'Interactive Demo',
    tone: 'graphite' as const,
    name: 'AuraStay Resort Demo',
    sector: 'Hotels & Resorts',
    url: 'https://hotel-management-lpu1.vercel.app',
    caseHref: '/work/hospitality-flagship-demo',
    desktopSrc: visualAssets.hospitalityDesktop.src,
    desktopAlt: visualAssets.hospitalityDesktop.alt,
    mobileSrc: null,
    mobileAlt: '',
    highlight: 'Atmospheric hotel showcase guiding guests straight toward direct room bookings.',
  },
] as const;

const storeProducts = [
  {
    name: 'Stoneware Room Mist · 100ml',
    detail: 'Matte Ceramic Bottle · Brushed Brass Atomizer',
    priceTag: 'Available in 3 Scents',
  },
  {
    name: 'Ceramic Serving Set',
    detail: 'Hand-Finished Tableware · Everyday Durable Glaze',
    priceTag: 'Set of 4 Pieces',
  },
  {
    name: 'Curated Gift Box Edition',
    detail: 'Rigid Ivory Keepsake Box · Custom Sleeve Packaging',
    priceTag: 'Ready to Ship',
  },
];

const appScreens = [
  {
    id: 'portal',
    label: 'Customer Portal',
    title: 'Clear Client Accounts & Booking Overview',
    items: [
      { name: 'Upcoming Appointments & Visits', status: 'Confirmed' },
      { name: 'Shared Invoices & Project Files', status: '1-Click Access' },
      { name: 'Direct Team Messages', status: 'Real Time' },
    ],
  },
  {
    id: 'tools',
    label: 'Booking & Calculators',
    title: 'Interactive Tools Built for Decisions',
    items: [
      { name: 'Room & Commission Recovery Estimator', status: 'Instant Result' },
      { name: 'Touchless QR Table Menu Browser', status: 'Fast on 4G' },
      { name: 'Course & Admission Step Finder', status: 'Mobile Ready' },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile Experience',
    title: 'Designed for One-Handed Phone Use',
    items: [
      { name: 'Readable Buttons & Clear Form Hints', status: 'Zero Pinching' },
      { name: 'Fast Screen Transitions', status: 'Smooth Scroll' },
      { name: 'Consistent Style Across Every Screen', status: 'Cohesive' },
    ],
  },
] as const;

const videoFormats = [
  {
    id: 'widescreen',
    label: '16:9 Website Film',
    title: 'Property & Brand Walkthrough Film',
    duration: '00:45 · Homepage & Hero Background',
    aspect: 'aspect-[16/9] w-full',
    src: visualAssets.hospitalityLuxuryResort.src,
    alt: 'Atmospheric evening boutique resort courtyard graded for widescreen website film',
    timelineNote: '00:00 Hook · 00:15 Space & Mood · 00:35 Direct Booking CTA',
  },
  {
    id: 'reel',
    label: '9:16 Social Reel',
    title: 'Instagram Reels & YouTube Shorts Cut',
    duration: '00:20 · Vertical Mobile Feed',
    aspect: 'aspect-[9/16] w-52 sm:w-56',
    src: visualAssets.retailLifestyleShowroom.src,
    alt: 'Curated lifestyle retail showroom vertical reel frame',
    timelineNote: '00:00 First-2s Stop · 00:08 Product Detail · 00:16 Offer Frame',
  },
  {
    id: 'square',
    label: '1:1 Campaign Cut',
    title: 'Product Launch & Ad Showcase',
    duration: '00:15 · Paid Campaigns & Feeds',
    aspect: 'aspect-square w-64 sm:w-72',
    src: visualAssets.ecommerceStorefrontShowcase.src,
    alt: 'Art-directed fragrance bottle and rigid packaging campaign cut',
    timelineNote: '00:00 Collection Reveal · 00:07 Unboxing Craft · 00:12 Shop Link',
  },
] as const;

export function ServiceExhibitionSections() {
  const reducedMotion = useReducedMotionPref();

  const webService = getServiceBySlug('website-development')!;
  const ecommerceService = getServiceBySlug('ecommerce')!;
  const uiuxService = getServiceBySlug('ui-ux')!;
  const brandingService = getServiceBySlug('branding')!;
  const videoService = getServiceBySlug('creative-content')!;

  const [activeSiteIdx, setActiveSiteIdx] = useState(0);
  const [selectedProductIdx, setSelectedProductIdx] = useState(0);
  const [cartCount, setCartCount] = useState(1);
  const [activeAppTab, setActiveAppTab] = useState<(typeof appScreens)[number]['id']>('portal');
  const [brandMode, setBrandMode] = useState<'ivory' | 'obsidian'>('ivory');
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);

  const activeSite = websiteExamples[activeSiteIdx];
  const activeProduct = storeProducts[selectedProductIdx];
  const activeAppScreen = appScreens.find((s) => s.id === activeAppTab) ?? appScreens[0];
  const activeVideo = videoFormats[activeVideoIdx];

  return (
    <>
      {/* 01 · WEBSITE PLANNING & DEVELOPMENT — Multi-Style Responsive Theater (Warm Ivory) */}
      <section
        id={webService.slug}
        className="surface-ivory-editorial scroll-mt-24 py-16 text-[#080808] sm:py-20 lg:py-24"
      >
        <PageContainer size="wide">
          <div className="mb-10 grid items-end gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="inline-flex items-center gap-3 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#7C5E28]">
                <span>{webService.index}</span>
                <span aria-hidden="true" className="h-px w-6 bg-[#7C5E28]/60" />
                <span>{webService.shortTitle}</span>
              </div>
              <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl leading-[1.06] sm:text-5xl">
                {webService.title}
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-[#44403A] sm:text-base">
                {webService.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 lg:col-span-4 lg:justify-end">
              <Link
                href={`/services/${webService.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#080808] px-6 py-3 font-[family-name:var(--v2-font-display)] text-xs font-medium uppercase tracking-[0.18em] text-[#F1EEE8] transition-colors hover:bg-[#222222]"
              >
                <span>See {webService.shortTitle}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="text-xs uppercase tracking-[0.18em] text-[#080808] underline underline-offset-4 hover:text-[#7C5E28]"
              >
                Request a Quote
              </Link>
            </div>
          </div>

          {/* Multi-Style Website Exhibition Stage */}
          <div className="overflow-hidden rounded-2xl border border-[#080808]/15 bg-[#0B0B0A] text-[#F1EEE8] shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1EEE8]/10 bg-[#080808] px-5 py-3.5">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Website style examples">
                {websiteExamples.map((ex, idx) => {
                  const selected = idx === activeSiteIdx;
                  return (
                    <button
                      key={ex.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveSiteIdx(idx)}
                      className={cn(
                        'rounded-full px-3.5 py-1.5 text-xs transition-colors',
                        selected
                          ? 'bg-[#C5A66A] font-medium text-[#080808]'
                          : 'border border-[#F1EEE8]/15 bg-[#121212] text-[#B8B3A8] hover:text-[#F1EEE8]'
                      )}
                    >
                      {ex.classification}: {ex.name}
                    </button>
                  );
                })}
              </div>

              <span className="font-mono text-[11px] text-[#B8B3A8]">{activeSite.url}</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSite.id}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{
                  duration: tokens.animation.durations.fast,
                  ease: tokens.animation.easings.luxury,
                }}
                className="grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12"
              >
                <div className="relative lg:col-span-8">
                  <div className="overflow-hidden rounded-xl border border-[#F1EEE8]/15 bg-[#121212] shadow-xl">
                    <div className="flex items-center justify-between border-b border-[#F1EEE8]/10 bg-[#080808] px-4 py-2 text-[11px]">
                      <span className="text-[#B8B3A8]">Desktop Preview · 1440px</span>
                      <Badge tone={activeSite.tone}>{activeSite.classification}</Badge>
                    </div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={activeSite.desktopSrc}
                        alt={activeSite.desktopAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>

                  {activeSite.mobileSrc && (
                    <div className="mt-4 w-36 overflow-hidden rounded-2xl border-4 border-[#080808] bg-[#141414] shadow-2xl sm:mt-0 sm:w-40 lg:absolute lg:-right-4 lg:-bottom-4">
                      <div className="relative aspect-[9/19] w-full">
                        <Image
                          src={activeSite.mobileSrc}
                          alt={activeSite.mobileAlt}
                          fill
                          sizes="160px"
                          className="object-cover object-top"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-5 lg:col-span-4 lg:pl-4">
                  <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.2em] text-[#C5A66A]">
                    {activeSite.sector}
                  </p>
                  <h3 className="font-[family-name:var(--v2-font-editorial)] text-3xl text-[#F1EEE8]">
                    {activeSite.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#B8B3A8]">{activeSite.highlight}</p>

                  <div className="flex flex-wrap gap-4 border-t border-[#F1EEE8]/12 pt-5 text-xs">
                    <Link
                      href={activeSite.caseHref}
                      className="inline-flex items-center gap-1.5 font-[family-name:var(--v2-font-display)] uppercase tracking-[0.16em] text-[#C5A66A] hover:text-[#F1EEE8]"
                    >
                      <span>See Project Details</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </Link>
                    <a
                      href={activeSite.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-[family-name:var(--v2-font-display)] uppercase tracking-[0.16em] text-[#F1EEE8] hover:text-[#C5A66A]"
                    >
                      <span>Visit Live Site</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Deliverables & Business Fit */}
          <div className="mt-10 grid gap-8 border-t border-[#080808]/12 pt-8 lg:grid-cols-12">
            <ul className="grid gap-3 text-sm text-[#080808] sm:grid-cols-2 lg:col-span-7">
              {webService.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                  <Check size={14} className="mt-1 shrink-0 text-[#7C5E28]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="space-y-2 rounded-xl border border-[#080808]/12 bg-[#E8E1D3] p-5 lg:col-span-5">
              <p className="font-[family-name:var(--v2-font-display)] text-[11px] uppercase tracking-[0.2em] text-[#7C5E28]">
                Ideal For
              </p>
              <ul className="space-y-1.5 text-xs leading-relaxed text-[#44403A]">
                {webService.idealFor.map((fit) => (
                  <li key={fit}>— {fit}</li>
                ))}
              </ul>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 02 · ONLINE STORES FOR YOUR BUSINESS — Asymmetric Storefront & Cart Showcase (Obsidian Lit) */}
      <section
        id={ecommerceService.slug}
        className="surface-obsidian-lit scroll-mt-24 py-16 text-[#F1EEE8] sm:py-20 lg:py-24"
      >
        <PageContainer size="wide">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <div className="inline-flex items-center gap-3 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#C5A66A]">
                <span>{ecommerceService.index}</span>
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A66A]/60" />
                <span>{ecommerceService.shortTitle}</span>
              </div>

              <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl leading-[1.06] sm:text-5xl">
                {ecommerceService.title}
              </h2>

              <p className="text-sm leading-relaxed text-[#B8B3A8] sm:text-base">
                {ecommerceService.description}
              </p>

              <ImageReveal className="overflow-hidden rounded-2xl border border-[#F1EEE8]/15 bg-[#121212] shadow-xl">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={visualAssets.ecommerceStorefrontShowcase.src}
                    alt={visualAssets.ecommerceStorefrontShowcase.alt}
                    fill
                    sizes={visualAssets.ecommerceStorefrontShowcase.responsiveBehavior.sizes}
                    className="object-cover object-center"
                  />
                </div>
              </ImageReveal>

              <ul className="grid gap-2.5 pt-2 text-sm text-[#E3DED3] sm:grid-cols-2">
                {ecommerceService.deliverables.slice(0, 4).map((item) => (
                  <li key={item} className="leading-relaxed">
                    — {item}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={`/services/${ecommerceService.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C5A66A] px-6 py-3 font-[family-name:var(--v2-font-display)] text-xs font-medium uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#DFC793]"
                >
                  <span>See {ecommerceService.shortTitle}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="text-xs uppercase tracking-[0.18em] text-[#B8B3A8] underline underline-offset-4 hover:text-[#C5A66A]"
                >
                  Request a Quote
                </Link>
              </div>
            </div>

            {/* Interactive Mobile & Storefront Product Ordering Demo */}
            <RevealWrapper className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#C5A66A]/35 bg-[#0D0C0B] shadow-2xl">
                <div className="flex items-center justify-between border-b border-[#F1EEE8]/10 bg-[#080808] px-5 py-3.5 text-xs">
                  <span className="font-[family-name:var(--v2-font-display)] uppercase tracking-[0.18em] text-[#C5A66A]">
                    Interactive Online Storefront
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F1EEE8]/15 px-3 py-1 text-[#F1EEE8]">
                    <ShoppingBag size={12} className="text-[#C5A66A]" aria-hidden="true" />
                    <span>Cart ({cartCount})</span>
                  </span>
                </div>

                <div className="grid sm:grid-cols-12">
                  <div className="relative min-h-[260px] sm:col-span-6">
                    <Image
                      src={visualAssets.ecommerceProductDirection.src}
                      alt={visualAssets.ecommerceProductDirection.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 28vw"
                      className="object-cover object-center"
                    />
                  </div>

                  <div className="flex flex-col justify-between space-y-5 p-6 sm:col-span-6">
                    <div className="space-y-1.5">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#C5A66A]">
                        Product Page Preview
                      </p>
                      <h3 className="font-[family-name:var(--v2-font-editorial)] text-3xl text-[#F1EEE8]">
                        {activeProduct.name}
                      </h3>
                      <p className="text-xs text-[#B8B3A8]">{activeProduct.detail}</p>
                    </div>

                    <div className="space-y-2">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#8A857C]">
                        Choose Option
                      </p>
                      <div className="space-y-1.5">
                        {storeProducts.map((item, idx) => (
                          <button
                            key={item.name}
                            type="button"
                            onClick={() => setSelectedProductIdx(idx)}
                            className={cn(
                              'flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition-colors',
                              selectedProductIdx === idx
                                ? 'border-[#C5A66A] bg-[#C5A66A]/15 text-[#F1EEE8]'
                                : 'border-[#F1EEE8]/10 bg-[#141312] text-[#B8B3A8] hover:border-[#F1EEE8]/25'
                            )}
                          >
                            <span className="truncate">{item.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2.5 border-t border-[#F1EEE8]/10 pt-4">
                      <button
                        type="button"
                        onClick={() => setCartCount((c) => c + 1)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C5A66A] py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#DFC793]"
                      >
                        <span>Add to Shopping Cart</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </button>
                      <p className="text-center text-[11px] text-[#8A857C]">
                        UPI · Cards · COD &amp; WhatsApp Order Ready
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </RevealWrapper>
          </div>
        </PageContainer>
      </section>

      {/* 03 · APPS & DIGITAL PLATFORMS — Wide Interface Theater + Interactive Flows (Graphite Atelier) */}
      <section
        id={uiuxService.slug}
        className="surface-graphite-atelier scroll-mt-24 py-16 text-[#F1EEE8] sm:py-20 lg:py-24"
      >
        <PageContainer size="wide">
          <div className="mb-10 grid items-end gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="inline-flex items-center gap-3 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#C5A66A]">
                <span>{uiuxService.index}</span>
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A66A]/60" />
                <span>{uiuxService.shortTitle}</span>
              </div>
              <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl sm:text-5xl">
                {uiuxService.title}
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-[#B8B3A8] sm:text-base">
                {uiuxService.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 lg:col-span-4 lg:justify-end">
              <Link
                href={`/services/${uiuxService.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#C5A66A] px-6 py-3 font-[family-name:var(--v2-font-display)] text-xs font-medium uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#DFC793]"
              >
                <span>See {uiuxService.shortTitle}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="text-xs uppercase tracking-[0.18em] text-[#B8B3A8] underline underline-offset-4 hover:text-[#C5A66A]"
              >
                Request a Quote
              </Link>
            </div>
          </div>

          <div className="grid items-stretch gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ImageReveal className="h-full overflow-hidden rounded-2xl border border-[#F1EEE8]/15 bg-[#0A0A0A] shadow-2xl">
                <div className="relative aspect-[16/9] h-full w-full">
                  <Image
                    src={visualAssets.uiuxDashboardEnvironment.src}
                    alt={visualAssets.uiuxDashboardEnvironment.alt}
                    fill
                    sizes={visualAssets.uiuxDashboardEnvironment.responsiveBehavior.sizes}
                    className="object-cover object-center"
                  />
                </div>
              </ImageReveal>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#F1EEE8]/15 bg-[#080808] p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2 border-b border-[#F1EEE8]/10 pb-4">
                  <span className="inline-flex items-center gap-2 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.18em] text-[#C5A66A]">
                    <Layers size={14} aria-hidden="true" />
                    <span>Interface Switcher</span>
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {appScreens.map((screen) => (
                    <button
                      key={screen.id}
                      type="button"
                      onClick={() => setActiveAppTab(screen.id)}
                      className={cn(
                        'rounded-full px-3 py-1.5 text-xs transition-colors',
                        activeAppTab === screen.id
                          ? 'bg-[#C5A66A] font-medium text-[#080808]'
                          : 'bg-[#141414] text-[#B8B3A8] hover:text-[#F1EEE8]'
                      )}
                    >
                      {screen.label}
                    </button>
                  ))}
                </div>

                <div className="space-y-3 pt-2">
                  <h3 className="font-[family-name:var(--v2-font-editorial)] text-2xl text-[#F1EEE8]">
                    {activeAppScreen.title}
                  </h3>
                  <div className="space-y-2.5">
                    {activeAppScreen.items.map((row) => (
                      <div
                        key={row.name}
                        className="flex items-center justify-between rounded-xl border border-[#F1EEE8]/10 bg-[#121212] px-4 py-3 text-xs"
                      >
                        <span className="text-[#F1EEE8]">{row.name}</span>
                        <span className="inline-flex items-center gap-1 text-[#C5A66A]">
                          <Check size={12} aria-hidden="true" />
                          <span>{row.status}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <p className="mt-6 border-t border-[#F1EEE8]/10 pt-4 text-xs text-[#8A857C]">
                Built for SaaS founders, coaching &amp; healthcare portals, and interactive business tools.
              </p>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 04 · BRANDING & VISUAL IDENTITY — Editorial Specimen & Collateral Spread (Warm Ivory) */}
      <section
        id={brandingService.slug}
        className="surface-ivory-editorial scroll-mt-24 py-16 text-[#080808] sm:py-20 lg:py-24"
      >
        <PageContainer size="wide">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Editorial Brand Specimen + Real Stationery/Application Pairing */}
            <div className="space-y-5 lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#080808]/15 bg-[#0C0B0A] shadow-2xl">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1EEE8]/10 bg-[#080808] px-5 py-3 text-xs text-[#F1EEE8]">
                  <span className="inline-flex items-center gap-2 font-[family-name:var(--v2-font-display)] uppercase tracking-[0.18em] text-[#C5A66A]">
                    <Palette size={13} aria-hidden="true" />
                    <span>Brand Identity Specimen</span>
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setBrandMode('ivory')}
                      className={cn(
                        'rounded-full px-3 py-1 text-[11px]',
                        brandMode === 'ivory'
                          ? 'bg-[#F1EEE8] font-medium text-[#080808]'
                          : 'text-[#B8B3A8]'
                      )}
                    >
                      Light Stationery
                    </button>
                    <button
                      type="button"
                      onClick={() => setBrandMode('obsidian')}
                      className={cn(
                        'rounded-full px-3 py-1 text-[11px]',
                        brandMode === 'obsidian'
                          ? 'bg-[#C5A66A] font-medium text-[#080808]'
                          : 'text-[#B8B3A8]'
                      )}
                    >
                      Dark Digital
                    </button>
                  </div>
                </div>

                <div
                  className={cn(
                    'grid gap-6 p-6 transition-colors sm:grid-cols-12 sm:p-8',
                    brandMode === 'ivory'
                      ? 'bg-[#F1EEE8] text-[#080808]'
                      : 'bg-[#101010] text-[#F1EEE8]'
                  )}
                >
                  <div className="flex flex-col justify-between space-y-6 sm:col-span-6">
                    <div>
                      <p
                        className={cn(
                          'font-[family-name:var(--v2-font-display)] text-[11px] uppercase tracking-[0.22em]',
                          brandMode === 'ivory' ? 'text-[#7C5E28]' : 'text-[#C5A66A]'
                        )}
                      >
                        Typography &amp; Mark
                      </p>
                      <p className="mt-3 font-[family-name:var(--v2-font-editorial)] text-5xl leading-none">
                        Aa Bb Cc
                      </p>
                      <p
                        className={cn(
                          'mt-2 text-xs',
                          brandMode === 'ivory' ? 'text-[#44403A]' : 'text-[#B8B3A8]'
                        )}
                      >
                        Coordinated Headline &amp; Body Fonts
                      </p>
                    </div>

                    <div className="grid grid-cols-4 gap-2">
                      <div className="h-9 rounded-lg border border-black/10 bg-[#080808]" />
                      <div className="h-9 rounded-lg bg-[#C5A66A]" />
                      <div className="h-9 rounded-lg border border-black/15 bg-[#F1EEE8]" />
                      <div className="h-9 rounded-lg bg-[#222222]" />
                    </div>
                  </div>

                  {/* Stationery / Print Business Card Preview */}
                  <div className="flex flex-col justify-between rounded-xl border border-current/15 p-5 sm:col-span-6">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] opacity-70">
                      <span>Brand Stationery</span>
                      <span>Print &amp; Web</span>
                    </div>
                    <div className="my-5 space-y-1">
                      <div className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#C5A66A]/60 text-xs text-[#C5A66A]">
                        ◆
                      </div>
                      <p className="pt-2 font-[family-name:var(--v2-font-display)] text-sm tracking-[0.24em] uppercase">
                        Signature Monogram
                      </p>
                    </div>
                    <p className="text-[11px] opacity-75">
                      Consistent across logos, visiting cards, menus, packaging, and web pages.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="overflow-hidden rounded-xl border border-[#080808]/12 bg-[#E5DEC9]">
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={visualAssets.ecommerceStorefrontShowcase.src}
                      alt="Rigid cream packaging box and branded stoneware vessels"
                      fill
                      sizes="(max-width: 1024px) 100vw, 28vw"
                      className="object-cover object-center"
                    />
                  </div>
                  <p className="px-4 py-2.5 text-xs text-[#44403A]">
                    Packaging &amp; Physical Collateral
                  </p>
                </div>

                <Link
                  href="/work/cafe-digital-menu-system"
                  className="group overflow-hidden rounded-xl border border-[#080808]/12 bg-[#101010] text-[#F1EEE8]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={visualAssets.cafeMenuDesktop.src}
                      alt={visualAssets.cafeMenuDesktop.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 28vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="flex items-center justify-between px-4 py-2.5 text-xs text-[#E3DED3]">
                    <span>Studio Product: Café Aroma Branding</span>
                    <ArrowUpRight size={12} className="text-[#C5A66A]" aria-hidden="true" />
                  </p>
                </Link>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5 lg:pl-4">
              <div className="inline-flex items-center gap-3 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#7C5E28]">
                <span>{brandingService.index}</span>
                <span aria-hidden="true" className="h-px w-6 bg-[#7C5E28]/60" />
                <span>{brandingService.shortTitle}</span>
              </div>

              <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl sm:text-5xl">
                {brandingService.title}
              </h2>

              <p className="text-sm leading-relaxed text-[#44403A] sm:text-base">
                {brandingService.description}
              </p>

              <ul className="divide-y divide-[#080808]/12 border-y border-[#080808]/12 text-sm text-[#080808]">
                {brandingService.deliverables.map((item) => (
                  <li key={item} className="py-3 leading-relaxed">
                    — {item}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={`/services/${brandingService.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#080808] px-6 py-3 font-[family-name:var(--v2-font-display)] text-xs font-medium uppercase tracking-[0.18em] text-[#F1EEE8] transition-colors hover:bg-[#222222]"
                >
                  <span>See {brandingService.shortTitle}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="text-xs uppercase tracking-[0.18em] text-[#080808] underline underline-offset-4 hover:text-[#7C5E28]"
                >
                  Request a Quote
                </Link>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 05 · VIDEO & CREATIVE CONTENT — Atmospheric Studio & Multi-Format Frame Stage */}
      <section
        id={videoService.slug}
        className="relative scroll-mt-24 overflow-hidden bg-[#080808] py-20 text-[#F1EEE8] sm:py-24 lg:py-28"
      >
        {/* Full-bleed cinema rig backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src={visualAssets.videoCreativeProduction.src}
            alt={visualAssets.videoCreativeProduction.alt}
            fill
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,8,8,0.9) 0%, rgba(8,8,8,0.72) 50%, rgba(8,8,8,0.96) 100%)',
            }}
          />
        </div>

        <PageContainer size="wide" className="relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="inline-flex items-center gap-3 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#C5A66A]">
                <span>{videoService.index}</span>
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A66A]/60" />
                <span>{videoService.shortTitle}</span>
              </div>

              <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl sm:text-5xl">
                {videoService.title}
              </h2>

              <p className="text-sm leading-relaxed text-[#E3DED3] sm:text-base">
                {videoService.description}
              </p>

              <ul className="space-y-2.5 border-t border-[#F1EEE8]/15 pt-5 text-sm text-[#F1EEE8]/90">
                {videoService.deliverables.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={`/services/${videoService.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C5A66A] px-6 py-3 font-[family-name:var(--v2-font-display)] text-xs font-medium uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#DFC793]"
                >
                  <span>See {videoService.shortTitle}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="text-xs uppercase tracking-[0.18em] text-[#B8B3A8] underline underline-offset-4 hover:text-[#C5A66A]"
                >
                  Request a Quote
                </Link>
              </div>
            </div>

            {/* Interactive Multi-Format Film & Reel Timeline Preview */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#C5A66A]/35 bg-[#0A0908]/95 shadow-2xl backdrop-blur-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1EEE8]/10 bg-[#080808] px-5 py-3.5 text-xs">
                  <span className="inline-flex items-center gap-2 font-[family-name:var(--v2-font-display)] uppercase tracking-[0.18em] text-[#C5A66A]">
                    <Film size={14} aria-hidden="true" />
                    <span>Delivery Formats</span>
                  </span>

                  <div className="flex flex-wrap gap-1.5">
                    {videoFormats.map((fmt, idx) => (
                      <button
                        key={fmt.id}
                        type="button"
                        onClick={() => setActiveVideoIdx(idx)}
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] transition-colors',
                          activeVideoIdx === idx
                            ? 'bg-[#C5A66A] font-medium text-[#080808]'
                            : 'bg-[#141414] text-[#B8B3A8] hover:text-[#F1EEE8]'
                        )}
                      >
                        {fmt.id === 'widescreen' && <Monitor size={11} aria-hidden="true" />}
                        {fmt.id === 'reel' && <Smartphone size={11} aria-hidden="true" />}
                        {fmt.id === 'square' && <Sparkles size={11} aria-hidden="true" />}
                        <span>{fmt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex min-h-[340px] items-center justify-center bg-[#060605] p-6">
                  <div
                    className={cn(
                      'relative overflow-hidden rounded-xl border border-[#C5A66A]/35 transition-all duration-300',
                      activeVideo.aspect
                    )}
                  >
                    <Image
                      src={activeVideo.src}
                      alt={activeVideo.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(8,8,8,0.12) 0%, rgba(8,8,8,0.88) 100%)',
                      }}
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="font-[family-name:var(--v2-font-display)] text-[10px] uppercase tracking-[0.2em] text-[#C5A66A]">
                        {activeVideo.duration}
                      </p>
                      <p className="mt-1 font-[family-name:var(--v2-font-editorial)] text-2xl text-[#F1EEE8]">
                        {activeVideo.title}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Subtle Pacing Timeline Track */}
                <div className="space-y-2 border-t border-[#F1EEE8]/10 bg-[#080808] px-5 py-4">
                  <div className="flex h-1.5 overflow-hidden rounded-full bg-[#1D1C1A]">
                    <div className="w-1/4 bg-[#C5A66A]" />
                    <div className="mx-0.5 w-2/4 bg-[#C5A66A]/55" />
                    <div className="w-1/4 bg-[#C5A66A]/30" />
                  </div>
                  <p className="font-mono text-[11px] text-[#8A857C]">{activeVideo.timelineNote}</p>
                </div>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
