export interface EnquiryPayload {
  name: string;
  email: string;
  organization: string;
  industry: string;
  service: string;
  investmentRange: string;
  timeline: string;
  brief: string;
  website?: string; // Honeypot field
}

export type EnquiryFieldErrors = Partial<Record<keyof EnquiryPayload, string>>;

export interface EnquiryValidationResult {
  valid: boolean;
  data: EnquiryPayload;
  fieldErrors: EnquiryFieldErrors;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function sanitizeField(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export function validateEnquiryPayload(raw: Record<string, unknown>): EnquiryValidationResult {
  const data: EnquiryPayload = {
    name: sanitizeField(raw.name, 120),
    email: sanitizeField(raw.email, 180),
    organization: sanitizeField(raw.organization, 160),
    industry: sanitizeField(raw.industry, 100),
    service: sanitizeField(raw.service, 120),
    investmentRange: sanitizeField(raw.investmentRange, 100) || 'Prefer to Scope Together',
    timeline: sanitizeField(raw.timeline, 80) || 'Flexible / Exploring',
    brief: sanitizeField(raw.brief, 3000),
    website: sanitizeField(raw.website, 200),
  };

  const fieldErrors: EnquiryFieldErrors = {};

  if (data.name.length < 2) {
    fieldErrors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!EMAIL_REGEX.test(data.email)) {
    fieldErrors.email = 'Please provide a valid email address.';
  }

  if (!data.industry) {
    fieldErrors.industry = 'Please select an industry.';
  }

  if (!data.service) {
    fieldErrors.service = 'Please select a capability.';
  }

  if (data.brief.length < 15) {
    fieldErrors.brief = 'Please share at least 15 characters describing your project goals.';
  }

  return {
    valid: Object.keys(fieldErrors).length === 0,
    data,
    fieldErrors,
  };
}
