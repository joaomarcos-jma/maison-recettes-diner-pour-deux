/** O que vale para o site inteiro, em qualquer idioma. */
export const site = {
  brand: 'Maison Recettes',
  url: 'https://www.maisonrecettes.com',
  supportEmail: 'support@maisonrecettes.com',
  /** Vazio = a página sai sem script de terceiros. Ver `.env.example`. */
  metaPixelId: (process.env.NEXT_PUBLIC_META_PIXEL_ID ?? '').replace(/\D/g, ''),
} as const;
