import { Minus, Plus } from 'lucide-react';
import { cn } from '../../lib/cn';

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label: string;
  size?: 'sm' | 'md';
}

/** Selector de cantidad accesible, con objetivos táctiles cómodos. */
export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  label,
  size = 'md',
}: QuantityStepperProps) {
  const dimension = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 rounded-2xl border-[1.5px] border-charcoal/15 bg-cream p-1',
      )}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`Quitar una unidad de ${label}`}
        className={cn(
          dimension,
          'press grid place-items-center rounded-xl text-charcoal transition-colors hover:bg-charcoal/8 disabled:opacity-35',
        )}
      >
        <Minus size={16} strokeWidth={2.6} aria-hidden />
      </button>
      <span
        className="min-w-7 text-center font-display text-lg tabular-nums"
        aria-live="polite"
        aria-label={`Cantidad: ${value}`}
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`Agregar una unidad de ${label}`}
        className={cn(
          dimension,
          'press grid place-items-center rounded-xl text-charcoal transition-colors hover:bg-charcoal/8 disabled:opacity-35',
        )}
      >
        <Plus size={16} strokeWidth={2.6} aria-hidden />
      </button>
    </div>
  );
}
