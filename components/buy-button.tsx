'use client';

type BuyButtonProps = {
  href: string;
  children: React.ReactNode;
  /** `gold` sobre o fundo escuro; `forest` sobre o cartão creme. */
  tone?: 'gold' | 'forest';
  className?: string;
};

const TONES = {
  gold: 'bg-gold text-forest-deep hover:bg-gold-soft active:bg-gold',
  forest: 'bg-forest text-cream hover:bg-forest-soft active:bg-forest',
} as const;

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * No clique: avisa o Pixel (`InitiateCheckout`) e leva para o checkout os
 * parâmetros com que a pessoa chegou (`utm_*`, `fbclid`), para a Kiwify e a
 * Meta saberem de qual anúncio veio a venda.
 */
function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
  window.fbq?.('track', 'InitiateCheckout');

  const link = event.currentTarget;
  const url = new URL(link.href);
  new URLSearchParams(window.location.search).forEach((value, key) => {
    if (!url.searchParams.has(key)) url.searchParams.set(key, value);
  });
  link.href = url.toString();
}

/** O botão de compra: um link de verdade para o checkout da Kiwify. */
export function BuyButton({
  href,
  children,
  tone = 'gold',
  className = '',
}: BuyButtonProps) {
  return (
    <a
      href={href}
      onClick={handleClick}
      className={`inline-flex min-h-13 items-center justify-center rounded-sm px-8 py-3.5 text-center text-[0.95rem] font-semibold tracking-wide uppercase transition-colors ${TONES[tone]} ${className}`}
    >
      {children}
    </a>
  );
}
