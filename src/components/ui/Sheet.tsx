import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useScrollLock } from '../../hooks/useScrollLock';
import { useIsDesktop } from '../../hooks/useMediaQuery';
import { cn } from '../../lib/cn';

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

type SheetVariant = 'modal' | 'drawer';

interface SheetProps {
  open: boolean;
  onClose: () => void;
  /** 'modal'  → hoja inferior en móvil, modal centrado en escritorio.
   *  'drawer' → hoja inferior en móvil, panel lateral en escritorio. */
  variant?: SheetVariant;
  title: string;
  /** Oculta el encabezado por defecto (útil para cabeceras a medida). */
  bareHeader?: boolean;
  children: ReactNode;
  footer?: ReactNode;
  /** Ancho del panel en escritorio, p. ej. `md:max-w-[30rem]`. Va aparte de
   *  `className` a propósito: dos `md:max-w-[…]` sobre el mismo elemento
   *  tienen igual especificidad y gana el que Tailwind emita último, no el
   *  que pase quien llama. Así solo hay una clase de ancho en juego. */
  desktopMaxWidth?: string;
  className?: string;
}

/**
 * Diálogo responsive: bottom sheet con gesto visual en móvil y
 * modal/panel en escritorio. Atrapa el foco, cierra con Esc y
 * bloquea el scroll del fondo.
 */
export function Sheet({
  open,
  onClose,
  variant = 'modal',
  title,
  bareHeader = false,
  children,
  footer,
  desktopMaxWidth,
  className,
}: SheetProps) {
  const isDesktop = useIsDesktop();
  const [mounted, setMounted] = useState(open);
  const [closing, setClosing] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open) {
      restoreRef.current = document.activeElement as HTMLElement;
      setMounted(true);
      setClosing(false);
      return;
    }
    if (!mounted) return;
    setClosing(true);
    const timer = window.setTimeout(() => {
      setMounted(false);
      setClosing(false);
      restoreRef.current?.focus?.();
    }, 210);
    return () => window.clearTimeout(timer);
  }, [open, mounted]);

  useScrollLock(mounted);

  useEffect(() => {
    if (!mounted || closing) return;
    const panel = panelRef.current;
    if (!panel) return;
    const first = panel.querySelector<HTMLElement>(FOCUSABLE);
    (first ?? panel).focus({ preventScroll: true });
  }, [mounted, closing]);

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const panel = panelRef.current;
      if (!panel) return;
      const nodes = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (node) => node.offsetParent !== null,
      );
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    },
    [onClose],
  );

  if (!mounted) return null;

  /* El panel de escritorio se coloca con márgenes automáticos. Ojo: `m-auto` y
     `mt-0` no pueden convivir en el mismo elemento, porque Tailwind emite
     `.md:m-auto` antes que `.md:mt-0` y el segundo gana, dejando el modal
     pegado al borde superior. Por eso cada variante fija aquí sus márgenes. */
  const desktopPanel =
    variant === 'drawer'
      ? cn('md:mt-0 md:ml-auto md:h-full', desktopMaxWidth ?? 'md:max-w-[28rem]')
      : cn('md:m-auto', desktopMaxWidth ?? 'md:max-w-[52rem]');
  const desktopRadius = variant === 'drawer' ? 'md:rounded-none md:rounded-l-[2rem]' : 'md:rounded-[2rem]';
  const enterAnim = isDesktop
    ? variant === 'drawer'
      ? 'anim-drawer'
      : 'anim-pop'
    : 'anim-sheet';
  const exitAnim = isDesktop
    ? variant === 'drawer'
      ? 'anim-drawer-out'
      : 'anim-pop-out'
    : 'anim-sheet-out';

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onKeyDown={onKeyDown}
    >
      <div
        className={cn(
          'absolute inset-0 bg-charcoal/55 backdrop-blur-[2px]',
          closing ? 'anim-fade-out' : 'anim-fade-in',
        )}
        onClick={onClose}
        aria-hidden
      />

      <div
        ref={panelRef}
        tabIndex={-1}
        className={cn(
          'relative mt-auto flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-[2rem] bg-cream outline-none',
          'md:max-h-[88vh]',
          desktopPanel,
          desktopRadius,
          variant === 'drawer' && 'md:max-h-full',
          closing ? exitAnim : enterAnim,
          className,
        )}
      >
        {!bareHeader && (
          <header className="flex shrink-0 items-start justify-between gap-4 border-b border-charcoal/10 px-5 pt-4 pb-3 md:px-7 md:pt-6">
            <div className="flex-1">
              <span aria-hidden className="mx-auto mb-3 block h-1.5 w-11 rounded-full bg-charcoal/15 md:hidden" />
              <h2 className="font-display text-2xl md:text-3xl">{title}</h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              className="press grid h-10 w-10 shrink-0 place-items-center rounded-full border-[1.5px] border-charcoal/15 bg-cream text-charcoal transition-colors hover:bg-charcoal hover:text-cream"
            >
              <X size={18} strokeWidth={2.5} aria-hidden />
            </button>
          </header>
        )}

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>

        {footer && (
          <div className="shrink-0 border-t border-charcoal/10 bg-cream px-5 pt-4 pb-safe md:px-7 md:pb-6">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
