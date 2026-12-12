/* ============================================================
   INTEGRIDAD DEL CARRITO
   El carrito se guarda en localStorage, así que su contenido es
   editable por quien use el navegador y puede estar corrupto
   (formato viejo, otra pestaña, almacenamiento a medio escribir).
   Nada de lo que venga de ahí se usa tal cual:

   · el precio, el nombre y la imagen se vuelven a leer de la
     carta por `productId` — lo guardado solo dice QUÉ se pidió,
     nunca CUÁNTO cuesta;
   · la cantidad se fuerza a un entero dentro de rango;
   · las líneas de productos desconocidos o agotados se descartan;
   · si lo guardado no tiene la forma esperada, se empieza de cero.
   ============================================================ */

import { products } from '../data/menu';
import { restaurant } from '../config/restaurant.config';
import { cleanText, LIMITS } from './sanitize';
import type { CartItem, CheckoutInfo, OrderTypeId } from '../types';

/** Tope por línea, el mismo del selector de cantidad. */
export const MAX_QUANTITY = 20;
/** Líneas distintas que admite un pedido. */
export const MAX_LINES = 40;

const byId = new Map(products.map((product) => [product.id, product]));

/** Entero dentro de [1, MAX_QUANTITY]; cualquier otra cosa vale 1. */
export function clampQuantity(value: unknown): number {
  const amount = Math.floor(Number(value));
  if (!Number.isFinite(amount) || amount < 1) return 1;
  return Math.min(amount, MAX_QUANTITY);
}

/**
 * Reconstruye una línea del carrito desde la carta. Devuelve null si
 * el producto ya no existe o no está disponible.
 */
function rebuildItem(raw: unknown): CartItem | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const line = raw as Record<string, unknown>;

  if (typeof line.productId !== 'string') return null;
  const product = byId.get(line.productId);
  if (!product || !product.available) return null;

  const notes = cleanText(line.notes, LIMITS.itemNotes);
  const lineId = typeof line.lineId === 'string' && line.lineId ? line.lineId : product.id;

  return {
    lineId: lineId.slice(0, 120),
    productId: product.id,
    // Precio, nombre e imagen vienen siempre de la carta, no del navegador.
    name: product.name,
    price: product.price,
    image: product.image,
    quantity: clampQuantity(line.quantity),
    notes: notes || undefined,
  };
}

/** Carrito de confianza a partir de lo que haya en localStorage. */
export function sanitizeCart(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];

  const seen = new Set<string>();
  const items: CartItem[] = [];

  for (const entry of raw) {
    if (items.length >= MAX_LINES) break;
    const item = rebuildItem(entry);
    if (!item || seen.has(item.lineId)) continue;
    seen.add(item.lineId);
    items.push(item);
  }

  return items;
}

const ORDER_TYPES = new Set<string>(restaurant.orderTypes.map((option) => option.id));

/** Primer tipo de pedido habilitado: el que usa el formulario por defecto. */
export const defaultOrderType: OrderTypeId =
  restaurant.orderTypes.find((option) => option.enabled)?.id ?? 'pickup';

export const emptyCheckout: CheckoutInfo = {
  name: '',
  orderType: defaultOrderType,
  address: '',
  table: '',
  notes: '',
};

/** Datos del cliente de confianza a partir de lo que haya en localStorage. */
export function sanitizeCheckout(raw: unknown): CheckoutInfo {
  if (typeof raw !== 'object' || raw === null) return emptyCheckout;
  const stored = raw as Record<string, unknown>;

  const orderType =
    typeof stored.orderType === 'string' && ORDER_TYPES.has(stored.orderType)
      ? (stored.orderType as OrderTypeId)
      : defaultOrderType;

  return {
    name: cleanText(stored.name, LIMITS.name),
    orderType,
    address: cleanText(stored.address, LIMITS.address),
    table: cleanText(stored.table, LIMITS.table),
    notes: cleanText(stored.notes, LIMITS.orderNotes),
  };
}
