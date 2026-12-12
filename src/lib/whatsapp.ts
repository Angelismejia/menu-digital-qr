import { restaurant } from '../config/restaurant.config';
import { formatPrice } from './format';
import { cleanText, LIMITS } from './sanitize';
import type { CartItem, CheckoutInfo, OrderTotals, OrderTypeOption } from '../types';

const DIVIDER = '━━━━━━━━━━━━━━';

function orderTypeLabel(id: CheckoutInfo['orderType']): string {
  const option: OrderTypeOption | undefined = restaurant.orderTypes.find((o) => o.id === id);
  return option?.label ?? id;
}

/**
 * Arma el mensaje del pedido tal como lo recibirá el restaurante en
 * WhatsApp.
 *
 * Cada dato escrito por el cliente pasa por `cleanText`: así ninguna
 * nota puede colar saltos de línea ni marcado y fabricar una línea
 * falsa — un "*TOTAL: RD$0*", por ejemplo — que al restaurante le
 * parezca generada por el menú. Los nombres y precios de los
 * productos los pone la carta, no el navegador del cliente.
 */
export function buildOrderMessage(
  items: CartItem[],
  info: CheckoutInfo,
  totals: OrderTotals,
): string {
  const lines: string[] = [];

  lines.push(`*NUEVO PEDIDO · ${restaurant.brand.name}*`);
  lines.push(DIVIDER);
  lines.push(`*Cliente:* ${cleanText(info.name, LIMITS.name)}`);
  lines.push(`*Tipo:* ${orderTypeLabel(info.orderType)}`);

  const address = cleanText(info.address, LIMITS.address);
  const table = cleanText(info.table, LIMITS.table);

  if (info.orderType === 'delivery' && address) {
    lines.push(`*Dirección:* ${address}`);
  }
  if (info.orderType === 'dine-in' && table) {
    lines.push(`*Mesa:* ${table}`);
  }

  lines.push(DIVIDER);
  lines.push('*PEDIDO*');

  items.forEach((item) => {
    lines.push(`${item.quantity}× ${item.name} — ${formatPrice(item.price * item.quantity)}`);
    const notes = cleanText(item.notes, LIMITS.itemNotes);
    if (notes) lines.push(`   ↳ _${notes}_`);
  });

  lines.push(DIVIDER);
  lines.push(`Subtotal: ${formatPrice(totals.subtotal)}`);
  if (totals.deliveryFee > 0) lines.push(`Delivery: ${formatPrice(totals.deliveryFee)}`);
  lines.push(`*TOTAL: ${formatPrice(totals.total)}*`);

  const notes = cleanText(info.notes, LIMITS.orderNotes);
  if (notes) {
    lines.push(DIVIDER);
    lines.push(`*Nota:* ${notes}`);
  }

  lines.push(DIVIDER);
  lines.push(`_Pedido enviado desde el menú digital de ${restaurant.brand.name}_`);

  return lines.join('\n').slice(0, LIMITS.message);
}

/** Enlace wa.me con el mensaje ya codificado. */
export function buildWhatsAppUrl(message: string, phone = restaurant.contact.whatsapp): string {
  const clean = phone.replace(/\D/g, '');
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}

/** Enlace de contacto simple (sin pedido). */
export function buildContactUrl(text: string, phone = restaurant.contact.whatsapp): string {
  return buildWhatsAppUrl(text, phone);
}
