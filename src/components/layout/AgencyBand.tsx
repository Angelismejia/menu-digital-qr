import { ArrowUpRight } from 'lucide-react';
import { Squiggle } from '../ui/Doodles';
import { restaurant } from '../../config/restaurant.config';

/** Llamado discreto para dueños de negocios interesados en la plantilla. */
export function AgencyBand() {
  const { agency } = restaurant;
  if (!agency.pitch) return null;

  return (
    <section className="mx-auto mt-20 max-w-[86rem] px-gutter">
      <div className="flex flex-col items-start gap-4 rounded-[1.75rem] border-[1.5px] border-dashed border-charcoal/25 px-6 py-7 md:flex-row md:items-center md:justify-between md:px-10">
        <div>
          <Squiggle className="mb-3 h-2.5 w-24 text-orange/70" />
          <p className="font-heading text-[1.15rem] font-bold uppercase leading-tight tracking-[0.02em] md:text-[1.35rem]">
            {agency.pitch}
          </p>
          <p className="mt-1.5 text-[0.9rem] text-charcoal/55">
            Menús digitales con pedidos por WhatsApp, hechos por {agency.name}.
          </p>
        </div>

        {agency.url && (
          <a
            href={agency.url}
            target="_blank"
            rel="noopener noreferrer"
            className="press inline-flex h-12 shrink-0 items-center gap-2 rounded-2xl bg-charcoal px-6 font-heading text-[0.85rem] font-semibold uppercase tracking-[0.1em] text-cream transition-colors hover:bg-orange"
          >
            {agency.pitchCta}
            <ArrowUpRight size={16} strokeWidth={2.6} aria-hidden />
          </a>
        )}
      </div>
    </section>
  );
}
