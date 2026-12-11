import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { cn } from '../../lib/cn';

interface ToastProps {
  /** Contador que dispara el aviso (cambia con cada "agregar"). */
  trigger: number;
  message: string | null;
  /** Deja espacio para la barra flotante del pedido en móvil. */
  raised?: boolean;
}

/** Confirmación breve y discreta al agregar un producto. */
export function Toast({ trigger, message, raised = false }: ToastProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (trigger === 0 || !message) return;
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 2000);
    return () => window.clearTimeout(timer);
  }, [trigger, message]);

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'pointer-events-none fixed inset-x-0 z-[45] flex justify-center px-4 transition-all duration-300',
        raised ? 'bottom-24 md:bottom-7' : 'bottom-7',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0',
      )}
    >
      {message && (
        <span className="flex items-center gap-2.5 rounded-2xl bg-charcoal px-4 py-3 text-cream shadow-[0_14px_34px_-16px_rgba(32,32,30,0.95)]">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-mustard text-charcoal">
            <Check size={14} strokeWidth={3.2} aria-hidden />
          </span>
          <span className="font-heading text-[0.85rem] font-semibold uppercase tracking-[0.06em]">
            {message} · agregado
          </span>
        </span>
      )}
    </div>
  );
}
