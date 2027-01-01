'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { agency } from '@/data/agency';
import { visualAssets } from '@/data/assets';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';

export function AboutHero() {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotionPref();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  const asset = visualAssets.aboutStudioCraftHero;

  return (
    <section
      ref={heroRef}
      aria-label="About ALTIORA Studio"
      className="relative flex min-h-[84svh] flex-col justify-between overflow-hidden bg-[#080808] pt-8 pb-12 text-[#F1EEE8] sm:pt-12 sm:pb-16"
    >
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
              'linear-gradient(90deg, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.72) 48%, rgba(8,8,8,0.32) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,8,8,0.6) 0%, rgba(8,8,8,0.18) 50%, rgba(8,8,8,0.95) 100%)',
          }}
        />
      </motion.div>

      <PageContainer size="wide" className="relative z-10 flex flex-1 flex-col justify-between gap-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />
          <p className="font-[family-name:var(--v2-font-display)] text-[11px] uppercase tracking-[0.22em] text-[#C5A66A]">
            {agency.positioning} · {agency.contact.location}
          </p>
        </div>

        <motion.div
          style={reducedMotion ? undefined : { y: copyY }}
          className="max-w-3xl space-y-6 py-4"
        >
          <div className="inline-flex items-center gap-3 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.26em] text-[#C5A66A]">
            <span className="h-px w-8 bg-[#C5A66A]/70" aria-hidden="true" />
            <span>Inside ALTIORA</span>
          </div>

          <h1 className="font-[family-name:var(--v2-font-display)] text-[clamp(2.45rem,5.4vw,4.9rem)] font-medium leading-[1.01] tracking-[-0.03em] text-[#F1EEE8]">
            Creative Thinking Built Into{' '}
            <span className="font-[family-name:var(--v2-font-editorial)] font-normal italic text-[#C5A66A]">
              Websites That Grow Business.
            </span>
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[#E3DED3] sm:text-lg">
            We unite brand clarity, thoughtful website design, and reliable modern technology under one small senior team—so what gets planned together is exactly what goes live.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <PrimaryButton href="/contact">
              <span>Start a Project</span>
              <ArrowRight size={14} aria-hidden="true" />
            </PrimaryButton>
            <SecondaryButton href="/work">See Live Work</SecondaryButton>
          </div>
        </motion.div>

        <div className="grid gap-4 border-t border-[#F1EEE8]/15 pt-6 text-xs sm:grid-cols-3">
          <div>
            <p className="font-[family-name:var(--v2-font-display)] uppercase tracking-[0.18em] text-[#C5A66A]">
              Direct Collaboration
            </p>
            <p className="mt-1 text-[#B8B3A8]">Work directly with the people designing and coding your site</p>
          </div>
          <div>
            <p className="font-[family-name:var(--v2-font-display)] uppercase tracking-[0.18em] text-[#C5A66A]">
              Craft + Performance
            </p>
            <p className="mt-1 text-[#B8B3A8]">Custom websites built for clarity, trust, and mobile speed</p>
          </div>
          <div>
            <p className="font-[family-name:var(--v2-font-display)] uppercase tracking-[0.18em] text-[#C5A66A]">
              Verified Delivery
            </p>
            <p className="mt-1 text-[#B8B3A8]">Custom scoped proposals tailored to every business</p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
