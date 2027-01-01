import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { agency } from '@/data/agency';
import { footerNavGroups, primaryCta } from '@/data/navigation';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { PageContainer } from '@/components/layout/PageContainer';
import { PrimaryButton } from '@/components/ui/PrimaryButton';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello ALTIORA, I would like to discuss a website project.'
  );

  return (
    <footer className="bg-[#080808] text-[#F1EEE8]">
      <PageContainer size="wide">
        <div className="border-t border-[#F1EEE8]/12 pt-16 pb-10 lg:pt-20">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Studio Introduction & Contact */}
            <div className="space-y-6 lg:col-span-4">
              <Link
                href="/"
                className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A66A]"
              >
                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 rotate-45 items-center justify-center border border-[#C5A66A]/70 transition-transform duration-500 group-hover:rotate-[225deg]"
                >
                  <span className="h-2 w-2 rotate-45 bg-[#C5A66A]" />
                </span>
                <span className="font-[family-name:var(--v2-font-display)] text-lg font-medium tracking-[0.22em] text-[#F1EEE8] uppercase">
                  {agency.name}
                </span>
              </Link>

              <p className="max-w-sm text-sm leading-relaxed text-[#B8B3A8]">
                {agency.tagline}
              </p>

              <div className="space-y-2 text-sm">
                <p>
                  <a
                    href={`mailto:${agency.contact.email}`}
                    className="font-medium text-[#F1EEE8] underline decoration-[#C5A66A]/45 underline-offset-4 transition-colors hover:text-[#C5A66A]"
                  >
                    {agency.contact.email}
                  </a>
                </p>
                {whatsappUrl && (
                  <p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#B8B3A8] underline decoration-[#C5A66A]/40 underline-offset-4 transition-colors hover:text-[#C5A66A]"
                    >
                      Message on WhatsApp
                    </a>
                  </p>
                )}
                <p className="pt-1 text-xs text-[#8A857C]">{agency.contact.workingHours}</p>
              </div>

              <div className="pt-1">
                <PrimaryButton href={primaryCta.href}>
                  <span>{primaryCta.label}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </PrimaryButton>
              </div>
            </div>

            {/* Navigation, Services & Industries */}
            <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8 lg:pl-8">
              {footerNavGroups.map((group) => (
                <div key={group.heading}>
                  <p className="mb-4 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.22em] text-[#C5A66A]">
                    {group.heading}
                  </p>
                  <ul className="space-y-2.5">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-sm text-[#B8B3A8] transition-colors hover:text-[#F1EEE8]"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-[#F1EEE8]/10 pt-6 text-xs text-[#8A857C] sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {agency.name}. All rights reserved.
            </p>
            <p>{agency.contact.location}</p>
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}
