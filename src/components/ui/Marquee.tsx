import { Fragment } from 'react';
import { cn } from '../../lib/cn';

interface MarqueeProps {
  items: string[];
  className?: string;
  separator?: string;
}

/** Cintillo en movimiento continuo (dos copias para el bucle perfecto). */
export function Marquee({ items, className, separator = '✦' }: MarqueeProps) {
  if (items.length === 0) return null;
  const sequence = [...items, ...items];

  return (
    <div className={cn('overflow-hidden', className)} aria-hidden>
      <div className="marquee-track">
        {sequence.map((item, index) => (
          <Fragment key={`${item}-${index}`}>
            <span className="whitespace-nowrap px-4 font-heading text-[0.78rem] font-semibold uppercase tracking-[0.18em]">
              {item}
            </span>
            <span className="opacity-60">{separator}</span>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
