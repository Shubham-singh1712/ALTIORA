import { agency } from '@/data/agency';

/**
 * Builds a WhatsApp click-to-chat URL when an official number is configured
 * via NEXT_PUBLIC_WHATSAPP_NUMBER. Returns null when unconfigured so UI never
 * falls back to placeholder phone numbers.
 */
export function buildWhatsAppUrl(message?: string): string | null {
  const digits = agency.contact.whatsappDigits;
  if (!digits) return null;

  const base = `https://wa.me/${digits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
