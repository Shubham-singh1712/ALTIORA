'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { visualAssets } from '@/data/assets';
import { services } from '@/data/services';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';

export function ServicesHero() {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotionPref();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const cardFloatY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  const backdrop = visualAssets.servicesStudioHero;

  return (
    <section
      ref={heroRef}
      aria-label="Services Hero"
      className="relative flex min-h-[86svh] flex-col justify-between overflow-hidden bg-[#080808] pt-8 pb-10 text-[#F1EEE8] sm:pt-12 sm:pb-12"
    >
      {/* Full-width cinematic studio production environment */}
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src={backdrop.src}
          alt={backdrop.alt}
          fill
          priority
          sizes={backdrop.responsiveBehavior.sizes}
          className="object-cover object-[center_45%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.68) 52%, rgba(8,8,8,0.28) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,8,8,0.68) 0%, rgba(8,8,8,0.2) 48%, rgba(8,8,8,0.96) 100%)',
          }}
        />
      </motion.div>

      <PageContainer size="wide" className="relative z-10 flex flex-1 flex-col justify-between gap-10">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />
          <p className="font-[family-name:var(--v2-font-display)] text-[11px] uppercase tracking-[0.22em] text-[#C5A66A]">
            Strategy · Design · Build · Launch
          </p>
        </div>

        {/* Asymmetric editorial headline + layered real project preview */}
        <div className="grid items-end gap-10 py-4 lg:grid-cols-12">
          <motion.div
            style={reducedMotion ? undefined : { y: copyY }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="inline-flex items-center gap-3 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.26em] text-[#C5A66A]">
              <span className="h-px w-8 bg-[#C5A66A]/70" aria-hidden="true" />
              <span>Our Services</span>
            </div>

            <h1 className="font-[family-name:var(--v2-font-display)] text-[clamp(2.45rem,5.4vw,4.95rem)] font-medium leading-[1.01] tracking-[-0.03em] text-[#F1EEE8]">
              Five Ways We Help Businesses{' '}
              <span className="font-[family-name:var(--v2-font-editorial)] font-normal italic text-[#C5A66A]">
                Grow.
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#E3DED3] sm:text-lg">
              From professional websites and online stores to custom apps, branding and creative content, we help businesses build a stronger digital presence.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <PrimaryButton href="/contact">
                <span>Start a Project</span>
                <ArrowRight size={14} aria-hidden="true" />
              </PrimaryButton>
              <SecondaryButton href="/work">See Live Work</SecondaryButton>
            </div>
          </motion.div>

          {/* Layered real interface showcase stack */}
          <motion.div
            style={reducedMotion ? undefined : { y: cardFloatY }}
            className="relative hidden lg:col-span-5 lg:block"
          >
            <Link
              href="/work/dora-global-research"
              className="group block overflow-hidden rounded-xl border border-[#C5A66A]/45 bg-[#0C0B0A]/90 shadow-2xl backdrop-blur-sm transition-colors hover:border-[#C5A66A]"
            >
              <div className="flex items-center justify-between border-b border-[#F1EEE8]/10 bg-[#080808] px-3.5 py-2 text-[11px]">
                <span className="font-mono text-[#B8B3A8]">doraglobal.in</span>
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#C5A66A]">
                  Client Work
                </span>
              </div>
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={visualAssets.doraDesktop.src}
                  alt={visualAssets.doraDesktop.alt}
                  fill
                  sizes="32vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </Link>

            <Link
              href="/work/cafe-digital-menu-system"
              className="group absolute -bottom-5 -left-6 w-28 overflow-hidden rounded-2xl border-2 border-[#080808] bg-[#121212] shadow-2xl transition-transform duration-500 hover:-translate-y-1"
            >
              <div className="relative aspect-[9/19] w-full overflow-hidden">
                <Image
                  src={visualAssets.cafeMenuMobile.src}
                  alt={visualAssets.cafeMenuMobile.alt}
                  fill
                  sizes="120px"
                  className="object-cover object-top"
                />
              </div>
            </Link>
          </motion.div>
        </div>

        {/* Accessible 5-service horizontal jump dock */}
        <nav
          aria-label="Jump to a service"
          className="grid grid-cols-2 gap-3 border-t border-[#F1EEE8]/16 pt-5 sm:grid-cols-3 lg:grid-cols-5"
        >
          {services.map((service) => (
            <a
              key={service.slug}
              href={`#${service.slug}`}
              className="group flex items-center justify-between gap-2 rounded-lg border border-transparent px-2.5 py-2 transition-colors hover:border-[#C5A66A]/35 hover:bg-[#080808]/70"
            >
              <div>
                <span className="block font-mono text-[11px] text-[#C5A66A]">{service.index}</span>
                <span className="font-[family-name:var(--v2-font-display)] text-xs font-medium text-[#F1EEE8] transition-colors group-hover:text-[#C5A66A]">
                  {service.shortTitle}
                </span>
              </div>
              <ArrowDownRight
                size={13}
                aria-hidden="true"
                className="shrink-0 text-[#8A857C] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#C5A66A]"
              />
            </a>
          ))}
        </nav>
      </PageContainer>
    </section>
  );
}
