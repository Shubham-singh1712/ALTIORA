import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/projects';
import { PageContainer } from '@/components/layout/PageContainer';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EditorialLink } from '@/components/ui/EditorialLink';
import { Badge } from '@/components/ui/Badge';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { RevealWrapper } from '@/components/animations/RevealWrapper';

export function SelectedWorkSection() {
  const featured = projects.filter((p) => p.featured);
  const [lead, ...secondary] = featured;

  return (
    <section
      id="selected-work"
      className="surface-obsidian-lit relative py-16 text-[#F1EEE8] sm:py-20 lg:py-24"
    >
      <PageContainer size="wide">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <SectionLabel index="02">Selected Work</SectionLabel>
            <SectionHeading as="h2" size="lg" editorialAccent="Live Websites.">
              Client Projects &amp;
            </SectionHeading>
          </div>
          <EditorialLink href="/work">See All Work</EditorialLink>
        </div>

        <div className="space-y-16">
          {/* Lead Client Showcase: Dora Global Research Dual-Device Browser Composition */}
          {lead && (
            <RevealWrapper>
              <article className="grid items-center gap-10 border-t border-[#F1EEE8]/12 pt-10 lg:grid-cols-12 lg:gap-12">
                <div className="relative lg:col-span-7">
                  <Link href={`/work/${lead.slug}`} className="group block">
                    <ImageReveal className="overflow-hidden rounded-2xl border border-[#C5A66A]/40 bg-[#111111] shadow-[0_35px_90px_-20px_rgba(0,0,0,0.95)]">
                      {/* Realistic Browser Top Chrome */}
                      <div className="flex items-center justify-between border-b border-[#F1EEE8]/10 bg-[#0A0A0A] px-4 py-3 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#F1EEE8]/25" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#F1EEE8]/25" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#F1EEE8]/25" />
                          <span className="ml-2 font-mono text-[11px] text-[#B8B3A8]">
                            https://www.doraglobal.in
                          </span>
                        </div>
                        <Badge tone="gold">{lead.classificationLabel}</Badge>
                      </div>

                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F1EEE8]">
                        {lead.previewImage && (
                          <Image
                            src={lead.previewImage}
                            alt={`${lead.title} live website screenshot`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 58vw"
                            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                          />
                        )}
                      </div>
                    </ImageReveal>
                  </Link>

                  {/* Overlapping Mobile Device Screenshot */}
                  {lead.mobileImage && (
                    <div className="pointer-events-none absolute -right-3 -bottom-5 hidden w-36 overflow-hidden rounded-2xl border-4 border-[#080808] bg-[#F1EEE8] shadow-2xl sm:block lg:w-40">
                      <div className="relative aspect-[9/19] w-full">
                        <Image
                          src={lead.mobileImage}
                          alt={`${lead.title} mobile responsive screenshot`}
                          fill
                          sizes="160px"
                          className="object-cover object-top"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-6 lg:col-span-5 lg:pl-4">
                  <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#C5A66A]">
                    <span>{lead.sector}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#8A857C]">{lead.year}</span>
                  </div>

                  <h3 className="font-[family-name:var(--v2-font-editorial)] text-4xl leading-tight text-[#F1EEE8] sm:text-5xl">
                    <Link
                      href={`/work/${lead.slug}`}
                      className="transition-colors hover:text-[#C5A66A]"
                    >
                      {lead.title}
                    </Link>
                  </h3>

                  <p className="text-sm leading-relaxed text-[#B8B3A8] sm:text-base">
                    {lead.summary}
                  </p>

                  <ul className="space-y-2 border-t border-[#F1EEE8]/10 pt-5 text-sm text-[#F1EEE8]/85">
                    {lead.scope.map((item) => (
                      <li key={item}>— {item}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-6 pt-2">
                    <EditorialLink href={`/work/${lead.slug}`}>See Case Study</EditorialLink>
                    {lead.liveUrl && (
                      <a
                        href={lead.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.16em] text-[#F1EEE8] transition-colors hover:text-[#C5A66A]"
                      >
                        <span>Visit doraglobal.in</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </RevealWrapper>
          )}

          {/* Secondary Deployed Builds Gallery */}
          {secondary.length > 0 && (
            <div className="grid gap-10 border-t border-[#F1EEE8]/12 pt-12 md:grid-cols-2">
              {secondary.map((project, idx) => (
                <RevealWrapper key={project.slug} delay={idx * 0.08}>
                  <article className="group flex h-full flex-col justify-between space-y-5">
                    <Link href={`/work/${project.slug}`} className="block">
                      <ImageReveal className="overflow-hidden rounded-2xl border border-[#F1EEE8]/15 bg-[#101010] shadow-2xl">
                        <div className="flex items-center justify-between border-b border-[#F1EEE8]/10 bg-[#0A0A0A] px-4 py-2.5 text-xs">
                          <span className="font-[family-name:var(--v2-font-display)] text-[11px] uppercase tracking-[0.16em] text-[#C5A66A]">
                            {project.classificationLabel}
                          </span>
                          <span className="text-[#8A857C]">{project.sector}</span>
                        </div>
                        <div className="relative aspect-[16/10] w-full overflow-hidden">
                          {project.previewImage && (
                            <Image
                              src={project.previewImage}
                              alt={`${project.title} live website screenshot`}
                              fill
                              sizes="(max-width: 768px) 100vw, 50vw"
                              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                            />
                          )}
                        </div>
                      </ImageReveal>
                    </Link>

                    <div className="space-y-3">
                      <h3 className="font-[family-name:var(--v2-font-editorial)] text-3xl text-[#F1EEE8]">
                        <Link
                          href={`/work/${project.slug}`}
                          className="transition-colors hover:text-[#C5A66A]"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      <p className="text-sm leading-relaxed text-[#B8B3A8]">{project.summary}</p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F1EEE8]/10 pt-4">
                      <EditorialLink href={`/work/${project.slug}`}>See Project</EditorialLink>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.16em] text-[#F1EEE8] transition-colors hover:text-[#C5A66A]"
                        >
                          <span>Visit Website</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                </RevealWrapper>
              ))}
            </div>
          )}
        </div>
      </PageContainer>
    </section>
  );
}
