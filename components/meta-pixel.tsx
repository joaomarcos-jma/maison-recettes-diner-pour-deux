import { site } from '@/lib/site';

/*
 * Pixel da Meta, só quando `NEXT_META_PIXEL_ID` existe no build. Sem a
 * variável nenhum dos dois componentes renderiza nada.
 */

/** O código base, para dentro do `<head>`, como a Meta recomenda. */
export function MetaPixel() {
  const id = site.metaPixelId;
  if (!id) return null;

  return (
    <script
      id="meta-pixel"
      dangerouslySetInnerHTML={{
        __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${id}');fbq('track','PageView');`,
      }}
    />
  );
}

/** A imagem de reserva para quem navega sem JavaScript, para o `<body>`. */
export function MetaPixelNoscript() {
  const id = site.metaPixelId;
  if (!id) return null;

  return (
    <noscript>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        height="1"
        width="1"
        style={{ display: 'none' }}
        alt=""
        src={`https://www.facebook.com/tr?id=${id}&ev=PageView&noscript=1`}
      />
    </noscript>
  );
}
