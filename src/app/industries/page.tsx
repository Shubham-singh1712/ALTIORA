import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { getIndustryBySlug } from '@/data/industries';
import { visualAssets } from '@/data/assets';
import { PageShell } from '@/components/layout/PageShell';
import { IndustriesHero } from '@/components/hero/IndustriesHero';
import { PageContainer } from '@/components/layout/PageContainer';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { RevealWrapper } from '@/components/animations/RevealWrapper';
import { buildPageMetadata } from '@/utils/metadata';

export const metadata = buildPageMetadata({
  title: 'Industries',
  description:
    'Websites and digital solutions tailored for Hotels & Restaurants, Schools & Coaching Institutes, Clinics, Retail Brands, Tech Startups, and Consulting Firms.',
  path: '/industries',
});

export default function IndustriesPage() {
  const tech = getIndustryBySlug('technology-saas')!;
  const education = getIndustryBySlug('education')!;
  const healthcare = getIndustryBySlug('healthcare')!;
  const hospitality = getIndustryBySlug('hospitality')!;
  const retail = getIndustryBySlug('retail-d2c')!;
  const professional = getIndustryBySlug('professional-services')!;

  return (
    <PageShell>
      <IndustriesHero />

      {/* 01 · TECHNOLOGY & SAAS — Wide Product Stage & 3-Column Solution Strip (Obsidian Lit) */}
      <section
        id={tech.slug}
        className="surface-obsidian-lit scroll-mt-24 py-16 text-[#F1EEE8] sm:py-20 lg:py-24"
      >
        <PageContainer size="wide">
          <div className="mb-10 grid items-end gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="inline-flex items-center gap-3 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#C5A66A]">
                <span>01</span>
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A66A]/60" />
                <span>Industry Focus</span>
              </div>
              <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl sm:text-5xl">
                {tech.name}
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-[#B8B3A8] sm:text-base">
                {tech.summary}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                href={`/industries/${tech.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#C5A66A] px-6 py-3 font-[family-name:var(--v2-font-display)] text-xs font-medium uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#DFC793]"
              >
                <span>See {tech.name}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <Link href={`/industries/${tech.slug}`} className="group block">
            <ImageReveal className="overflow-hidden rounded-2xl border border-[#F1EEE8]/15 bg-[#101010] shadow-2xl">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={visualAssets.technologyDigitalWorkspace.src}
                  alt={visualAssets.technologyDigitalWorkspace.alt}
                  fill
                  sizes={visualAssets.technologyDigitalWorkspace.responsiveBehavior.sizes}
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(8,8,8,0) 48%, rgba(8,8,8,0.88) 100%)',
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-4 px-6 py-5 sm:px-8">
                  <p className="font-[family-name:var(--v2-font-editorial)] text-2xl text-[#F1EEE8] sm:text-3xl">
                    {tech.headline}
                  </p>
                  <span className="rounded-full border border-[#C5A66A]/45 bg-[#080808]/80 px-4 py-1.5 font-[family-name:var(--v2-font-display)] text-[11px] uppercase tracking-[0.18em] text-[#C5A66A]">
                    Product Websites &amp; Interfaces
                  </span>
                </div>
              </div>
            </ImageReveal>
          </Link>

          <div className="mt-10 grid gap-6 border-t border-[#F1EEE8]/12 pt-8 md:grid-cols-3">
            {tech.approach.map((point, idx) => (
              <RevealWrapper key={point} delay={idx * 0.05} className="space-y-2">
                <span className="font-mono text-xs text-[#C5A66A]">0{idx + 1}</span>
                <p className="text-sm leading-relaxed text-[#E3DED3]">{point}</p>
              </RevealWrapper>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* 02 · EDUCATION — Asymmetric Warm Ivory Magazine Spread with Overlapping Admissions Card */}
      <section
        id={education.slug}
        className="surface-ivory-editorial scroll-mt-24 py-16 text-[#080808] sm:py-20 lg:py-24"
      >
        <PageContainer size="wide">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="relative lg:col-span-7">
              <Link href={`/industries/${education.slug}`} className="group block">
                <ImageReveal className="overflow-hidden rounded-2xl border border-[#080808]/12 bg-[#E5DEC9] shadow-2xl">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={visualAssets.educationCampusEnvironment.src}
                      alt={visualAssets.educationCampusEnvironment.alt}
                      fill
                      sizes={visualAssets.educationCampusEnvironment.responsiveBehavior.sizes}
                      className="object-cover object-[center_40%] transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </div>
                </ImageReveal>
              </Link>

              {/* Overlapping Admissions Pathway Inlay */}
              <div className="mt-4 rounded-xl border border-[#080808]/15 bg-[#F1EEE8]/95 p-5 shadow-xl backdrop-blur-sm lg:absolute lg:-right-6 lg:-bottom-6 lg:mt-0 lg:w-72">
                <p className="font-[family-name:var(--v2-font-display)] text-[10px] uppercase tracking-[0.2em] text-[#7C5E28]">
                  Designed for Parents &amp; Students
                </p>
                <ul className="mt-2.5 space-y-1.5 text-xs text-[#080808]">
                  <li className="flex items-center gap-2">
                    <Check size={12} className="text-[#7C5E28]" aria-hidden="true" />
                    <span>Clear Courses &amp; Batch Schedules</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={12} className="text-[#7C5E28]" aria-hidden="true" />
                    <span>Faculty Profiles &amp; Campus Tour</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={12} className="text-[#7C5E28]" aria-hidden="true" />
                    <span>Quick Admission Enquiry Flow</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5 lg:pl-4">
              <div className="inline-flex items-center gap-3 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#7C5E28]">
                <span>02</span>
                <span aria-hidden="true" className="h-px w-6 bg-[#7C5E28]/60" />
                <span>Schools, Colleges &amp; Coaching</span>
              </div>

              <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl sm:text-5xl">
                {education.name}
              </h2>

              <p className="text-sm leading-relaxed text-[#44403A] sm:text-base">
                {education.summary}
              </p>

              <ul className="divide-y divide-[#080808]/12 border-y border-[#080808]/12 text-sm text-[#080808]">
                {education.approach.map((item) => (
                  <li key={item} className="py-3.5 leading-relaxed">
                    — {item}
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  href={`/industries/${education.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#080808] px-6 py-3 font-[family-name:var(--v2-font-display)] text-xs font-medium uppercase tracking-[0.18em] text-[#F1EEE8] transition-colors hover:bg-[#222222]"
                >
                  <span>See {education.name}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 03 · HEALTHCARE — Full-Width Clinic Consultation Banner + Calm Trust Breakdown */}
      <section
        id={healthcare.slug}
        className="scroll-mt-24 bg-[#E6DFD2] py-16 text-[#080808] sm:py-20 lg:py-24"
      >
        <PageContainer size="wide">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-3 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#7C5E28]">
                <span>03</span>
                <span aria-hidden="true" className="h-px w-6 bg-[#7C5E28]/60" />
                <span>Clinics, Hospitals &amp; Diagnostics</span>
              </div>
              <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl sm:text-5xl">
                {healthcare.name}
              </h2>
            </div>

            <Link
              href={`/industries/${healthcare.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#080808] px-6 py-3 font-[family-name:var(--v2-font-display)] text-xs font-medium uppercase tracking-[0.18em] text-[#F1EEE8] transition-colors hover:bg-[#222222]"
            >
              <span>See {healthcare.name}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <Link href={`/industries/${healthcare.slug}`} className="group block">
            <ImageReveal className="overflow-hidden rounded-2xl border border-[#080808]/12 bg-[#DFD8CA] shadow-xl">
              <div className="relative aspect-[16/9] w-full overflow-hidden lg:aspect-[21/9]">
                <Image
                  src={visualAssets.healthcareClinicConsultation.src}
                  alt={visualAssets.healthcareClinicConsultation.alt}
                  fill
                  sizes={visualAssets.healthcareClinicConsultation.responsiveBehavior.sizes}
                  className="object-cover object-[center_35%] transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
            </ImageReveal>
          </Link>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <p className="font-[family-name:var(--v2-font-editorial)] text-3xl text-[#080808]">
                {healthcare.headline}
              </p>
              <p className="text-sm leading-relaxed text-[#44403A] sm:text-base">
                {healthcare.summary}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              {healthcare.approach.map((step, idx) => (
                <div
                  key={step}
                  className="flex flex-col justify-between rounded-xl border border-[#080808]/12 bg-[#F1EEE8] p-5"
                >
                  <span className="font-mono text-xs text-[#7C5E28]">0{idx + 1}</span>
                  <p className="mt-4 text-sm leading-relaxed text-[#080808]">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 04 · HOSPITALITY — Full-Bleed Atmospheric Resort Canvas + Live Website Mockups */}
      <section
        id={hospitality.slug}
        className="relative scroll-mt-24 overflow-hidden bg-[#080808] py-20 text-[#F1EEE8] sm:py-24 lg:py-28"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src={visualAssets.hospitalityLuxuryResort.src}
            alt={visualAssets.hospitalityLuxuryResort.alt}
            fill
            sizes={visualAssets.hospitalityLuxuryResort.responsiveBehavior.sizes}
            className="object-cover object-[center_55%] opacity-45"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.74) 50%, rgba(8,8,8,0.52) 100%)',
            }}
          />
        </div>

        <PageContainer size="wide" className="relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="inline-flex items-center gap-3 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#C5A66A]">
                <span>04</span>
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A66A]/60" />
                <span>Hotels, Resorts &amp; Cafés</span>
              </div>

              <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl sm:text-5xl">
                {hospitality.name}
              </h2>

              <p className="text-sm leading-relaxed text-[#E3DED3] sm:text-base">
                {hospitality.summary}
              </p>

              <ul className="space-y-2.5 border-t border-[#F1EEE8]/15 pt-5 text-sm text-[#F1EEE8]/90">
                {hospitality.approach.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={`/industries/${hospitality.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C5A66A] px-6 py-3 font-[family-name:var(--v2-font-display)] text-xs font-medium uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#DFC793]"
                >
                  <span>Explore Hospitality &amp; Live Tools</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="relative lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#C5A66A]/40 bg-[#0D0D0D] shadow-2xl">
                <div className="flex items-center justify-between border-b border-[#F1EEE8]/10 bg-[#080808] px-4 py-2.5 text-xs">
                  <span className="font-mono text-[11px] text-[#B8B3A8]">
                    AuraStay Hotel Website Demo
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#C5A66A]">
                    Direct Booking Flow
                  </span>
                </div>
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={visualAssets.hospitalityDesktop.src}
                    alt={visualAssets.hospitalityDesktop.alt}
                    fill
                    sizes={visualAssets.hospitalityDesktop.responsiveBehavior.sizes}
                    className="object-cover object-top"
                  />
                </div>
              </div>

              {/* Overlapping Mobile QR Digital Menu */}
              <div className="pointer-events-none absolute -right-2 -bottom-6 hidden w-36 overflow-hidden rounded-2xl border-4 border-[#080808] bg-[#121212] shadow-2xl sm:block lg:w-40">
                <div className="relative aspect-[9/19] w-full">
                  <Image
                    src={visualAssets.cafeMenuMobile.src}
                    alt={visualAssets.cafeMenuMobile.alt}
                    fill
                    sizes="160px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 05 · RETAIL & D2C — Overlapping Portrait Lookbook Composition (Warm Ivory) */}
      <section
        id={retail.slug}
        className="surface-ivory-editorial scroll-mt-24 py-16 text-[#080808] sm:py-20 lg:py-24"
      >
        <PageContainer size="wide">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Link href={`/industries/${retail.slug}`} className="group block">
                <ImageReveal className="overflow-hidden rounded-2xl border border-[#080808]/12 bg-[#E3DCCD] shadow-2xl">
                  <div className="relative aspect-[3/4] w-full overflow-hidden">
                    <Image
                      src={visualAssets.retailLifestyleShowroom.src}
                      alt={visualAssets.retailLifestyleShowroom.alt}
                      fill
                      sizes={visualAssets.retailLifestyleShowroom.responsiveBehavior.sizes}
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </ImageReveal>
              </Link>
            </div>

            <div className="space-y-8 lg:col-span-7 lg:pl-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-3 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#7C5E28]">
                  <span>05</span>
                  <span aria-hidden="true" className="h-px w-6 bg-[#7C5E28]/60" />
                  <span>Retail &amp; Consumer Brands</span>
                </div>
                <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl sm:text-5xl">
                  {retail.name}
                </h2>
                <p className="max-w-xl text-sm leading-relaxed text-[#44403A] sm:text-base">
                  {retail.summary}
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-12 sm:items-center">
                <div className="overflow-hidden rounded-xl border border-[#080808]/12 bg-[#0E0D0C] p-5 text-[#F1EEE8] shadow-xl sm:col-span-6">
                  <p className="font-[family-name:var(--v2-font-display)] text-[10px] uppercase tracking-[0.2em] text-[#C5A66A]">
                    Built for Easy Shopping
                  </p>
                  <p className="mt-2 font-[family-name:var(--v2-font-editorial)] text-2xl">
                    Clear Product Details &amp; Fast Mobile Checkout
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#B8B3A8]">
                    Variant pickers, curated collections, and friction-free cart drawers styled around your brand.
                  </p>
                </div>

                <ul className="space-y-3 text-sm text-[#080808] sm:col-span-6">
                  {retail.approach.map((item) => (
                    <li key={item} className="leading-relaxed">
                      — {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <Link
                  href={`/industries/${retail.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#080808] px-6 py-3 font-[family-name:var(--v2-font-display)] text-xs font-medium uppercase tracking-[0.18em] text-[#F1EEE8] transition-colors hover:bg-[#222222]"
                >
                  <span>See {retail.name}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 06 · PROFESSIONAL SERVICES — Verified Client Website Proof (Dora Global Research) */}
      <section
        id={professional.slug}
        className="surface-obsidian-lit scroll-mt-24 py-16 text-[#F1EEE8] sm:py-20 lg:py-24"
      >
        <PageContainer size="wide">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="inline-flex items-center gap-3 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.24em] text-[#C5A66A]">
                <span>06</span>
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A66A]/60" />
                <span>Consulting, Legal &amp; Research</span>
              </div>

              <h2 className="font-[family-name:var(--v2-font-editorial)] text-4xl sm:text-5xl">
                {professional.name}
              </h2>

              <p className="text-sm leading-relaxed text-[#B8B3A8] sm:text-base">
                {professional.summary}
              </p>

              <ul className="space-y-2.5 border-t border-[#F1EEE8]/12 pt-5 text-sm text-[#F1EEE8]/90">
                {professional.approach.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={`/industries/${professional.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C5A66A] px-6 py-3 font-[family-name:var(--v2-font-display)] text-xs font-medium uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#DFC793]"
                >
                  <span>See {professional.name}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
                <Link
                  href="/work/dora-global-research"
                  className="text-xs uppercase tracking-[0.18em] text-[#B8B3A8] underline underline-offset-4 hover:text-[#C5A66A]"
                >
                  See Dora Global Research Case Study
                </Link>
              </div>
            </div>

            <div className="relative lg:col-span-7">
              <Link href="/work/dora-global-research" className="group block">
                <ImageReveal className="overflow-hidden rounded-2xl border border-[#C5A66A]/35 bg-[#101010] shadow-2xl">
                  <div className="flex items-center justify-between border-b border-[#F1EEE8]/10 bg-[#0A0A0A] px-4 py-2.5 text-xs">
                    <span className="font-mono text-[11px] text-[#B8B3A8]">
                      https://www.doraglobal.in
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.18em] text-[#C5A66A]">
                      Client Work
                    </span>
                  </div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={visualAssets.doraDesktop.src}
                      alt={visualAssets.doraDesktop.alt}
                      fill
                      sizes={visualAssets.doraDesktop.responsiveBehavior.sizes}
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </div>
                </ImageReveal>
              </Link>

              <div className="pointer-events-none absolute -right-2 -bottom-6 hidden w-36 overflow-hidden rounded-2xl border-4 border-[#080808] bg-[#F1EEE8] shadow-2xl sm:block lg:w-40">
                <div className="relative aspect-[9/19] w-full">
                  <Image
                    src={visualAssets.doraMobile.src}
                    alt={visualAssets.doraMobile.alt}
                    fill
                    sizes="160px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>
    </PageShell>
  );
}
