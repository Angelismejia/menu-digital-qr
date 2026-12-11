import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { formatPrice, pluralizeItems } from '../../lib/format';
import { cn } from '../../lib/cn';

interface MobileCartBarProps {
  itemCount: number;
  total: number;
  pulse: number;
  onOpen: () => void;
  hidden?: boolean;
}

/** Barra flotante inferior: aparece en cuanto hay algo en el pedido. */
export function MobileCartBar({ itemCount, total, pulse, onOpen, hidden }: MobileCartBarProps) {
  const [bumping, setBumping] = useState(false);

  useEffect(() => {
    if (pulse === 0) return;
    setBumping(true);
    const timer = window.setTimeout(() => setBumping(false), 460);
    return () => window.clearTimeout(timer);
  }, [pulse]);

  if (itemCount === 0 || hidden) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <button
        type="button"
        onClick={onOpen}
        className={cn(
          'press pointer-events-auto flex w-full items-center gap-3 rounded-2xl bg-charcoal px-4 py-3.5 text-cream shadow-[0_14px_34px_-14px_rgba(32,32,30,0.95)]',
          bumping && 'anim-bump',
        )}
      >
        <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-orange">
          <ShoppingBag size={19} strokeWidth={2.3} aria-hidden />
        </span>
        <span className="flex-1 text-left font-heading text-[0.95rem] font-semibold uppercase tracking-[0.06em]">
          {pluralizeItems(itemCount)} · {formatPrice(total)}
        </span>
        <span className="font-heading text-[0.85rem] font-bold uppercase tracking-[0.1em] text-mustard">
          Ver pedido
        </span>
      </button>
    </div>
  );
}
