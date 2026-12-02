type PhotoProps = {
  /** Nome base em `public/img`, sem largura nem extensão. */
  name: string;
  alt: string;
  widths: readonly number[];
  /** Largura do JPEG de reserva (precisa existir em `public/img`). */
  fallback: number;
  /** Proporção original, para o navegador reservar o espaço antes de baixar. */
  width: number;
  height: number;
  /** Quanto da tela a foto ocupa em cada largura; é o que escolhe o arquivo. */
  sizes: string;
  /** Só a foto do topo: baixa na frente das outras. */
  priority?: boolean;
  className?: string;
};

/**
 * Foto em AVIF, com WebP e JPEG de reserva. O navegador escolhe o formato que
 * entende e a largura que cabe na tela; fora do topo, só baixa ao chegar perto.
 */
export function Photo({
  name,
  alt,
  widths,
  fallback,
  width,
  height,
  sizes,
  priority = false,
  className,
}: PhotoProps) {
  const srcSet = (ext: string) =>
    widths.map((w) => `/img/${name}-${w}.${ext} ${w}w`).join(', ');

  return (
    <picture>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
      {/* `<img>` e não next/image: o export estático não tem o otimizador,
          e as variantes já estão prontas em public/img. */}
      <img
        src={`/img/${name}-${fallback}.jpg`}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
