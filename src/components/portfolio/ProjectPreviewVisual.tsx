import Image from 'next/image';
import type { ProjectItem } from '@/data/projects';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { Badge } from '@/components/ui/Badge';

export function ProjectPreviewVisual({ project }: { project: ProjectItem }) {
  return (
    <div className="relative">
      <ImageReveal className="overflow-hidden rounded-2xl border border-[#F1EEE8]/15 bg-[#101010] shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1EEE8]/10 bg-[#080808] px-5 py-3.5 text-xs">
          <div className="flex items-center gap-3">
            <Badge tone={project.classification === 'verified-client' ? 'gold' : 'ivory'}>
              {project.classificationLabel}
            </Badge>
            <span className="text-[#B8B3A8]">{project.sector}</span>
          </div>
          {project.liveUrl && (
            <span className="font-mono text-[11px] text-[#8A857C]">
              {project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
            </span>
          )}
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0C0B09]">
          {project.previewImage && (
            <Image
              src={project.previewImage}
              alt={`${project.title} live website screenshot`}
              fill
              sizes="(max-width: 1024px) 100vw, 85vw"
              className="object-cover object-top"
            />
          )}
        </div>
      </ImageReveal>

      {project.mobileImage && (
        <div className="pointer-events-none absolute -right-2 -bottom-6 hidden w-40 overflow-hidden rounded-2xl border-4 border-[#080808] bg-[#101010] shadow-2xl lg:block">
          <div className="relative aspect-[9/19] w-full">
            <Image
              src={project.mobileImage}
              alt={`${project.title} mobile screenshot`}
              fill
              sizes="160px"
              className="object-cover object-top"
            />
          </div>
        </div>
      )}
    </div>
  );
}
