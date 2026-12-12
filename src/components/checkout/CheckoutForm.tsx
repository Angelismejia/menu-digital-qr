import { Bike, ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { restaurant } from '../../config/restaurant.config';
import { cn } from '../../lib/cn';
import { LIMITS } from '../../lib/sanitize';
import type { CheckoutInfo, OrderTypeId } from '../../types';

const ICONS: Record<OrderTypeId, typeof Bike> = {
  'dine-in': UtensilsCrossed,
  pickup: ShoppingBag,
  delivery: Bike,
};

export type CheckoutErrors = Partial<Record<keyof CheckoutInfo, string>>;

interface CheckoutFormProps {
  value: CheckoutInfo;
  errors: CheckoutErrors;
  onChange: (patch: Partial<CheckoutInfo>) => void;
}

const fieldClass = (invalid?: boolean) =>
  cn(
    'mt-2 h-12 w-full rounded-2xl border-[1.5px] bg-cream px-4 text-[0.95rem] text-charcoal transition-colors',
    'placeholder:text-charcoal/35 focus:outline-none',
    invalid ? 'border-orange' : 'border-charcoal/15 focus:border-charcoal/45',
  );

/** Datos del cliente y tipo de pedido. */
export function CheckoutForm({ value, errors, onChange }: CheckoutFormProps) {
  const options = restaurant.orderTypes.filter((option) => option.enabled);
  const active = options.find((option) => option.id === value.orderType);

  return (
    <div className="px-5 py-5 md:px-7">
      <fieldset>
        <legend className="label-cap text-charcoal/55">¿Cómo lo quieres?</legend>
        <div className="mt-3 grid grid-cols-3 gap-2.5" role="radiogroup" aria-label="Tipo de pedido">
          {options.map((option) => {
            const Icon = ICONS[option.id];
            const selected = option.id === value.orderType;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onChange({ orderType: option.id })}
                className={cn(
                  'press flex flex-col items-center gap-2 rounded-2xl border-[1.5px] px-2 py-3.5 text-center transition-colors',
                  selected
                    ? 'border-charcoal bg-charcoal text-cream'
                    : 'border-charcoal/15 text-charcoal/75 hover:border-charcoal/45',
                )}
              >
                <Icon size={21} strokeWidth={2} aria-hidden />
                <span className="font-heading text-[0.78rem] font-bold uppercase leading-tight tracking-[0.06em]">
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>
        {active?.hint && <p className="mt-2.5 text-[0.82rem] text-charcoal/55">{active.hint}</p>}
      </fieldset>

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="mw-name" className="label-cap text-charcoal/55">
            Tu nombre
          </label>
          <input
            id="mw-name"
            type="text"
            autoComplete="name"
            maxLength={LIMITS.name}
            value={value.name}
            onChange={(event) => onChange({ name: event.target.value })}
            placeholder="¿A nombre de quién va el pedido?"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'mw-name-error' : undefined}
            className={fieldClass(Boolean(errors.name))}
          />
          {errors.name && (
            <p id="mw-name-error" className="mt-1.5 text-[0.8rem] font-medium text-orange">
              {errors.name}
            </p>
          )}
        </div>

        {active?.requiresTable && (
          <div>
            <label htmlFor="mw-table" className="label-cap text-charcoal/55">
              Número de mesa
            </label>
            <input
              id="mw-table"
              type="text"
              inputMode="numeric"
              maxLength={LIMITS.table}
              value={value.table}
              onChange={(event) => onChange({ table: event.target.value })}
              placeholder="Ej.: 7"
              aria-invalid={Boolean(errors.table)}
              aria-describedby={errors.table ? 'mw-table-error' : undefined}
              className={fieldClass(Boolean(errors.table))}
            />
            {errors.table && (
              <p id="mw-table-error" className="mt-1.5 text-[0.8rem] font-medium text-orange">
                {errors.table}
              </p>
            )}
          </div>
        )}

        {active?.requiresAddress && (
          <div>
            <label htmlFor="mw-address" className="label-cap text-charcoal/55">
              Dirección de entrega
            </label>
            <input
              id="mw-address"
              type="text"
              autoComplete="street-address"
              maxLength={LIMITS.address}
              value={value.address}
              onChange={(event) => onChange({ address: event.target.value })}
              placeholder="Calle, número, sector y punto de referencia"
              aria-invalid={Boolean(errors.address)}
              aria-describedby={errors.address ? 'mw-address-error' : undefined}
              className={fieldClass(Boolean(errors.address))}
            />
            {errors.address && (
              <p id="mw-address-error" className="mt-1.5 text-[0.8rem] font-medium text-orange">
                {errors.address}
              </p>
            )}
            {restaurant.deliveryMinimum > 0 && (
              <p className="mt-1.5 text-[0.8rem] text-charcoal/50">
                Pedido mínimo para delivery: RD${restaurant.deliveryMinimum}.
              </p>
            )}
          </div>
        )}

        <div>
          <label htmlFor="mw-order-notes" className="label-cap text-charcoal/55">
            Indicaciones adicionales <span className="normal-case tracking-normal">(opcional)</span>
          </label>
          <textarea
            id="mw-order-notes"
            rows={3}
            maxLength={LIMITS.orderNotes}
            value={value.notes}
            onChange={(event) => onChange({ notes: event.target.value })}
            placeholder="Ej.: tocar el timbre, dejar en recepción, servilletas extra…"
            className="mt-2 w-full resize-none rounded-2xl border-[1.5px] border-charcoal/15 bg-cream px-4 py-3 text-[0.95rem] leading-relaxed text-charcoal placeholder:text-charcoal/35 focus:border-charcoal/45 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
