import { ShoppingBag } from 'lucide-react';
import { Button } from '../ui/Button';
import { ArrowDoodle } from '../ui/Doodles';

/** Estado vacío con personalidad. */
export function EmptyCart({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex flex-col items-center px-8 py-14 text-center">
      <div className="relative">
        <div className="dot-grid absolute -inset-6 rounded-full opacity-45" aria-hidden />
        <div className="relative grid h-24 w-24 place-items-center rounded-full border-[1.5px] border-charcoal/85 bg-mustard">
          <ShoppingBag size={34} strokeWidth={2} aria-hidden className="text-charcoal" />
        </div>
        <ArrowDoodle className="absolute -right-14 top-4 h-10 w-12 rotate-[18deg] text-orange" />
      </div>

      <h3 className="mt-8 font-heading text-[1.6rem] font-bold uppercase leading-tight">
        Todavía no has pedido nada
      </h3>
      <p className="mt-2.5 max-w-xs text-[0.95rem] leading-relaxed text-charcoal/60">
        Dale una vuelta al menú y arma tu combo. Nosotros lo preparamos al momento.
      </p>
      <Button variant="primary" size="md" className="mt-7" onClick={onClose}>
        Ver el menú
      </Button>
    </div>
  );
}
