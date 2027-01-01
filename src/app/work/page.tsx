import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getProjectBySlug, projects } from '@/data/projects';
import { PageShell } from '@/components/layout/PageShell';
import { PageHero } from '@/components/hero/PageHero';
import { PageContainer } from '@/components/layout/PageContainer';
import { WorkGrid } from '@/components/portfolio/WorkGrid';
import { LiveDemoModal } from '@/components/portfolio/LiveDemoModal';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { buildPageMetadata } from '@/utils/metadata';

export const metadata = buildPageMetadata({
  title: 'Work',
  description:
    'Explore client websites, hospitality tools, and live website demos built by ALTIORA—including Dora Global Research.',
  path: '/work',
});

export default function WorkPage() {
  const dora = getProjectBySlug('dora-global-research');

  return (
    <PageShell>
      <PageHero
        eyebrow="Our Portfolio"
        title="Live Websites & Selected"
        editorialAccent="Work."
        description="A transparent showcase of client websites we have launched alongside studio products and interactive hospitality demos."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Work' }]}
        backgroundImage="/images/hero/home-architectural-backdrop.webp"
        aside={
          <div className="grid grid-cols-2 gap-4 border-l border-[#C5A66A]/40 pl-6 text-xs">
            <div>
              <p className="font-[family-name:var(--v2-font-display)] uppercase tracking-[0.18em] text-[#C5A66A]">
                Client Work
              </p>
              <p className="mt-1 text-[#B8B3A8]">Dora Global Research</p>
            </div>
            <div>
              <p className="font-[family-name:var(--v2-font-display)] uppercase tracking-[0.18em] text-[#C5A66A]">
                Status
              </p>
              <p className="mt-1 text-[#B8B3A8]">Live &amp; Interactive</p>
            </div>
          </div>
        }
      />

      {/* Warm Ivory Flagship Spotlight: Dora Global Research */}
      {dora && (
        <section className="bg-[#F1EEE8] py-16 text-[#080808] sm:py-20 lg:py-24">
          <PageContainer size="wide">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="relative lg:col-span-7">
                <Link href={`/work/${dora.slug}`} className="group block">
                  <ImageReveal className="overflow-hidden rounded-2xl border border-[#080808]/15 bg-[#101010] shadow-2xl">
                    <div className="flex items-center justify-between border-b border-[#F1EEE8]/10 bg-[#0A0A0A] px-4 py-3 text-xs text-[#F1EEE8]">
                      <span className="font-mono text-[11px] text-[#B8B3A8]">
                        https://www.doraglobal.in
                      </span>
                      <span className="font-[family-name:var(--v2-font-display)] text-[11px] uppercase tracking-[0.18em] text-[#C5A66A]">
                        {dora.classificationLabel}
                      </span>
                    </div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      {dora.previewImage && (
                        <Image
                          src={dora.previewImage}
                          alt="Dora Global Research deployed website screenshot"
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                        />
                      )}
                    </div>
                  </ImageReveal>
                </Link>

                {dora.mobileImage && (
                  <div className="pointer-events-none absolute -right-3 -bottom-5 hidden w-36 overflow-hidden rounded-2xl border-4 border-[#080808] bg-[#F1EEE8] shadow-2xl sm:block lg:w-40">
                    <div className="relative aspect-[9/19] w-full">
                      <Image
                        src={dora.mobileImage}
                        alt="Dora Global Research mobile screenshot"
                        fill
                        sizes="160px"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-6 lg:col-span-5 lg:pl-4">
                <div className="inline-flex items-center gap-3 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#7C5E28]">
                  <span>Featured Client</span>
                  <span aria-hidden="true" className="h-px w-6 bg-[#7C5E28]/60" />
                  <span>{dora.sector}</span>
                </div>

                <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl leading-tight sm:text-5xl">
                  {dora.title}
                </h2>

                <p className="text-sm leading-relaxed text-[#44403A] sm:text-base">
                  {dora.summary}
                </p>

                <ul className="space-y-2 border-t border-[#080808]/12 pt-5 text-sm text-[#080808]/85">
                  {dora.scope.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href={`/work/${dora.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#080808] px-6 py-3 font-[family-name:var(--v2-font-display)] text-xs font-medium uppercase tracking-[0.18em] text-[#F1EEE8] transition-colors hover:bg-[#222222]"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>

                  {dora.liveUrl && (
                    <LiveDemoModal
                      title={dora.title}
                      url={dora.liveUrl}
                      classificationLabel={dora.classificationLabel}
                      triggerLabel="Open Live Preview"
                    />
                  )}
                </div>
              </div>
            </div>
          </PageContainer>
        </section>
      )}

      {/* Obsidian Filterable Visual Index */}
      <section className="bg-[#080808] py-16 text-[#F1EEE8] sm:py-20 lg:py-24">
        <PageContainer size="wide">
          <WorkGrid items={projects} />
        </PageContainer>
      </section>
    </PageShell>
  );
}
