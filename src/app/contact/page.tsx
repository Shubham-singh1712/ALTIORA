import { agency } from '@/data/agency';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { PageShell } from '@/components/layout/PageShell';
import { PageHero } from '@/components/hero/PageHero';
import { PageContainer } from '@/components/layout/PageContainer';
import { EnquiryForm } from '@/components/sections/EnquiryForm';
import { ActionButton } from '@/components/ui/ActionButton';
import { buildPageMetadata } from '@/utils/metadata';

export const metadata = buildPageMetadata({
  title: 'Contact',
  description:
    'Start a website, online store, branding, or video project with ALTIORA by emailing reachaltiora@gmail.com or sharing your brief.',
  path: '/contact',
});

const discoveryExpectations = [
  {
    step: '01',
    title: 'We Read Your Brief',
    detail: 'We review your business goals, current website, and preferred launch timing.',
  },
  {
    step: '02',
    title: 'Introductory Call',
    detail: 'A short call to discuss what your customers need and answer your questions clearly.',
  },
  {
    step: '03',
    title: 'Clear Proposal',
    detail: 'You receive an itemized plan, timeline, and custom quotation before anything begins.',
  },
];

export default function ContactPage() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello ALTIORA, I would like to discuss a new website or digital project.'
  );

  return (
    <PageShell>
      <PageHero
        eyebrow="Start a Project"
        title="Let Us Talk About"
        editorialAccent="Your Business."
        description="Tell us a little about what you do, what you need built, and when you hope to launch. Every message goes directly to our core team."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
        backgroundImage="/images/hero/home-architectural-backdrop.webp"
        aside={
          <div className="space-y-4 border-l border-[#C5A66A]/45 pl-6">
            <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.22em] text-[#C5A66A]">
              Direct Email
            </p>
            <a
              href={`mailto:${agency.contact.email}`}
              className="block font-[family-name:var(--v2-font-editorial)] text-3xl text-[#F1EEE8] transition-colors hover:text-[#C5A66A]"
            >
              {agency.contact.email}
            </a>
            <p className="text-xs text-[#B8B3A8]">
              {agency.contact.workingHours} · {agency.contact.location}
            </p>
          </div>
        }
      />

      {/* Warm Ivory Contact Initiation & Enquiry Band */}
      <section className="bg-[#F1EEE8] py-16 text-[#080808] sm:py-20 lg:py-24">
        <PageContainer size="wide">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-4">
              <div className="space-y-3">
                <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#7C5E28]">
                  What Happens Next
                </p>
                <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl">
                  Simple Next Steps
                </h2>
              </div>

              <div className="divide-y divide-[#080808]/12 border-y border-[#080808]/12">
                {discoveryExpectations.map((item) => (
                  <div key={item.step} className="py-5 space-y-1.5">
                    <span className="font-mono text-xs text-[#7C5E28]">{item.step}</span>
                    <h3 className="font-[family-name:var(--v2-font-editorial)] text-2xl text-[#080808]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#44403A]">{item.detail}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-l-2 border-[#7C5E28] bg-[#E8E2D5] p-6">
                <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.2em] text-[#7C5E28]">
                  Official Email
                </p>
                <a
                  href={`mailto:${agency.contact.email}`}
                  className="block text-sm font-medium text-[#080808] underline underline-offset-4 hover:text-[#7C5E28]"
                >
                  {agency.contact.email}
                </a>
                {whatsappUrl && (
                  <div className="pt-2">
                    <ActionButton href={whatsappUrl} external variant="primary" className="w-full">
                      Chat on WhatsApp
                    </ActionButton>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-8">
              <EnquiryForm />
            </div>
          </div>
        </PageContainer>
      </section>
    </PageShell>
  );
}
