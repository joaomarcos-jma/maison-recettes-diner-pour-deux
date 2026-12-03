import type { Metadata, Viewport } from 'next';
import { fontVariables } from '@/app/fonts';
import { MetaPixel, MetaPixelNoscript } from '@/components/meta-pixel';
import { en } from '@/lib/content/en';
import { site } from '@/lib/site';
import '@/app/globals.css';

/**
 * Layout raiz da versão em inglês. É um segundo layout raiz (e não um filho
 * do português) para o `<html lang>` sair certo em cada idioma.
 *
 * `robots` fecha a página para buscadores: só chega aqui quem abriu o link do
 * anúncio em inglês. A página em português não aponta para esta.
 */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: en.meta.title,
  description: en.meta.description,
  alternates: { canonical: '/en' },
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/en',
    siteName: site.brand,
    title: en.meta.title,
    description: en.meta.description,
    images: [{ url: en.ogImage, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#10241d' };

export default function EnLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={en.lang} className={fontVariables}>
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
