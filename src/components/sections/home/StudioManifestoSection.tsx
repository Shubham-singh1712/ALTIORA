'use client';

import Image from 'next/image';
import { agency } from '@/data/agency';
import { PageContainer } from '@/components/layout/PageContainer';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { RevealWrapper } from '@/components/animations/RevealWrapper';

export function StudioManifestoSection() {
  return (
    <section
      id="philosophy"
      className="surface-ivory-editorial relative py-16 text-[#080808] sm:py-20 lg:py-24"
    >
      <PageContainer size="wide">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-8 lg:col-span-6">
            <div className="inline-flex items-center gap-3 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.26em] text-[#7C5E28]">
              <span className="text-[#6F6A61]">01</span>
              <span aria-hidden="true" className="h-px w-6 bg-[#7C5E28]/60" />
              <span>Our Approach</span>
            </div>

            <h2 className="font-[family-name:var(--v2-font-display)] text-[clamp(2rem,3.8vw,3.35rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#080808]">
              Websites built with{' '}
              <span className="font-[family-name:var(--v2-font-editorial)] font-normal italic text-[#7C5E28]">
                clarity
              </span>{' '}
              — calm, credible, and effortless to trust.
            </h2>

            <div className="divide-y divide-[#080808]/12 border-y border-[#080808]/12">
              {agency.principles.map((principle, idx) => (
                <RevealWrapper key={principle.title} delay={idx * 0.06} className="py-5">
                  <div className="grid gap-2 sm:grid-cols-12 sm:items-baseline">
                    <span className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.2em] text-[#7C5E28] sm:col-span-2">
                      0{idx + 1}
                    </span>
                    <div className="space-y-1.5 sm:col-span-10">
                      <h3 className="font-[family-name:var(--v2-font-editorial)] text-2xl text-[#080808]">
                        {principle.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#44403A]">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </RevealWrapper>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <ImageReveal className="overflow-hidden rounded-2xl border border-[#080808]/15 bg-[#DFD7C8] shadow-2xl">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/about/altiora-studio-architecture.webp"
                  alt="Warm limestone and travertine architectural space with diagonal sunlight and brass step detail"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[#F1EEE8]/15 bg-[#080808]/80 px-6 py-4 text-xs text-[#F1EEE8] backdrop-blur-sm">
                  <span className="font-[family-name:var(--v2-font-display)] uppercase tracking-[0.18em] text-[#C5A66A]">
                    Clarity · Craft · Trust
                  </span>
                  <span className="text-[#B8B3A8]">Built Around Your Business</span>
                </div>
              </div>
            </ImageReveal>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
