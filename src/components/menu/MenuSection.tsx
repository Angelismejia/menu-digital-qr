import { memo, useRef } from 'react';
import { ProductCard } from './ProductCard';
import { useReveal } from '../../hooks/useReveal';
import { useGridColumns } from '../../hooks/useGridColumns';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { cn } from '../../lib/cn';
import type { Category, Product } from '../../types';

interface MenuSectionProps {
  category: Category;
  products: Product[];
  onOpen: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  showAdd: boolean;
}

/** Una categoría del menú: título editorial + rejilla con ritmo visual. */
export const MenuSection = memo(function MenuSection({
  category,
  products,
  onOpen,
  onQuickAdd,
  showAdd,
}: MenuSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();
  const gridRef = useRef<HTMLDivElement>(null);
  const columns = useGridColumns(gridRef);
  /* Por debajo de `sm` cada tarjeta ocupa la fila entera, así que no puede
     quedar ninguna suelta y no hay nada que corregir. */
  const tiled = useMediaQuery('(min-width: 40rem)');

  /* La pieza editorial ocupa dos celdas. Eso desplaza el resto y puede dejar
     una única tarjeta sola en la última fila (con 4 platos y 4 columnas
     pasaba justo eso). Se comprueba si ocurriría y, si quitarla lo evita, se
     renuncia al formato editorial en esa categoría. `columns === 0` significa
     que aún no se ha medido: entonces se mantiene el comportamiento normal. */
  const strands = (cells: number) =>
    columns > 1 && cells > columns && cells % columns === 1;
  const editorial =
    products.length >= 3 &&
    !(tiled && strands(products.length + 1) && !strands(products.length));

  const heroIndex = editorial ? 0 : -1;

  if (products.length === 0) return null;

  return (
    <section
      ref={ref}
      id={category.id}
      aria-labelledby={`${category.id}-title`}
      className={cn('scroll-mt-40 pt-12 md:pt-16', visible ? 'reveal-in' : 'reveal')}
    >
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b-[1.5px] border-charcoal/12 pb-4">
        <h2 id={`${category.id}-title`} className="headline-lg">
          {category.name}
        </h2>
        {category.description && (
          <p className="max-w-sm text-[0.9rem] text-charcoal/60">{category.description}</p>
        )}
      </div>

      <div
        ref={gridRef}
        className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 sm:menu-grid sm:gap-x-5 sm:gap-y-10 lg:gap-x-7"
      >
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            variant={index === heroIndex ? 'wide' : 'row'}
            onOpen={onOpen}
            onQuickAdd={onQuickAdd}
            showAdd={showAdd}
          />
        ))}
      </div>
    </section>
  );
});
