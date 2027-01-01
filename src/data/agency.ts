const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const rawWhatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '').trim() ?? '';

export const agency = {
  name: 'ALTIORA',
  positioning: 'Creative Web & Digital Studio',
  tagline:
    'We design and build thoughtful websites, online stores, and brand experiences that help businesses earn trust and win more customers.',
  siteUrl: rawSiteUrl && rawSiteUrl.length > 0 ? rawWhatsappOrUrl(rawSiteUrl) : 'https://altiora-fawn.vercel.app',
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || 'reachaltiora@gmail.com',
    whatsappDigits: rawWhatsapp.length >= 8 ? rawWhatsapp : null,
    workingHours: 'Mon – Sat · 09:00 – 19:00 IST',
    location: 'Based in India · Serving Clients Worldwide',
  },
  palette: {
    obsidian: '#080808',
    gold: '#C5A66A',
    ivory: '#F1EEE8',
    graphite: '#222222',
  },
  principles: [
    {
      title: 'Thoughtful Design & Easy Navigation',
      description:
        'Every website is structured so visitors immediately understand what you offer, trust your business, and know how to get in touch.',
    },
    {
      title: 'Crafted Around Your Brand',
      description:
        'We combine clean typography, purposeful imagery, and smooth interactions so your online presence reflects the real quality of your work.',
    },
    {
      title: 'Honest Scoping & Direct Collaboration',
      description:
        'You work directly with the team designing and building your project, with clear timelines and custom proposals tailored to your goals.',
    },
  ],
} as const;

function rawWhatsappOrUrl(value: string): string {
  return value.replace(/\/$/, '');
}
