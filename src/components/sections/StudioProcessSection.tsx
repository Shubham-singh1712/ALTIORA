import { studioProcess } from '@/data/process';
import { PageContainer } from '@/components/layout/PageContainer';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RevealWrapper } from '@/components/animations/RevealWrapper';
import { cn } from '@/utils/cn';

export function StudioProcessSection({
  surface = 'ivory',
}: {
  surface?: 'obsidian' | 'ivory';
}) {
  const isIvory = surface === 'ivory';

  return (
    <section
      id="methodology"
      className={cn(
        'relative py-16 sm:py-20 lg:py-24',
        isIvory ? 'surface-ivory-editorial text-[#080808]' : 'surface-graphite-atelier text-[#F1EEE8]'
      )}
    >
      <PageContainer size="wide">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <SectionLabel className={isIvory ? 'text-[#7C5E28]' : undefined}>
              How We Work
            </SectionLabel>
            <SectionHeading
              as="h2"
              size="lg"
              editorialAccent="Launch."
              className={isIvory ? 'text-[#080808]' : undefined}
            >
              From First Call to
            </SectionHeading>
            <p
              className={cn(
                'max-w-md text-sm leading-relaxed sm:text-base',
                isIvory ? 'text-[#44403A]' : 'text-[#B8B3A8]'
              )}
            >
              A clear, step-by-step process from planning and design to development and launch—so you always know what happens next.
            </p>
          </div>

          <div
            className={cn(
              'divide-y border-y lg:col-span-7',
              isIvory ? 'divide-[#080808]/12 border-[#080808]/12' : 'divide-[#F1EEE8]/12 border-[#F1EEE8]/12'
            )}
          >
            {studioProcess.map((phase, idx) => (
              <RevealWrapper key={phase.step} delay={idx * 0.04} className="py-6">
                <div className="grid gap-3 sm:grid-cols-12 sm:items-baseline">
                  <div className="flex items-center gap-3 sm:col-span-3">
                    <span
                      className={cn(
                        'font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.22em]',
                        isIvory ? 'text-[#7C5E28]' : 'text-[#C5A66A]'
                      )}
                    >
                      {phase.step}
                    </span>
                    <span className={cn('text-xs uppercase tracking-[0.14em]', isIvory ? 'text-[#6F6A61]' : 'text-[#8A857C]')}>
                      {phase.focus}
                    </span>
                  </div>
                  <div className="space-y-1.5 sm:col-span-9">
                    <h3
                      className={cn(
                        'font-[family-name:var(--v2-font-editorial)] text-3xl',
                        isIvory ? 'text-[#080808]' : 'text-[#F1EEE8]'
                      )}
                    >
                      {phase.title}
                    </h3>
                    <p className={cn('text-sm leading-relaxed', isIvory ? 'text-[#44403A]' : 'text-[#B8B3A8]')}>
                      {phase.description}
                    </p>
                  </div>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
