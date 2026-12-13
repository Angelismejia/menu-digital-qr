import { Clock, Info, MapPin, Phone } from 'lucide-react';
import { Sheet } from '../ui/Sheet';
import { Button } from '../ui/Button';
import { restaurant } from '../../config/restaurant.config';
import { buildContactUrl } from '../../lib/whatsapp';

/** Datos de contacto. En modo demo sustituye al enlace real de WhatsApp. */
export function ContactSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { brand, contact, hours, demoMode } = restaurant;

  return (
    <Sheet open={open} onClose={onClose} title="Contáctanos" desktopMaxWidth="md:max-w-[30rem]">
      <div className="space-y-5 px-5 py-5 md:px-7">
        <div className="flex items-start gap-3">
          <Phone size={18} strokeWidth={2.2} aria-hidden className="mt-0.5 shrink-0 text-orange" />
          <div>
            <h3 className="label-cap text-charcoal/50">WhatsApp</h3>
            <p className="mt-1 font-display text-2xl">{contact.whatsappDisplay}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <MapPin size={18} strokeWidth={2.2} aria-hidden className="mt-0.5 shrink-0 text-orange" />
          <div>
            <h3 className="label-cap text-charcoal/50">Dirección</h3>
            <p className="mt-1 text-[0.95rem] leading-relaxed">
              {contact.address}
              <br />
              {contact.city}
            </p>
            <a
              href={contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-block font-heading text-[0.8rem] font-semibold uppercase tracking-[0.1em] text-orange underline-offset-4 hover:underline"
            >
              Ver en el mapa
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Clock size={18} strokeWidth={2.2} aria-hidden className="mt-0.5 shrink-0 text-orange" />
          <div>
            <h3 className="label-cap text-charcoal/50">Horario</h3>
            <ul className="mt-1 space-y-0.5 text-[0.95rem]">
              {hours.map((hour) => (
                <li key={hour.days}>
                  <span className="text-charcoal/55">{hour.days}:</span> {hour.time}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {demoMode ? (
          <div className="flex items-start gap-2.5 rounded-2xl border-[1.5px] border-mustard bg-mustard/20 px-4 py-3">
            <Info size={17} strokeWidth={2.3} aria-hidden className="mt-0.5 shrink-0 text-charcoal/70" />
            <p className="text-[0.86rem] leading-relaxed text-charcoal/80">
              <strong className="font-semibold">Modo demostración.</strong> {brand.name} es un
              restaurante ficticio, así que este botón no abre una conversación real.
            </p>
          </div>
        ) : (
          <a
            href={buildContactUrl(`Hola ${brand.name}, quisiera hacer un pedido.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Button variant="olive" size="md" block>
              Abrir WhatsApp
            </Button>
          </a>
        )}
      </div>
    </Sheet>
  );
}
