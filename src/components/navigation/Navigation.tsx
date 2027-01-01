'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { agency } from '@/data/agency';
import { primaryCta, primaryNav } from '@/data/navigation';
import { tokens } from '@/styles/tokens';
import { useLenis } from '@/hooks/useLenis';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { cn } from '@/utils/cn';

export function Navigation() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { stop, start } = useLenis();
  const reducedMotion = useReducedMotionPref();

  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => {
    setMobileOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  // Sync scroll lock and keyboard focus management with mobile overlay state
  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      start();
      return;
    }

    document.body.style.overflow = 'hidden';
    stop();
    const rafId = requestAnimationFrame(() => closeButtonRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key === 'Tab' && overlayRef.current) {
        const focusables = overlayRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      start();
    };
  }, [mobileOpen, closeMenu, start, stop]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#F1EEE8]/10 bg-[#080808]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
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

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:gap-9 md:flex">
            {primaryNav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'group relative py-1 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A66A]',
                    active ? 'text-[#C5A66A]' : 'text-[#B8B3A8] hover:text-[#F1EEE8]'
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute right-0 bottom-0 left-0 h-px origin-left bg-[#C5A66A] transition-transform duration-300',
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <MagneticButton>
              <SecondaryButton href={primaryCta.href}>{primaryCta.label}</SecondaryButton>
            </MagneticButton>
          </div>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="altiora-mobile-nav"
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F1EEE8]/20 text-[#F1EEE8] transition-colors hover:border-[#C5A66A] hover:text-[#C5A66A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A66A] md:hidden"
          >
            <Menu size={18} aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={overlayRef}
            id="altiora-mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Full-screen navigation"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.28, ease: tokens.animation.easings.luxury }}
            className="fixed inset-0 z-[60] flex flex-col justify-between overflow-y-auto bg-[#080808] px-6 py-6 text-[#F1EEE8] md:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#F1EEE8]/10 pb-4">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-3"
              >
                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 rotate-45 items-center justify-center border border-[#C5A66A]/70"
                >
                  <span className="h-2 w-2 rotate-45 bg-[#C5A66A]" />
                </span>
                <span className="font-[family-name:var(--v2-font-display)] text-lg font-medium tracking-[0.22em] uppercase">
                  {agency.name}
                </span>
              </Link>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F1EEE8]/20 text-[#F1EEE8] transition-colors hover:border-[#C5A66A] hover:text-[#C5A66A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A66A]"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile menu" className="my-auto py-8">
              <ul className="space-y-4">
                {primaryNav.map((item, idx) => {
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <motion.li
                      key={item.href}
                      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: reducedMotion ? 0 : idx * 0.05,
                        ease: tokens.animation.easings.luxury,
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex items-baseline justify-between border-b border-[#F1EEE8]/10 py-3 font-[family-name:var(--v2-font-display)] text-3xl font-medium tracking-tight transition-colors',
                          active ? 'text-[#C5A66A]' : 'text-[#F1EEE8] hover:text-[#C5A66A]'
                        )}
                      >
                        <span>{item.label}</span>
                        <span className="text-xs font-normal tracking-[0.2em] text-[#8A857C]">
                          0{idx + 1}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="space-y-5 border-t border-[#F1EEE8]/10 pt-6">
              <PrimaryButton
                href={primaryCta.href}
                onClick={() => setMobileOpen(false)}
                className="w-full justify-between"
              >
                <span>{primaryCta.label}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </PrimaryButton>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#B8B3A8]">
                <a
                  href={`mailto:${agency.contact.email}`}
                  className="hover:text-[#C5A66A] transition-colors"
                >
                  {agency.contact.email}
                </a>
                <span className="text-[#8A857C]">{agency.positioning}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
