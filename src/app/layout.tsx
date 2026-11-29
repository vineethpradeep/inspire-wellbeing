import type { Metadata, Viewport } from 'next';
import { Inter, Lora, Playfair_Display } from 'next/font/google';
import type { ReactNode } from 'react';
import { JsonLd } from '@/components/common/JsonLd';
import { ServiceWorker } from '@/components/common/ServiceWorker';
import { PageLayout } from '@/components/layout/PageLayout';
import { siteIndexable, siteUrl } from '@/config/site.config';
import { content } from '@/services/content/content.service';
import '@/styles/globals/globals.css';

// Self-hosted at build time, so visitors make no request to a font service.
const playfair = Playfair_Display({ subsets: ['latin'], weight: ['400'], variable: '--font-playfair', display: 'swap' });
const lora = Lora({ subsets: ['latin'], style: ['italic'], variable: '--font-lora', display: 'swap' });
// The optical size axis gives Inter its display cut ("Inter Display" in DESIGN.md).
const inter = Inter({ subsets: ['latin'], axes: ['opsz'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Inspire Wellbeing', template: '%s | Inspire Wellbeing' },
  applicationName: 'Inspire Wellbeing',
  appleWebApp: { capable: true, title: 'Inspire', statusBarStyle: 'default' },
  robots: siteIndexable ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#99582A',
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const chrome = await content.getChrome();
  const { site } = chrome;

  return (
    <html lang="en-GB" className={`${playfair.variable} ${lora.variable} ${inter.variable}`} data-scroll-behavior="smooth">
      <body>
        <PageLayout chrome={chrome}>{children}</PageLayout>
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: site.name,
            url: siteUrl,
            description: site.description,
            sameAs: [site.communityUrl],
          }}
        />
        <ServiceWorker />
      </body>
    </html>
  );
}
