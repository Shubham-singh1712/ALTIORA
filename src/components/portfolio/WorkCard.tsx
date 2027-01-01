import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '@/data/projects';
import { Badge } from '@/components/ui/Badge';
import { EditorialLink } from '@/components/ui/EditorialLink';
import { ImageReveal } from '@/components/animations/ImageReveal';

const badgeToneByType = {
  'verified-client': 'gold',
  product: 'ivory',
  internal: 'graphite',
  'concept-demo': 'graphite',
} as const;

export function WorkCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group flex flex-col justify-between space-y-5">
      <div className="space-y-5">
        {project.previewImage && (
          <Link href={`/work/${project.slug}`} className="block">
            <ImageReveal className="overflow-hidden rounded-2xl border border-[#F1EEE8]/15 bg-[#101010] shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#F1EEE8]/10 bg-[#0A0A0A] px-4 py-2.5 text-xs">
                <Badge tone={badgeToneByType[project.classification]}>
                  {project.classificationLabel}
                </Badge>
                <span className="font-[family-name:var(--v2-font-display)] text-[11px] uppercase tracking-[0.16em] text-[#8A857C]">
                  {project.sector} · {project.year}
                </span>
              </div>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080808]">
                <Image
                  src={project.previewImage}
                  alt={`${project.title} showcase screenshot`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </ImageReveal>
          </Link>
        )}

        <div className="space-y-2.5">
          <h3 className="font-[family-name:var(--v2-font-editorial)] text-3xl text-[#F1EEE8] sm:text-4xl">
            <Link
              href={`/work/${project.slug}`}
              className="transition-colors hover:text-[#C5A66A]"
            >
              {project.title}
            </Link>
          </h3>
          <p className="text-sm leading-relaxed text-[#B8B3A8]">{project.summary}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F1EEE8]/10 pt-4">
        <EditorialLink href={`/work/${project.slug}`}>See Project</EditorialLink>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.16em] text-[#F1EEE8] transition-colors hover:text-[#C5A66A]"
          >
            <span>Visit Website</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
