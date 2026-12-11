import { ArrowRight } from 'lucide-react';
import { Squiggle } from '../ui/Doodles';
import { restaurant } from '../../config/restaurant.config';

/** Banda promocional configurable (plan Premium). */
export function PromoBand({ targetId = 'yaroas' }: { targetId?: string }) {
  const { promo } = restaurant;

  return (
    <aside className="mx-auto max-w-[86rem] px-gutter pt-14 md:pt-20">
      <div className="relative overflow-hidden rounded-[2rem] border-[1.5px] border-charcoal bg-olive px-6 py-9 text-cream md:px-12 md:py-12">
        <Squiggle className="absolute -right-6 top-6 h-6 w-64 text-mustard/35" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <span className="label-cap text-mustard">{promo.eyebrow}</span>
            <h2 className="headline-lg mt-2.5 text-cream">{promo.title}</h2>
            <p className="mt-3.5 text-[0.98rem] leading-relaxed text-cream/80">{promo.text}</p>
          </div>
          <a
            href={`#${targetId}`}
            className="press inline-flex h-13 shrink-0 items-center justify-center gap-2 rounded-2xl bg-mustard px-7 font-heading text-[0.9rem] font-semibold uppercase tracking-[0.1em] text-charcoal transition-[filter] hover:brightness-105"
          >
            {promo.cta}
            <ArrowRight size={17} strokeWidth={2.6} aria-hidden />
          </a>
        </div>
      </div>
    </aside>
  );
}
