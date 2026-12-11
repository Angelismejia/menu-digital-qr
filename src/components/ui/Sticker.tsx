import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface StickerProps {
  children: ReactNode;
  className?: string;
  /** Inclinación en grados. */
  rotate?: number;
  tone?: 'mustard' | 'orange' | 'olive' | 'charcoal' | 'cream';
  float?: boolean;
}

const TONES: Record<NonNullable<StickerProps['tone']>, string> = {
  mustard: 'bg-mustard text-charcoal',
  orange: 'bg-orange text-cream',
  olive: 'bg-olive text-cream',
  charcoal: 'bg-charcoal text-cream',
  cream: 'bg-cream text-charcoal',
};

/** Pegatina retro inclinada, con borde sólido estilo serigrafía. */
export function Sticker({ children, className, rotate = -6, tone = 'mustard', float = false }: StickerProps) {
  return (
    <span
      style={float ? undefined : { transform: `rotate(${rotate}deg)` }}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-charcoal px-3.5 py-1.5',
        'font-heading text-[0.78rem] font-bold uppercase tracking-[0.1em]',
        TONES[tone],
        float && 'anim-float',
        className,
      )}
    >
      {children}
    </span>
  );
}
