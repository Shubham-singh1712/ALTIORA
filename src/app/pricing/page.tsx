import Image from 'next/image';
import { engagementModels, pricingPhilosophy } from '@/data/pricing';
import { PageShell } from '@/components/layout/PageShell';
import { PageHero } from '@/components/hero/PageHero';
import { PageContainer } from '@/components/layout/PageContainer';
import { ScopeDriversExplorer } from '@/components/sections/ScopeDriversExplorer';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { buildPageMetadata } from '@/utils/metadata';

export const metadata = buildPageMetadata({
  title: 'Pricing & Quotations',
  description:
    'ALTIORA provides transparent, custom quotations tailored around your website goals, required features, and timeline.',
  path: '/pricing',
});

const clientReceives = [
  'Direct collaboration with the senior design and development team building your website',
  'Custom visual design, readable typography, and tested layouts across phone, tablet, and desktop',
  'Clean source ownership and full launch support on your custom domain',
  'Clear contact forms, search-ready page structure, and pre-launch testing across devices',
];

export default function PricingPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow={pricingPhilosophy.eyebrow}
        title="Transparent, Tailored"
        editorialAccent="Quotations."
        description={pricingPhilosophy.subheading}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Pricing' }]}
        backgroundImage="/images/hero/home-architectural-backdrop.webp"
        aside={
          <ImageReveal className="overflow-hidden rounded-2xl border border-[#F1EEE8]/15 bg-[#101010] shadow-2xl">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src="/images/about/altiora-studio-architecture.webp"
                alt="Warm stone architectural composition representing structured project planning"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </ImageReveal>
        }
      />

      {/* Warm Ivory Interactive Investment Drivers Chapter */}
      <section className="bg-[#F1EEE8] py-16 text-[#080808] sm:py-20 lg:py-24">
        <PageContainer size="wide">
          <div className="mb-12 max-w-2xl space-y-4">
            <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#7C5E28]">
              01 — What Shapes Your Quote
            </p>
            <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl leading-tight sm:text-5xl">
              How Project Investment Is Determined
            </h2>
            <p className="text-sm leading-relaxed text-[#44403A] sm:text-base">
              Every business needs something slightly different. Instead of squeezing your project into fixed tiers, we base every quotation on four simple areas.
            </p>
          </div>

          <ScopeDriversExplorer />
        </PageContainer>
      </section>

      {/* Obsidian Engagement Structures & Client Deliverables */}
      <section className="bg-[#080808] py-16 text-[#F1EEE8] sm:py-20 lg:py-24">
        <PageContainer size="wide">
          <div className="mb-12 max-w-2xl space-y-4">
            <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#C5A66A]">
              02 — Ways to Work With Us
            </p>
            <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl sm:text-5xl">
              Three Ways Businesses Partner With ALTIORA
            </h2>
          </div>

          <div className="divide-y divide-[#F1EEE8]/12 border-y border-[#F1EEE8]/12">
            {engagementModels.map((model) => (
              <article
                key={model.id}
                className="grid gap-8 py-10 lg:grid-cols-12 lg:items-start"
              >
                <div className="space-y-2 lg:col-span-4">
                  <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.22em] text-[#C5A66A]">
                    {model.phaseLabel}
                  </p>
                  <h3 className="font-[family-name:var(--v2-font-editorial)] text-3xl text-[#F1EEE8]">
                    {model.title}
                  </h3>
                  <p className="pt-1 text-xs leading-relaxed text-[#8A857C]">
                    {model.bestFor}
                  </p>
                </div>

                <div className="space-y-4 lg:col-span-5">
                  <p className="text-sm leading-relaxed text-[#B8B3A8] sm:text-base">
                    {model.summary}
                  </p>
                  <ul className="space-y-2 text-sm text-[#F1EEE8]/90">
                    {model.includes.map((item) => (
                      <li key={item}>— {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col items-start gap-3 lg:col-span-3 lg:items-end">
                  <span className="text-xs uppercase tracking-[0.18em] text-[#C5A66A]">
                    Custom Quotation
                  </span>
                  <SecondaryButton href="/contact">Ask for a Quote</SecondaryButton>
                </div>
              </article>
            ))}
          </div>

          {/* What Clients Receive + Proposal CTA */}
          <div className="mt-14 grid gap-10 rounded-2xl border border-[#C5A66A]/35 bg-[#11100E] p-8 lg:grid-cols-12 lg:p-12">
            <div className="space-y-4 lg:col-span-7">
              <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.22em] text-[#C5A66A]">
                03 — Included Every Time
              </p>
              <h3 className="font-[family-name:var(--v2-font-editorial)] text-3xl text-[#F1EEE8]">
                What Every Client Receives
              </h3>
              <ul className="space-y-2.5 pt-2 text-sm text-[#B8B3A8]">
                {clientReceives.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-6 border-t border-[#F1EEE8]/10 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <p className="text-sm leading-relaxed text-[#B8B3A8]">{pricingPhilosophy.note}</p>
              <div className="flex flex-wrap gap-3">
                <PrimaryButton href="/contact">Request a Custom Quote</PrimaryButton>
                <SecondaryButton href="/work">See Our Work</SecondaryButton>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      <FaqAccordion surface="elevated" />
    </PageShell>
  );
}
