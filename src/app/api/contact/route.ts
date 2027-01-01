import { NextResponse } from 'next/server';
import { agency } from '@/data/agency';
import { validateEnquiryPayload, type EnquiryPayload } from '@/utils/enquiry';

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipHits.set(ip, recent);

  if (ipHits.size > 1000) {
    const firstKey = ipHits.keys().next().value;
    if (firstKey) ipHits.delete(firstKey);
  }

  return false;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

async function sendViaResend(payload: EnquiryPayload): Promise<{ ok: boolean; id?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return { ok: false };

  const fromAddress =
    process.env.CONTACT_FROM_EMAIL?.trim() || 'ALTIORA Studio <onboarding@resend.dev>';

  const textBody = [
    'New Project Enquiry — ALTIORA',
    '--------------------------------',
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Organization: ${payload.organization || 'Not specified'}`,
    `Industry: ${payload.industry}`,
    `Capability: ${payload.service}`,
    `Approximate Investment Scope: ${payload.investmentRange}`,
    `Timeline: ${payload.timeline}`,
    '',
    'Project Brief:',
    payload.brief,
  ].join('\n');

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromAddress,
      to: [agency.contact.email],
      reply_to: payload.email,
      subject: `ALTIORA Enquiry — ${payload.organization || payload.name} (${payload.service})`,
      text: textBody,
    }),
  });

  if (!response.ok) {
    return { ok: false };
  }

  const json = (await response.json().catch(() => ({}))) as { id?: string };
  return { ok: true, id: json.id };
}

async function sendViaWebhook(payload: EnquiryPayload): Promise<boolean> {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!webhookUrl) return false;

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      source: 'altiora-v2-contact',
      submittedAt: new Date().toISOString(),
      recipient: agency.contact.email,
      ...payload,
    }),
  });

  return response.ok;
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        code: 'RATE_LIMITED',
        error: `Too many requests. Please wait a few minutes or email ${agency.contact.email} directly.`,
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, code: 'INVALID_JSON', error: 'Invalid request body.' },
      { status: 400 }
    );
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json(
      { ok: false, code: 'INVALID_PAYLOAD', error: 'Request payload must be an object.' },
      { status: 400 }
    );
  }

  const validation = validateEnquiryPayload(body as Record<string, unknown>);

  // Honeypot triggered: silently accept without forwarding
  if (validation.data.website && validation.data.website.length > 0) {
    return NextResponse.json({ ok: true, message: 'Enquiry received.' });
  }

  if (!validation.valid) {
    return NextResponse.json(
      {
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Please check the highlighted fields and try again.',
        fieldErrors: validation.fieldErrors,
      },
      { status: 400 }
    );
  }

  const hasResend = Boolean(process.env.RESEND_API_KEY?.trim());
  const hasWebhook = Boolean(process.env.CONTACT_WEBHOOK_URL?.trim());

  if (!hasResend && !hasWebhook) {
    return NextResponse.json(
      {
        ok: false,
        code: 'DELIVERY_NOT_CONFIGURED',
        error: `Automated email delivery is not configured on this server yet. Please send your prepared brief directly to ${agency.contact.email}.`,
      },
      { status: 503 }
    );
  }

  let delivered = false;
  let deliveryId: string | undefined;

  if (hasResend) {
    const resendResult = await sendViaResend(validation.data).catch(() => ({
      ok: false,
      id: undefined,
    }));
    if (resendResult.ok) {
      delivered = true;
      deliveryId = resendResult.id;
    }
  }

  if (hasWebhook) {
    const webhookOk = await sendViaWebhook(validation.data).catch(() => false);
    if (webhookOk) delivered = true;
  }

  if (!delivered) {
    return NextResponse.json(
      {
        ok: false,
        code: 'DELIVERY_FAILED',
        error: `We could not transmit your enquiry automatically right now. Please use the direct email option (${agency.contact.email}).`,
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    id: deliveryId,
    message: 'Your project brief has been delivered to ALTIORA. We respond within one business day.',
  });
}
