import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { agency } from '@/data/agency';
import { visualAssets } from '@/data/assets';
import { PageShell } from '@/components/layout/PageShell';
import { AboutHero } from '@/components/hero/AboutHero';
import { PageContainer } from '@/components/layout/PageContainer';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { RevealWrapper } from '@/components/animations/RevealWrapper';
import { StudioProcessSection } from '@/components/sections/StudioProcessSection';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { buildPageMetadata } from '@/utils/metadata';

export const metadata = buildPageMetadata({
  title: 'About',
  description:
    'ALTIORA is an independent creative web and digital studio connecting clear brand thinking, custom website design, modern technology, and business growth.',
  path: '/about',
});

const studioChain = [
  {
    step: '01',
    title: 'Creative Thinking',
    detail: 'Understanding your customers, positioning what sets you apart, and planning clear messaging.',
  },
  {
    step: '02',
    title: 'Website Design',
    detail: 'Tailored visual hierarchy, photography direction, and layouts designed around real reading habits.',
  },
  {
    step: '03',
    title: 'Modern Technology',
    detail: 'Clean Next.js and responsive front-end engineering for fast loading on every phone and laptop.',
  },
  {
    step: '04',
    title: 'Digital Experience',
    detail: 'Smooth navigation, interactive previews, and effortless enquiry or online booking journeys.',
  },
  {
    step: '05',
    title: 'Business Growth',
    detail: 'Helping prospects trust your business faster and turning website visits into real enquiries.',
  },
];

export default function AboutPage() {
  return (
    <PageShell>
      <AboutHero />

      {/* Chapter 01 — How Everything Connects (Warm Ivory Editorial) */}
      <section className="surface-ivory-editorial py-16 text-[#080808] sm:py-20 lg:py-24">
        <PageContainer size="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-3 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#7C5E28]">
                <span>01</span>
                <span aria-hidden="true" className="h-px w-6 bg-[#7C5E28]/60" />
                <span>Our Story</span>
              </div>

              <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl leading-[1.08] sm:text-5xl">
                Built around personal attention, honest pricing, and work you can rely on.
              </h2>

              <p className="text-sm leading-relaxed text-[#44403A] sm:text-base">
                ALTIORA started from a clear observation: too many growing businesses are stuck choosing between rushed template websites and large agencies where senior people hand your work off right after the first call.
              </p>
              <p className="text-sm leading-relaxed text-[#44403A] sm:text-base">
                Here, the same core studio team listens to your goals, plans your pages, shapes your visual direction, and writes the production code—combining creative craft with practical business thinking.
              </p>
            </div>

            <div className="flex flex-col justify-center lg:col-span-5">
              <div className="space-y-4 border-l-2 border-[#7C5E28] bg-[#E8E1D3] p-7 sm:p-8">
                <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.2em] text-[#7C5E28]">
                  Our Promise
                </p>
                <p className="font-[family-name:var(--v2-font-editorial)] text-2xl leading-snug text-[#080808] sm:text-3xl">
                  &ldquo;A website should work hard for your business—clear enough for first-time visitors to trust in seconds, and distinct enough to remember.&rdquo;
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-[#6F6A61]">
                  {agency.name} · {agency.contact.location}
                </p>
              </div>
            </div>
          </div>

          {/* 5-Stage Connected Practice Strip: Creative Thinking -> Business Growth */}
          <div className="mt-14 border-t border-[#080808]/12 pt-10">
            <p className="mb-6 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#7C5E28]">
              How Craft Turns Into Business Results
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {studioChain.map((item, idx) => (
                <RevealWrapper
                  key={item.step}
                  delay={idx * 0.05}
                  className="flex flex-col justify-between rounded-xl border border-[#080808]/12 bg-[#F7F4EE] p-5"
                >
                  <div>
                    <span className="font-mono text-xs text-[#7C5E28]">{item.step}</span>
                    <h3 className="mt-2 font-[family-name:var(--v2-font-editorial)] text-2xl text-[#080808]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#44403A]">{item.detail}</p>
                </RevealWrapper>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Chapter 02 — Asymmetric Studio Craft Mosaic & Live Work (Obsidian Lit) */}
      <section className="surface-obsidian-lit py-16 text-[#F1EEE8] sm:py-20 lg:py-24">
        <PageContainer size="wide">
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-3 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#C5A66A]">
                <span>02</span>
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A66A]/60" />
                <span>Inside the Studio</span>
              </div>
              <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl sm:text-5xl">
                Design, Wireframes &amp; Live Builds
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              <PrimaryButton href="/work">See Our Work</PrimaryButton>
              <SecondaryButton href="/services">Explore Services</SecondaryButton>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Large Primary Studio Craft Visual */}
            <div className="lg:col-span-7">
              <ImageReveal className="h-full overflow-hidden rounded-2xl border border-[#F1EEE8]/15 bg-[#101010] shadow-2xl">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={visualAssets.altioraCreativeStudio.src}
                    alt={visualAssets.altioraCreativeStudio.alt}
                    fill
                    sizes={visualAssets.altioraCreativeStudio.responsiveBehavior.sizes}
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(8,8,8,0) 55%, rgba(8,8,8,0.88) 100%)',
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-6">
                    <div>
                      <p className="font-[family-name:var(--v2-font-display)] text-[11px] uppercase tracking-[0.2em] text-[#C5A66A]">
                        Planning &amp; Interface Design
                      </p>
                      <p className="font-[family-name:var(--v2-font-editorial)] text-2xl text-[#F1EEE8]">
                        Every page sketched for clarity before code begins
                      </p>
                    </div>
                  </div>
                </div>
              </ImageReveal>
            </div>

            {/* Right Asymmetric Stack: Principles + Real Shipped Websites */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div className="divide-y divide-[#F1EEE8]/12 rounded-2xl border border-[#F1EEE8]/12 bg-[#101010]/90 px-6 py-2">
                {agency.principles.map((principle, idx) => (
                  <div key={principle.title} className="py-4">
                    <span className="font-mono text-[11px] text-[#C5A66A]">0{idx + 1}</span>
                    <h3 className="mt-1 font-[family-name:var(--v2-font-editorial)] text-2xl text-[#F1EEE8]">
                      {principle.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#B8B3A8]">
                      {principle.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Link
                  href="/work/dora-global-research"
                  className="group overflow-hidden rounded-xl border border-[#F1EEE8]/15 bg-[#101010] transition-colors hover:border-[#C5A66A]/50"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={visualAssets.doraDesktop.src}
                      alt={visualAssets.doraDesktop.alt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 20vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-between px-3 py-2.5 text-xs">
                    <span className="text-[#F1EEE8]">Dora Global Research</span>
                    <ArrowUpRight size={12} className="text-[#C5A66A]" aria-hidden="true" />
                  </div>
                </Link>

                <Link
                  href="/work/cafe-digital-menu-system"
                  className="group overflow-hidden rounded-xl border border-[#F1EEE8]/15 bg-[#101010] transition-colors hover:border-[#C5A66A]/50"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={visualAssets.cafeMenuDesktop.src}
                      alt={visualAssets.cafeMenuDesktop.alt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 20vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-between px-3 py-2.5 text-xs">
                    <span className="text-[#F1EEE8]">Café Aroma Product</span>
                    <ArrowUpRight size={12} className="text-[#C5A66A]" aria-hidden="true" />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      <StudioProcessSection surface="ivory" />
    </PageShell>
  );
}
