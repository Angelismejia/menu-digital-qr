import { restaurant } from '../config/restaurant.config';
import { formatPrice } from './format';
import type { CartItem, CheckoutInfo, OrderTotals, OrderTypeOption } from '../types';

const DIVIDER = '━━━━━━━━━━━━━━';

function orderTypeLabel(id: CheckoutInfo['orderType']): string {
  const option: OrderTypeOption | undefined = restaurant.orderTypes.find((o) => o.id === id);
  return option?.label ?? id;
}

/** Arma el mensaje del pedido tal como lo recibirá el restaurante en WhatsApp. */
export function buildOrderMessage(
  items: CartItem[],
  info: CheckoutInfo,
  totals: OrderTotals,
): string {
  const lines: string[] = [];

  lines.push(`*NUEVO PEDIDO · ${restaurant.brand.name}*`);
  lines.push(DIVIDER);
  lines.push(`*Cliente:* ${info.name.trim()}`);
  lines.push(`*Tipo:* ${orderTypeLabel(info.orderType)}`);

  if (info.orderType === 'delivery' && info.address.trim()) {
    lines.push(`*Dirección:* ${info.address.trim()}`);
  }
  if (info.orderType === 'dine-in' && info.table.trim()) {
    lines.push(`*Mesa:* ${info.table.trim()}`);
  }

  lines.push(DIVIDER);
  lines.push('*PEDIDO*');

  items.forEach((item) => {
    lines.push(`${item.quantity}× ${item.name} — ${formatPrice(item.price * item.quantity)}`);
    if (item.notes?.trim()) lines.push(`   ↳ _${item.notes.trim()}_`);
  });

  lines.push(DIVIDER);
  lines.push(`Subtotal: ${formatPrice(totals.subtotal)}`);
  if (totals.deliveryFee > 0) lines.push(`Delivery: ${formatPrice(totals.deliveryFee)}`);
  lines.push(`*TOTAL: ${formatPrice(totals.total)}*`);

  if (info.notes.trim()) {
    lines.push(DIVIDER);
    lines.push(`*Nota:* ${info.notes.trim()}`);
  }

  lines.push(DIVIDER);
  lines.push(`_Pedido enviado desde el menú digital de ${restaurant.brand.name}_`);

  return lines.join('\n');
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
