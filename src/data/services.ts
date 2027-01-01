export type ServiceSlug =
  | 'website-development'
  | 'ecommerce'
  | 'ui-ux'
  | 'branding'
  | 'creative-content';

export interface ServiceItem {
  slug: ServiceSlug;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  heroImage: string;
  summary: string;
  description: string;
  deliverables: string[];
  workflowSteps: Array<{ step: string; title: string; detail: string }>;
  idealFor: string[];
  relatedIndustries: string[];
  relatedProjects: string[];
}

export const services: ServiceItem[] = [
  {
    slug: 'website-development',
    index: '01',
    title: 'Website Planning & Development',
    shortTitle: 'Websites',
    tagline: 'Custom Business Websites Built for Trust & Enquiries',
    heroImage: '/images/hero/home-architectural-backdrop.webp',
    summary:
      'We build professional websites that help customers discover your business, understand your services clearly, and get in touch effortlessly.',
    description:
      'Whether you run a hotel, clinic, school, consultancy, or growing company, we handle everything from page planning and custom design to fast mobile performance and Google-friendly setup.',
    deliverables: [
      'Clear page planning & user-friendly layout design',
      'Custom website development that loads fast on all devices',
      'Responsive design for phones, tablets, and desktops',
      'Search engine setup so local & national customers can find you',
      'Direct enquiry forms, WhatsApp links, and Google Maps integration',
      'Easy ways to update your text, photos, or listings after launch',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Planning & Page Structure',
        detail: 'We organize what your customers need to see first so they never feel lost.',
      },
      {
        step: '02',
        title: 'Visual Design & Layout',
        detail: 'Creating a refined look with clear headlines, real photos, and balanced contrast.',
      },
      {
        step: '03',
        title: 'Build, Testing & Launch',
        detail: 'Developing the website, checking mobile screens carefully, and taking it live.',
      },
    ],
    idealFor: [
      'Hotels, resorts, and restaurants looking for more direct bookings',
      'Clinics, schools, and coaching institutes building parent or patient trust',
      'Consulting firms and B2B companies upgrading an outdated website',
    ],
    relatedIndustries: ['professional-services', 'hospitality', 'healthcare', 'education'],
    relatedProjects: ['dora-global-research', 'hospitality-flagship-demo'],
  },
  {
    slug: 'ecommerce',
    index: '02',
    title: 'Online Stores for Your Business',
    shortTitle: 'Online Stores',
    tagline: 'Attractive Storefronts That Make Buying Simple',
    heroImage: '/images/services/ecommerce-storefront-showcase.webp',
    summary:
      'Custom online stores designed to showcase your products beautifully and make browsing, choosing options, and checking out effortless on mobile.',
    description:
      'From lifestyle and wellness labels to specialty food and retail businesses, we build online stores that look distinctive and guide shoppers smoothly from product discovery to completed order.',
    deliverables: [
      'Clean product showcase and collection pages',
      'Easy-to-use product pages with size, colour, or pack options',
      'Smooth shopping bag and distraction-free checkout experience',
      'Fast product image loading tailored for mobile shoppers',
      'Payment gateway, shipping, and WhatsApp order support',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Catalog Organization',
        detail: 'Grouping your products, variants, and collections so shoppers find items quickly.',
      },
      {
        step: '02',
        title: 'Storefront Design',
        detail: 'Presenting your products with clean photography, clear pricing, and trust cues.',
      },
      {
        step: '03',
        title: 'Store Setup & Launch',
        detail: 'Connecting payments, testing checkout on phones, and launching your store.',
      },
    ],
    idealFor: [
      'Retailers taking their physical catalogue online',
      'D2C consumer brands outgrowing generic store templates',
      'Cafés, bakeries, and boutique brands selling curated products online',
    ],
    relatedIndustries: ['retail-d2c', 'hospitality'],
    relatedProjects: ['cafe-digital-menu-system'],
  },
  {
    slug: 'ui-ux',
    index: '03',
    title: 'Apps & Digital Platforms',
    shortTitle: 'Apps & UI/UX',
    tagline: 'Simple, Clear Interfaces for Software, Portals & Tools',
    heroImage: '/images/services/uiux-dashboard-environment.webp',
    summary:
      'We design intuitive software screens, customer portals, digital menus, and interactive calculators that turn complicated steps into simple experiences.',
    description:
      'When your business relies on a web application, booking tool, student portal, or interactive menu, good design reduces confusion and saves time for both your team and your customers.',
    deliverables: [
      'Screen-by-screen user journeys and clickable prototypes',
      'Clean dashboards and easy-to-read data layouts',
      'Consistent buttons, forms, and design guidelines across your app',
      'Interactive tools such as cost calculators and digital QR menus',
      'Clear navigation and accessibility across mobile and desktop',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Simplifying User Steps',
        detail: 'Removing confusing screens and unnecessary clicks from your workflow.',
      },
      {
        step: '02',
        title: 'Interface Design',
        detail: 'Designing clean screens with clear hierarchy, labels, and visual feedback.',
      },
      {
        step: '03',
        title: 'Front-End Build',
        detail: 'Turning approved designs into fast, responsive interactive screens.',
      },
    ],
    idealFor: [
      'Startups and software teams launching or refreshing a web app',
      'Institutes and healthcare providers offering online portals',
      'Hospitality businesses replacing static PDFs with interactive tools',
    ],
    relatedIndustries: ['technology-saas', 'healthcare', 'education', 'hospitality'],
    relatedProjects: ['cafe-digital-menu-system', 'dora-global-research'],
  },
  {
    slug: 'branding',
    index: '04',
    title: 'Branding & Visual Identity',
    shortTitle: 'Branding',
    tagline: 'Logos, Colours & Design Guidelines That Stand Out',
    heroImage: '/images/about/altiora-studio-architecture.webp',
    summary:
      'Thoughtful logos, colour palettes, typography, and print or digital brand materials that give your business a polished, recognizable identity.',
    description:
      'A strong brand makes people trust your business before they even read a word. We create clean, memorable visual identities that work seamlessly across your website, packaging, menus, and social channels.',
    deliverables: [
      'Primary logo, compact mark, and brand monogram',
      'Curated colour palette and typography system',
      'Clear brand guidelines for consistent future use',
      'Print and digital materials (menus, company decks, cards)',
      'Cohesive social media visual templates',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Brand Positioning',
        detail: 'Understanding your audience, industry tone, and what sets your business apart.',
      },
      {
        step: '02',
        title: 'Visual Exploration',
        detail: 'Crafting distinctive logo marks, balanced colours, and refined typography.',
      },
      {
        step: '03',
        title: 'Guidelines & Assets',
        detail: 'Delivering ready-to-use files for web, print, and marketing teams.',
      },
    ],
    idealFor: [
      'New founders building a credible brand identity from day one',
      'Established businesses refreshing an outdated visual look',
      'Restaurants, hotels, and retail brands unifying physical and online design',
    ],
    relatedIndustries: ['retail-d2c', 'hospitality', 'professional-services', 'education'],
    relatedProjects: ['cafe-digital-menu-system', 'dora-global-research'],
  },
  {
    slug: 'creative-content',
    index: '05',
    title: 'Video & Creative Content',
    shortTitle: 'Video & Reels',
    tagline: 'Polished Reels, Brand Films & Campaign Visuals',
    heroImage: '/images/services/video-creative-production.webp',
    summary:
      'Cinematic short-form reels, property walkthrough edits, and campaign visuals tailored to showcase your space, products, and brand story.',
    description:
      'Strong visuals bring your website and social presence to life. We edit crisp short-form reels and brand showcase videos graded and paced to match the look and feel of your business.',
    deliverables: [
      'Short-form vertical reels for Instagram and social campaigns',
      'Widescreen brand and property walkthrough edits for websites',
      'Colour grading matched to your brand mood and lighting',
      'Clean pacing, sound design, and subtle title overlays',
      'Ready-to-publish formats for web and mobile platforms',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Story & Pacing Plan',
        detail: 'Structuring the opening hook, key highlights, and flow of each edit.',
      },
      {
        step: '02',
        title: 'Editing & Colour Grading',
        detail: 'Refining rhythm, sound clarity, and rich tonal consistency.',
      },
      {
        step: '03',
        title: 'Final Delivery',
        detail: 'Providing crisp exports sized for websites, Instagram Reels, and ads.',
      },
    ],
    idealFor: [
      'Hotels, resorts, and restaurants showcasing rooms, food, and atmosphere',
      'Consumer and retail brands launching new product collections',
      'Businesses pairing a new website with cohesive launch visuals',
    ],
    relatedIndustries: ['hospitality', 'retail-d2c', 'technology-saas'],
    relatedProjects: ['hospitality-flagship-demo', 'cafe-digital-menu-system'],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((s) => s.slug === slug);
}
