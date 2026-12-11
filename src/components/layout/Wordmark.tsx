import { restaurant } from '../../config/restaurant.config';
import { cn } from '../../lib/cn';

interface WordmarkProps {
  size?: 'sm' | 'md' | 'lg';
  tone?: 'dark' | 'light';
  className?: string;
}

const SIZES = {
  sm: 'text-[1.05rem] leading-[0.82]',
  md: 'text-[1.6rem] leading-[0.8]',
  lg: 'text-[2.6rem] leading-[0.78]',
};

/**
 * Logotipo tipográfico del restaurante: dos líneas apiladas con una
 * barra de color. Se arma desde la configuración, así que cambiar de
 * cliente no exige tocar componentes.
 */
export function Wordmark({ size = 'md', tone = 'dark', className }: WordmarkProps) {
  const { line1, line2 } = restaurant.brand.wordmark;
  return (
    <span className={cn('inline-flex select-none items-center gap-2.5', className)}>
      <span
        aria-hidden
        className={cn(
          'block w-[3px] self-stretch rounded-full',
          tone === 'dark' ? 'bg-orange' : 'bg-mustard',
        )}
      />
      <span
        className={cn(
          'block font-display uppercase',
          SIZES[size],
          tone === 'dark' ? 'text-charcoal' : 'text-cream',
        )}
      >
        <span className="block">{line1}</span>
        <span className={cn('block', tone === 'dark' ? 'text-orange' : 'text-mustard')}>{line2}</span>
      </span>
    </span>
  );
}
