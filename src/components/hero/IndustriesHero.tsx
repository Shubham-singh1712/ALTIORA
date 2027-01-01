'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { visualAssets } from '@/data/assets';
import { industries } from '@/data/industries';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';

export function IndustriesHero() {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotionPref();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const asset = visualAssets.industriesCinematicHorizon;

  return (
    <section
      ref={heroRef}
      aria-label="Industries Hero"
      className="relative flex min-h-[86svh] flex-col justify-between overflow-hidden bg-[#080808] pt-8 pb-10 text-[#F1EEE8] sm:pt-12 sm:pb-12"
    >
      {/* Full-bleed atmospheric architectural + website panel environment */}
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          priority
          sizes={asset.responsiveBehavior.sizes}
          className="object-cover object-[center_45%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,8,8,0.78) 0%, rgba(8,8,8,0.38) 46%, rgba(8,8,8,0.96) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(8,8,8,0.88) 0%, rgba(8,8,8,0.48) 54%, rgba(8,8,8,0.16) 100%)',
          }}
        />
      </motion.div>

      <PageContainer size="wide" className="relative z-10 flex flex-1 flex-col justify-between gap-12">
        {/* Top editorial utility bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Industries' }]} />
          <p className="font-[family-name:var(--v2-font-display)] text-[11px] uppercase tracking-[0.24em] text-[#C5A66A]">
            06 Industries · India &amp; Worldwide
          </p>
        </div>

        {/* Full-width cinematic headline + integrated framing */}
        <motion.div
          style={reducedMotion ? undefined : { y: copyY, opacity: copyOpacity }}
          className="my-auto max-w-5xl space-y-6 py-6"
        >
          <div className="inline-flex items-center gap-3 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.26em] text-[#C5A66A]">
            <span className="h-px w-8 bg-[#C5A66A]/70" aria-hidden="true" />
            <span>Industries We Serve</span>
          </div>

          <h1 className="font-[family-name:var(--v2-font-display)] text-[clamp(2.5rem,6vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.03em] text-[#F1EEE8]">
            Websites Built Around How Buyers{' '}
            <span className="font-[family-name:var(--v2-font-editorial)] font-normal italic text-[#C5A66A]">
              Choose You.
            </span>
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[#E3DED3] sm:text-lg">
            Every industry earns customer trust differently. Explore how we shape clear messaging, authentic visuals, and smooth online journeys for six distinct business sectors.
          </p>
        </motion.div>

        {/* Bottom integrated horizontal sector navigation rail */}
        <nav
          aria-label="Jump to an industry"
          className="grid grid-cols-2 gap-3 border-t border-[#F1EEE8]/18 pt-6 sm:grid-cols-3 lg:grid-cols-6"
        >
          {industries.map((ind, idx) => (
            <a
              key={ind.slug}
              href={`#${ind.slug}`}
              className="group flex items-center justify-between gap-2 rounded-lg border border-transparent px-2 py-2 transition-colors hover:border-[#C5A66A]/35 hover:bg-[#080808]/60"
            >
              <div>
                <span className="block font-mono text-[11px] text-[#C5A66A]">0{idx + 1}</span>
                <span className="font-[family-name:var(--v2-font-display)] text-xs font-medium tracking-wide text-[#F1EEE8] transition-colors group-hover:text-[#C5A66A]">
                  {ind.name}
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
