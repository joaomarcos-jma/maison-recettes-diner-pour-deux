import { Cormorant, Inter, Pinyon_Script } from 'next/font/google';

/**
 * As fontes do ebook. O `next/font` baixa os arquivos no build e os serve do
 * próprio site: nenhuma chamada ao Google quando a página abre.
 */
export const pinyon = Pinyon_Script({
  variable: '--font-pinyon',
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
});

export const cormorant = Cormorant({
  variable: '--font-cormorant',
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
});

export const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

export const fontVariables = `${pinyon.variable} ${cormorant.variable} ${inter.variable}`;
