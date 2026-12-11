import { restaurant } from '../config/restaurant.config';
import type { CartItem, OrderTotals, OrderTypeId } from '../types';

/** Calcula subtotal, delivery y total del pedido. */
export function calcTotals(items: CartItem[], orderType: OrderTypeId): OrderTotals {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const deliveryFee = orderType === 'delivery' && subtotal > 0 ? restaurant.deliveryFee : 0;
  return { subtotal, deliveryFee, total: subtotal + deliveryFee, itemCount };
}
