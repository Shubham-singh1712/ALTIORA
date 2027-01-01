export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const primaryNav: NavItem[] = [
  { label: 'Work', href: '/work', description: 'Client websites, products & interactive demos' },
  { label: 'Services', href: '/services', description: 'Websites, online stores, apps, branding & video' },
  { label: 'Industries', href: '/industries', description: 'Solutions tailored to your business sector' },
  { label: 'About', href: '/about', description: 'Our story, approach & working principles' },
];

export const primaryCta: NavItem = {
  label: 'Start a Project',
  href: '/contact',
};

export const footerNavGroups = [
  {
    heading: 'Studio',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Work', href: '/work' },
      { label: 'Services', href: '/services' },
      { label: 'Industries', href: '/industries' },
      { label: 'About', href: '/about' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    heading: 'Services',
    links: [
      { label: 'Website Development', href: '/services/website-development' },
      { label: 'Online Stores', href: '/services/ecommerce' },
      { label: 'Apps & UI/UX', href: '/services/ui-ux' },
      { label: 'Branding & Identity', href: '/services/branding' },
      { label: 'Video & Creative Content', href: '/services/creative-content' },
    ],
  },
  {
    heading: 'Industries',
    links: [
      { label: 'Technology & SaaS', href: '/industries/technology-saas' },
      { label: 'Education & Coaching', href: '/industries/education' },
      { label: 'Healthcare & Clinics', href: '/industries/healthcare' },
      { label: 'Hotels & Restaurants', href: '/industries/hospitality' },
      { label: 'Retail & Online Brands', href: '/industries/retail-d2c' },
      { label: 'Consultants & Advisory', href: '/industries/professional-services' },
    ],
  },
] as const;
