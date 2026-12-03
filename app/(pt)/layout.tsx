import type { Metadata, Viewport } from 'next';
import { fontVariables } from '@/app/fonts';
import { MetaPixel, MetaPixelNoscript } from '@/components/meta-pixel';
import { ptBR } from '@/lib/content/pt-br';
import { site } from '@/lib/site';
import '@/app/globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: ptBR.meta.title,
  description: ptBR.meta.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/',
    siteName: site.brand,
    title: ptBR.meta.title,
    description: ptBR.meta.description,
    images: [{ url: ptBR.ogImage, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#10241d' };

export default function PtLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={ptBR.lang} className={fontVariables}>
      <head>
        <MetaPixel />
      </head>
      <body>
        {children}
        <MetaPixelNoscript />
      </body>
    </html>
  );
}
