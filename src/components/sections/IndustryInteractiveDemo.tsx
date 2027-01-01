'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Check, BookOpen, ShieldCheck, Layers } from 'lucide-react';
import RoiCalculator from '@/components/sections/RoiCalculator';
import MenuShowcase from '@/components/sections/MenuShowcase';
import { ServiceDemonstration } from '@/components/services/ServiceDemonstration';
import { cn } from '@/utils/cn';

export function IndustryInteractiveDemo({ slug }: { slug: string }) {
  const [eduTrack, setEduTrack] = useState<'undergraduate' | 'executive'>('executive');
  const [careStep, setCareStep] = useState(0);
  const [saasView, setSaasView] = useState<'platform' | 'docs'>('platform');

  if (slug === 'hospitality') {
    return (
      <div className="space-y-20">
        <RoiCalculator />
        <MenuShowcase />
      </div>
    );
  }

  if (slug === 'retail-d2c') {
    return (
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.22em] text-[#C5A66A]">
            Retail &amp; Storefront Preview
          </p>
          <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl text-[#F1EEE8]">
            Online Shopping Built to Convert
          </h2>
          <p className="text-sm leading-relaxed text-[#B8B3A8]">
            Clean product presentation, quick variant selection, and an easy cart experience that helps customers buy with confidence on mobile and desktop.
          </p>
        </div>
        <div className="lg:col-span-7">
          <ServiceDemonstration slug="ecommerce" />
        </div>
      </div>
    );
  }

  if (slug === 'professional-services') {
    return (
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.22em] text-[#C5A66A]">
            Client Website Example
          </p>
          <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl text-[#F1EEE8]">
            Dora Global Research
          </h2>
          <p className="text-sm leading-relaxed text-[#B8B3A8]">
            A live consulting website presenting global research services clearly so prospective clients can understand capabilities and get in touch quickly.
          </p>
        </div>
        <div className="lg:col-span-7">
          <ServiceDemonstration slug="website-development" />
        </div>
      </div>
    );
  }

  if (slug === 'education') {
    const tracks = {
      executive: {
        title: 'Coaching Programs & Professional Batches',
        modules: ['Syllabus & Faculty Overview', 'Batch Timings & Schedule', 'Direct Admission Enquiry'],
      },
      undergraduate: {
        title: 'Schools, Colleges & Academic Streams',
        modules: ['Department & Course Directory', 'Campus Facilities & Tour', 'Parent & Student FAQ'],
      },
    };
    const active = tracks[eduTrack];

    return (
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.22em] text-[#C5A66A]">
            Course &amp; Admissions Preview
          </p>
          <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl text-[#F1EEE8]">
            Easy Course Discovery for Students &amp; Parents
          </h2>
          <p className="text-sm leading-relaxed text-[#B8B3A8]">
            Helping schools, colleges, and coaching institutes organize courses, schedules, and admission enquiries clearly on any phone.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#F1EEE8]/15 bg-[#101010] lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1EEE8]/10 bg-[#080808] px-5 py-3.5 text-xs">
            <span className="inline-flex items-center gap-2 text-[#C5A66A]">
              <BookOpen size={14} aria-hidden="true" />
              <span>Admissions &amp; Courses Preview</span>
            </span>
            <div className="flex gap-1.5">
              {(['executive', 'undergraduate'] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setEduTrack(key)}
                  className={cn(
                    'rounded-full px-3 py-1 text-[11px] capitalize',
                    eduTrack === key ? 'bg-[#C5A66A] text-[#080808] font-medium' : 'bg-[#151515] text-[#B8B3A8]'
                  )}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-12">
            <div className="relative min-h-[200px] sm:col-span-5">
              <Image
                src="/images/industries/education-campus-environment.webp"
                alt="Sunlit educational institute study commons with desks and students"
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-4 p-6 sm:col-span-7">
              <h3 className="font-[family-name:var(--v2-font-editorial)] text-2xl text-[#F1EEE8]">
                {active.title}
              </h3>
              <ul className="space-y-2">
                {active.modules.map((m) => (
                  <li
                    key={m}
                    className="flex items-center gap-2 rounded-lg border border-[#F1EEE8]/10 bg-[#080808] px-3.5 py-2.5 text-xs text-[#F1EEE8]"
                  >
                    <Check size={12} className="text-[#C5A66A]" aria-hidden="true" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'healthcare') {
    const steps = [
      { label: '01 · Specialty Discovery', desc: 'Plain-language clinical practice overview with clear practitioner credentials.' },
      { label: '02 · Patient Preparation', desc: 'Accessible diagnostic checklists and high-contrast readability across devices.' },
      { label: '03 · Direct Consultation', desc: 'Calm, privacy-conscious enquiry and appointment coordination workflow.' },
    ];

    return (
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.22em] text-[#C5A66A]">
            Patient-First Experience
          </p>
          <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl text-[#F1EEE8]">
            Clear, Reassuring Clinic Websites
          </h2>
          <p className="text-sm leading-relaxed text-[#B8B3A8]">
            Readable layouts, doctor credentials, and simple appointment enquiries designed to help patients feel comfortable reaching out.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#F1EEE8]/15 bg-[#101010] lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#F1EEE8]/10 bg-[#080808] px-5 py-3.5 text-xs">
            <span className="inline-flex items-center gap-2 text-[#C5A66A]">
              <ShieldCheck size={14} aria-hidden="true" />
              <span>Patient Experience Flow</span>
            </span>
            <span className="text-[#8A857C]">Accessible Design</span>
          </div>

          <div className="grid sm:grid-cols-12">
            <div className="relative min-h-[210px] sm:col-span-5">
              <Image
                src="/images/industries/healthcare-clinic-consultation.webp"
                alt="Clean private healthcare clinic reception desk and consultation rooms"
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-3 p-6 sm:col-span-7">
              {steps.map((s, idx) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setCareStep(idx)}
                  className={cn(
                    'w-full rounded-xl border p-3.5 text-left transition-colors',
                    careStep === idx
                      ? 'border-[#C5A66A] bg-[#C5A66A]/10'
                      : 'border-[#F1EEE8]/10 bg-[#080808] hover:border-[#F1EEE8]/25'
                  )}
                >
                  <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.16em] text-[#C5A66A]">
                    {s.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#B8B3A8]">{s.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // technology-saas
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-5">
        <p className="font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.22em] text-[#C5A66A]">
          Product Showcase
        </p>
        <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl text-[#F1EEE8]">
          Explain Complex Software Simply
        </h2>
        <p className="text-sm leading-relaxed text-[#B8B3A8]">
          Clear product visuals, benefit-led messaging, and organised help pages for technology companies and growing startups.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#F1EEE8]/15 bg-[#101010] lg:col-span-7">
        <div className="flex items-center justify-between border-b border-[#F1EEE8]/10 bg-[#080808] px-5 py-3 text-xs">
          <span className="inline-flex items-center gap-2 text-[#C5A66A]">
            <Layers size={14} aria-hidden="true" />
            <span>Product Website Preview</span>
          </span>
          <div className="flex gap-1.5">
            {(['platform', 'docs'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSaasView(tab)}
                className={cn(
                  'rounded-full px-3 py-1 text-[11px] capitalize',
                  saasView === tab ? 'bg-[#C5A66A] text-[#080808] font-medium' : 'bg-[#151515] text-[#B8B3A8]'
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-12">
          <div className="relative min-h-[210px] sm:col-span-5">
            <Image
              src="/images/industries/technology-digital-workspace.webp"
              alt="Technology creative studio hardware environment"
              fill
              sizes="(max-width: 1024px) 100vw, 25vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-3 p-6 sm:col-span-7">
            <h3 className="font-[family-name:var(--v2-font-editorial)] text-2xl text-[#F1EEE8]">
              {saasView === 'platform'
                ? 'Interactive Product Overview'
                : 'Clear Guides & Documentation'}
            </h3>
            <p className="text-xs leading-relaxed text-[#B8B3A8]">
              {saasView === 'platform'
                ? 'Show customers how your product works right on the main website without burying them in technical terms.'
                : 'Well-structured guides, FAQ sections, and onboarding pages that make evaluation simple for buyers.'}
            </p>
            <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
              <div className="rounded-lg border border-[#F1EEE8]/10 bg-[#080808] p-3 text-[#F1EEE8]">
                Fast Page Speed
              </div>
              <div className="rounded-lg border border-[#F1EEE8]/10 bg-[#080808] p-3 text-[#C5A66A]">
                Custom UI Kit
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
