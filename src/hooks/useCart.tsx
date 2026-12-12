import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useLocalStorage } from './useLocalStorage';
import { calcTotals } from '../lib/totals';
import { normalize } from '../lib/format';
import {
  clampQuantity,
  emptyCheckout,
  MAX_LINES,
  sanitizeCart,
  sanitizeCheckout,
} from '../lib/cart';
import { cleanText, LIMITS } from '../lib/sanitize';
import type { CartItem, CheckoutInfo, OrderTotals, Product } from '../types';

/** Claves del almacenamiento. Se exportan para poder limpiarlas al recuperarse de un fallo. */
export const CART_KEY = 'mw_cart_v1';
export const CUSTOMER_KEY = 'mw_customer_v1';

interface CartContextValue {
  items: CartItem[];
  totals: OrderTotals;
  checkout: CheckoutInfo;
  /** Cambia en cada "agregar": permite animar el botón del carrito. */
  pulse: number;
  /** Último producto agregado, para el aviso flotante. */
  lastAdded: string | null;
  addItem: (product: Product, quantity?: number, notes?: string) => void;
  setQuantity: (lineId: string, quantity: number) => void;
  removeItem: (lineId: string) => void;
  clear: () => void;
  updateCheckout: (patch: Partial<CheckoutInfo>) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const makeLineId = (productId: string, notes: string) => {
  const suffix = normalize(notes).replace(/\s+/g, '-').slice(0, 40);
  return suffix ? `${productId}__${suffix}` : productId;
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useLocalStorage<CartItem[]>(CART_KEY, [], {
    sanitize: sanitizeCart,
  });
  const [checkout, setCheckout] = useLocalStorage<CheckoutInfo>(CUSTOMER_KEY, emptyCheckout, {
    sanitize: sanitizeCheckout,
  });
  const [pulse, setPulse] = useState(0);
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  const addItem = useCallback(
    (product: Product, quantity = 1, notes = '') => {
      const safeNotes = cleanText(notes, LIMITS.itemNotes);
      const amount = clampQuantity(quantity);
      const lineId = makeLineId(product.id, safeNotes);
      setItems((current) => {
        const existing = current.find((item) => item.lineId === lineId);
        if (existing) {
          return current.map((item) =>
            item.lineId === lineId
              ? { ...item, quantity: clampQuantity(item.quantity + amount) }
              : item,
          );
        }
        if (current.length >= MAX_LINES) return current;
        return [
          ...current,
          {
            lineId,
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: amount,
            notes: safeNotes || undefined,
          },
        ];
      });
      setLastAdded(product.name);
      setPulse((value) => value + 1);
    },
    [setItems],
  );

  const setQuantity = useCallback(
    (lineId: string, quantity: number) => {
      setItems((current) =>
        quantity <= 0
          ? current.filter((item) => item.lineId !== lineId)
          : current.map((item) =>
              item.lineId === lineId ? { ...item, quantity: clampQuantity(quantity) } : item,
            ),
      );
    },
    [setItems],
  );

  const removeItem = useCallback(
    (lineId: string) => setItems((current) => current.filter((item) => item.lineId !== lineId)),
    [setItems],
  );

  const clear = useCallback(() => setItems([]), [setItems]);

  const updateCheckout = useCallback(
    (patch: Partial<CheckoutInfo>) =>
      // Se guarda recortado al límite del campo; el saneado completo
      // (marcado y saltos de línea) se aplica al armar el mensaje.
      setCheckout((current) => ({
        ...current,
        ...patch,
        ...(patch.name !== undefined && { name: patch.name.slice(0, LIMITS.name) }),
        ...(patch.table !== undefined && { table: patch.table.slice(0, LIMITS.table) }),
        ...(patch.address !== undefined && { address: patch.address.slice(0, LIMITS.address) }),
        ...(patch.notes !== undefined && { notes: patch.notes.slice(0, LIMITS.orderNotes) }),
      })),
    [setCheckout],
  );

  const totals = useMemo(() => calcTotals(items, checkout.orderType), [items, checkout.orderType]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totals,
      checkout,
      pulse,
      lastAdded,
      addItem,
      setQuantity,
      removeItem,
      clear,
      updateCheckout,
    }),
    [items, totals, checkout, pulse, lastAdded, addItem, setQuantity, removeItem, clear, updateCheckout],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart debe usarse dentro de <CartProvider>');
  return context;
}
