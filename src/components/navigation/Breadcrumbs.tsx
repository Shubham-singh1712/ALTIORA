import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#B8B3A8]">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-2">
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="font-[family-name:var(--v2-font-display)] uppercase tracking-[0.16em] text-[#B8B3A8] hover:text-[#C5A66A] transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className="font-[family-name:var(--v2-font-display)] uppercase tracking-[0.16em] text-[#C5A66A]">
                {item.label}
              </span>
            )}
            {!isLast && <ChevronRight size={12} aria-hidden="true" className="text-[#7D786F]" />}
          </span>
        );
      })}
    </nav>
  );
}
