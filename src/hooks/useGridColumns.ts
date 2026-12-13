import { useCallback, useEffect, useState, type RefObject } from 'react';

/**
 * Cuántas columnas tiene la rejilla en este momento.
 *
 * Se lee del estilo calculado porque la rejilla del menú usa `auto-fill`: el
 * número de columnas lo decide el navegador según el ancho disponible, así que
 * no hay ninguna clase que consultar. Devuelve 0 hasta la primera medición,
 * valor que quien llama debe tratar como «todavía no se sabe».
 */
export function useGridColumns(ref: RefObject<HTMLElement | null>): number {
  const [columns, setColumns] = useState(0);

  const measure = useCallback(() => {
    const element = ref.current;
    if (!element) return;
    const tracks = getComputedStyle(element).gridTemplateColumns;
    setColumns(tracks === 'none' ? 0 : tracks.split(' ').filter(Boolean).length);
  }, [ref]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [measure, ref]);

  return columns;
}
