import Image from 'next/image';
import type { ReactNode } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { BodyText } from '@/components/ui/Typography';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Breadcrumbs, type BreadcrumbItem } from '@/components/navigation/Breadcrumbs';
import { cn } from '@/utils/cn';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  editorialAccent?: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  backgroundImage?: string;
  tone?: 'obsidian' | 'ivory';
  aside?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  editorialAccent,
  description,
  breadcrumbs,
  backgroundImage,
  tone = 'obsidian',
  aside,
}: PageHeroProps) {
  const isIvory = tone === 'ivory';

  return (
    <section
      className={cn(
        'relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24',
        isIvory ? 'bg-[#F1EEE8] text-[#080808]' : 'bg-[#080808] text-[#F1EEE8]'
      )}
    >
      {backgroundImage && !isIvory && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src={backgroundImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,8,8,0.8) 0%, rgba(8,8,8,0.68) 55%, #080808 100%)',
            }}
          />
        </div>
      )}

      <PageContainer size="wide" className="relative z-10">
        {breadcrumbs && breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} />}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className={aside ? 'space-y-5 lg:col-span-6' : 'space-y-5 lg:col-span-9'}>
            <SectionLabel className={isIvory ? 'text-[#7C5E28]' : undefined}>
              {eyebrow}
            </SectionLabel>
            <SectionHeading
              as="h1"
              size="lg"
              editorialAccent={editorialAccent}
              className={isIvory ? 'text-[#080808]' : undefined}
            >
              {title}
            </SectionHeading>
            <BodyText className={cn('max-w-2xl', isIvory && 'text-[#44403A]')}>
              {description}
            </BodyText>
          </div>
          {aside && <div className="lg:col-span-6">{aside}</div>}
        </div>
      </PageContainer>
    </section>
  );
}
