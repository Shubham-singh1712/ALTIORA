'use client';

import { useState } from 'react';
import {
  classificationMeta,
  type ProjectClassification,
  type ProjectItem,
} from '@/data/projects';
import { WorkCard } from '@/components/portfolio/WorkCard';
import { cn } from '@/utils/cn';

const filters: Array<{ key: 'all' | ProjectClassification; label: string }> = [
  { key: 'all', label: 'All Work' },
  { key: 'verified-client', label: classificationMeta['verified-client'].label },
  { key: 'product', label: classificationMeta.product.label },
  { key: 'concept-demo', label: classificationMeta['concept-demo'].label },
  { key: 'internal', label: classificationMeta.internal.label },
];

export function WorkGrid({ items }: { items: ProjectItem[] }) {
  const [active, setActive] = useState<'all' | ProjectClassification>('all');

  const visible =
    active === 'all' ? items : items.filter((item) => item.classification === active);

  return (
    <div className="space-y-12">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F1EEE8]/10 pb-6">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
          {filters.map((filter) => {
            const isSelected = active === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActive(filter.key)}
                className={cn(
                  'rounded-full border px-4 py-2 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.16em] transition-colors',
                  isSelected
                    ? 'border-[#C5A66A] bg-[#C5A66A] text-[#080808] font-medium'
                    : 'border-[#F1EEE8]/15 bg-[#101010] text-[#B8B3A8] hover:border-[#C5A66A]/45 hover:text-[#F1EEE8]'
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs uppercase tracking-[0.18em] text-[#8A857C]">
          Showing {visible.length} {visible.length === 1 ? 'Entry' : 'Entries'}
        </p>
      </div>

      <div className="grid gap-12 md:grid-cols-2">
        {visible.map((project) => (
          <WorkCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
