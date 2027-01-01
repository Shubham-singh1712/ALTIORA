import { agency } from '@/data/agency';
import { PageShell } from '@/components/layout/PageShell';
import { ServicesHero } from '@/components/hero/ServicesHero';
import { ServiceExhibitionSections } from '@/components/services/ServiceShowcaseSections';
import { StudioProcessSection } from '@/components/sections/StudioProcessSection';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { PageContainer } from '@/components/layout/PageContainer';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { buildPageMetadata } from '@/utils/metadata';

export const metadata = buildPageMetadata({
  title: 'Services',
  description:
    'From professional websites and online stores to custom apps, branding and creative content, ALTIORA helps businesses build a stronger digital presence.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <PageShell>
      <ServicesHero />

      <ServiceExhibitionSections />

      <StudioProcessSection surface="ivory" />

      <FaqAccordion surface="elevated" />

      {/* Closing Consultation Band */}
      <section className="surface-obsidian-lit py-16 text-[#F1EEE8] sm:py-20 lg:py-24">
        <PageContainer size="wide">
          <div className="mx-auto max-w-3xl space-y-6 text-left lg:text-center">
            <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.26em] text-[#C5A66A]">
              Custom Project Scope
            </p>
            <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl leading-tight sm:text-5xl">
              Need a website tailored around your{' '}
              <span className="italic text-[#C5A66A]">business goals?</span>
            </h2>
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#B8B3A8] sm:text-base">
              Tell us which services you are considering—whether a fresh company website, an online store, or a complete brand refresh—and we will send a clear, custom proposal.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2 lg:justify-center">
              <PrimaryButton href="/contact">Start a Project</PrimaryButton>
              <SecondaryButton href="/pricing">How Pricing Works</SecondaryButton>
            </div>
            <p className="pt-1 text-xs uppercase tracking-[0.2em] text-[#8A857C]">
              Direct Studio Desk ·{' '}
              <a
                href={`mailto:${agency.contact.email}`}
                className="text-[#C5A66A] transition-colors hover:text-[#F1EEE8]"
              >
                {agency.contact.email}
              </a>
            </p>
          </div>
        </PageContainer>
      </section>
    </PageShell>
  );
}
