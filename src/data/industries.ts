export interface IndustryItem {
  slug: string;
  name: string;
  headline: string;
  heroImage: string;
  summary: string;
  challenges: string[];
  approach: string[];
  recommendedServices: string[];
  relatedProjects: string[];
}

export const industries: IndustryItem[] = [
  {
    slug: 'technology-saas',
    name: 'Technology & SaaS',
    headline: 'Clear websites and product interfaces for startups and software companies.',
    heroImage: '/images/industries/technology-digital-workspace.webp',
    summary:
      'We help software products, technology startups, and digital companies explain what they build clearly so customers and investors immediately see the value.',
    challenges: [
      'Explaining technical products in language business buyers understand',
      'Standing out from competitors using identical software templates',
      'Guiding visitors smoothly from product overview to demo requests',
    ],
    approach: [
      'Clear, benefit-driven storytelling paired with real interface previews',
      'Intuitive product dashboards, interactive walkthroughs, and clean layouts',
      'Fast, search-friendly websites built to scale as your product grows',
    ],
    recommendedServices: ['website-development', 'ui-ux', 'branding'],
    relatedProjects: ['altiora-studio-v2'],
  },
  {
    slug: 'education',
    name: 'Education',
    headline: 'Clear, welcoming websites for schools, colleges, and coaching institutes.',
    heroImage: '/images/industries/education-campus-environment.webp',
    summary:
      'From coaching institutes and K-12 schools to higher education and online learning platforms, we make it simple for students and parents to explore courses and enquire.',
    challenges: [
      'Course lists and admission details that feel messy on mobile phones',
      'Outdated websites that do not reflect the quality of your faculty and campus',
      'Slow or confusing admission enquiry and counselling forms',
    ],
    approach: [
      'Well-organized course pages, batch schedules, and faculty highlights',
      'Readable typography and calm layouts designed for both parents and students',
      'Simple admission enquiry forms and WhatsApp counselling shortcuts',
    ],
    recommendedServices: ['website-development', 'ui-ux', 'branding'],
    relatedProjects: ['dora-global-research'],
  },
  {
    slug: 'healthcare',
    name: 'Healthcare',
    headline: 'Calm, trustworthy websites for clinics, hospitals, and wellness centres.',
    heroImage: '/images/industries/healthcare-clinic-consultation.webp',
    summary:
      'We design approachable, reliable websites for medical clinics, diagnostic centres, dental practices, and wellness brands where patient trust and clarity come first.',
    challenges: [
      'Earning immediate patient confidence online before their first visit',
      'Making doctor profiles, treatments, and timings easy to read for every age group',
      'Simplifying appointment enquiries on mobile phones',
    ],
    approach: [
      'Warm, reassuring design with high-contrast text that is easy to read',
      'Clear treatment directories, doctor introductions, and location maps',
      'Quick appointment request forms and direct clinic contact pathways',
    ],
    recommendedServices: ['website-development', 'ui-ux', 'branding'],
    relatedProjects: [],
  },
  {
    slug: 'hospitality',
    name: 'Hospitality',
    headline: 'Websites and digital menus that bring more direct guests to hotels and restaurants.',
    heroImage: '/images/industries/hospitality-luxury-resort.webp',
    summary:
      'We craft atmospheric websites, direct-booking experiences, interactive QR menus, and short-form reels for boutique hotels, resorts, cafés, and fine dining restaurants.',
    challenges: [
      'Losing high commissions to third-party booking apps because your own site underperforms',
      'Static PDF menus that force diners to pinch and zoom at the table',
      'Failing to show the warmth and atmosphere of your property online',
    ],
    approach: [
      'Inviting websites highlighting rooms, dining spaces, and direct booking benefits',
      'Touchless QR digital menus and commission recovery estimators',
      'Cinematic reels and instant WhatsApp booking or table enquiry flows',
    ],
    recommendedServices: ['website-development', 'branding', 'creative-content'],
    relatedProjects: ['hospitality-flagship-demo', 'cafe-digital-menu-system'],
  },
  {
    slug: 'retail-d2c',
    name: 'Retail & D2C',
    headline: 'Distinctive online stores and brand worlds for retail and consumer labels.',
    heroImage: '/images/industries/retail-lifestyle-showroom.webp',
    summary:
      'We help retail stores and consumer brands launch fast, attractive online storefronts where customers can browse collections, pick options, and order smoothly.',
    challenges: [
      'Generic online store templates that make your brand look like everyone else',
      'Slow product pages that lose mobile shoppers before checkout',
      'Inconsistent look and feel between social campaigns and the online store',
    ],
    approach: [
      'Clean product photography framing and curated collection pages',
      'Smooth variant selection, shopping bag drawers, and clear checkout steps',
      'Unified branding spanning your storefront, packaging, and launch reels',
    ],
    recommendedServices: ['ecommerce', 'branding', 'creative-content'],
    relatedProjects: ['cafe-digital-menu-system'],
  },
  {
    slug: 'professional-services',
    name: 'Professional Services',
    headline: 'Credible, polished websites for consultants, research firms, and advisors.',
    heroImage: '/images/portfolio/dora-desktop.png',
    summary:
      'We partner with research organizations, consulting firms, legal practices, and specialist advisors—like Dora Global Research—to present expertise clearly and attract serious clients.',
    challenges: [
      'Turning deep domain expertise into a clear, readable website',
      'Organizing multiple service areas and sector practices without clutter',
      'Making it effortless for decision-makers to request a consultation',
    ],
    approach: [
      'Clean editorial layouts and confident typography that convey credibility',
      'Well-structured service and sector pages built for quick evaluation',
      'Guided project enquiry forms tailored for business consultations',
    ],
    recommendedServices: ['website-development', 'branding', 'ui-ux'],
    relatedProjects: ['dora-global-research'],
  },
];

export function getIndustryBySlug(slug: string): IndustryItem | undefined {
  return industries.find((i) => i.slug === slug);
}
