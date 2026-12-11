import { useEffect, useState } from 'react';
import { ArrowLeft, MessageCircle, Trash2 } from 'lucide-react';
import { Sheet } from '../ui/Sheet';
import { CartLine } from './CartLine';
import { EmptyCart } from './EmptyCart';
import { CheckoutForm, type CheckoutErrors } from '../checkout/CheckoutForm';
import { WhatsAppPreview } from '../checkout/WhatsAppPreview';
import { useCart } from '../../hooks/useCart';
import { restaurant } from '../../config/restaurant.config';
import { features } from '../../config/features';
import { buildOrderMessage, buildWhatsAppUrl } from '../../lib/whatsapp';
import { formatPrice, pluralizeItems } from '../../lib/format';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

/** Panel del pedido: resumen → datos del cliente → envío por WhatsApp. */
export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, totals, checkout, setQuantity, removeItem, clear, updateCheckout } = useCart();
  const [step, setStep] = useState<'cart' | 'checkout'>('cart');
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setStep('cart');
      setErrors({});
    }
  }, [open]);

  useEffect(() => {
    if (items.length === 0) setStep('cart');
  }, [items.length]);

  const validate = (): boolean => {
    const next: CheckoutErrors = {};
    const option = restaurant.orderTypes.find((o) => o.id === checkout.orderType);

    if (checkout.name.trim().length < 2) next.name = 'Escribe tu nombre para identificar el pedido.';
    if (option?.requiresTable && !checkout.table.trim()) next.table = 'Indica en qué mesa estás.';
    if (option?.requiresAddress && checkout.address.trim().length < 6) {
      next.address = 'Necesitamos una dirección completa para llegar.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = () => {
    if (!validate()) return;
    const message = buildOrderMessage(items, checkout, totals);

    if (restaurant.demoMode) {
      setPreview(message);
      return;
    }

    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
    clear();
    onClose();
  };

  const isEmpty = items.length === 0;
  const canOrder = features.whatsappOrder;

  const totalsBlock = (
    <dl className="space-y-1.5 text-[0.92rem]">
      <div className="flex items-center justify-between">
        <dt className="text-charcoal/60">Subtotal</dt>
        <dd className="tabular-nums">{formatPrice(totals.subtotal)}</dd>
      </div>
      {totals.deliveryFee > 0 && (
        <div className="flex items-center justify-between">
          <dt className="text-charcoal/60">Delivery</dt>
          <dd className="tabular-nums">{formatPrice(totals.deliveryFee)}</dd>
        </div>
      )}
      <div className="flex items-end justify-between border-t border-charcoal/10 pt-2.5">
        <dt className="font-heading text-[0.95rem] font-bold uppercase tracking-[0.08em]">Total</dt>
        <dd className="font-display text-2xl tabular-nums">{formatPrice(totals.total)}</dd>
      </div>
    </dl>
  );

  return (
    <>
      <Sheet
        open={open}
        onClose={onClose}
        variant="drawer"
        title={step === 'cart' ? 'Tu pedido' : 'Datos del pedido'}
        footer={
          isEmpty ? undefined : (
            <div className="space-y-3.5">
              {totalsBlock}
              {step === 'cart' ? (
                <button
                  type="button"
                  onClick={() => (canOrder ? setStep('checkout') : onClose())}
                  className="press flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-charcoal px-5 font-heading text-[0.95rem] font-semibold uppercase tracking-[0.08em] text-cream transition-colors hover:bg-orange"
                >
                  {canOrder ? 'Continuar con el pedido' : 'Seguir viendo el menú'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={submit}
                  className="press flex h-14 w-full items-center justify-center gap-2.5 rounded-2xl bg-olive px-5 font-heading text-[0.95rem] font-semibold uppercase tracking-[0.08em] text-cream transition-[filter] hover:brightness-110"
                >
                  <MessageCircle size={19} strokeWidth={2.4} aria-hidden />
                  Enviar pedido por WhatsApp
                </button>
              )}
              {step === 'checkout' && (
                <p className="text-center text-[0.78rem] leading-relaxed text-charcoal/50">
                  {restaurant.demoMode
                    ? 'Demostración: verás una vista previa del mensaje en lugar de enviarlo.'
                    : 'Se abrirá WhatsApp con el pedido listo para enviar.'}
                </p>
              )}
            </div>
          )
        }
      >
        {isEmpty ? (
          <EmptyCart onClose={onClose} />
        ) : step === 'cart' ? (
          <div className="px-5 pb-4 md:px-7">
            <div className="flex items-center justify-between py-2">
              <p className="text-[0.85rem] text-charcoal/55">{pluralizeItems(totals.itemCount)}</p>
              <button
                type="button"
                onClick={clear}
                className="flex items-center gap-1.5 text-[0.8rem] font-medium text-charcoal/45 transition-colors hover:text-orange"
              >
                <Trash2 size={14} strokeWidth={2.2} aria-hidden /> Vaciar
              </button>
            </div>
            <ul className="divide-y divide-charcoal/10">
              {items.map((item) => (
                <CartLine
                  key={item.lineId}
                  item={item}
                  onQuantity={setQuantity}
                  onRemove={removeItem}
                />
              ))}
            </ul>
          </div>
        ) : (
          <div>
            <div className="px-5 pt-4 md:px-7">
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="flex items-center gap-1.5 font-heading text-[0.82rem] font-semibold uppercase tracking-[0.1em] text-charcoal/55 transition-colors hover:text-charcoal"
              >
                <ArrowLeft size={15} strokeWidth={2.6} aria-hidden /> Volver al pedido
              </button>
            </div>
            <CheckoutForm value={checkout} errors={errors} onChange={updateCheckout} />
          </div>
        )}
      </Sheet>

      <WhatsAppPreview
        open={preview !== null}
        message={preview ?? ''}
        onClose={() => setPreview(null)}
        onConfirm={() => {
          setPreview(null);
          onClose();
        }}
      />
    </>
  );
}
