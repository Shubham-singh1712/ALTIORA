export type AssetOverlayTreatment =
  | 'hero-bottom-scrim'
  | 'hero-left-scrim'
  | 'atmospheric-vignette'
  | 'subtle-bottom-fade'
  | 'clean-frame';

export interface VisualAssetSpec {
  id: string;
  src: string;
  alt: string;
  intendedSubject: string;
  aspectRatio: string;
  objectPosition: string;
  crop: 'object-cover' | 'object-contain';
  overlayTreatment: AssetOverlayTreatment;
  responsiveBehavior: {
    sizes: string;
    mobileNote: string;
  };
}

export const visualAssets = {
  // Hero Environments
  homeArchitecturalBackdrop: {
    id: 'homeArchitecturalBackdrop',
    src: '/images/hero/home-architectural-backdrop.webp',
    alt: 'Dark architectural sanctuary with warm amber rim lighting framing the ALTIORA hero showcase',
    intendedSubject: 'High-contrast dark studio architectural backdrop for the primary homepage hero',
    aspectRatio: '16/9',
    objectPosition: 'center center',
    crop: 'object-cover',
    overlayTreatment: 'hero-bottom-scrim',
    responsiveBehavior: {
      sizes: '100vw',
      mobileNote: 'Maintains centered focal plane at 360px–390px behind stacked headline and live previews.',
    },
  },
  industriesCinematicHorizon: {
    id: 'industriesCinematicHorizon',
    src: '/images/hero/industries-cinematic-horizon.webp',
    alt: 'Dark charcoal architectural studio gallery with glass website panels in directional sunlight',
    intendedSubject: 'Full-width cinematic environment introducing industry-tailored websites and digital experiences',
    aspectRatio: '16/9',
    objectPosition: 'center 45%',
    crop: 'object-cover',
    overlayTreatment: 'hero-left-scrim',
    responsiveBehavior: {
      sizes: '100vw',
      mobileNote: 'Uses darker left scrim on mobile so oversized typography stays legible above bottom anchor rail.',
    },
  },
  aboutStudioCraftHero: {
    id: 'aboutStudioCraftHero',
    src: '/images/hero/about-studio-craft-hero.webp',
    alt: 'Minimalist ALTIORA creative studio desk with large monitor showing grid website design and paper swatches',
    intendedSubject: 'Authentic creative design and website engineering studio workspace connecting design craft to growth',
    aspectRatio: '16/9',
    objectPosition: 'center 45%',
    crop: 'object-cover',
    overlayTreatment: 'hero-left-scrim',
    responsiveBehavior: {
      sizes: '100vw',
      mobileNote: 'Left architectural shadow frames mobile text cleanly while keeping monitor focal detail visible.',
    },
  },
  servicesStudioHero: {
    id: 'servicesStudioHero',
    src: '/images/hero/services-studio-hero.webp',
    alt: 'Dark ALTIORA creative production studio with curved widescreen monitor showing editorial web layouts and colour swatch book',
    intendedSubject: 'Full-bleed creative and web engineering production workspace introducing ALTIORA services',
    aspectRatio: '16/9',
    objectPosition: 'center 45%',
    crop: 'object-cover',
    overlayTreatment: 'hero-left-scrim',
    responsiveBehavior: {
      sizes: '100vw',
      mobileNote: 'Dark left wall preserves high contrast behind typography across desktop and mobile.',
    },
  },

  // Industries Photography
  technologyDigitalWorkspace: {
    id: 'technologyDigitalWorkspace',
    src: '/images/industries/technology-digital-workspace.webp',
    alt: 'Modern software design studio desk displaying product screens and clean digital interfaces',
    intendedSubject: 'Technology startups, software products, and modern digital interface environments',
    aspectRatio: '16/9',
    objectPosition: 'center center',
    crop: 'object-cover',
    overlayTreatment: 'subtle-bottom-fade',
    responsiveBehavior: {
      sizes: '(max-width: 1024px) 100vw, 85vw',
      mobileNote: 'Switches cleanly from wide 16:9 stage to full-width 16:10 showcase on mobile.',
    },
  },
  educationCampusEnvironment: {
    id: 'educationCampusEnvironment',
    src: '/images/industries/education-campus-environment.webp',
    alt: 'Bright sunlit academic study commons with wooden desks, bookshelves, notebooks, and students',
    intendedSubject: 'Schools, colleges, and coaching institutes with warm, credible study atmosphere',
    aspectRatio: '4/3',
    objectPosition: 'center 40%',
    crop: 'object-cover',
    overlayTreatment: 'clean-frame',
    responsiveBehavior: {
      sizes: '(max-width: 1024px) 100vw, 58vw',
      mobileNote: 'Renders full-width above admissions highlights on tablet and mobile.',
    },
  },
  healthcareClinicConsultation: {
    id: 'healthcareClinicConsultation',
    src: '/images/industries/healthcare-clinic-consultation.webp',
    alt: 'Clean sunlit private healthcare clinic reception desk, waiting chairs, and frosted glass consultation rooms',
    intendedSubject: 'Authentic medical, dental, and diagnostic clinic atmosphere emphasizing trust and clarity',
    aspectRatio: '21/9',
    objectPosition: 'center 35%',
    crop: 'object-cover',
    overlayTreatment: 'clean-frame',
    responsiveBehavior: {
      sizes: '100vw',
      mobileNote: 'Adjusts from panoramic 21:9 top banner on desktop to 16:9 on mobile.',
    },
  },
  hospitalityLuxuryResort: {
    id: 'hospitalityLuxuryResort',
    src: '/images/industries/hospitality-luxury-resort.webp',
    alt: 'Evening limestone boutique hotel courtyard with colonnade, reflective water pool, and linen-set dining terrace',
    intendedSubject: 'Boutique hotels, resorts, and fine-dining hospitality atmosphere at dusk',
    aspectRatio: '16/9',
    objectPosition: 'center 55%',
    crop: 'object-cover',
    overlayTreatment: 'atmospheric-vignette',
    responsiveBehavior: {
      sizes: '100vw',
      mobileNote: 'Full-bleed dusk backdrop stacked cleanly behind live hospitality website cards.',
    },
  },
  retailLifestyleShowroom: {
    id: 'retailLifestyleShowroom',
    src: '/images/industries/retail-lifestyle-showroom.webp',
    alt: 'Minimalist retail boutique showroom with sandstone plinths, stoneware ceramics, amber bottles, and linen textiles',
    intendedSubject: 'Tactile lifestyle retail, D2C consumer goods, and curated storefront merchandising',
    aspectRatio: '3/4',
    objectPosition: 'center center',
    crop: 'object-cover',
    overlayTreatment: 'clean-frame',
    responsiveBehavior: {
      sizes: '(max-width: 1024px) 100vw, 42vw',
      mobileNote: 'Maintains vertical portrait lookbook presence on both mobile and desktop.',
    },
  },

  // Services Photography
  ecommerceStorefrontShowcase: {
    id: 'ecommerceStorefrontShowcase',
    src: '/images/services/ecommerce-storefront-showcase.webp',
    alt: 'Warm editorial D2C product collection with stoneware spray bottles, matte ceramic vessels, and rigid ivory packaging box',
    intendedSubject: 'Lifestyle online store merchandising, product detail styling, and retail gift packaging',
    aspectRatio: '16/9',
    objectPosition: 'center center',
    crop: 'object-cover',
    overlayTreatment: 'subtle-bottom-fade',
    responsiveBehavior: {
      sizes: '(max-width: 1024px) 100vw, 55vw',
      mobileNote: 'Maintains product focal balance without clipping packaging or bottles.',
    },
  },
  ecommerceProductDirection: {
    id: 'ecommerceProductDirection',
    src: '/images/services/ecommerce-product-direction.webp',
    alt: 'Art-directed dark product vessel still life for bespoke D2C e-commerce merchandising',
    intendedSubject: 'E-commerce product photography, tactile merchandising, and online storefront styling',
    aspectRatio: '16/9',
    objectPosition: 'center center',
    crop: 'object-cover',
    overlayTreatment: 'clean-frame',
    responsiveBehavior: {
      sizes: '(max-width: 1024px) 100vw, 50vw',
      mobileNote: 'Full-bleed card framing without distorting product proportions.',
    },
  },
  uiuxDashboardEnvironment: {
    id: 'uiuxDashboardEnvironment',
    src: '/images/services/uiux-dashboard-environment.webp',
    alt: 'Desktop display, laptop, and companion smartphone running a clean dark-and-gold SaaS booking and revenue dashboard',
    intendedSubject: 'Web applications, software portals, and responsive multi-device UI design',
    aspectRatio: '16/9',
    objectPosition: 'center center',
    crop: 'object-cover',
    overlayTreatment: 'subtle-bottom-fade',
    responsiveBehavior: {
      sizes: '(max-width: 1024px) 100vw, 70vw',
      mobileNote: 'Adapts from panoramic multi-device showcase on desktop to clean 16:10 frame on mobile.',
    },
  },
  videoCreativeProduction: {
    id: 'videoCreativeProduction',
    src: '/images/services/video-creative-production.webp',
    alt: 'Cinema camera rig inside a moody lighting studio prepared for brand film and social reel production',
    intendedSubject: 'Video editing, brand walkthrough films, and vertical social reels production',
    aspectRatio: '16/9',
    objectPosition: 'center center',
    crop: 'object-cover',
    overlayTreatment: 'subtle-bottom-fade',
    responsiveBehavior: {
      sizes: '(max-width: 1024px) 100vw, 50vw',
      mobileNote: 'Maintains crisp framing across 16:9 flagship preview and 9:16 social preview toggle.',
    },
  },

  // About & Studio Craft Photography
  altioraCreativeStudio: {
    id: 'altioraCreativeStudio',
    src: '/images/about/altiora-creative-studio.webp',
    alt: 'Studio walnut desk with laptop and desktop monitor displaying clean website wireframes beside brass pen and printed plans',
    intendedSubject: 'ALTIORA creative planning, wireframe architecture, and hands-on website design execution',
    aspectRatio: '16/9',
    objectPosition: 'center center',
    crop: 'object-cover',
    overlayTreatment: 'clean-frame',
    responsiveBehavior: {
      sizes: '(max-width: 1024px) 100vw, 58vw',
      mobileNote: 'Anchors the asymmetric About studio mosaic across desktop and mobile.',
    },
  },
  altioraStudioArchitecture: {
    id: 'altioraStudioArchitecture',
    src: '/images/about/altiora-studio-architecture.webp',
    alt: 'Warm travertine architectural studio wall bathed in diagonal sunlight',
    intendedSubject: 'Architectural design philosophy supporting homepage manifesto and craftsmanship bands',
    aspectRatio: '4/3',
    objectPosition: 'center center',
    crop: 'object-cover',
    overlayTreatment: 'subtle-bottom-fade',
    responsiveBehavior: {
      sizes: '(max-width: 1024px) 100vw, 50vw',
      mobileNote: 'Maintains balanced 4:3 frame without cropping sunlit diagonal geometry.',
    },
  },

  // Authentic Portfolio & Live Website Screenshots
  doraDesktop: {
    id: 'doraDesktop',
    src: '/images/portfolio/dora-desktop.png',
    alt: 'Dora Global Research live deployed desktop website screenshot',
    intendedSubject: 'Verified production client website delivered for Dora Global Research (doraglobal.in)',
    aspectRatio: '16/10',
    objectPosition: 'center top',
    crop: 'object-cover',
    overlayTreatment: 'clean-frame',
    responsiveBehavior: {
      sizes: '(max-width: 1024px) 100vw, 58vw',
      mobileNote: 'Anchored at top-edge so header and hero stay visible at every breakpoint.',
    },
  },
  doraMobile: {
    id: 'doraMobile',
    src: '/images/portfolio/dora-mobile.png',
    alt: 'Dora Global Research mobile responsive website screenshot',
    intendedSubject: 'Verified responsive mobile layout of doraglobal.in',
    aspectRatio: '9/19',
    objectPosition: 'center top',
    crop: 'object-cover',
    overlayTreatment: 'clean-frame',
    responsiveBehavior: {
      sizes: '160px',
      mobileNote: 'Rendered cleanly inside device frame beside desktop browser showcase.',
    },
  },
  hospitalityDesktop: {
    id: 'hospitalityDesktop',
    src: '/images/portfolio/hospitality-desktop.png',
    alt: 'AuraStay boutique hotel live website demonstration screenshot',
    intendedSubject: 'Interactive hospitality direct-booking website demo (hotel-management-lpu1.vercel.app)',
    aspectRatio: '16/10',
    objectPosition: 'center top',
    crop: 'object-cover',
    overlayTreatment: 'clean-frame',
    responsiveBehavior: {
      sizes: '(max-width: 1024px) 100vw, 48vw',
      mobileNote: 'Top-aligned browser preview across responsive viewports.',
    },
  },
  cafeMenuDesktop: {
    id: 'cafeMenuDesktop',
    src: '/images/portfolio/cafe-menu-desktop.png',
    alt: 'Café Aroma live desktop website and digital QR menu showcase',
    intendedSubject: 'Studio product website built for cafés and restaurants (cafe-menu-sooty-omega.vercel.app)',
    aspectRatio: '16/10',
    objectPosition: 'center top',
    crop: 'object-cover',
    overlayTreatment: 'clean-frame',
    responsiveBehavior: {
      sizes: '(max-width: 1024px) 100vw, 45vw',
      mobileNote: 'Top-aligned browser preview showing hero dining atmosphere.',
    },
  },
  cafeMenuMobile: {
    id: 'cafeMenuMobile',
    src: '/images/portfolio/cafe-menu-mobile.png',
    alt: 'Café Aroma mobile QR menu interface screenshot',
    intendedSubject: 'Touchless mobile QR digital menu built for dining tables',
    aspectRatio: '9/19',
    objectPosition: 'center top',
    crop: 'object-cover',
    overlayTreatment: 'clean-frame',
    responsiveBehavior: {
      sizes: '160px',
      mobileNote: 'Framed inside clean smartphone shell next to hospitality photography.',
    },
  },

  // Surface Textures
  ivoryPaperGrain: {
    id: 'ivoryPaperGrain',
    src: '/images/textures/ivory-paper-grain.webp',
    alt: '',
    intendedSubject: 'Subtle warm cotton and limestone texture layer for Warm Ivory editorial sections',
    aspectRatio: '1/1',
    objectPosition: 'center center',
    crop: 'object-cover',
    overlayTreatment: 'clean-frame',
    responsiveBehavior: {
      sizes: '100vw',
      mobileNote: 'Repeated subtly at low opacity via CSS background surface.',
    },
  },
  obsidianStoneGrain: {
    id: 'obsidianStoneGrain',
    src: '/images/textures/obsidian-stone-grain.webp',
    alt: '',
    intendedSubject: 'Subtle dark charcoal basalt texture layer for Matte Obsidian architectural sections',
    aspectRatio: '1/1',
    objectPosition: 'center center',
    crop: 'object-cover',
    overlayTreatment: 'clean-frame',
    responsiveBehavior: {
      sizes: '100vw',
      mobileNote: 'Repeated subtly at low opacity via CSS background surface.',
    },
  },
} as const satisfies Record<string, VisualAssetSpec>;

export type VisualAssetId = keyof typeof visualAssets;

export function getVisualAsset(id: VisualAssetId): VisualAssetSpec {
  return visualAssets[id];
}
