'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { studioFaqs, type FaqItem } from '@/data/faq';
import { tokens } from '@/styles/tokens';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { PageContainer } from '@/components/layout/PageContainer';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface FaqAccordionProps {
  items?: FaqItem[];
  surface?: 'obsidian' | 'elevated';
}

export function FaqAccordion({ items = studioFaqs, surface = 'elevated' }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reducedMotion = useReducedMotionPref();

  return (
    <section
      id="faq"
      className={`relative py-16 sm:py-20 lg:py-24 text-[#F1EEE8] ${
        surface === 'elevated' ? 'bg-[#12110F]' : 'bg-[#080808]'
      }`}
    >
      <PageContainer size="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:sticky lg:top-28 lg:col-span-4">
            <SectionLabel>Common Questions</SectionLabel>
            <SectionHeading as="h2" size="md" editorialAccent="Answered.">
              Questions
            </SectionHeading>
            <p className="text-sm leading-relaxed text-[#B8B3A8]">
              Clear answers about timelines, custom quotes, mobile readiness, and working with our team.
            </p>
          </div>

          <div className="divide-y divide-[#F1EEE8]/10 border-y border-[#F1EEE8]/10 lg:col-span-8">
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;

              return (
                <div key={item.question}>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-[#C5A66A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A66A]"
                  >
                    <span className="font-[family-name:var(--v2-font-display)] text-base font-medium text-[#F1EEE8] sm:text-lg">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F1EEE8]/20 text-[#C5A66A]"
                    >
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={reducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{
                          duration: tokens.animation.durations.fast,
                          ease: tokens.animation.easings.luxury,
                        }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-10 text-sm leading-relaxed text-[#B8B3A8]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
