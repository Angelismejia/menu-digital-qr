import { useEffect, useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { Sheet } from '../ui/Sheet';
import { SmartImage } from '../ui/SmartImage';
import { QuantityStepper } from '../ui/QuantityStepper';
import { formatPrice } from '../../lib/format';
import { LIMITS } from '../../lib/sanitize';
import type { Product } from '../../types';

const MAX_NOTES = LIMITS.itemNotes;

interface ProductSheetProps {
  product: Product | null;
  open: boolean;
  onClose: () => void;
  onAdd: (product: Product, quantity: number, notes: string) => void;
  showAdd: boolean;
}

/** Detalle del producto: hoja inferior en móvil, modal en escritorio. */
export function ProductSheet({ product, open, onClose, onAdd, showAdd }: ProductSheetProps) {
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (open) {
      setQuantity(1);
      setNotes('');
    }
  }, [open, product?.id]);

  if (!product) return null;

  const total = product.price * quantity;

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={product.name}
      bareHeader
      desktopMaxWidth="md:max-w-[54rem]"
      footer={
        showAdd && product.available ? (
          <div className="flex items-center gap-3">
            <QuantityStepper value={quantity} onChange={setQuantity} label={product.name} max={20} />
            <button
              type="button"
              onClick={() => {
                onAdd(product, quantity, notes);
                onClose();
              }}
              className="press flex h-13 min-h-13 flex-1 items-center justify-center gap-2.5 rounded-2xl bg-orange px-5 font-heading text-[0.95rem] font-semibold uppercase tracking-[0.08em] text-cream transition-[filter] hover:brightness-110"
            >
              <ShoppingBag size={18} strokeWidth={2.4} aria-hidden />
              Agregar
              <span className="font-display text-lg tabular-nums">{formatPrice(total)}</span>
            </button>
          </div>
        ) : (
          <p className="py-1 text-center font-heading text-sm font-semibold uppercase tracking-[0.1em] text-charcoal/55">
            {product.available ? 'Consulta en el local' : 'Producto agotado por hoy'}
          </p>
        )
      }
    >
      <div className="md:grid md:grid-cols-2">
        <div className="relative md:h-full">
          <div className="aspect-[16/11] w-full md:h-full md:aspect-auto md:min-h-[26rem]">
            <SmartImage
              src={product.image2x ?? product.image}
              alt={product.name}
              sizes="(min-width: 768px) 27rem, 100vw"
              priority
              className="md:h-full"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="press absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-cream/92 text-charcoal shadow-sm backdrop-blur-sm transition-colors hover:bg-charcoal hover:text-cream"
          >
            <X size={18} strokeWidth={2.6} aria-hidden />
          </button>
          {product.popular && (
            <span className="absolute left-4 top-4 rotate-[-4deg] rounded-full border-[1.5px] border-charcoal bg-mustard px-3 py-1 font-heading text-[0.7rem] font-bold uppercase tracking-[0.1em] text-charcoal">
              Más pedido
            </span>
          )}
        </div>

        <div className="px-5 pt-5 pb-6 md:px-8 md:py-9">
          {product.tag && (
            <span className="label-cap text-orange">{product.tag}</span>
          )}
          <h2 className="mt-1.5 font-heading text-[2rem] font-bold uppercase leading-[0.95] md:text-[2.4rem]">
            {product.name}
          </h2>
          <p className="mt-3.5 text-[0.98rem] leading-relaxed text-charcoal/72">{product.description}</p>

          <p className="mt-5 font-display text-3xl tabular-nums">{formatPrice(product.price)}</p>

          {showAdd && product.available && (
            <div className="mt-7">
              <label
                htmlFor="mw-notes"
                className="label-cap block text-charcoal/55"
              >
                Instrucciones especiales
              </label>
              <textarea
                id="mw-notes"
                value={notes}
                maxLength={MAX_NOTES}
                onChange={(event) => setNotes(event.target.value)}
                rows={3}
                placeholder="Ej.: sin cebolla, salsa aparte, bien cocida…"
                className="mt-2 w-full resize-none rounded-2xl border-[1.5px] border-charcoal/15 bg-cream px-4 py-3 text-[0.95rem] leading-relaxed text-charcoal placeholder:text-charcoal/35 focus:border-charcoal/45 focus:outline-none"
              />
              <p className="mt-1 text-right text-[0.72rem] text-charcoal/45">
                {notes.length}/{MAX_NOTES}
              </p>
            </div>
          )}
        </div>
      </div>
    </Sheet>
  );
}
