import type { Metadata } from 'next';
import { Inter, Space_Grotesk, Instrument_Serif } from 'next/font/google';
import './globals.css';
import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider';
import { agency } from '@/data/agency';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600'],
});

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const instrumentSerif = Instrument_Serif({
  variable: '--font-instrument-serif',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400'],
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  title: `${agency.name} — ${agency.positioning}`,
  description: agency.tagline,
  metadataBase: new URL(agency.siteUrl),
  openGraph: {
    title: `${agency.name} — ${agency.positioning}`,
    description: agency.tagline,
    type: 'website',
    url: agency.siteUrl,
    locale: 'en_IN',
    siteName: agency.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${agency.name} — ${agency.positioning}`,
    description: agency.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: `${agency.name} — ${agency.positioning}`,
  '@id': agency.siteUrl,
  url: agency.siteUrl,
  email: agency.contact.email,
  areaServed: ['IN', 'Worldwide'],
  serviceType: [
    'Website Planning & Development',
    'Online Stores for Your Business',
    'Apps & Digital Platforms',
    'Branding & Visual Identity',
    'Video & Creative Content',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#080808] text-[#F1EEE8] antialiased overflow-x-hidden">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
