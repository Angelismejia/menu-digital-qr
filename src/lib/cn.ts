import { extendTailwindMerge, type ClassNameValue } from 'tailwind-merge';

/**
 * tailwind-merge no conoce las utilidades que este proyecto define con
 * `@utility` en index.css, así que hay que presentárselas. Sin esto no solo
 * deja de fusionarlas: algunas las interpreta mal. `text-balance-tight`, por
 * ejemplo, encaja en el patrón `text-*` y acaba clasificada como color, de
 * modo que `cn('text-balance-tight', 'text-charcoal')` la eliminaba.
 *
 * Cada utilidad se declara en el grupo de la propiedad que realmente escribe,
 * que es la que debe entrar en conflicto con las clases de Tailwind.
 */
const merge = extendTailwindMerge<'mw-card-edge'>({
  extend: {
    classGroups: {
      'font-size': ['headline-xl', 'headline-lg', 'label-cap'],
      'text-wrap': ['text-balance-tight'],
      rounded: ['blob-a', 'blob-b'],
      'grid-cols': ['menu-grid'],
      px: ['px-gutter'],
      'scroll-px': ['scroll-px-gutter'],
      pb: ['pb-safe'],
      mb: ['mb-safe'],
      // Grupo propio: las dos variantes de borde se excluyen entre sí.
      'mw-card-edge': ['card-edge', 'card-edge-soft'],
    },
  },
});

/**
 * Une clases condicionales resolviendo los conflictos de Tailwind: cuando dos
 * clases escriben la misma propiedad gana la última que se pasa, no la que el
 * CSS generado coloque después. Es lo que permite que un componente acepte
 * `className` y quien lo use pueda sobrescribir de verdad su estilo.
 *
 * Ojo: solo arbitra entre clases del mismo grupo. `m-auto` y `mt-0` escriben
 * propiedades distintas, así que ambas sobreviven y el orden del CSS vuelve a
 * mandar; esos casos se resuelven en el componente, no aquí.
 */
export function cn(...values: ClassNameValue[]): string {
  return merge(values);
}
