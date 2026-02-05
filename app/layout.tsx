import type { Metadata } from 'next';
import { Playfair_Display } from 'next/font/google';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import RouteLoaderProvider from '@/components/RouteLoaderProvider';

const displayFont = Playfair_Display({ subsets: ['latin'], variable: '--font-display' });

export const metadata: Metadata = {
  title: 'Aero Sky Visuals | Real Estate & Construction Media Agency',
  description:
    'Premium drone videography, construction progress documentation, and real estate media built for developers and builders.',
  metadataBase: new URL('https://aeroskyvisuals.com'),
  openGraph: {
    title: 'Aero Sky Visuals',
    description: 'Cinematic aerial media for real estate and construction teams.',
    url: 'https://aeroskyvisuals.com',
    siteName: 'Aero Sky Visuals',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={displayFont.variable}>
      <body className="bg-hero-glow">
        <RouteLoaderProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </RouteLoaderProvider>
      </body>
    </html>
  );
}
