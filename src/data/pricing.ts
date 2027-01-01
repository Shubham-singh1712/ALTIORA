export interface EngagementModel {
  id: string;
  phaseLabel: string;
  title: string;
  summary: string;
  bestFor: string;
  includes: string[];
}

export const pricingPhilosophy = {
  eyebrow: 'Pricing & Quotations',
  heading: 'Custom Quotes Built Around Your Project.',
  subheading:
    'Every business has different goals, pages, and features. Instead of forcing you into a generic fixed package, we share a transparent custom quote tailored to what your business actually needs.',
  note: 'Every quote is prepared after a brief conversation covering your goals, pages, features, and timeline—with clear milestones and no hidden fees.',
} as const;

export const engagementModels: EngagementModel[] = [
  {
    id: 'discovery-architecture',
    phaseLabel: 'Option 01',
    title: 'Website Planning & Design Sprint',
    summary:
      'Ideal when you want to plan the full structure, look, and content flow of a new website or brand before full development begins.',
    bestFor: 'Businesses aligning stakeholders, brand look, and page structure before launching.',
    includes: [
      'Clear sitemap and page-by-page content plan',
      'Custom visual direction (colours, fonts, and layout style)',
      'Interactive design previews for key screens',
      'Detailed timeline and fixed-scope build quote',
    ],
  },
  {
    id: 'flagship-build',
    phaseLabel: 'Option 02',
    title: 'Complete Website or Online Store Build',
    summary:
      'Our full end-to-end service—from planning and custom design to mobile-friendly development, testing, and going live.',
    bestFor: 'Hotels, clinics, schools, retail brands, startups, and consulting firms launching a primary website or store.',
    includes: [
      'Custom multi-page website or online store tailored to your business',
      'Mobile, tablet, and desktop optimization',
      'Enquiry forms, WhatsApp integration, and search setup',
      'Testing, launch support, and team walkthrough',
    ],
  },
  {
    id: 'ongoing-partnership',
    phaseLabel: 'Option 03',
    title: 'Ongoing Creative & Website Support',
    summary:
      'Continued design and technical support after launch for seasonal updates, new pages, product additions, and fresh campaign visuals.',
    bestFor: 'Growing businesses that want a reliable team on hand without hiring full-time staff.',
    includes: [
      'New landing pages, offers, and seasonal updates',
      'Ongoing speed, content, and layout improvements',
      'Fresh design materials, menus, or promotional reels',
      'Direct communication and dependable turnaround',
    ],
  },
];
