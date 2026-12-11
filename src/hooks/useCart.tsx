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
import { restaurant } from '../config/restaurant.config';
import type { CartItem, CheckoutInfo, OrderTotals, Product } from '../types';

const CART_KEY = 'mw_cart_v1';
const CUSTOMER_KEY = 'mw_customer_v1';

const firstOrderType = restaurant.orderTypes.find((o) => o.enabled)?.id ?? 'pickup';

const emptyCheckout: CheckoutInfo = {
  name: '',
  orderType: firstOrderType,
  address: '',
  table: '',
  notes: '',
};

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
  const [items, setItems] = useLocalStorage<CartItem[]>(CART_KEY, []);
  const [checkout, setCheckout] = useLocalStorage<CheckoutInfo>(CUSTOMER_KEY, emptyCheckout);
  const [pulse, setPulse] = useState(0);
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  const addItem = useCallback(
    (product: Product, quantity = 1, notes = '') => {
      const lineId = makeLineId(product.id, notes);
      setItems((current) => {
        const existing = current.find((item) => item.lineId === lineId);
        if (existing) {
          return current.map((item) =>
            item.lineId === lineId ? { ...item, quantity: item.quantity + quantity } : item,
          );
        }
        return [
          ...current,
          {
            lineId,
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity,
            notes: notes.trim() || undefined,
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
          : current.map((item) => (item.lineId === lineId ? { ...item, quantity } : item)),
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
    (patch: Partial<CheckoutInfo>) => setCheckout((current) => ({ ...current, ...patch })),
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
