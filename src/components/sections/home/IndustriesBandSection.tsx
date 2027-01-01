import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { industries } from '@/data/industries';
import { PageContainer } from '@/components/layout/PageContainer';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EditorialLink } from '@/components/ui/EditorialLink';
import { RevealWrapper } from '@/components/animations/RevealWrapper';

export function IndustriesBandSection() {
  return (
    <section
      id="industries"
      className="surface-graphite-atelier relative py-16 text-[#F1EEE8] sm:py-20 lg:py-24"
    >
      <PageContainer size="wide">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <SectionLabel index="04">Who We Serve</SectionLabel>
            <SectionHeading as="h2" size="lg" editorialAccent="Your Industry.">
              Websites Tailored to
            </SectionHeading>
            <p className="max-w-md text-sm leading-relaxed text-[#B8B3A8] sm:text-base">
              Every business earns customer trust differently. From hotels and coaching institutes to clinics, retail stores, startups, and consulting firms, we build around how your buyers decide.
            </p>
            <div className="pt-2">
              <EditorialLink href="/industries">See All Industries</EditorialLink>
            </div>
          </div>

          <div className="divide-y divide-[#F1EEE8]/12 border-y border-[#F1EEE8]/12 lg:col-span-7">
            {industries.map((industry, idx) => (
              <RevealWrapper key={industry.slug} delay={idx * 0.04}>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="group grid gap-4 py-7 transition-colors sm:grid-cols-12 sm:items-center"
                >
                  <span className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.22em] text-[#C5A66A] sm:col-span-2">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1 sm:col-span-8">
                    <h3 className="font-[family-name:var(--v2-font-editorial)] text-3xl text-[#F1EEE8] transition-colors group-hover:text-[#C5A66A]">
                      {industry.name}
                    </h3>
                    <p className="text-sm text-[#B8B3A8]">{industry.headline}</p>
                  </div>
                  <div className="flex sm:col-span-2 sm:justify-end">
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="text-[#8A857C] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C5A66A]"
                    />
                  </div>
                </Link>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
