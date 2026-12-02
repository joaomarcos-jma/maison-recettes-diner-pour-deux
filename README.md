# Jantar a Dois — landing page

Página de vendas do ebook "Jantar a Dois" (Maison Recettes). Site estático:
Next.js 16 com `output: 'export'`, React 19, TypeScript e Tailwind v4. Sem
backend; a compra acontece no checkout da Kiwify.

## Comandos

- `npm run dev` — desenvolvimento em http://localhost:3003
- `npm run build` — gera o site em `out/`
- `npm run preview` — serve `out/` na 3003
- `npm run lint` · `npm run format` · `npm run validate:typecheck`
- `npm run images -- "<pasta dos originais>"` — converte a capa e as 12 fotos
  para `public/img/` (AVIF, WebP e JPEG). Os PNG originais e o PDF ficam fora
  do repositório.

## Onde mexer

- Texto, preço e link do checkout: `lib/content/pt-br.ts` (português, em `/`)
  e `lib/content/en.ts` (inglês, em `/en`)
- Marca, domínio e e-mail de suporte: `lib/site.ts`
- Cores e fontes: `app/globals.css` e `app/fonts.ts`
- Seções da página: `components/landing-page.tsx`

## Idiomas

`/` é sempre português e `/en` é sempre inglês; a página não detecta idioma
nem tem link de troca. O anúncio em inglês aponta para `/en`, que fica fora
dos buscadores (`robots` no layout de `app/(en)/en/`).

## Pixel da Meta

Defina `NEXT_PUBLIC_META_PIXEL_ID` (na Vercel ou em `.env.local`) e refaça o
build. Sem a variável, a página não carrega script de terceiros.

## Deploy

Vercel, com o preset do Next.js. O endereço final é `www.maisonrecettes.com`; o domínio sem `www` redireciona
para ele.
