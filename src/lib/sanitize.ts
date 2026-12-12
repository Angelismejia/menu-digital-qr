/* ============================================================
   SANEADO DE TEXTO DEL CLIENTE
   Todo lo que escribe el comensal termina en un mensaje de
   WhatsApp que lee el restaurante. Como ese mensaje usa el
   marcado de WhatsApp (*negritas*, _cursivas_) y una línea por
   dato, un texto con saltos de línea o asteriscos podría
   falsificar líneas del pedido — por ejemplo un "*TOTAL: RD$0*"
   escrito en las indicaciones. Aquí se neutraliza.
   ============================================================ */

/** Longitud máxima de cada campo. La usan el formulario y el mensaje. */
export const LIMITS = {
  name: 60,
  table: 8,
  address: 160,
  orderNotes: 200,
  itemNotes: 140,
  /** Tope del mensaje completo: una URL wa.me muy larga no abre. */
  message: 3500,
} as const;

/**
 * Caracteres con los que se construye el mensaje y que no deben venir
 * del cliente: el marcado de WhatsApp (*negritas*, _cursivas_) y los
 * trazos con los que se dibujan los separadores de línea.
 */
const MARKUP = new RegExp('[*_~`\\u2500-\\u257f]', 'g');

/**
 * Saltos de línea, tabulaciones, caracteres de control y espacios
 * invisibles. Se construye desde texto para que los escapes queden
 * legibles y no dependan de la codificación del archivo.
 */
const CONTROL = new RegExp(
  '[\\u0000-\\u001f\\u007f-\\u009f\\u200b-\\u200f\\u2028\\u2029\\ufeff]',
  'g',
);

/**
 * Deja el texto en una sola línea, sin marcado de WhatsApp ni
 * caracteres de control, con los espacios colapsados y recortado.
 */
export function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(CONTROL, ' ')
    .replace(MARKUP, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}
