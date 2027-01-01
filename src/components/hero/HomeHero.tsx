'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { agency } from '@/data/agency';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { PageContainer } from '@/components/layout/PageContainer';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { AnimatedText } from '@/components/animations/AnimatedText';

export function HomeHero() {
  const heroRef = useRef<HTMLElement>(null);

  const reducedMotion = useReducedMotionPref();
  const isFinePointer = useMediaQuery('(pointer: fine) and (hover: hover)');
  const enableParallax = isFinePointer && !reducedMotion;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);
  const headerY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.25]);
  const apertureScale = useTransform(scrollYProgress, [0, 0.85], [0.97, 1.02]);
  const apertureY = useTransform(scrollYProgress, [0, 1], [0, -20]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { damping: 28, stiffness: 120 });
  const smoothY = useSpring(pointerY, { damping: 28, stiffness: 120 });

  const leftFloatX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const leftFloatY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const rightFloatX = useTransform(smoothX, [-1, 1], [10, -10]);
  const rightFloatY = useTransform(smoothY, [-1, 1], [8, -8]);

  const handlePointerMove = (event: React.MouseEvent<HTMLElement>) => {
    if (!enableParallax || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    pointerY.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      aria-label="ALTIORA Studio Introduction"
      className="relative overflow-hidden bg-[#080808] pt-10 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src="/images/hero/home-architectural-backdrop.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,8,8,0.82) 0%, rgba(8,8,8,0.52) 48%, rgba(8,8,8,0.94) 100%)',
          }}
        />
      </motion.div>

      <PageContainer size="wide" className="relative z-10">
        <motion.div
          style={reducedMotion ? undefined : { y: headerY, opacity: headerOpacity }}
          className="grid items-end gap-8 pb-10 lg:grid-cols-12 lg:pb-12"
        >
          <div className="space-y-5 lg:col-span-7">
            <SectionLabel index="00">{agency.positioning}</SectionLabel>
            <h1 className="font-[family-name:var(--v2-font-display)] text-[clamp(2.35rem,4.9vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[#F1EEE8]">
              Websites That{' '}
              <span className="font-[family-name:var(--v2-font-editorial)] font-normal italic text-[#C5A66A]">
                Move
              </span>{' '}
              Businesses Forward.
            </h1>
          </div>

          <div className="space-y-6 lg:col-span-5 lg:pb-1">
            <AnimatedText
              as="p"
              text="We build professional websites, online stores, and brand experiences that help customers discover your business, understand your services, and get in touch."
              className="text-sm leading-relaxed text-[#E2DDD4] sm:text-base"
            />
            <div className="flex flex-wrap items-center gap-3.5">
              <MagneticButton>
                <PrimaryButton href="/work">
                  <span>See Our Work</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </PrimaryButton>
              </MagneticButton>
              <MagneticButton>
                <SecondaryButton href="/contact">Start a Project</SecondaryButton>
              </MagneticButton>
            </div>
          </div>
        </motion.div>

        <motion.div
          style={reducedMotion ? undefined : { scale: apertureScale, y: apertureY }}
          className="relative overflow-hidden rounded-2xl border border-[#C5A66A]/35 bg-[#0B0A09]/90 p-5 shadow-[0_45px_120px_-20px_rgba(0,0,0,0.95)] backdrop-blur-sm sm:p-7 lg:p-9"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#F1EEE8]/12 pb-3.5 text-xs">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#C5A66A]" />
              <span className="font-[family-name:var(--v2-font-display)] uppercase tracking-[0.2em] text-[#F1EEE8]">
                Selected Websites &amp; Live Builds
              </span>
            </div>
            <span className="text-[#B8B3A8]">
              doraglobal.in · AuraStay Resort · Café Aroma
            </span>
          </div>

          <div className="relative grid items-center gap-6 lg:grid-cols-12">
            <motion.div
              style={enableParallax ? { x: leftFloatX, y: leftFloatY } : undefined}
              className="order-2 lg:order-1 lg:col-span-3"
            >
              <Link
                href="/work/cafe-digital-menu-system"
                className="group block overflow-hidden rounded-xl border border-[#F1EEE8]/20 bg-[#101010] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] transition-colors hover:border-[#C5A66A]/60"
              >
                <div className="flex items-center justify-between border-b border-[#F1EEE8]/10 bg-[#080808] px-3 py-2 text-[11px] text-[#B8B3A8]">
                  <span>Café Aroma</span>
                  <ArrowUpRight size={12} aria-hidden="true" className="text-[#C5A66A]" />
                </div>
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src="/images/portfolio/cafe-menu-desktop.png"
                    alt="Café Aroma restaurant website and digital QR menu"
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="border-t border-[#F1EEE8]/10 px-3.5 py-2.5">
                  <p className="font-[family-name:var(--v2-font-display)] text-[10px] uppercase tracking-[0.18em] text-[#C5A66A]">
                    Hospitality Product
                  </p>
                  <p className="font-[family-name:var(--v2-font-editorial)] text-lg text-[#F1EEE8]">
                    Digital QR Menu &amp; Site
                  </p>
                </div>
              </Link>
            </motion.div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="relative">
                <Link
                  href="/work/dora-global-research"
                  className="group block overflow-hidden rounded-xl border border-[#C5A66A]/50 bg-[#0E0E0E] shadow-[0_35px_85px_-15px_rgba(0,0,0,0.95)]"
                >
                  <div className="flex items-center justify-between border-b border-[#F1EEE8]/10 bg-[#080808] px-4 py-2.5 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#F1EEE8]/30" />
                      <span className="h-2 w-2 rounded-full bg-[#F1EEE8]/30" />
                      <span className="ml-1 font-mono text-[11px] text-[#B8B3A8]">
                        doraglobal.in
                      </span>
                    </div>
                    <span className="font-[family-name:var(--v2-font-display)] text-[10px] uppercase tracking-[0.18em] text-[#C5A66A]">
                      Client Website
                    </span>
                  </div>

                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src="/images/portfolio/dora-desktop.png"
                      alt="Dora Global Research live deployed website"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </div>
                </Link>

                <div className="pointer-events-none absolute -right-3 -bottom-4 hidden w-28 overflow-hidden rounded-xl border-2 border-[#080808] bg-[#F1EEE8] shadow-2xl sm:block lg:w-32">
                  <div className="relative aspect-[9/19] w-full">
                    <Image
                      src="/images/portfolio/dora-mobile.png"
                      alt="Dora Global Research mobile layout"
                      fill
                      sizes="130px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              style={enableParallax ? { x: rightFloatX, y: rightFloatY } : undefined}
              className="order-3 lg:col-span-3"
            >
              <Link
                href="/work/hospitality-flagship-demo"
                className="group block overflow-hidden rounded-xl border border-[#F1EEE8]/20 bg-[#101010] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] transition-colors hover:border-[#C5A66A]/60"
              >
                <div className="flex items-center justify-between border-b border-[#F1EEE8]/10 bg-[#080808] px-3 py-2 text-[11px] text-[#B8B3A8]">
                  <span>AuraStay Resort</span>
                  <ArrowUpRight size={12} aria-hidden="true" className="text-[#C5A66A]" />
                </div>
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src="/images/portfolio/hospitality-desktop.png"
                    alt="AuraStay luxury hotel website preview"
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="border-t border-[#F1EEE8]/10 px-3.5 py-2.5">
                  <p className="font-[family-name:var(--v2-font-display)] text-[10px] uppercase tracking-[0.18em] text-[#C5A66A]">
                    Hotel Website Demo
                  </p>
                  <p className="font-[family-name:var(--v2-font-editorial)] text-lg text-[#F1EEE8]">
                    Direct Booking Preview
                  </p>
                </div>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </PageContainer>
    </section>
  );
}
