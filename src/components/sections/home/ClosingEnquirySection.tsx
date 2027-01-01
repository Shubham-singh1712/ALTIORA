import { ArrowRight } from 'lucide-react';
import { agency } from '@/data/agency';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { PageContainer } from '@/components/layout/PageContainer';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BodyText } from '@/components/ui/Typography';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { MagneticButton } from '@/components/ui/MagneticButton';

export function ClosingEnquirySection() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello ALTIORA, I would like to discuss a website or digital project for my business.'
  );

  return (
    <section
      id="begin"
      className="relative overflow-hidden bg-[#080808] py-16 text-[#F1EEE8] sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 55% at 50% 0%, rgba(197, 166, 106, 0.12), transparent 70%)',
        }}
      />

      <PageContainer size="wide" className="relative z-10">
        <div className="mx-auto max-w-3xl space-y-7 text-left lg:text-center">
          <div className="lg:flex lg:justify-center">
            <SectionLabel index="05">Next Step</SectionLabel>
          </div>

          <SectionHeading as="h2" size="hero" editorialAccent="Next Website?">
            Ready to Plan Your
          </SectionHeading>

          <BodyText className="max-w-2xl lg:mx-auto">
            Tell us about your business, what you want your website to achieve, and when you hope to launch. We will prepare a clear, tailored proposal.
          </BodyText>

          <div className="flex flex-wrap items-center gap-4 pt-2 lg:justify-center">
            <MagneticButton>
              <PrimaryButton href="/contact">
                <span>Start a Project</span>
                <ArrowRight size={14} aria-hidden="true" />
              </PrimaryButton>
            </MagneticButton>
            <MagneticButton>
              <SecondaryButton href="/pricing">How Pricing Works</SecondaryButton>
            </MagneticButton>
            {whatsappUrl && (
              <MagneticButton>
                <SecondaryButton href={whatsappUrl} external>
                  Chat on WhatsApp
                </SecondaryButton>
              </MagneticButton>
            )}
          </div>

          <p className="pt-2 text-xs uppercase tracking-[0.2em] text-[#8A857C]">
            Write to Us ·{' '}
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
  );
}
