import { ArrowUpRight, MessageCircle, QrCode, RefreshCw } from 'lucide-react';
import { StarBurst } from '../ui/Doodles';
import { useReveal } from '../../hooks/useReveal';
import { cn } from '../../lib/cn';
import { restaurant } from '../../config/restaurant.config';

const ICONS = {
  qr: QrCode,
  whatsapp: MessageCircle,
  update: RefreshCw,
} as const;

/**
 * Banda de cierre: convierte a quien mira la demo (un dueño de negocio)
 * en cliente. Es la firma comercial del autor, no parte del restaurante.
 */
export function AgencyBand() {
  const { agency } = restaurant;
  const { ref, visible } = useReveal<HTMLElement>();
  if (!agency.pitch) return null;

  const highlights = agency.highlights ?? [];

  return (
    <section
      ref={ref}
      className={cn(
        'mx-auto mt-24 max-w-[86rem] px-gutter',
        visible ? 'reveal-in' : 'reveal',
      )}
    >
      <div className="relative overflow-hidden rounded-[2rem] bg-charcoal px-6 py-10 text-cream md:px-12 md:py-14">
        {/* Textura y formas de fondo */}
        <div
          aria-hidden
          className="dot-grid pointer-events-none absolute inset-0 opacity-[0.16]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-28 -top-36 h-[26rem] w-[26rem] rounded-full bg-orange/35 blur-[110px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -left-24 h-[24rem] w-[24rem] rounded-full bg-olive/45 blur-[110px]"
        />

        <div className="relative">
          <div className="max-w-3xl">
            <span className="label-cap inline-flex items-center gap-2 text-mustard">
              <StarBurst className="h-3 w-3" />
              Menús digitales con código QR
            </span>

            <h2 className="headline-lg mt-4 text-cream text-balance-tight">{agency.pitch}</h2>

            {agency.pitchLead && (
              <p className="mt-5 text-[1.02rem] leading-relaxed text-cream/72 md:text-[1.08rem]">
                {agency.pitchLead}
              </p>
            )}
          </div>

          {highlights.length > 0 && (
            <ul className="mt-10 grid gap-4 sm:grid-cols-3 sm:gap-5">
              {highlights.map((item) => {
                const Icon = ICONS[item.icon];
                return (
                  <li
                    key={item.title}
                    className="rounded-[1.4rem] border-[1.5px] border-cream/14 bg-cream/[0.04] px-5 py-5 transition-colors hover:border-mustard/45"
                  >
                    <span className="inline-grid h-10 w-10 place-items-center rounded-xl bg-mustard text-charcoal">
                      <Icon size={19} strokeWidth={2.4} aria-hidden />
                    </span>
                    <h3 className="mt-3.5 font-heading text-[1.02rem] font-bold uppercase leading-tight tracking-[0.02em] text-cream">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[0.88rem] leading-relaxed text-cream/62">
                      {item.text}
                    </p>
                  </li>
                );
              })}
            </ul>
          )}

          {/* Firma del autor + llamado a la acción */}
          <div className="mt-10 flex flex-col gap-6 border-t border-cream/14 pt-7 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <span
                aria-hidden
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-[1.5px] border-mustard/60 font-display text-[1.15rem] text-mustard"
              >
                CA
              </span>
              <div>
                <p className="font-heading text-[1.05rem] font-bold uppercase leading-tight tracking-[0.04em] text-cream">
                  {agency.fullName ?? agency.name}
                </p>
                {agency.role && (
                  <p className="mt-0.5 text-[0.85rem] text-cream/58">{agency.role}</p>
                )}
              </div>
            </div>

            {agency.url ? (
              <a
                href={agency.url}
                target="_blank"
                rel="noopener noreferrer"
                className="press inline-flex h-13 shrink-0 items-center justify-center gap-2 rounded-2xl bg-mustard px-7 font-heading text-[0.92rem] font-bold uppercase tracking-[0.1em] text-charcoal transition-colors hover:bg-cream"
              >
                {agency.pitchCta}
                <ArrowUpRight size={18} strokeWidth={2.8} aria-hidden />
              </a>
            ) : (
              <p className="font-heading text-[0.82rem] uppercase tracking-[0.14em] text-cream/45">
                Escríbeme y lo montamos para tu negocio
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
