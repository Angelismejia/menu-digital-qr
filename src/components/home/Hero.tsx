import { ArrowDown, MessageCircle } from 'lucide-react';
import { SmartImage } from '../ui/SmartImage';
import { Sticker } from '../ui/Sticker';
import { CircleBadge, StarBurst, Underline } from '../ui/Doodles';
import { restaurant } from '../../config/restaurant.config';
import { formatPrice } from '../../lib/format';
import { products } from '../../data/menu';
import { cn } from '../../lib/cn';

interface HeroProps {
  onContact: () => void;
}

const cheapest = products.reduce((min, product) => Math.min(min, product.price), Infinity);

const ctaClass =
  'press inline-flex h-14 items-center justify-center gap-2 rounded-2xl px-5 font-heading ' +
  'text-[1rem] font-semibold uppercase tracking-[0.08em] md:px-6 lg:px-8';

export function Hero({ onContact }: HeroProps) {
  const { hero, name } = restaurant.brand;
  const [before, accent] = hero.headline.includes(hero.headlineAccent)
    ? [hero.headline.replace(hero.headlineAccent, '').trim(), hero.headlineAccent]
    : [hero.headline, ''];

  return (
    <section id="inicio" className="relative overflow-hidden pt-7 pb-10 md:pt-12 md:pb-16 lg:pt-14 lg:pb-20">
      {/* Fondos decorativos */}
      <div
        aria-hidden
        className="dot-grid pointer-events-none absolute -right-24 -top-16 h-[26rem] w-[26rem] rounded-full opacity-55"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-mustard/25 blur-[2px]"
      />

      <div className="relative mx-auto grid max-w-[86rem] items-center gap-7 px-gutter md:grid-cols-[1.12fr_0.88fr] md:gap-x-10 md:gap-y-6 lg:grid-cols-[1.04fr_0.96fr] lg:gap-x-14 lg:gap-y-8">
        {/* ---------- Titular ---------- */}
        <div className="relative z-10 order-1 md:order-none md:col-start-1 md:row-start-1 md:self-end">
          <div className="flex items-center gap-3">
            <Sticker rotate={-6} tone="mustard" float>
              <StarBurst className="h-3.5 w-3.5 text-orange" />
              {hero.sticker}
            </Sticker>
            <span className="hidden font-heading text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-charcoal/50 sm:inline">
              {restaurant.brand.tagline}
            </span>
          </div>

          <h1 className="headline-xl mt-5 text-balance-tight">
            {before}{' '}
            <span className="relative inline-block whitespace-nowrap text-orange">
              {accent}
              <Underline className="absolute -bottom-2 left-0 h-4 w-full text-mustard md:-bottom-3 md:h-6" />
            </span>
          </h1>
        </div>

        {/* ---------- Texto de apoyo y acciones ---------- */}
        <div className="relative z-10 order-3 md:order-none md:col-start-1 md:row-start-2 md:self-start">
          <p className="max-w-md text-[1rem] leading-relaxed text-charcoal/72 md:text-[1.08rem]">
            {hero.subheadline}
          </p>

          {/* Los dos botones se escriben a mano, con el mismo alto y el mismo
              relleno adaptable, para que quepan lado a lado en la columna
              estrecha de `md` sin partirse en dos filas. No se usa <Button>
              porque su relleno fijo no se puede sobrescribir por className. */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#menu"
              className={cn(ctaClass, 'min-w-[9.5rem] bg-orange text-cream transition-[filter] hover:brightness-110 lg:min-w-[11rem]')}
            >
              {hero.primaryCta}
              <ArrowDown size={17} strokeWidth={2.6} aria-hidden />
            </a>
            <button
              type="button"
              onClick={onContact}
              className={cn(ctaClass, 'border-[1.5px] border-charcoal/70 text-charcoal transition-colors hover:bg-charcoal hover:text-cream')}
            >
              <MessageCircle size={17} strokeWidth={2.4} aria-hidden />
              {hero.secondaryCta}
            </button>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t-[1.5px] border-charcoal/12 pt-5">
            <div>
              <dt className="label-cap text-charcoal/45">Platos</dt>
              <dd className="font-display text-2xl">{products.length}</dd>
            </div>
            <div>
              <dt className="label-cap text-charcoal/45">Desde</dt>
              <dd className="font-display text-2xl">{formatPrice(cheapest)}</dd>
            </div>
            <div>
              <dt className="label-cap text-charcoal/45">Delivery</dt>
              <dd className="font-display text-2xl">30 min</dd>
            </div>
          </dl>
        </div>

        {/* ---------- Composición de la foto ---------- */}
        <div className="relative order-2 mx-auto mb-3 w-full max-w-[34rem] md:order-none md:mb-0 md:col-start-2 md:row-span-2 md:row-start-1 md:max-w-none md:self-center">
          <div
            aria-hidden
            className="absolute -right-6 -top-8 hidden h-40 w-40 rounded-full bg-orange/12 md:block"
          />
          <div className="blob-a relative overflow-hidden border-[1.5px] border-charcoal/85 bg-charcoal/5 shadow-[10px_12px_0_0_var(--mw-charcoal)]">
            <div className="aspect-[5/4] w-full md:aspect-auto md:h-[24rem] lg:h-[29rem] xl:h-[33rem]">
              <SmartImage
                src={hero.image}
                src2x={hero.image2x}
                baseWidth={700}
                sizes="(min-width: 768px) 42vw, 92vw"
                alt={hero.imageAlt}
                priority
                width={700}
                height={840}
                className="lift-img scale-[1.02]"
              />
            </div>
          </div>

          <div className="absolute -bottom-6 -left-3 grid h-24 w-24 place-items-center rounded-full bg-charcoal text-cream md:h-28 md:w-28 lg:-left-10">
            <CircleBadge text={`${name} · Abierto hoy`} className="absolute inset-0 h-full w-full p-0 text-mustard" />
            <StarBurst className="h-7 w-7 text-mustard" />
          </div>

          <Sticker
            rotate={9}
            tone="orange"
            className="absolute -right-1 top-6 shadow-[3px_3px_0_0_var(--mw-charcoal)] md:top-10"
          >
            Hecho al momento
          </Sticker>
        </div>
      </div>
    </section>
  );
}
