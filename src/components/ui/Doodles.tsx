/* Detalles gráficos dibujados a mano (SVG inline, sin peso extra). */
import { cn } from '../../lib/cn';

export function Squiggle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 18" fill="none" aria-hidden className={cn('h-3 w-full', className)}>
      <path
        d="M2 12.5c14-9 28-9 42 0s28 9 42 0 28-9 42 0 28 9 42 0 28-9 42 0"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Underline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 24" fill="none" aria-hidden className={cn('w-full', className)}>
      <path
        d="M6 16.5c52-9 112-12.5 170-10.5 42 1.5 82 5 118 11"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        opacity=".95"
      />
      <path
        d="M22 22c44-5.5 96-7.5 150-6"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity=".55"
      />
    </svg>
  );
}

export function StarBurst({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={cn('h-8 w-8', className)}>
      <path
        d="M32 2l5.6 17.4L54 12l-7.4 16.4L64 32l-17.4 5.6L54 54l-16.4-7.4L32 64l-5.6-17.4L10 54l7.4-16.4L0 32l17.4-5.6L10 12l16.4 7.4z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ArrowDoodle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 60" fill="none" aria-hidden className={cn('h-12 w-16', className)}>
      <path
        d="M6 8c22 2 40 12 52 30"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M42 40c7 .4 12 .4 16-1 .6 4-.6 9-3 14"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Sello circular con texto girando: detalle de identidad en el hero. */
export function CircleBadge({
  text,
  className,
  spin = true,
}: {
  text: string;
  className?: string;
  spin?: boolean;
}) {
  const repeated = `${text} · ${text} · `;
  return (
    <svg viewBox="0 0 120 120" className={cn('h-28 w-28', className)} role="img" aria-label={text}>
      <defs>
        <path id="mw-circle-path" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" fill="none" />
      </defs>
      <g className={spin ? 'anim-spin-slow' : undefined} style={{ transformOrigin: '60px 60px' }}>
        <text
          fill="currentColor"
          fontSize="11.5"
          fontFamily="var(--mw-font-heading)"
          fontWeight="700"
          letterSpacing="2.4"
        >
          <textPath href="#mw-circle-path" startOffset="0">
            {repeated.toUpperCase()}
          </textPath>
        </text>
      </g>
    </svg>
  );
}
