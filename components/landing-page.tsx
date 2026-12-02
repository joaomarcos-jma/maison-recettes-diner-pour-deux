import { BuyButton } from '@/components/buy-button';
import { Photo } from '@/components/photo';
import type { Content } from '@/lib/content/pt-br';
import { site } from '@/lib/site';

const DISH_WIDTHS = [640, 960, 1536] as const;
const COVER_WIDTHS = [400, 700, 1024] as const;

/** Filete dourado com um losango no meio, como divisor de cardápio. */
function Ornament({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <span className="h-px w-12 bg-gold/60" />
      <span className="size-1.5 rotate-45 bg-gold" />
      <span className="h-px w-12 bg-gold/60" />
    </div>
  );
}

function SectionHeading({
  label,
  title,
  tone = 'dark',
}: {
  label?: string;
  title: string;
  tone?: 'dark' | 'light';
}) {
  return (
    <header className="mx-auto max-w-3xl text-center">
      {label ? (
        <p className="font-script text-4xl leading-none text-gold md:text-5xl">
          {label}
        </p>
      ) : null}
      <h2
        className={`mt-3 font-display text-[2rem] leading-[1.1] font-medium text-balance md:text-5xl ${
          tone === 'dark' ? 'text-cream' : 'text-forest'
        }`}
      >
        {title}
      </h2>
      <Ornament className="mt-6" />
    </header>
  );
}

