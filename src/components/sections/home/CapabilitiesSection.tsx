'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { services, type ServiceSlug } from '@/data/services';
import { tokens } from '@/styles/tokens';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { PageContainer } from '@/components/layout/PageContainer';
import { cn } from '@/utils/cn';

function CapabilityVisualStage({ slug }: { slug: ServiceSlug }) {
  if (slug === 'website-development') {
    return (
      <div className="relative h-64 w-full overflow-hidden bg-[#121212] p-4 sm:h-72">
        <div className="relative h-full w-[86%] overflow-hidden rounded-lg border border-[#F1EEE8]/15 shadow-xl">
          <Image
            src="/images/portfolio/dora-desktop.png"
            alt="Responsive web flagship desktop architecture"
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover object-top"
          />
        </div>
        <div className="absolute right-4 bottom-3 w-[25%] overflow-hidden rounded-xl border-2 border-[#080808] shadow-2xl">
          <div className="relative aspect-[9/19] w-full">
            <Image
              src="/images/portfolio/dora-mobile.png"
              alt="Responsive web flagship mobile breakpoint"
              fill
              sizes="120px"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'ecommerce') {
    return (
      <div className="grid h-64 w-full grid-cols-12 gap-3 overflow-hidden bg-[#0D0C0B] p-4 sm:h-72">
        <div className="relative col-span-7 overflow-hidden rounded-xl border border-[#F1EEE8]/15">
          <Image
            src="/images/services/ecommerce-product-direction.webp"
            alt="Luxury e-commerce storefront still life"
            fill
            sizes="(max-width: 1024px) 60vw, 28vw"
            className="object-cover"
          />
        </div>
        <div className="col-span-5 flex flex-col justify-between rounded-xl border border-[#C5A66A]/30 bg-[#141311] p-4">
          <span className="font-[family-name:var(--v2-font-display)] text-[10px] uppercase tracking-[0.2em] text-[#C5A66A]">
            Online Store
          </span>
          <div className="space-y-1.5">
            <p className="font-[family-name:var(--v2-font-editorial)] text-2xl text-[#F1EEE8]">
              Signature Ceramic Set
            </p>
            <p className="text-[11px] text-[#B8B3A8]">Clear Product Page · Quick Cart</p>
          </div>
          <div className="rounded-full bg-[#C5A66A] py-1.5 text-center text-[10px] font-semibold uppercase tracking-wider text-[#080808]">
            Order Now
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'ui-ux') {
    return (
      <div className="flex h-64 w-full flex-col justify-between overflow-hidden bg-[#0D0C0B] p-5 sm:h-72">
        <div className="flex items-center justify-between border-b border-[#F1EEE8]/10 pb-3 text-[11px]">
          <span className="font-[family-name:var(--v2-font-display)] uppercase tracking-[0.18em] text-[#C5A66A]">
            Client Portal &amp; App UI
          </span>
          <span className="text-[#8A857C]">Clear Everyday Tools</span>
        </div>

        <div className="grid grid-cols-12 gap-3 py-3">
          <div className="col-span-7 flex flex-col justify-between rounded-xl border border-[#F1EEE8]/12 bg-[#141311] p-3.5">
            <div className="flex items-center justify-between text-[11px] text-[#B8B3A8]">
              <span>Booking &amp; Account Flow</span>
              <span className="text-[#C5A66A]">Active</span>
            </div>
            <div className="my-3 space-y-2">
              <div className="flex items-center justify-between rounded-lg bg-[#080808] px-3 py-2 text-xs">
                <span className="text-[#F1EEE8]">Easy Navigation</span>
                <span className="text-[#C5A66A]">Clear</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#080808] px-3 py-2 text-xs">
                <span className="text-[#F1EEE8]">Consistent Layout</span>
                <span className="text-[#B8B3A8]">Tailored</span>
              </div>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#222222]">
              <div className="h-full w-3/4 bg-[#C5A66A]" />
            </div>
          </div>

          <div className="relative col-span-5 overflow-hidden rounded-xl border border-[#F1EEE8]/15">
            <Image
              src="/images/industries/technology-digital-workspace.webp"
              alt="Minimalist product engineering workspace"
              fill
              sizes="180px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'branding') {
    return (
      <div className="grid h-64 w-full grid-cols-12 gap-3 overflow-hidden bg-[#181512] p-4 sm:h-72">
        <div className="relative col-span-7 overflow-hidden rounded-lg border border-[#F1EEE8]/15">
          <Image
            src="/images/portfolio/cafe-menu-desktop.png"
            alt="Café Aroma brand identity and visual direction"
            fill
            sizes="(max-width: 1024px) 60vw, 28vw"
            className="object-cover object-top"
          />
        </div>
        <div className="col-span-5 flex flex-col justify-between rounded-lg bg-[#F1EEE8] p-4 text-[#080808]">
          <span className="font-[family-name:var(--v2-font-display)] text-[10px] uppercase tracking-[0.2em] text-[#7C5E28]">
            Brand Guide
          </span>
          <div>
            <p className="font-[family-name:var(--v2-font-editorial)] text-2xl leading-none">
              Aa Bb Cc
            </p>
            <p className="mt-1 text-[11px] text-[#44403A]">Typography &amp; Palette</p>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <div className="h-5 rounded bg-[#080808]" />
            <div className="h-5 rounded bg-[#C5A66A]" />
            <div className="h-5 rounded border border-[#080808]/20 bg-[#DFD7C8]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-64 w-full items-end overflow-hidden bg-[#0A0908] p-5 sm:h-72">
      <Image
        src="/images/services/video-creative-production.webp"
        alt="Cinema camera rig and dark studio production lighting"
        fill
        sizes="(max-width: 1024px) 100vw, 45vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, rgba(8,8,8,0.15) 0%, rgba(8,8,8,0.88) 100%)',
        }}
      />
      <div className="relative z-10 flex w-full items-end justify-between text-xs">
        <div>
          <p className="font-[family-name:var(--v2-font-display)] uppercase tracking-[0.2em] text-[#C5A66A]">
            Video &amp; Reels
          </p>
          <p className="font-[family-name:var(--v2-font-editorial)] text-2xl text-[#F1EEE8]">
            Brand Films &amp; Social Reels
          </p>
        </div>
        <span className="rounded-full border border-[#F1EEE8]/25 bg-[#080808]/80 px-3 py-1 text-[11px] text-[#F1EEE8]">
          Ready to Publish
        </span>
      </div>
    </div>
  );
}

export function CapabilitiesSection() {
  const [activeSlug, setActiveSlug] = useState<ServiceSlug>(
    services[0]?.slug ?? 'website-development'
  );
  const activeService = services.find((s) => s.slug === activeSlug) ?? services[0];
  const reducedMotion = useReducedMotionPref();

  return (
    <section
      id="capabilities"
      className="surface-ivory-editorial relative py-16 text-[#080808] sm:py-20 lg:py-24"
    >
      <PageContainer size="wide">
        <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-3 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.26em] text-[#7C5E28]">
              <span className="text-[#6F6A61]">03</span>
              <span aria-hidden="true" className="h-px w-6 bg-[#7C5E28]/60" />
              <span>What We Do</span>
            </div>
            <h2 className="font-[family-name:var(--v2-font-display)] text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#080808]">
              Thoughtful Design &amp;{' '}
              <span className="font-[family-name:var(--v2-font-editorial)] font-normal italic text-[#7C5E28]">
                Dependable Delivery.
              </span>
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 self-start border-b border-[#080808]/35 pb-1 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.18em] text-[#080808] transition-colors hover:border-[#7C5E28] hover:text-[#7C5E28] lg:self-auto"
          >
            <span>All Services</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Interactive Capability Selector */}
          <div className="divide-y divide-[#080808]/12 border-y border-[#080808]/12 lg:col-span-6">
            {services.map((service) => {
              const active = service.slug === activeService.slug;
              return (
                <button
                  key={service.slug}
                  type="button"
                  onMouseEnter={() => setActiveSlug(service.slug)}
                  onFocus={() => setActiveSlug(service.slug)}
                  onClick={() => setActiveSlug(service.slug)}
                  aria-pressed={active}
                  className={cn(
                    'flex w-full items-start justify-between gap-4 py-5 text-left transition-colors',
                    active ? 'text-[#080808]' : 'text-[#44403A] hover:text-[#080808]'
                  )}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          'font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.2em]',
                          active ? 'text-[#7C5E28]' : 'text-[#6F6A61]'
                        )}
                      >
                        {service.index}
                      </span>
                      <span className="font-[family-name:var(--v2-font-editorial)] text-3xl sm:text-4xl">
                        {service.title}
                      </span>
                    </div>
                    <p className="pl-7 text-xs uppercase tracking-[0.16em] text-[#6F6A61]">
                      {service.tagline}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className={cn(
                      'mt-2 h-2.5 w-2.5 shrink-0 rounded-full transition-colors',
                      active ? 'bg-[#7C5E28]' : 'bg-[#080808]/15'
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Interactive Distinct Visual Stage */}
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.slug}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{
                  duration: tokens.animation.durations.fast,
                  ease: tokens.animation.easings.luxury,
                }}
                className="overflow-hidden rounded-2xl border border-[#080808]/15 bg-[#080808] text-[#F1EEE8] shadow-2xl"
              >
                <CapabilityVisualStage slug={activeService.slug} />

                <div className="space-y-5 border-t border-[#F1EEE8]/10 p-6 sm:p-8">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-[family-name:var(--v2-font-display)] uppercase tracking-[0.2em] text-[#C5A66A]">
                      {activeService.index} · {activeService.shortTitle}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-[#B8B3A8]">
                    {activeService.description}
                  </p>

                  <ul className="grid gap-2 border-t border-[#F1EEE8]/10 pt-5 text-xs text-[#F1EEE8]/90 sm:grid-cols-2">
                    {activeService.deliverables.slice(0, 4).map((item) => (
                      <li key={item} className="leading-relaxed">
                        — {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between border-t border-[#F1EEE8]/10 pt-5">
                    <Link
                      href={`/services/${activeService.slug}`}
                      className="inline-flex items-center gap-1.5 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.18em] text-[#C5A66A] transition-colors hover:text-[#F1EEE8]"
                    >
                      <span>Explore {activeService.shortTitle}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </Link>
                    <Link
                      href="/contact"
                      className="text-xs uppercase tracking-[0.16em] text-[#B8B3A8] hover:text-[#F1EEE8]"
                    >
                      Request a Quote →
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
