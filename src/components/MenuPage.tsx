import { useCallback, useEffect, useMemo, useState } from 'react';
import { Header } from './layout/Header';
import { Footer } from './layout/Footer';
import { ContactSheet } from './layout/ContactSheet';
import { AgencyBand } from './layout/AgencyBand';
import { Hero } from './home/Hero';
import { FeaturedRail } from './home/FeaturedRail';
import { PromoBand } from './home/PromoBand';
import { VenueSection } from './home/VenueSection';
import { CategoryNav } from './menu/CategoryNav';
import { MenuSection } from './menu/MenuSection';
import { SearchResults } from './menu/SearchResults';
import { ProductSheet } from './menu/ProductSheet';
import { CartDrawer } from './cart/CartDrawer';
import { MobileCartBar } from './cart/MobileCartBar';
import { Toast } from './ui/Toast';
import { categories, products } from '../data/menu';
import { features } from '../config/features';
import { restaurant } from '../config/restaurant.config';
import { useCart } from '../hooks/useCart';
import { normalize } from '../lib/format';
import type { Product } from '../types';

const featured = products.filter((product) => product.featured && product.available);

export function MenuPage({ onGoToQr }: { onGoToQr: () => void }) {
  const { items, totals, pulse, lastAdded, addItem } = useCart();

  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(categories[0]?.id ?? '');
  const [selected, setSelected] = useState<Product | null>(null);
  const [productOpen, setProductOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const searching = features.search && query.trim().length > 0;

  const results = useMemo(() => {
    if (!searching) return [];
    const needle = normalize(query);
    return products.filter((product) => {
      const category = categories.find((item) => item.id === product.categoryId);
      return (
        normalize(product.name).includes(needle) ||
        normalize(product.description).includes(needle) ||
        normalize(category?.name ?? '').includes(needle)
      );
    });
  }, [query, searching]);

  const grouped = useMemo(
    () =>
      categories.map((category) => ({
        category,
        list: products.filter((product) => product.categoryId === category.id),
      })),
    [],
  );

  /* Resalta la categoría visible mientras se desplaza la página. */
  useEffect(() => {
    if (searching) return;
    const nodes = categories
      .map((category) => document.getElementById(category.id))
      .filter((node): node is HTMLElement => node !== null);
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveCategory(visible[0].target.id);
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [searching]);

  const openProduct = useCallback((product: Product) => {
    setSelected(product);
    setProductOpen(true);
  }, []);

  const quickAdd = useCallback(
    (product: Product) => {
      addItem(product, 1, '');
    },
    [addItem],
  );

  const goToCategory = useCallback((id: string) => {
    setActiveCategory(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <>
      <a
        href="#menu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-charcoal focus:px-4 focus:py-2 focus:text-cream"
      >
        Saltar al menú
      </a>

      <Header
        cartCount={totals.itemCount}
        pulse={pulse}
        onOpenCart={() => setCartOpen(true)}
        onOpenContact={() => setContactOpen(true)}
        onGoToQr={onGoToQr}
      />

      <main id="contenido">
        <Hero onContact={() => setContactOpen(true)} />

        {features.featured && (
          <FeaturedRail
            products={featured}
            onOpen={openProduct}
            onQuickAdd={quickAdd}
            showAdd={features.cart}
          />
        )}

        {features.promoSection && <PromoBand targetId={categories[2]?.id ?? categories[0]?.id} />}

        <div id="menu" className="scroll-mt-24 pt-14 md:pt-20">
          <div className="mx-auto max-w-[86rem] px-gutter">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
              <div>
                <span className="label-cap text-orange">La carta completa</span>
                <h2 className="headline-lg mt-2">Nuestro menú</h2>
              </div>
              <p className="max-w-sm text-[0.92rem] text-charcoal/60">
                {products.length} platos preparados al momento. Los precios incluyen ITBIS.
              </p>
            </div>
          </div>

          {features.categories && (
            <CategoryNav
              categories={categories}
              activeId={activeCategory}
              onSelect={goToCategory}
              query={query}
              onQueryChange={setQuery}
              showSearch={features.search}
            />
          )}

          <div className="mx-auto max-w-[86rem] px-gutter">
            {searching ? (
              <SearchResults
                query={query.trim()}
                results={results}
                onOpen={openProduct}
                onQuickAdd={quickAdd}
                onClear={() => setQuery('')}
                showAdd={features.cart}
              />
            ) : (
              grouped.map(({ category, list }) => (
                <MenuSection
                  key={category.id}
                  category={category}
                  products={list}
                  onOpen={openProduct}
                  onQuickAdd={quickAdd}
                  showAdd={features.cart}
                />
              ))
            )}
          </div>
        </div>

        {features.venueSection && <VenueSection />}
        <AgencyBand />
      </main>

      <Footer onGoToQr={onGoToQr} />

      <ProductSheet
        product={selected}
        open={productOpen}
        onClose={() => setProductOpen(false)}
        onAdd={(product, quantity, notes) => addItem(product, quantity, notes)}
        showAdd={features.cart}
      />

      {features.cart && (
        <>
          <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
          <Toast trigger={pulse} message={lastAdded} raised={items.length > 0} />
          <MobileCartBar
            itemCount={totals.itemCount}
            total={totals.total}
            pulse={pulse}
            onOpen={() => setCartOpen(true)}
            hidden={cartOpen || productOpen || items.length === 0}
          />
        </>
      )}

      <ContactSheet open={contactOpen} onClose={() => setContactOpen(false)} />

      {restaurant.demoMode && restaurant.demoNotice && (
        <span className="sr-only">{restaurant.demoNotice}</span>
      )}
    </>
  );
}
