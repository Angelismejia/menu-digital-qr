import { memo } from 'react';
import { ProductCard } from './ProductCard';
import { useReveal } from '../../hooks/useReveal';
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
  if (products.length === 0) return null;

  // La primera pieza de cada categoría se muestra en formato editorial.
  const heroIndex = products.length >= 3 ? 0 : -1;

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

      <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-3 lg:gap-x-7">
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
