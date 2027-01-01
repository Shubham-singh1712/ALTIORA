export interface ProcessPhase {
  step: string;
  title: string;
  focus: string;
  description: string;
}

export const studioProcess: ProcessPhase[] = [
  {
    step: '01',
    title: 'Understanding Your Business',
    focus: 'Discovery',
    description:
      'We learn about your customers, services, competitors, and goals so every decision supports real business outcomes.',
  },
  {
    step: '02',
    title: 'Planning & Visual Direction',
    focus: 'Structure',
    description:
      'Mapping out clear page layouts, readable typography, colour contrast, and a natural flow from first impression to enquiry.',
  },
  {
    step: '03',
    title: 'Design & Interactive Craft',
    focus: 'Design',
    description:
      'Designing refined desktop and mobile screens with real photography, clean spacing, and helpful interactive previews.',
  },
  {
    step: '04',
    title: 'Website Build & Testing',
    focus: 'Development',
    description:
      'Building fast, dependable pages with working enquiry forms, search-friendly structure, and thorough cross-device testing.',
  },
  {
    step: '05',
    title: 'Launch & Ongoing Care',
    focus: 'Support',
    description:
      'Taking your website live smoothly and remaining available for updates, new campaigns, and future improvements.',
  },
];
