'use client';

import { useState } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { agency } from '@/data/agency';
import { services } from '@/data/services';
import { industries } from '@/data/industries';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { validateEnquiryPayload, type EnquiryFieldErrors } from '@/utils/enquiry';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';

const timelineOptions = [
  'Immediate (2–4 Weeks)',
  'Upcoming Quarter (1–2 Months)',
  'Flexible / Exploring Scope',
];

const investmentOptions = [
  'Focused Website or Refresh',
  'Complete Business Website',
  'Online Store or Custom Platform',
  'Let Us Recommend a Scope',
];

export function EnquiryForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [industry, setIndustry] = useState(industries[0]?.name ?? 'Technology & SaaS');
  const [service, setService] = useState(services[0]?.title ?? 'Website Development');
  const [investmentRange, setInvestmentRange] = useState(investmentOptions[1]);
  const [timeline, setTimeline] = useState(timelineOptions[1]);
  const [brief, setBrief] = useState('');
  const [website, setWebsite] = useState('');

  const [fieldErrors, setFieldErrors] = useState<EnquiryFieldErrors>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusKind, setStatusKind] = useState<
    'idle' | 'submitting' | 'success' | 'fallback' | 'error'
  >('idle');

  const formattedBody = [
    `Name: ${name}`,
    `Email: ${email}`,
    organization ? `Organization: ${organization}` : null,
    `Industry: ${industry}`,
    `Primary Capability: ${service}`,
    `Approximate Investment Scope: ${investmentRange}`,
    `Target Timeline: ${timeline}`,
    '',
    'Project Brief:',
    brief,
  ]
    .filter(Boolean)
    .join('\n');

  const mailtoHref = `mailto:${agency.contact.email}?subject=${encodeURIComponent(
    `ALTIORA Project Enquiry — ${organization || name || 'New Brief'}`
  )}&body=${encodeURIComponent(formattedBody)}`;

  const whatsappHref = buildWhatsAppUrl(
    `Hello ALTIORA, I am ${name || 'a prospective client'}${
      organization ? ` (${organization})` : ''
    }. I am interested in ${service} (${investmentRange}) for ${industry} (${timeline}). ${brief}`
  );

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatusMessage(null);

    const validation = validateEnquiryPayload({
      name,
      email,
      organization,
      industry,
      service,
      investmentRange,
      timeline,
      brief,
      website,
    });

    if (!validation.valid) {
      setFieldErrors(validation.fieldErrors);
      setStatusKind('error');
      setStatusMessage('Please review the highlighted fields below.');
      return;
    }

    setFieldErrors({});
    setStatusKind('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validation.data),
      });

      const result = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        error?: string;
        message?: string;
        fieldErrors?: EnquiryFieldErrors;
      };

      if (response.ok && result.ok) {
        setStatusKind('success');
        setStatusMessage(
          result.message ||
            'Your project brief has been delivered to ALTIORA. We will respond shortly.'
        );
        return;
      }

      if (result.fieldErrors) {
        setFieldErrors(result.fieldErrors);
      }

      if (result.code === 'DELIVERY_NOT_CONFIGURED' || response.status === 503) {
        setStatusKind('fallback');
        setStatusMessage(
          `Use "Open in Email App" below to send your prepared project brief directly to ${agency.contact.email}.`
        );
        return;
      }

      setStatusKind('error');
      setStatusMessage(
        result.error || `Submission failed. Please email ${agency.contact.email} directly.`
      );
    } catch {
      setStatusKind('fallback');
      setStatusMessage(
        `Use "Open in Email App" below to send your prepared brief directly to ${agency.contact.email}.`
      );
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setOrganization('');
    setBrief('');
    setFieldErrors({});
    setStatusMessage(null);
    setStatusKind('idle');
  };

  if (statusKind === 'success') {
    return (
      <div className="space-y-6 rounded-2xl border border-[#C5A66A]/40 bg-[#101010] p-8 text-[#F1EEE8] sm:p-10">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#C5A66A]/40 bg-[#C5A66A]/10 text-[#C5A66A]">
          <CheckCircle2 size={24} aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h3 className="font-[family-name:var(--v2-font-editorial)] text-3xl text-[#F1EEE8]">
            Enquiry Delivered
          </h3>
          <p className="max-w-lg text-sm leading-relaxed text-[#B8B3A8]">{statusMessage}</p>
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <SecondaryButton onClick={resetForm}>Submit Another Brief</SecondaryButton>
          {whatsappHref && (
            <PrimaryButton href={whatsappHref} external>
              Continue on WhatsApp
            </PrimaryButton>
          )}
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-2xl border border-[#F1EEE8]/15 bg-[#0E0D0C] p-7 text-[#F1EEE8] shadow-2xl sm:p-10"
    >
      {/* Honeypot field */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="enquiry-name"
            className="block font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.18em] text-[#B8B3A8]"
          >
            Your Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            aria-invalid={Boolean(fieldErrors.name)}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="w-full rounded-xl border border-[#F1EEE8]/15 bg-[#080808] px-4 py-3 text-sm text-[#F1EEE8] placeholder:text-[#8A857C] focus:border-[#C5A66A] focus:outline-none"
          />
          {fieldErrors.name && <p className="text-xs text-[#DFC793]">{fieldErrors.name}</p>}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="enquiry-email"
            className="block font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.18em] text-[#B8B3A8]"
          >
            Work Email *
          </label>
          <input
            id="enquiry-email"
            type="email"
            required
            aria-invalid={Boolean(fieldErrors.email)}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full rounded-xl border border-[#F1EEE8]/15 bg-[#080808] px-4 py-3 text-sm text-[#F1EEE8] placeholder:text-[#8A857C] focus:border-[#C5A66A] focus:outline-none"
          />
          {fieldErrors.email && <p className="text-xs text-[#DFC793]">{fieldErrors.email}</p>}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <div className="space-y-2">
          <label
            htmlFor="enquiry-org"
            className="block font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.18em] text-[#B8B3A8]"
          >
            Business / Organization
          </label>
          <input
            id="enquiry-org"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Company or brand name"
            className="w-full rounded-xl border border-[#F1EEE8]/15 bg-[#080808] px-4 py-3 text-sm text-[#F1EEE8] placeholder:text-[#8A857C] focus:border-[#C5A66A] focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="enquiry-industry"
            className="block font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.18em] text-[#B8B3A8]"
          >
            Industry
          </label>
          <select
            id="enquiry-industry"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="w-full rounded-xl border border-[#F1EEE8]/15 bg-[#080808] px-4 py-3 text-sm text-[#F1EEE8] focus:border-[#C5A66A] focus:outline-none"
          >
            {industries.map((item) => (
              <option key={item.slug} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="enquiry-service"
            className="block font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.18em] text-[#B8B3A8]"
          >
            Service Interested In
          </label>
          <select
            id="enquiry-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-xl border border-[#F1EEE8]/15 bg-[#080808] px-4 py-3 text-sm text-[#F1EEE8] focus:border-[#C5A66A] focus:outline-none"
          >
            {services.map((item) => (
              <option key={item.slug} value={item.title}>
                {item.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <span className="block font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.18em] text-[#B8B3A8]">
          Project Type / Scope
        </span>
        <div className="grid gap-2 sm:grid-cols-2">
          {investmentOptions.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={investmentRange === option}
              onClick={() => setInvestmentRange(option)}
              className={`rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors ${
                investmentRange === option
                  ? 'border-[#C5A66A] bg-[#C5A66A]/15 text-[#F1EEE8]'
                  : 'border-[#F1EEE8]/15 bg-[#080808] text-[#B8B3A8] hover:border-[#F1EEE8]/30'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <span className="block font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.18em] text-[#B8B3A8]">
          Target Timeline
        </span>
        <div className="grid gap-2 sm:grid-cols-3">
          {timelineOptions.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={timeline === option}
              onClick={() => setTimeline(option)}
              className={`rounded-xl border px-3 py-2.5 text-left text-xs transition-colors ${
                timeline === option
                  ? 'border-[#C5A66A] bg-[#C5A66A]/15 text-[#F1EEE8]'
                  : 'border-[#F1EEE8]/15 bg-[#080808] text-[#B8B3A8] hover:border-[#F1EEE8]/30'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="enquiry-brief"
          className="block font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.18em] text-[#B8B3A8]"
        >
          Project Description *
        </label>
        <textarea
          id="enquiry-brief"
          required
          rows={5}
          aria-invalid={Boolean(fieldErrors.brief)}
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          placeholder="Tell us about your business, existing website (if any), and what you want to achieve..."
          className="w-full resize-none rounded-xl border border-[#F1EEE8]/15 bg-[#080808] px-4 py-3 text-sm text-[#F1EEE8] placeholder:text-[#8A857C] focus:border-[#C5A66A] focus:outline-none"
        />
        {fieldErrors.brief && <p className="text-xs text-[#DFC793]">{fieldErrors.brief}</p>}
      </div>

      {statusMessage && (
        <div
          role="status"
          className="space-y-3 rounded-xl border border-[#C5A66A]/35 bg-[#080808] p-4 text-xs text-[#F1EEE8]"
        >
          <p className="leading-relaxed text-[#B8B3A8]">{statusMessage}</p>
          {(statusKind === 'fallback' || statusKind === 'error') && (
            <div className="flex flex-wrap gap-3">
              <SecondaryButton href={mailtoHref} external className="px-4 py-2">
                <Mail size={13} aria-hidden="true" />
                <span>Open in Email App</span>
              </SecondaryButton>
              {whatsappHref && (
                <SecondaryButton href={whatsappHref} external className="px-4 py-2">
                  Send via WhatsApp
                </SecondaryButton>
              )}
            </div>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <PrimaryButton type="submit" disabled={statusKind === 'submitting'}>
          <span>{statusKind === 'submitting' ? 'Sending Enquiry...' : 'Submit Project Brief'}</span>
          <Send size={13} aria-hidden="true" />
        </PrimaryButton>

        <SecondaryButton href={mailtoHref} external>
          <Mail size={13} aria-hidden="true" />
          <span>Email Directly</span>
        </SecondaryButton>

        {whatsappHref && (
          <SecondaryButton href={whatsappHref} external>
            Chat on WhatsApp
          </SecondaryButton>
        )}
      </div>
    </form>
  );
}
