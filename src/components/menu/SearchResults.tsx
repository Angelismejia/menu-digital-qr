import { SearchX } from 'lucide-react';
import { ProductCard } from './ProductCard';
import type { Product } from '../../types';

interface SearchResultsProps {
  query: string;
  results: Product[];
  onOpen: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onClear: () => void;
  showAdd: boolean;
}

export function SearchResults({
  query,
  results,
  onOpen,
  onQuickAdd,
  onClear,
  showAdd,
}: SearchResultsProps) {
  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center px-6 py-20 text-center">
        <div className="grid h-20 w-20 place-items-center rounded-full border-[1.5px] border-charcoal/15 bg-cream">
          <SearchX size={30} strokeWidth={1.9} aria-hidden className="text-charcoal/40" />
        </div>
        <h2 className="mt-6 font-heading text-[1.5rem] font-bold uppercase">
          Nada con “{query}”
        </h2>
        <p className="mt-2 max-w-sm text-[0.95rem] text-charcoal/60">
          Prueba con otra palabra: hamburguesa, yaroa, pizza, jugo…
        </p>
        <button
          type="button"
          onClick={onClear}
          className="press mt-6 rounded-2xl bg-charcoal px-6 py-3 font-heading text-[0.85rem] font-semibold uppercase tracking-[0.1em] text-cream hover:bg-orange"
        >
          Ver todo el menú
        </button>
      </div>
    );
  }

  return (
    <section aria-label={`Resultados para ${query}`} className="pt-10">
      <h2 className="font-heading text-[1.1rem] font-bold uppercase tracking-[0.04em] text-charcoal/60">
        {results.length} {results.length === 1 ? 'resultado' : 'resultados'} para “{query}”
      </h2>
      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-3 lg:gap-x-7">
        {results.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            onOpen={onOpen}
            onQuickAdd={onQuickAdd}
            showAdd={showAdd}
          />
        ))}
      </div>
    </section>
  );
}
