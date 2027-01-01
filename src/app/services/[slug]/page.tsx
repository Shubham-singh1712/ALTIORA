import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { getServiceBySlug, services } from '@/data/services';
import { getIndustryBySlug } from '@/data/industries';
import { getProjectBySlug } from '@/data/projects';
import { PageShell } from '@/components/layout/PageShell';
import { PageHero } from '@/components/hero/PageHero';
import { PageContainer } from '@/components/layout/PageContainer';
import { ServiceDemonstration } from '@/components/services/ServiceDemonstration';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { Badge } from '@/components/ui/Badge';
import { buildPageMetadata } from '@/utils/metadata';

interface ServiceDetailProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServiceDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return buildPageMetadata({
      title: 'Service Not Found',
      description: 'Requested capability could not be found.',
      path: `/services/${slug}`,
    });
  }
  return buildPageMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServiceDetailProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const linkedIndustries = service.relatedIndustries
    .map((iSlug) => getIndustryBySlug(iSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const linkedProjects = service.relatedProjects
    .map((pSlug) => getProjectBySlug(pSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <PageShell>
      <PageHero
        eyebrow={`${service.index} — ${service.tagline}`}
        title={service.title}
        description={service.description}
        backgroundImage={service.heroImage}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: service.shortTitle },
        ]}
        aside={<ServiceDemonstration slug={service.slug} />}
      />

      {/* Warm Ivory Deliverables & Workflow Chapter */}
      <section className="bg-[#F1EEE8] py-16 text-[#080808] sm:py-20 lg:py-24">
        <PageContainer size="wide">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#7C5E28]">
                What Is Included
              </p>
              <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl sm:text-5xl">
                What We Build Together
              </h2>
              <ul className="divide-y divide-[#080808]/12 border-y border-[#080808]/12">
                {service.deliverables.map((item, idx) => (
                  <li key={item} className="flex items-baseline gap-4 py-4 text-sm sm:text-base">
                    <span className="font-mono text-xs text-[#7C5E28]">0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-8 lg:col-span-6">
              <div className="space-y-4">
                <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#7C5E28]">
                  Step by Step
                </p>
                <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl sm:text-5xl">
                  How We Deliver It
                </h2>
              </div>

              <div className="space-y-4">
                {service.workflowSteps.map((step) => (
                  <div
                    key={step.step}
                    className="border-l-2 border-[#7C5E28] bg-[#E8E2D5] p-6"
                  >
                    <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#7C5E28]">
                      <span>Step {step.step}</span>
                    </div>
                    <h3 className="mt-1 font-[family-name:var(--v2-font-editorial)] text-2xl text-[#080808]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#44403A]">{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Obsidian Sector Fit & Project Examples */}
      <section className="bg-[#080808] py-16 text-[#F1EEE8] sm:py-20 lg:py-24">
        <PageContainer size="wide">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#C5A66A]">
                Who It Helps
              </p>
              <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl">
                Ideal For Businesses Like Yours
              </h2>
              <ul className="space-y-3 text-sm text-[#B8B3A8]">
                {service.idealFor.map((fit) => (
                  <li key={fit} className="leading-relaxed">
                    — {fit}
                  </li>
                ))}
              </ul>

              {linkedIndustries.length > 0 && (
                <div className="space-y-3 pt-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#8A857C]">
                    Related Industries
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {linkedIndustries.map((ind) => (
                      <Link
                        key={ind.slug}
                        href={`/industries/${ind.slug}`}
                        className="rounded-full border border-[#F1EEE8]/20 px-4 py-1.5 text-xs text-[#F1EEE8] transition-colors hover:border-[#C5A66A] hover:text-[#C5A66A]"
                      >
                        {ind.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-4">
                <PrimaryButton href="/contact">Request a Quote</PrimaryButton>
                <SecondaryButton href="/pricing">How Pricing Works</SecondaryButton>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#C5A66A]">
                Related Projects
              </p>
              {linkedProjects.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2">
                  {linkedProjects.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/work/${project.slug}`}
                      className="group overflow-hidden rounded-2xl border border-[#F1EEE8]/15 bg-[#101010] transition-colors hover:border-[#C5A66A]/50"
                    >
                      {project.previewImage && (
                        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#F1EEE8]/10">
                          <Image
                            src={project.previewImage}
                            alt={`${project.title} preview`}
                            fill
                            sizes="(max-width: 768px) 100vw, 35vw"
                            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                        </div>
                      )}
                      <div className="space-y-2 p-5">
                        <Badge tone={project.classification === 'verified-client' ? 'gold' : 'ivory'}>
                          {project.classificationLabel}
                        </Badge>
                        <div className="flex items-center justify-between pt-1">
                          <h3 className="font-[family-name:var(--v2-font-editorial)] text-2xl text-[#F1EEE8]">
                            {project.title}
                          </h3>
                          <ArrowUpRight size={14} className="text-[#C5A66A]" aria-hidden="true" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-[#F1EEE8]/12 bg-[#101010] p-8 text-sm text-[#B8B3A8]">
                  Private production examples for this discipline are shared during project discovery calls.
                </div>
              )}
            </div>
          </div>
        </PageContainer>
      </section>

      <FaqAccordion surface="elevated" />
    </PageShell>
  );
}
