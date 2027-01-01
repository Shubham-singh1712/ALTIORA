export type ProjectClassification =
  | 'verified-client'
  | 'product'
  | 'internal'
  | 'concept-demo';

export interface ProjectItem {
  slug: string;
  title: string;
  classification: ProjectClassification;
  classificationLabel: string;
  sector: string;
  industrySlug: string;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  scope: string[];
  architectureNotes: string;
  stack: string[];
  liveUrl?: string;
  previewImage?: string;
  mobileImage?: string;
  featured: boolean;
}

export const classificationMeta: Record<
  ProjectClassification,
  { label: string; description: string }
> = {
  'verified-client': {
    label: 'Client Work',
    description: 'Websites and digital projects delivered for clients.',
  },
  product: {
    label: 'Studio Product',
    description: 'Digital systems and interactive tools created by ALTIORA.',
  },
  internal: {
    label: 'Studio Website',
    description: 'Our own ALTIORA studio platform and design system.',
  },
  'concept-demo': {
    label: 'Interactive Demo',
    description: 'Live interactive website concepts built to demonstrate our craft.',
  },
};

export const projects: ProjectItem[] = [
  {
    slug: 'dora-global-research',
    title: 'Dora Global Research',
    classification: 'verified-client',
    classificationLabel: 'Client Work',
    sector: 'Market Research & Advisory',
    industrySlug: 'professional-services',
    year: '2026',
    summary:
      'Production website for DORA Global Research, organizing their market research, qualitative and quantitative studies, and language services into a clear, trustworthy business website.',
    challenge:
      'DORA Global Research works with global brands and strategists across qualitative interviews, quantitative surveys, and language solutions. They needed a website that explained these services clearly without feeling dense or overwhelming.',
    solution:
      'We designed and built a clean, authoritative website with straightforward navigation across services and industries, mobile-friendly reading layouts, and direct consultation buttons.',
    scope: [
      'Clear navigation across market research, qualitative, quantitative & language services',
      'Sector-level service pages tailored to business decision-makers',
      'Responsive desktop and mobile website built for fast loading',
    ],
    architectureNotes:
      'Structured so prospective clients can evaluate research capabilities and reach the team within seconds on any device.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://www.doraglobal.in/',
    previewImage: '/images/portfolio/dora-desktop.png',
    mobileImage: '/images/portfolio/dora-mobile.png',
    featured: true,
  },
  {
    slug: 'cafe-digital-menu-system',
    title: 'Café Aroma — Interactive Menu System',
    classification: 'product',
    classificationLabel: 'Studio Product',
    sector: 'Hospitality & Dining',
    industrySlug: 'hospitality',
    year: '2026',
    summary:
      'Website and QR-accessible digital menu built for cafés and restaurants, pairing warm culinary photography with easy browsing and direct WhatsApp ordering.',
    challenge:
      'Many cafés and restaurants rely on static PDF menus that force guests to pinch and zoom on their phones and fail to reflect the ambience of the venue.',
    solution:
      'We created an inviting dark-mode café website with a fast, touchless QR digital menu, specials highlights, opening hours, and direct WhatsApp enquiry buttons.',
    scope: [
      'Custom café website highlighting specials, ambience, and story',
      'Mobile-friendly QR digital menu that replaces static PDFs',
      'Direct WhatsApp ordering and table enquiry buttons',
    ],
    architectureNotes:
      'Built to open quickly when scanned at a table and remain easy to read in warm indoor lighting.',
    stack: ['Next.js', 'React', 'Tailwind CSS'],
    liveUrl: 'https://cafe-menu-sooty-omega.vercel.app/',
    previewImage: '/images/portfolio/cafe-menu-desktop.png',
    mobileImage: '/images/portfolio/cafe-menu-mobile.png',
    featured: true,
  },
  {
    slug: 'hospitality-flagship-demo',
    title: 'AuraStay — Hotel & Resort Demo',
    classification: 'concept-demo',
    classificationLabel: 'Interactive Demo',
    sector: 'Hotels & Resorts',
    industrySlug: 'hospitality',
    year: '2026',
    summary:
      'Interactive hotel and resort website demonstration showcasing rooms, villas, amenities, and a direct booking experience.',
    challenge:
      'Boutique hotels and resorts often lose direct guests to third-party booking apps because their own websites feel dated or slow on mobile.',
    solution:
      'We built an atmospheric hospitality website concept combining twilight resort photography, clear room and amenity showcases, and a simple direct-booking enquiry flow.',
    scope: [
      'Inviting full-width resort photography and clean typography',
      'Dedicated sections for rooms, villas, amenities, and photo gallery',
      'Direct booking and guest enquiry flow without commission middlemen',
    ],
    architectureNotes:
      'Built as a live interactive preview showing how hotels can present their property and encourage direct enquiries.',
    stack: ['Next.js', 'React', 'Framer Motion', 'Tailwind CSS'],
    liveUrl: 'https://hotel-management-lpu1.vercel.app/',
    previewImage: '/images/portfolio/hospitality-desktop.png',
    featured: true,
  },
  {
    slug: 'altiora-studio-v2',
    title: 'ALTIORA Studio Website',
    classification: 'internal',
    classificationLabel: 'Studio Website',
    sector: 'Creative Studio',
    industrySlug: 'technology-saas',
    year: '2026',
    summary:
      'Our own studio website, bringing together our services, real client work, industry pages, and project enquiry system in one cohesive experience.',
    challenge:
      'Presenting multiple creative and technical capabilities clearly for business owners across different industries.',
    solution:
      'Designed an alternating dark and warm ivory layout pairing real project visuals with clear, everyday explanations and interactive demonstrations.',
    scope: [
      'Dedicated pages for services, industries, portfolio, and enquiries',
      'Interactive capability and industry previews',
      'Clean responsive experience across desktop, tablet, and mobile',
    ],
    architectureNotes:
      'Built with attention to readability, smooth transitions, and fast page navigation.',
    stack: ['Next.js', 'React', 'TypeScript', 'Framer Motion'],
    previewImage: '/images/about/altiora-creative-studio.webp',
    featured: false,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}
