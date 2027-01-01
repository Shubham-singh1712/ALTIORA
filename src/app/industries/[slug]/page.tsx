import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { getIndustryBySlug, industries } from '@/data/industries';
import { getServiceBySlug } from '@/data/services';
import { getProjectBySlug } from '@/data/projects';
import { PageShell } from '@/components/layout/PageShell';
import { PageHero } from '@/components/hero/PageHero';
import { PageContainer } from '@/components/layout/PageContainer';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { IndustryInteractiveDemo } from '@/components/sections/IndustryInteractiveDemo';
import { Badge } from '@/components/ui/Badge';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { buildPageMetadata } from '@/utils/metadata';

interface IndustryDetailProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: IndustryDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) {
    return buildPageMetadata({
      title: 'Industry Not Found',
      description: 'Requested sector page could not be found.',
      path: `/industries/${slug}`,
    });
  }
  return buildPageMetadata({
    title: industry.name,
    description: industry.summary,
    path: `/industries/${industry.slug}`,
  });
}

export default async function IndustryDetailPage({ params }: IndustryDetailProps) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const linkedServices = industry.recommendedServices
    .map((sSlug) => getServiceBySlug(sSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const linkedProjects = industry.relatedProjects
    .map((pSlug) => getProjectBySlug(pSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <PageShell>
      <PageHero
        eyebrow="Industry Focus"
        title={industry.name}
        description={industry.summary}
        backgroundImage={industry.heroImage}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Industries', href: '/industries' },
          { label: industry.name },
        ]}
        aside={
          <ImageReveal className="overflow-hidden rounded-2xl border border-[#F1EEE8]/15 bg-[#101010] shadow-2xl">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={industry.heroImage}
                alt={`${industry.name} architectural and digital showcase`}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-top"
              />
            </div>
          </ImageReveal>
        }
      />

      {/* Warm Ivory Challenges vs Approach Split */}
      <section className="bg-[#F1EEE8] py-16 text-[#080808] sm:py-20 lg:py-24">
        <PageContainer size="wide">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#7C5E28]">
                What Businesses Face
              </p>
              <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl">
                Common Website Challenges
              </h2>
              <ul className="divide-y divide-[#080808]/12 border-y border-[#080808]/12 text-sm text-[#44403A] sm:text-base">
                {industry.challenges.map((item) => (
                  <li key={item} className="py-4 leading-relaxed">
                    — {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5 lg:col-span-6">
              <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#7C5E28]">
                How We Solve It
              </p>
              <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl">
                How ALTIORA Builds for You
              </h2>
              <ul className="divide-y divide-[#080808]/12 border-y border-[#080808]/12 text-sm text-[#080808] sm:text-base">
                {industry.approach.map((item) => (
                  <li key={item} className="py-4 leading-relaxed">
                    — {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Obsidian Sector-Specific Interactive Demonstration */}
      <section className="bg-[#080808] py-16 text-[#F1EEE8] sm:py-20 lg:py-24">
        <PageContainer size="wide">
          <IndustryInteractiveDemo slug={industry.slug} />
        </PageContainer>
      </section>

      {/* Capabilities & Related Work Band */}
      <section className="bg-[#141311] py-16 text-[#F1EEE8] sm:py-20 lg:py-24">
        <PageContainer size="wide">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#C5A66A]">
                Helpful Services
              </p>
              <div className="divide-y divide-[#F1EEE8]/10 border-y border-[#F1EEE8]/10">
                {linkedServices.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group flex items-center justify-between gap-4 py-5 transition-colors"
                  >
                    <div>
                      <h3 className="font-[family-name:var(--v2-font-editorial)] text-2xl text-[#F1EEE8] group-hover:text-[#C5A66A]">
                        {service.title}
                      </h3>
                      <p className="text-xs text-[#B8B3A8]">{service.tagline}</p>
                    </div>
                    <ArrowUpRight size={15} className="text-[#C5A66A]" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#C5A66A]">
                Related Projects
              </p>
              {linkedProjects.length > 0 ? (
                <div className="grid gap-5">
                  {linkedProjects.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/work/${project.slug}`}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-[#F1EEE8]/12 bg-[#080808] p-5 transition-colors hover:border-[#C5A66A]/45"
                    >
                      <div className="space-y-1.5">
                        <Badge tone={project.classification === 'verified-client' ? 'gold' : 'ivory'}>
                          {project.classificationLabel}
                        </Badge>
                        <h3 className="font-[family-name:var(--v2-font-editorial)] text-2xl text-[#F1EEE8] group-hover:text-[#C5A66A]">
                          {project.title}
                        </h3>
                      </div>
                      <ArrowUpRight size={16} className="text-[#C5A66A]" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-[#F1EEE8]/12 bg-[#080808] p-6 text-sm text-[#B8B3A8]">
                  Additional examples from this sector are shared directly during our first call.
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                <PrimaryButton href="/contact">Plan a {industry.name} Website</PrimaryButton>
                <SecondaryButton href="/pricing">How Pricing Works</SecondaryButton>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>
    </PageShell>
  );
}
