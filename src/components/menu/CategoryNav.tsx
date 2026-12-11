import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '../../lib/cn';
import type { Category } from '../../types';

interface CategoryNavProps {
  categories: Category[];
  activeId: string;
  onSelect: (id: string) => void;
  query: string;
  onQueryChange: (value: string) => void;
  showSearch: boolean;
}

/**
 * Barra pegajosa con las categorías y el buscador.
 * En móvil el buscador se abre sobre la fila para no robar espacio.
 */
export function CategoryNav({
  categories,
  activeId,
  onSelect,
  query,
  onQueryChange,
  showSearch,
}: CategoryNavProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [mobileSearch, setMobileSearch] = useState(false);

  // Mantiene visible la categoría activa dentro del carrusel.
  useEffect(() => {
    const button = activeRef.current;
    const scroller = scrollerRef.current;
    if (!button || !scroller) return;
    const left = button.offsetLeft - scroller.clientWidth / 2 + button.clientWidth / 2;
    scroller.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
  }, [activeId]);

  const openMobileSearch = () => {
    setMobileSearch(true);
    window.requestAnimationFrame(() => inputRef.current?.focus());
  };

  const closeMobileSearch = () => {
    setMobileSearch(false);
    onQueryChange('');
  };

  return (
    <div className="sticky top-(--mw-header) z-30 border-y border-charcoal/10 bg-cream/94 backdrop-blur-md">
      <div className="mx-auto flex max-w-[86rem] items-center gap-2 px-gutter py-2.5 sm:gap-3">
        <div
          ref={scrollerRef}
          className={cn(
            'no-scrollbar -mx-1 flex min-w-0 flex-1 gap-2 overflow-x-auto scroll-smooth px-1 py-1',
            mobileSearch && 'hidden sm:flex',
          )}
          role="tablist"
          aria-label="Categorías del menú"
        >
          {categories.map((category) => {
            const active = category.id === activeId && !query;
            return (
              <button
                key={category.id}
                ref={active ? activeRef : undefined}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelect(category.id)}
                className={cn(
                  'press shrink-0 rounded-full border-[1.5px] px-4 py-2 font-heading text-[0.82rem] font-semibold uppercase tracking-[0.1em] transition-colors',
                  active
                    ? 'border-charcoal bg-charcoal text-cream'
                    : 'border-charcoal/15 bg-transparent text-charcoal/75 hover:border-charcoal/45 hover:text-charcoal',
                )}
              >
                {category.name}
              </button>
            );
          })}
        </div>

        {showSearch && (
          <>
            <div className={cn('relative', mobileSearch ? 'min-w-0 flex-1' : 'hidden sm:block sm:shrink-0')}>
              <label htmlFor="mw-search" className="sr-only">
                Buscar en el menú
              </label>
              <Search
                size={16}
                strokeWidth={2.4}
                aria-hidden
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal/45"
              />
              <input
                ref={inputRef}
                id="mw-search"
                type="search"
                value={query}
                onChange={(event) => onQueryChange(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Escape') closeMobileSearch();
                }}
                placeholder="Buscar en el menú…"
                autoComplete="off"
                className={cn(
                  'h-10 w-full rounded-full border-[1.5px] border-charcoal/15 bg-cream pl-9 pr-9 text-[0.9rem] text-charcoal',
                  'transition-[width,border-color] placeholder:text-charcoal/40 focus:border-charcoal/45 focus:outline-none',
                  'sm:w-[12rem] sm:focus:w-[17rem]',
                  '[&::-webkit-search-cancel-button]:appearance-none',
                )}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => onQueryChange('')}
                  aria-label="Borrar búsqueda"
                  className="absolute right-2.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-charcoal/10 text-charcoal transition-colors hover:bg-charcoal/20"
                >
                  <X size={13} strokeWidth={3} aria-hidden />
                </button>
              )}
            </div>

            {mobileSearch ? (
              <button
                type="button"
                onClick={closeMobileSearch}
                className="press shrink-0 font-heading text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-charcoal/60 sm:hidden"
              >
                Cancelar
              </button>
            ) : (
              <button
                type="button"
                onClick={openMobileSearch}
                aria-label="Buscar en el menú"
                className="press grid h-10 w-10 shrink-0 place-items-center rounded-full border-[1.5px] border-charcoal/15 text-charcoal sm:hidden"
              >
                <Search size={17} strokeWidth={2.4} aria-hidden />
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
