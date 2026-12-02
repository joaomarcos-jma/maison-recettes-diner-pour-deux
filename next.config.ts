import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /**
   * Site estático: o `next build` grava HTML, CSS e JS em `out/`, e a Vercel
   * só serve arquivos. Não há função de servidor nem backend.
   */
  output: 'export',

  /**
   * O otimizador de imagens do Next precisa de servidor, que o export não
   * tem. As fotos são convertidas antes, por `npm run images`, e a página usa
   * `<picture>` (ver `components/photo.tsx`).
   */
  images: { unoptimized: true },
};

export default nextConfig;
