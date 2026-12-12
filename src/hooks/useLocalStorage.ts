import { useCallback, useEffect, useRef, useState } from 'react';

interface Options<T> {
  /**
   * Convierte lo leído del almacenamiento en un valor de confianza.
   * Recibe `unknown` a propósito: el contenido de localStorage es
   * editable por quien use el navegador y puede estar corrupto, así
   * que nunca se asume su forma. Si no se pasa, el valor se usa tal
   * cual (solo para datos que no influyen en el pedido).
   */
  sanitize?: (raw: unknown) => T;
}

/**
 * Estado persistido en localStorage, a prueba de modo privado, de
 * datos corruptos y de manipulación: si el parseo o el saneado
 * fallan, se descarta la clave y se empieza por el valor inicial en
 * lugar de dejar la aplicación en un estado roto.
 */
export function useLocalStorage<T>(key: string, initialValue: T, options: Options<T> = {}) {
  const { sanitize } = options;
  const sanitizeRef = useRef(sanitize);
  sanitizeRef.current = sanitize;

  const [value, setValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const stored = window.localStorage.getItem(key);
      if (!stored) return initialValue;
      const parsed: unknown = JSON.parse(stored);
      return sanitizeRef.current ? sanitizeRef.current(parsed) : (parsed as T);
    } catch {
      // Dato ilegible: se borra para no repetir el fallo en cada carga.
      try {
        window.localStorage.removeItem(key);
      } catch {
        /* almacenamiento bloqueado: nada que limpiar */
      }
      return initialValue;
    }
  });

  const keyRef = useRef(key);
  keyRef.current = key;

  useEffect(() => {
    try {
      window.localStorage.setItem(keyRef.current, JSON.stringify(value));
    } catch {
      /* almacenamiento lleno o bloqueado: el menú sigue funcionando */
    }
  }, [value]);

  const reset = useCallback(() => setValue(initialValue), [initialValue]);

  return [value, setValue, reset] as const;
}
