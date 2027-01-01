'use client';

import { useState } from 'react';
import { Check, X, Sparkles } from 'lucide-react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SectionHeading } from '@/components/ui/SectionHeading';

export default function MenuShowcase() {
  const [activeTab, setActiveTab] = useState<'paper' | 'altiora'>('altiora');
  const [activeCategory, setActiveCategory] = useState<'cocktails' | 'mains' | 'desserts'>(
    'cocktails'
  );
  const [requested, setRequested] = useState(false);

  return (
    <div id="menu-demo" className="space-y-10">
      <div className="max-w-2xl space-y-4">
        <SectionLabel>Interactive Product Demonstration</SectionLabel>
        <SectionHeading as="h2" size="md" editorialAccent="Touchless Digital Menus.">
          Static PDF vs.
        </SectionHeading>
        <p className="text-sm leading-relaxed text-[#B8B3A8]">
          Compare a standard static menu PDF against a mobile-first interactive QR menu experience built for hospitality venues.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('paper')}
          aria-pressed={activeTab === 'paper'}
          className={`rounded-full border px-5 py-2.5 text-xs uppercase tracking-wider transition-colors ${
            activeTab === 'paper'
              ? 'border-[#F1EEE8]/40 bg-[#222222] text-[#F1EEE8]'
              : 'border-[#F1EEE8]/10 bg-[#101010] text-[#8A857C] hover:text-[#F1EEE8]'
          }`}
        >
          Standard Paper PDF
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('altiora')}
          aria-pressed={activeTab === 'altiora'}
          className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs uppercase tracking-wider transition-colors ${
            activeTab === 'altiora'
              ? 'border-[#C5A66A] bg-[#C5A66A] font-semibold text-[#080808]'
              : 'border-[#F1EEE8]/10 bg-[#101010] text-[#8A857C] hover:text-[#F1EEE8]'
          }`}
        >
          <Sparkles size={14} aria-hidden="true" />
          <span>Interactive Digital Menu</span>
        </button>
      </div>

      <div className="grid items-center gap-8 md:grid-cols-12">
        <div className="md:col-span-6">
          {activeTab === 'paper' ? (
            <div className="space-y-4 rounded-2xl border border-[#F1EEE8]/10 bg-[#101010] p-8">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#8A857C]">
                Static PDF Friction
              </div>
              <h3 className="font-[family-name:var(--v2-font-editorial)] text-3xl text-[#F1EEE8]">
                Static &amp; Difficult to Browse
              </h3>
              <ul className="space-y-3 text-xs text-[#B8B3A8]">
                <li className="flex items-start gap-2">
                  <X size={14} className="mt-0.5 shrink-0 text-[#8A857C]" aria-hidden="true" />
                  <span>Requires pinching &amp; zooming on mobile screens</span>
                </li>
                <li className="flex items-start gap-2">
                  <X size={14} className="mt-0.5 shrink-0 text-[#8A857C]" aria-hidden="true" />
                  <span>No category filtering for cocktails, mains, or dietary preferences</span>
                </li>
                <li className="flex items-start gap-2">
                  <X size={14} className="mt-0.5 shrink-0 text-[#8A857C]" aria-hidden="true" />
                  <span>Requires re-exporting or reprinting for seasonal updates</span>
                </li>
              </ul>
            </div>
          ) : (
            <div className="space-y-4 rounded-2xl border border-[#C5A66A]/35 bg-[#101010] p-8">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#C5A66A]">
                ALTIORA QR Architecture
              </div>
              <h3 className="font-[family-name:var(--v2-font-editorial)] text-3xl text-[#F1EEE8]">
                Interactive Gastronomy Showcase
              </h3>
              <ul className="space-y-3 text-xs text-[#F1EEE8]">
                <li className="flex items-start gap-2">
                  <Check size={14} className="mt-0.5 shrink-0 text-[#C5A66A]" aria-hidden="true" />
                  <span>Editorial mobile layout tailored to venue atmosphere</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check size={14} className="mt-0.5 shrink-0 text-[#C5A66A]" aria-hidden="true" />
                  <span>Instant category switching without zooming or downloads</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check size={14} className="mt-0.5 shrink-0 text-[#C5A66A]" aria-hidden="true" />
                  <span>Rapid seasonal dish &amp; price updates without reprint waste</span>
                </li>
              </ul>
            </div>
          )}
        </div>

        <div className="flex justify-center md:col-span-6">
          <div className="relative flex aspect-[9/18] w-72 flex-col overflow-hidden rounded-[36px] border-4 border-[#F1EEE8]/20 bg-[#0c0c0c] p-3">
            <div className="mx-auto mb-3 h-4 w-20 shrink-0 rounded-b-xl bg-[#080808]" />

            {activeTab === 'paper' ? (
              <div className="flex flex-1 flex-col justify-between overflow-hidden bg-[#F1EEE8]/90 p-4 text-[9px] text-[#080808]/60">
                <div className="border-b border-[#080808]/20 pb-2 text-center font-bold">
                  MENU_v2_FINAL.pdf
                </div>
                <div className="space-y-2">
                  <div className="h-2 w-3/4 rounded bg-[#080808]/20" />
                  <div className="h-2 w-full rounded bg-[#080808]/10" />
                  <div className="h-2 w-5/6 rounded bg-[#080808]/10" />
                  <div className="h-2 w-2/3 rounded bg-[#080808]/20" />
                </div>
                <div className="text-center text-[8px]">Pinch to Zoom</div>
              </div>
            ) : (
              <div className="flex flex-1 flex-col justify-between overflow-hidden text-[#F1EEE8]">
                <div className="border-b border-[#F1EEE8]/10 pb-2 text-center">
                  <div className="font-[family-name:var(--v2-font-editorial)] text-sm text-[#C5A66A]">
                    SAMPLE VENUE MENU
                  </div>
                  <div className="text-[8px] uppercase tracking-widest text-[#8A857C]">
                    Interactive Preview
                  </div>
                </div>

                <div className="flex justify-around border-b border-[#F1EEE8]/10 py-2 text-[9px]">
                  {(['cocktails', 'mains', 'desserts'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`capitalize ${
                        activeCategory === cat
                          ? 'font-bold text-[#C5A66A] underline'
                          : 'text-[#8A857C]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="flex-1 space-y-2 overflow-y-auto py-2">
                  {activeCategory === 'cocktails' && (
                    <>
                      <div className="flex items-center justify-between rounded border border-[#F1EEE8]/10 bg-[#101010] p-2">
                        <div>
                          <div className="text-[10px] font-medium text-[#F1EEE8]">
                            Smoked Old Fashioned
                          </div>
                          <div className="text-[8px] text-[#8A857C]">
                            Bourbon, bitters, oak smoke
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-[#C5A66A]">₹850</span>
                      </div>
                      <div className="flex items-center justify-between rounded border border-[#F1EEE8]/10 bg-[#101010] p-2">
                        <div>
                          <div className="text-[10px] font-medium text-[#F1EEE8]">
                            Espresso Martini
                          </div>
                          <div className="text-[8px] text-[#8A857C]">
                            Single-origin espresso blend
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-[#C5A66A]">₹950</span>
                      </div>
                    </>
                  )}
                  {activeCategory === 'mains' && (
                    <div className="flex items-center justify-between rounded border border-[#F1EEE8]/10 bg-[#101010] p-2">
                      <div>
                        <div className="text-[10px] font-medium text-[#F1EEE8]">
                          Truffle Wild Mushroom Risotto
                        </div>
                        <div className="text-[8px] text-[#8A857C]">
                          Arborio rice, aged parmesan
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-[#C5A66A]">₹1,250</span>
                    </div>
                  )}
                  {activeCategory === 'desserts' && (
                    <div className="flex items-center justify-between rounded border border-[#F1EEE8]/10 bg-[#101010] p-2">
                      <div>
                        <div className="text-[10px] font-medium text-[#F1EEE8]">
                          Dark Chocolate Sphere
                        </div>
                        <div className="text-[8px] text-[#8A857C]">Warm caramel pour</div>
                      </div>
                      <span className="text-[10px] font-bold text-[#C5A66A]">₹650</span>
                    </div>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setRequested((prev) => !prev)}
                    className="w-full rounded-full bg-[#C5A66A] py-1.5 text-center text-[9px] font-bold uppercase tracking-wider text-[#080808]"
                  >
                    {requested ? 'Demo Request Triggered' : 'Request Table Service'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
