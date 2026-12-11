import { useEffect } from 'react';

/* Contador compartido: con dos diálogos abiertos a la vez (pedido +
   vista previa) el scroll solo se libera cuando se cierra el último. */
let locks = 0;
let previousOverflow = '';
let previousPadding = '';

function lock(): void {
  const { body } = document;
  if (locks === 0) {
    previousOverflow = body.style.overflow;
    previousPadding = body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = 'hidden';
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
  }
  locks += 1;
}

function unlock(): void {
  locks = Math.max(0, locks - 1);
  if (locks === 0) {
    document.body.style.overflow = previousOverflow;
    document.body.style.paddingRight = previousPadding;
  }
}

/** Bloquea el scroll del fondo mientras hay un diálogo abierto. */
export function useScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;
    lock();
    return unlock;
  }, [locked]);
}
