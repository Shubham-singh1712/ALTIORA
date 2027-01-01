import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { getProjectBySlug, projects } from '@/data/projects';
import { PageShell } from '@/components/layout/PageShell';
import { PageHero } from '@/components/hero/PageHero';
import { PageContainer } from '@/components/layout/PageContainer';
import { Badge } from '@/components/ui/Badge';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { LiveDemoModal } from '@/components/portfolio/LiveDemoModal';
import { ProjectPreviewVisual } from '@/components/portfolio/ProjectPreviewVisual';
import { WorkCard } from '@/components/portfolio/WorkCard';
import { buildPageMetadata } from '@/utils/metadata';

interface WorkDetailProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: WorkDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return buildPageMetadata({
      title: 'Project Not Found',
      description: 'Requested project entry could not be found.',
      path: `/work/${slug}`,
    });
  }
  return buildPageMetadata({
    title: project.title,
    description: project.summary,
    path: `/work/${project.slug}`,
  });
}

export default async function WorkDetailPage({ params }: WorkDetailProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <PageShell>
      <PageHero
        eyebrow={`${project.classificationLabel} · ${project.sector}`}
        title={project.title}
        description={project.summary}
        backgroundImage={project.previewImage}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Work', href: '/work' },
          { label: project.title },
        ]}
        aside={
          <div className="space-y-5 border-l border-[#C5A66A]/45 pl-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge tone={project.classification === 'verified-client' ? 'gold' : 'ivory'}>
                {project.classificationLabel}
              </Badge>
              <span className="text-xs uppercase tracking-[0.18em] text-[#B8B3A8]">
                {project.year}
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <LiveDemoModal
                  title={project.title}
                  url={project.liveUrl}
                  classificationLabel={project.classificationLabel}
                />
              )}
              {project.liveUrl && (
                <SecondaryButton href={project.liveUrl} external>
                  <span>Visit Live Site</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </SecondaryButton>
              )}
            </div>
          </div>
        }
      />

      {/* Obsidian Multi-Device Showcase Stage */}
      <section className="bg-[#080808] py-16 text-[#F1EEE8] sm:py-20">
        <PageContainer size="wide">
          <ProjectPreviewVisual project={project} />
        </PageContainer>
      </section>

      {/* Warm Ivory Editorial Case Study Chapter */}
      <section className="bg-[#F1EEE8] py-16 text-[#080808] sm:py-20 lg:py-24">
        <PageContainer size="wide">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <div className="space-y-3">
                <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#7C5E28]">
                  01 — The Goal
                </p>
                <h2 className="font-[family-name:var(--v2-font-editorial)] text-3xl sm:text-4xl">
                  Background &amp; Need
                </h2>
                <p className="text-sm leading-relaxed text-[#44403A] sm:text-base">
                  {project.challenge}
                </p>
              </div>

              <div className="space-y-3 border-t border-[#080808]/12 pt-8">
                <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#7C5E28]">
                  02 — Our Solution
                </p>
                <h2 className="font-[family-name:var(--v2-font-editorial)] text-3xl sm:text-4xl">
                  How We Built It
                </h2>
                <p className="text-sm leading-relaxed text-[#44403A] sm:text-base">
                  {project.solution}
                </p>
                <p className="text-sm leading-relaxed text-[#6F6A61]">{project.architectureNotes}</p>
              </div>
            </div>

            <div className="space-y-8 lg:col-span-5">
              <div className="border-t border-[#080808]/15 pt-6 space-y-4">
                <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.22em] text-[#7C5E28]">
                  What Was Delivered
                </p>
                <ul className="space-y-2.5 text-sm text-[#080808]">
                  {project.scope.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#080808]/15 pt-6 space-y-4">
                <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.22em] text-[#7C5E28]">
                  Tools Used
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#080808]/20 px-3.5 py-1 text-xs text-[#080808]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#080808]/15 pt-6 space-y-4">
                <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.22em] text-[#7C5E28]">
                  Sector &amp; Next Step
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <PrimaryButton href="/contact">Start Similar Project</PrimaryButton>
                  <Link
                    href={`/industries/${project.industrySlug}`}
                    className="text-xs uppercase tracking-[0.18em] text-[#080808] underline underline-offset-4 hover:text-[#7C5E28]"
                  >
                    {project.sector} →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* More Selected Work */}
      {related.length > 0 && (
        <section className="bg-[#080808] py-16 text-[#F1EEE8] sm:py-20 lg:py-24">
          <PageContainer size="wide">
            <div className="mb-10 flex items-end justify-between">
              <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl">
                More Selected Work
              </h2>
              <Link
                href="/work"
                className="text-xs uppercase tracking-[0.18em] text-[#C5A66A] hover:text-[#F1EEE8]"
              >
                All Work →
              </Link>
            </div>
            <div className="grid gap-10 md:grid-cols-2">
              {related.map((item) => (
                <WorkCard key={item.slug} project={item} />
              ))}
            </div>
          </PageContainer>
        </section>
      )}
    </PageShell>
  );
}
