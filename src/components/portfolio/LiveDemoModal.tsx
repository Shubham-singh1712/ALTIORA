'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Monitor, Smartphone, X } from 'lucide-react';
import { useLenis } from '@/hooks/useLenis';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { cn } from '@/utils/cn';

interface LiveDemoModalProps {
  title: string;
  url: string;
  classificationLabel: string;
  triggerLabel?: string;
}

export function LiveDemoModal({
  title,
  url,
  classificationLabel,
  triggerLabel = 'Open Live Preview',
}: LiveDemoModalProps) {
  const [open, setOpen] = useState(false);
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const { stop, start } = useLenis();

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = '';
      start();
      return;
    }

    document.body.style.overflow = 'hidden';
    stop();
    const rafId = requestAnimationFrame(() => closeRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        requestAnimationFrame(() => triggerRef.current?.focus());
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      start();
    };
  }, [open, start, stop]);

  const handleClose = () => {
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C5A66A] bg-[#C5A66A] px-6 py-3 font-[family-name:var(--v2-font-display)] text-xs font-medium uppercase tracking-[0.18em] text-[#080808] transition-colors hover:border-[#DFC793] hover:bg-[#DFC793] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A66A]"
      >
        <span>{triggerLabel}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} live interactive preview`}
          onClick={handleClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#080808]/90 p-4 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-[88vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#F1EEE8]/15 bg-[#101010]"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F1EEE8]/10 px-5 py-4">
              <div>
                <p className="font-[family-name:var(--v2-font-display)] text-[11px] uppercase tracking-[0.2em] text-[#C5A66A]">
                  {classificationLabel}
                </p>
                <h3 className="font-[family-name:var(--v2-font-editorial)] text-2xl text-[#F1EEE8]">
                  {title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div
                  role="group"
                  aria-label="Preview viewport size"
                  className="inline-flex rounded-full border border-[#F1EEE8]/15 bg-[#080808] p-1"
                >
                  <button
                    type="button"
                    aria-pressed={viewport === 'desktop'}
                    onClick={() => setViewport('desktop')}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-colors',
                      viewport === 'desktop'
                        ? 'bg-[#C5A66A] text-[#080808] font-medium'
                        : 'text-[#B8B3A8] hover:text-[#F1EEE8]'
                    )}
                  >
                    <Monitor size={13} aria-hidden="true" />
                    <span>Desktop</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={viewport === 'mobile'}
                    onClick={() => setViewport('mobile')}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-colors',
                      viewport === 'mobile'
                        ? 'bg-[#C5A66A] text-[#080808] font-medium'
                        : 'text-[#B8B3A8] hover:text-[#F1EEE8]'
                    )}
                  >
                    <Smartphone size={13} aria-hidden="true" />
                    <span>Mobile</span>
                  </button>
                </div>

                <SecondaryButton href={url} external className="px-4 py-2">
                  <span>New Tab</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </SecondaryButton>

                <button
                  ref={closeRef}
                  type="button"
                  onClick={handleClose}
                  aria-label="Close live preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F1EEE8]/20 text-[#F1EEE8] transition-colors hover:border-[#C5A66A] hover:text-[#C5A66A]"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-auto bg-[#080808] p-4">
              <div
                className={cn(
                  'h-full overflow-hidden rounded-xl border border-[#F1EEE8]/15 bg-[#080808] transition-all duration-300',
                  viewport === 'desktop' ? 'w-full' : 'w-[390px] max-w-full'
                )}
              >
                <iframe
                  src={url}
                  title={`${title} live preview`}
                  className="h-full w-full border-0"
                  sandbox="allow-scripts allow-same-origin allow-forms"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F1EEE8]/10 px-5 py-3 text-xs text-[#8A857C]">
              <span>Interactive live preview · {title}</span>
              <PrimaryButton href="/contact" className="px-4 py-2">
                Discuss Similar Build
              </PrimaryButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
