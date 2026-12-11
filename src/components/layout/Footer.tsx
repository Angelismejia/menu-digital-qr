import { Clock, Instagram, Facebook, MapPin, MessageCircle, Music2, QrCode } from 'lucide-react';
import { Wordmark } from './Wordmark';
import { restaurant } from '../../config/restaurant.config';
import { features } from '../../config/features';
import { buildContactUrl } from '../../lib/whatsapp';
import type { SocialLink } from '../../types';

const ICONS = {
  instagram: Instagram,
  facebook: Facebook,
  tiktok: Music2,
  whatsapp: MessageCircle,
} as const;

function SocialItem({ item }: { item: SocialLink }) {
  const Icon = ICONS[item.icon];
  const content = (
    <>
      <Icon size={16} strokeWidth={2.2} aria-hidden />
      <span>{item.handle}</span>
    </>
  );
  const className =
    'inline-flex items-center gap-2 text-sm text-cream/75 transition-colors hover:text-mustard';

  return item.url ? (
    <a href={item.url} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
    </a>
  ) : (
    <span className={className} title={`${item.label}: ${item.handle}`}>
      {content}
    </span>
  );
}

export function Footer({ onGoToQr }: { onGoToQr: () => void }) {
  const { brand, contact, hours, social, agency, demoMode, demoNotice } = restaurant;

  return (
    <footer className="relative mt-20 bg-charcoal pt-16 pb-safe text-cream">
      <div className="mx-auto grid max-w-[86rem] gap-12 px-gutter pb-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Wordmark size="md" tone="light" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">{brand.description}</p>
          <p className="mt-5 font-heading text-lg uppercase tracking-[0.04em] text-mustard">
            {brand.tagline}
          </p>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.16em] text-cream/55">
            Dónde estamos
          </h3>
          <a
            href={contact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-cream/80 transition-colors hover:text-mustard"
          >
            <MapPin size={17} strokeWidth={2.2} className="mt-0.5 shrink-0" aria-hidden />
            <span>
              {contact.address}
              <br />
              {contact.city}
            </span>
          </a>

          <h3 className="mt-7 font-heading text-sm font-semibold uppercase tracking-[0.16em] text-cream/55">
            Horario
          </h3>
          <ul className="mt-4 space-y-1.5 text-sm text-cream/80">
            {hours.map((hour) => (
              <li key={hour.days} className="flex items-start gap-2.5">
                <Clock size={16} strokeWidth={2.2} className="mt-0.5 shrink-0 text-cream/45" aria-hidden />
                <span>
                  <span className="text-cream">{hour.days}:</span> {hour.time}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.16em] text-cream/55">
            Síguenos
          </h3>
          <ul className="mt-4 space-y-2.5">
            {social.map((item) => (
              <li key={item.label}>
                <SocialItem item={item} />
              </li>
            ))}
          </ul>

          <h3 className="mt-7 font-heading text-sm font-semibold uppercase tracking-[0.16em] text-cream/55">
            Pedidos
          </h3>
          <p className="mt-4 text-sm text-cream/80">
            WhatsApp {contact.whatsappDisplay}
          </p>
          {!demoMode && (
            <a
              href={buildContactUrl(`Hola ${brand.name}, quisiera hacer un pedido.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm text-mustard underline-offset-4 hover:underline"
            >
              <MessageCircle size={16} strokeWidth={2.2} aria-hidden /> Escribir por WhatsApp
            </a>
          )}
          {features.qr && (
            <button
              type="button"
              onClick={onGoToQr}
              className="mt-3 flex items-center gap-2 text-sm text-cream/75 underline-offset-4 transition-colors hover:text-mustard hover:underline"
            >
              <QrCode size={16} strokeWidth={2.2} aria-hidden /> Generar código QR del menú
            </button>
          )}
        </div>
      </div>

      <div className="border-t border-cream/12">
        <div className="mx-auto flex max-w-[86rem] flex-col gap-3 px-gutter py-6 text-xs text-cream/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {brand.name}
            {demoMode && demoNotice ? ` · ${demoNotice}` : ''}
          </p>
          <p className="flex items-center gap-1.5">
            {agency.url ? (
              <a
                href={agency.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-heading uppercase tracking-[0.14em] text-cream/70 transition-colors hover:text-mustard"
              >
                {agency.credit}
              </a>
            ) : (
              <span className="font-heading uppercase tracking-[0.14em] text-cream/70">
                {agency.credit}
              </span>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
