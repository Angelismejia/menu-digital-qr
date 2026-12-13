import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import { SmartImage } from '../ui/SmartImage';
import { StarBurst } from '../ui/Doodles';
import { formatPrice } from '../../lib/format';
import { useReveal } from '../../hooks/useReveal';
import { cn } from '../../lib/cn';
import type { Product } from '../../types';

interface FeaturedRailProps {
  products: Product[];
  onOpen: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  showAdd: boolean;
}

/** Carrusel de destacados sobre fondo oscuro: rompe el ritmo de la página. */
export function FeaturedRail({ products, onOpen, onQuickAdd, showAdd }: FeaturedRailProps) {
  const { ref, visible } = useReveal<HTMLElement>();
  const scrollerRef = useRef<HTMLDivElement>(null);
  /* `start`/`end` indican si queda recorrido hacia cada lado. Sirven para
     ocultar la flecha que no llevaría a ninguna parte y para que el lector
     de pantalla no anuncie un control inservible. */
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);

  const syncEdges = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(el.scrollLeft <= 1);
    setAtEnd(el.scrollLeft >= max - 1);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    syncEdges();
    const observer = new ResizeObserver(syncEdges);
    observer.observe(el);
    return () => observer.disconnect();
  }, [syncEdges]);

  /* Avanza el ancho de una tarjeta más su separación, para que el carril
     quede siempre encuadrado en un borde de tarjeta. */
  const nudge = useCallback((direction: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector('article');
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = card ? card.getBoundingClientRect().width + gap : el.clientWidth * 0.8;
    el.scrollBy({ left: step * direction, behavior: 'smooth' });
  }, []);

  if (products.length === 0) return null;

  const arrowClass =
    'press absolute top-[8.5rem] z-20 hidden h-11 w-11 place-items-center rounded-full ' +
    'border-[1.5px] border-cream/25 bg-charcoal/85 text-cream backdrop-blur-sm ' +
    'transition-colors hover:border-mustard hover:bg-mustard hover:text-charcoal ' +
    '[@media(hover:hover)]:grid';

  return (
    <section
      ref={ref}
      aria-labelledby="destacados-title"
      className={cn('relative overflow-hidden bg-charcoal py-12 text-cream md:py-16', visible ? 'reveal-in' : 'reveal')}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-orange/15 blur-2xl"
      />

      <div className="relative mx-auto max-w-[86rem] px-gutter">
        <div className="flex items-end justify-between gap-6">
          <div>
            <span className="label-cap flex items-center gap-2 text-mustard">
              <StarBurst className="h-3.5 w-3.5" />
              Los que nunca fallan
            </span>
            <h2 id="destacados-title" className="headline-lg mt-2 text-cream">
              Favoritos de la casa
            </h2>
          </div>
          <a
            href="#menu"
            className="hidden shrink-0 items-center gap-2 font-heading text-sm font-semibold uppercase tracking-[0.12em] text-cream/70 transition-colors hover:text-mustard sm:inline-flex"
          >
            Ver todo el menú
            <ArrowRight size={16} strokeWidth={2.4} aria-hidden />
          </a>
        </div>
      </div>

      {/* El carril comparte contenedor con el encabezado para que la primera
          tarjeta arranque en la misma línea vertical que el título. */}
      <div className="relative mx-auto max-w-[86rem]">
        <button
          type="button"
          onClick={() => nudge(-1)}
          aria-label="Ver destacados anteriores"
          hidden={atStart}
          className={cn(arrowClass, 'left-4')}
        >
          <ArrowLeft size={18} strokeWidth={2.6} aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => nudge(1)}
          aria-label="Ver más destacados"
          hidden={atEnd}
          className={cn(arrowClass, 'right-4')}
        >
          <ArrowRight size={18} strokeWidth={2.6} aria-hidden />
        </button>

        <div
          ref={scrollerRef}
          onScroll={syncEdges}
          className="no-scrollbar scroll-px-gutter relative mt-8 flex snap-x snap-proximity gap-4 overflow-x-auto px-gutter pb-2 md:gap-6"
        >
          {products.map((product) => (
          <article
            key={product.id}
            className="group relative w-[17rem] shrink-0 snap-start md:w-[20rem]"
          >
            <div className="relative overflow-hidden rounded-[1.5rem] border-[1.5px] border-cream/20">
              <div className="aspect-[4/3] w-full">
                <SmartImage
                  src={product.image}
                  src2x={product.image2x}
                  alt={product.name}
                  sizes="(min-width: 768px) 20rem, 17rem"
                  className="lift-img"
                />
              </div>
              {showAdd && product.available && (
                <button
                  type="button"
                  onClick={() => onQuickAdd(product)}
                  aria-label={`Agregar ${product.name} al pedido`}
                  className="press absolute bottom-3 right-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-mustard text-charcoal transition-colors hover:bg-orange hover:text-cream"
                >
                  <Plus size={20} strokeWidth={3} aria-hidden />
                </button>
              )}
            </div>

            <div className="mt-3.5 flex items-start justify-between gap-3">
              <h3 className="font-heading text-[1.15rem] font-bold uppercase leading-tight">
                <button
                  type="button"
                  onClick={() => onOpen(product)}
                  className="text-left after:absolute after:inset-0 after:content-[''] hover:text-mustard"
                >
                  {product.name}
                </button>
              </h3>
              <span className="shrink-0 font-display text-xl text-mustard tabular-nums">
                {formatPrice(product.price)}
              </span>
            </div>
            <p className="mt-1 line-clamp-2 text-[0.85rem] leading-snug text-cream/60">
              {product.description}
            </p>
          </article>
          ))}
          <div aria-hidden className="w-2 shrink-0" />
        </div>
      </div>
    </section>
  );
}
