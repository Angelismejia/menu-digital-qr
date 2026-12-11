import { memo, useState } from 'react';
import { cn } from '../../lib/cn';
import { assetUrl } from '../../lib/asset';

const FALLBACK =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'%3E%3Crect width='4' height='3' fill='%23efe4d2'/%3E%3Cpath d='M1.55 1.05v.9m0 0v.6m0-.6h.9m0-.9v1.5' stroke='%2320201e' stroke-width='.07' stroke-linecap='round' opacity='.35'/%3E%3C/svg%3E";

interface SmartImageProps {
  src: string;
  /** Versión @2x; se usa para construir el srcSet. */
  src2x?: string;
  alt: string;
  /** Ancho declarado del recurso base, para el srcSet. */
  baseWidth?: number;
  sizes?: string;
  className?: string;
  /** La primera imagen visible se carga con prioridad. */
  priority?: boolean;
  width?: number;
  height?: number;
}

/**
 * Imagen responsive con srcSet, carga diferida, reserva de espacio
 * (sin saltos de maquetación), aparición suave y respaldo si falla.
 */
export const SmartImage = memo(function SmartImage({
  src,
  src2x,
  alt,
  baseWidth = 420,
  sizes = '(min-width: 1024px) 24rem, (min-width: 640px) 45vw, 92vw',
  className,
  priority = false,
  width,
  height,
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const resolved = assetUrl(src);
  const resolved2x = src2x ? assetUrl(src2x) : undefined;
  const srcSet =
    resolved2x && !failed
      ? `${resolved} ${baseWidth}w, ${resolved2x} ${baseWidth * 2}w`
      : undefined;

  return (
    <img
      src={failed ? FALLBACK : resolved}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      // @ts-expect-error — atributo válido en navegadores, aún no tipado
      fetchpriority={priority ? 'high' : undefined}
      decoding={priority ? 'sync' : 'async'}
      draggable={false}
      onLoad={() => setLoaded(true)}
      onError={() => {
        setFailed(true);
        setLoaded(true);
      }}
      className={cn(
        'h-full w-full object-cover transition-opacity duration-500',
        loaded ? 'opacity-100' : 'opacity-0',
        className,
      )}
    />
  );
});
