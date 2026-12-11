import { memo } from 'react';
import { Plus } from 'lucide-react';
import { SmartImage } from '../ui/SmartImage';
import { formatPrice } from '../../lib/format';
import { cn } from '../../lib/cn';
import type { Product } from '../../types';

interface ProductCardProps {
  product: Product;
  /** 'row' se adapta: fila en móvil, tarjeta vertical en pantallas grandes.
   *  'wide' es la pieza editorial que ocupa dos columnas. */
  variant?: 'row' | 'wide';
  onOpen: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  showAdd: boolean;
  index?: number;
}

export const ProductCard = memo(function ProductCard({
  product,
  variant = 'row',
  onOpen,
  onQuickAdd,
  showAdd,
  index = 0,
}: ProductCardProps) {
  const wide = variant === 'wide';
  const unavailable = !product.available;

  return (
    <article
      className={cn(
        'lift group relative flex gap-4',
        wide
          ? 'col-span-2 flex-col sm:flex-row sm:items-center sm:gap-6'
          : 'col-span-2 flex-row sm:col-span-1 sm:flex-col sm:gap-0',
        unavailable && 'opacity-60',
      )}
      style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}
    >
      {/* Foto */}
      <div
        className={cn(
          'relative shrink-0 overflow-hidden rounded-[1.4rem] border-[1.5px] border-charcoal/85 bg-charcoal/5',
          wide
            ? 'w-full sm:w-[53%]'
            : 'w-[7.25rem] sm:w-full',
        )}
      >
        <div className={cn('w-full', wide ? 'aspect-[16/11]' : 'aspect-square sm:aspect-[4/3]')}>
          <SmartImage
            src={product.image}
            src2x={product.image2x}
            alt={product.name}
            sizes={
              wide
                ? '(min-width: 1024px) 34rem, (min-width: 640px) 46vw, 92vw'
                : '(min-width: 1024px) 22rem, (min-width: 640px) 44vw, 30vw'
            }
            className="lift-img"
          />
        </div>

        {product.popular && !unavailable && (
          <span className="absolute left-2.5 top-2.5 rotate-[-4deg] rounded-full border-[1.5px] border-charcoal bg-mustard px-2.5 py-1 font-heading text-[0.62rem] font-bold uppercase tracking-[0.08em] text-charcoal sm:left-3 sm:top-3 sm:text-[0.68rem]">
            Más pedido
          </span>
        )}

        {unavailable && (
          <div className="absolute inset-0 grid place-items-center bg-charcoal/55">
            <span className="rotate-[-6deg] rounded-full border-[1.5px] border-cream bg-charcoal px-3 py-1.5 font-heading text-[0.7rem] font-bold uppercase tracking-[0.12em] text-cream">
              Agotado hoy
            </span>
          </div>
        )}
      </div>

      {/* Contenido */}
      <div className={cn('flex min-w-0 flex-1 flex-col', wide ? 'sm:py-2' : 'sm:mt-3.5')}>
        <div className="flex items-start gap-2">
          <h3
            className={cn(
              'min-w-0 font-heading font-bold uppercase leading-[1.05] tracking-[0.01em]',
              wide ? 'text-[1.4rem] sm:text-[2rem]' : 'text-[1.08rem] sm:text-[1.2rem]',
            )}
          >
            <button
              type="button"
              onClick={() => onOpen(product)}
              className="text-left after:absolute after:inset-0 after:content-[''] hover:text-orange focus-visible:text-orange"
            >
              {product.name}
            </button>
          </h3>
          {product.tag && !product.popular && (
            <span className="mt-0.5 shrink-0 rounded-full bg-olive/12 px-2 py-0.5 font-heading text-[0.62rem] font-bold uppercase tracking-[0.08em] text-olive">
              {product.tag}
            </span>
          )}
        </div>

        <p
          className={cn(
            'mt-1.5 text-charcoal/62',
            wide ? 'text-[0.95rem] leading-relaxed sm:max-w-md' : 'line-clamp-2 text-[0.82rem] leading-snug sm:text-[0.88rem]',
          )}
        >
          {product.description}
        </p>

        <div className={cn('mt-auto flex items-center gap-3 pt-3', wide && 'sm:pt-5')}>
          <span className={cn('font-display tabular-nums', wide ? 'text-2xl sm:text-3xl' : 'text-xl')}>
            {formatPrice(product.price)}
          </span>

          {showAdd && !unavailable && (
            <button
              type="button"
              onClick={() => onQuickAdd(product)}
              aria-label={`Agregar ${product.name} al pedido`}
              className={cn(
                'press relative z-10 ml-auto inline-flex items-center gap-1.5 rounded-2xl bg-charcoal text-cream transition-colors hover:bg-orange',
                wide ? 'h-12 px-5' : 'h-10 px-3.5 sm:px-4',
              )}
            >
              <Plus size={wide ? 18 : 16} strokeWidth={3} aria-hidden />
              <span className="font-heading text-[0.78rem] font-semibold uppercase tracking-[0.1em]">
                Agregar
              </span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
});
