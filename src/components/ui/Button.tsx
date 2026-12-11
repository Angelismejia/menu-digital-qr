import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/cn';

type Variant = 'primary' | 'accent' | 'mustard' | 'outline' | 'ghost' | 'olive';
type Size = 'sm' | 'md' | 'lg';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-charcoal text-cream hover:bg-charcoal/90',
  accent: 'bg-orange text-cream hover:brightness-110',
  mustard: 'bg-mustard text-charcoal hover:brightness-105',
  olive: 'bg-olive text-cream hover:brightness-110',
  outline: 'border-[1.5px] border-charcoal/70 text-charcoal hover:bg-charcoal hover:text-cream',
  ghost: 'text-charcoal hover:bg-charcoal/8',
};

const SIZES: Record<Size, string> = {
  sm: 'h-10 px-4 text-[0.82rem]',
  md: 'h-12 px-6 text-[0.92rem]',
  lg: 'h-14 px-8 text-[1rem]',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  block?: boolean;
  children: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', block = false, className, children, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      className={cn(
        'press inline-flex items-center justify-center gap-2 rounded-2xl font-heading font-semibold uppercase tracking-[0.08em] transition-colors',
        'disabled:cursor-not-allowed disabled:opacity-45',
        VARIANTS[variant],
        SIZES[size],
        block && 'w-full',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
});
