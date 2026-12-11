import { memo } from 'react';
import { Trash2 } from 'lucide-react';
import { SmartImage } from '../ui/SmartImage';
import { QuantityStepper } from '../ui/QuantityStepper';
import { formatPrice } from '../../lib/format';
import type { CartItem } from '../../types';

interface CartLineProps {
  item: CartItem;
  onQuantity: (lineId: string, quantity: number) => void;
  onRemove: (lineId: string) => void;
}

export const CartLine = memo(function CartLine({ item, onQuantity, onRemove }: CartLineProps) {
  return (
    <li className="flex gap-3.5 py-4">
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-[1.1rem] border-[1.5px] border-charcoal/12">
        <SmartImage src={item.image} alt={item.name} sizes="5rem" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-[1rem] font-bold uppercase leading-tight">{item.name}</h3>
          <span className="shrink-0 font-display text-[1.05rem] tabular-nums">
            {formatPrice(item.price * item.quantity)}
          </span>
        </div>

        {item.notes && (
          <p className="mt-1 line-clamp-2 text-[0.8rem] italic leading-snug text-charcoal/55">
            “{item.notes}”
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-2.5">
          <QuantityStepper
            size="sm"
            value={item.quantity}
            min={1}
            max={20}
            label={item.name}
            onChange={(quantity) => onQuantity(item.lineId, quantity)}
          />
          <button
            type="button"
            onClick={() => onRemove(item.lineId)}
            aria-label={`Quitar ${item.name} del pedido`}
            className="press grid h-9 w-9 place-items-center rounded-xl text-charcoal/45 transition-colors hover:bg-orange/10 hover:text-orange"
          >
            <Trash2 size={16} strokeWidth={2.2} aria-hidden />
          </button>
        </div>
      </div>
    </li>
  );
});