function Hero({ content }: { content: Content }) {
  const { hero, cta, checkoutUrl } = content;

  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top,var(--color-forest-soft),var(--color-forest)_55%,var(--color-forest-deep))]">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-10 pb-16 md:grid-cols-[auto_1fr] md:gap-16 md:py-24">
        <div className="@container relative mx-auto aspect-[2/3] w-[min(64vw,17rem)] overflow-hidden rounded-[3px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)] ring-1 ring-gold/30 md:w-[22rem]">
          <Photo
            name="capa"
            alt={hero.coverAlt}
            widths={COVER_WIDTHS}
            fallback={700}
            width={1024}
            height={1536}
            sizes="(min-width: 768px) 352px, 64vw"
            priority
            className="size-full object-cover"
          />
          {/* O título da capa é texto por cima da foto, para servir a
              qualquer idioma; o leitor de tela já tem o `alt` e o h1. */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-[40%] -translate-y-1/2 px-[4cqw] text-center"
          >
            <p className="text-[3.4cqw] font-medium tracking-[0.32em] text-gold uppercase">
              {hero.label}
            </p>
            <p className="mt-[3cqw] font-script text-[13cqw] leading-none whitespace-nowrap text-cream">
              {hero.title}
            </p>
            <p className="mt-[3cqw] font-display text-[4.7cqw] leading-snug text-cream/90 italic">
              {hero.subtitle}
            </p>
          </div>
        </div>

        <div className="text-center md:text-left">
          <p className="text-xs font-medium tracking-[0.32em] text-gold uppercase">
            {hero.label}
          </p>
          <h1 className="mt-4 font-display text-6xl leading-none font-medium text-cream md:text-8xl">
            {hero.title}
          </h1>
          <p className="mt-4 font-display text-2xl text-gold-soft italic md:text-3xl">
            {hero.subtitle}
          </p>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-cream/85 md:mx-0 md:text-lg">
            {hero.promise}
          </p>
          <div className="mt-8">
            <BuyButton href={checkoutUrl} className="w-full sm:w-auto">
              {cta.withPrice}
            </BuyButton>
            <p className="mt-4 text-sm text-cream/60">{hero.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Problem({ content }: { content: Content }) {
  const { problem } = content;

  return (
    <section className="bg-forest-deep px-5 py-20 md:py-28">
      <SectionHeading label={problem.label} title={problem.title} />
      <div className="mx-auto mt-10 max-w-2xl text-center">
        <p className="text-base leading-relaxed text-cream/85 md:text-lg">
          {problem.body}
        </p>
        <p className="mt-8 font-display text-2xl text-gold-soft italic md:text-3xl">
          {problem.closing}
        </p>
      </div>
    </section>
  );
}

function Inside({ content }: { content: Content }) {
  const { inside, cta, checkoutUrl } = content;

  return (
    <section className="px-5 py-20 md:py-28">
      <SectionHeading label={inside.label} title={inside.title} />

      <dl className="mx-auto mt-12 grid max-w-3xl grid-cols-3 divide-x divide-gold/25 text-center">
        {inside.counts.map((count) => (
          <div key={count.label} className="flex flex-col-reverse px-2">
            <dt className="mt-1 text-[0.7rem] tracking-[0.2em] text-cream/75 uppercase md:text-xs">
              {count.label}
            </dt>
            <dd className="font-display text-6xl leading-none text-gold md:text-7xl">
              {count.number}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mx-auto mt-16 grid max-w-5xl gap-12 md:grid-cols-[1.25fr_1fr] md:gap-16">
        <div>
          <h3 className="text-xs font-medium tracking-[0.32em] text-gold uppercase">
            {inside.eachTitle}
          </h3>
          <ul className="mt-6 divide-y divide-gold/20 border-y border-gold/20">
            {inside.each.map((item) => (
              <li key={item.title} className="py-5">
                <p className="font-display text-2xl leading-tight text-cream">
                  {item.title}
                </p>
                <p className="mt-1.5 leading-relaxed text-cream/75">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <aside className="self-start bg-cream p-2 text-ink">
          <div className="border border-gold px-6 py-8 text-center">
            <p className="font-script text-4xl leading-none text-forest">
              {inside.extrasTitle}
            </p>
            <ul className="mt-6 space-y-5">
              {inside.extras.map((extra) => (
                <li
                  key={extra}
                  className="font-display text-xl leading-snug font-medium text-balance"
                >
                  {extra}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <div className="mt-14 text-center">
        <BuyButton href={checkoutUrl} className="w-full sm:w-auto">
          {cta.plain}
        </BuyButton>
      </div>
    </section>
  );
}

function Recipes({ content }: { content: Content }) {
  const { recipes } = content;

  return (
    <section className="bg-forest-deep pt-20 md:pt-28">
      <div className="px-5">
        <SectionHeading label={recipes.label} title={recipes.title} />
      </div>

      {/* Fotos de borda a borda, sem margem nem espaço entre elas. */}
      <ul className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3">
        {recipes.items.map((recipe) => (
          <li key={recipe.image}>
            <figure className="relative">
              <Photo
                name={recipe.image}
                alt={recipe.alt}
                widths={DISH_WIDTHS}
                fallback={960}
                width={1536}
                height={1024}
                sizes="(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 100vw"
                className="aspect-[3/2] w-full object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-5 pt-16 pb-5">
                <p className="text-[0.7rem] font-medium tracking-[0.28em] text-gold uppercase">
                  {recipe.course}
                </p>
                <p className="mt-1 font-display text-2xl leading-tight font-medium text-cream">
                  {recipe.name}
                </p>
                <p className="mt-1.5 text-sm text-cream/85">
                  {recipe.active} {recipes.activeLabel} · {recipe.difficulty} ·{' '}
                  {recipe.cost}
                </p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <div className="mx-auto max-w-3xl px-5 py-14 text-center">
        <p className="font-script text-4xl leading-none text-gold">
          {recipes.moreLabel}
        </p>
        <ul className="mt-6 space-y-2.5">
          {recipes.more.map((name) => (
            <li
              key={name}
              className="font-display text-xl leading-snug text-cream/90 italic"
            >
              {name}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-cream/60">{recipes.costNote}</p>
      </div>
    </section>
  );
}

function Menus({ content }: { content: Content }) {
  const { menus, cta, checkoutUrl } = content;

  return (
    <section className="px-5 py-20 md:py-28">
      <SectionHeading label={menus.label} title={menus.title} />
      <p className="mx-auto mt-8 max-w-2xl text-center leading-relaxed text-cream/85 md:text-lg">
        {menus.body}
      </p>

      <ul className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
        {menus.items.map((menu) => (
          <li key={menu.name} className="bg-cream p-2 text-ink">
            <article className="flex h-full flex-col border border-gold px-5 py-9 text-center">
              <h3 className="font-script text-[2.6rem] leading-none text-forest">
                {menu.name}
              </h3>
              <ul className="mt-6 flex-1">
                {menu.dishes.map((dish, index) => (
                  <li key={dish}>
                    {index > 0 ? (
                      <span
                        aria-hidden="true"
                        className="mx-auto my-2.5 block size-1 rotate-45 bg-gold"
                      />
                    ) : null}
                    <span className="font-display text-[1.35rem] leading-snug font-medium">
                      {dish}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-7 text-[0.7rem] font-medium tracking-[0.28em] text-forest/70 uppercase">
                {menus.wineLabel}
              </p>
              <p className="mt-1 font-display text-xl font-semibold text-forest">
                {menu.wine}
              </p>
              <p className="mt-5 border-t border-gold/50 pt-5 text-sm leading-relaxed text-ink/80 italic">
                {menu.note}
              </p>
            </article>
          </li>
        ))}
      </ul>

      <div className="mt-14 text-center">
        <BuyButton href={checkoutUrl} className="w-full sm:w-auto">
          {cta.withPrice}
        </BuyButton>
      </div>
    </section>
  );
}

function Audience({ content }: { content: Content }) {
  const { audience } = content;

  return (
    <section className="bg-forest-deep px-5 py-20 md:py-28">
      <SectionHeading title={audience.title} />
      <ul className="mx-auto mt-12 grid max-w-5xl gap-10 md:grid-cols-3 md:gap-8">
        {audience.items.map((item) => (
          <li
            key={item.title}
            className="border-t border-gold/50 pt-6 text-center md:text-left"
          >
            <p className="font-display text-2xl leading-tight text-cream">
              {item.title}
            </p>
            <p className="mt-2 leading-relaxed text-cream/75">{item.text}</p>
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-14 max-w-2xl text-center font-display text-xl text-gold-soft italic md:text-2xl">
        {audience.honest}
      </p>
    </section>
  );
}

function Delivery({ content }: { content: Content }) {
  const { delivery } = content;

  return (
    <section className="px-5 py-20 md:py-28">
      <SectionHeading title={delivery.title} />
      <ol className="mx-auto mt-12 grid max-w-5xl gap-10 md:grid-cols-3 md:gap-8">
        {delivery.steps.map((step, index) => (
          <li key={step.title} className="text-center">
            <p
              aria-hidden="true"
              className="font-display text-6xl leading-none text-gold"
            >
              {index + 1}
            </p>
            <p className="mt-3 font-display text-2xl leading-tight text-cream">
              {step.title}
            </p>
            <p className="mx-auto mt-2 max-w-xs leading-relaxed text-cream/75">
              {step.text}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Offer({ content }: { content: Content }) {
  const { offer, cta, checkoutUrl, price } = content;

  return (
    <section id="comprar" className="bg-forest-deep px-5 py-20 md:py-28">
      <div className="mx-auto max-w-xl bg-cream p-2 text-ink">
        <div className="border border-gold px-6 py-10 text-center md:px-10 md:py-12">
          <p className="font-script text-4xl leading-none text-forest">
            {offer.label}
          </p>
          <h2 className="mt-3 font-display text-5xl leading-none font-medium text-forest">
            {offer.title}
          </h2>
          <Ornament className="mt-6" />
          <ul className="mt-7 space-y-2.5">
            {offer.includes.map((item) => (
              <li key={item} className="font-display text-xl font-medium">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 font-display text-7xl leading-none font-semibold text-forest">
            {price}
          </p>
          <p className="mt-3 text-sm text-ink/70">{offer.priceNote}</p>
          <BuyButton href={checkoutUrl} tone="forest" className="mt-8 w-full">
            {cta.plain}
          </BuyButton>
        </div>
      </div>
    </section>
  );
}

function Faq({ content }: { content: Content }) {
  const { faq } = content;

  return (
    <section className="px-5 py-20 md:py-28">
      <SectionHeading title={faq.title} />
      <div className="mx-auto mt-10 max-w-3xl divide-y divide-gold/25 border-y border-gold/25">
        {faq.items.map((item) => (
          <details key={item.q} className="group">
            <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 font-display text-xl leading-snug text-cream md:text-2xl">
              {item.q}
              <span
                aria-hidden="true"
                className="relative size-4 shrink-0 before:absolute before:inset-x-0 before:top-1/2 before:h-px before:bg-gold after:absolute after:inset-y-0 after:left-1/2 after:w-px after:bg-gold after:transition-transform group-open:after:rotate-90"
              />
            </summary>
            <p className="pr-8 pb-5 leading-relaxed text-cream/80">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Footer({ content }: { content: Content }) {
  const { footer, cta, checkoutUrl } = content;

  return (
    <footer className="bg-forest-deep px-5 pt-16 pb-10 text-center">
      <BuyButton href={checkoutUrl} className="w-full sm:w-auto">
        {cta.withPrice}
      </BuyButton>
      <Ornament className="mt-14" />
      <ul className="mx-auto mt-8 max-w-2xl space-y-2 text-sm leading-relaxed text-cream/65">
        {footer.notices.map((notice) => (
          <li key={notice}>{notice}</li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-cream/65">
        {footer.supportLabel}:{' '}
        <a
          href={`mailto:${site.supportEmail}`}
          className="text-gold-soft underline underline-offset-4 hover:text-gold"
        >
          {site.supportEmail}
        </a>
      </p>
      <p className="mt-3 text-sm text-cream/50">
        © {new Date().getFullYear()} {site.brand}
      </p>
    </footer>
  );
}

/**
 * A página inteira, em Server Components: no build ela vira HTML pronto, sem
 * JavaScript de interface (o FAQ abre com `<details>` nativo).
 */
export function LandingPage({ content }: { content: Content }) {
  return (
    <>
      <main>
        <Hero content={content} />
        <Problem content={content} />
        <Inside content={content} />
        <Recipes content={content} />
        <Menus content={content} />
        <Audience content={content} />
        <Delivery content={content} />
        <Offer content={content} />
        <Faq content={content} />
      </main>
      <Footer content={content} />
    </>
  );
}
