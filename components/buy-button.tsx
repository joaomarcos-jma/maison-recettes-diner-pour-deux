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
      className={`inline-flex min-h-13 items-center justify-center rounded-sm px-8 py-3.5 text-center text-[0.95rem] font-semibold tracking-wide uppercase transition-colors ${TONES[tone]} ${className}`}
    >
      {children}
    </a>
  );
}
