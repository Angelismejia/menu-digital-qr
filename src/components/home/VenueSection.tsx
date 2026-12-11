import { Clock, MapPin, Navigation } from 'lucide-react';
import { SmartImage } from '../ui/SmartImage';
import { Sticker } from '../ui/Sticker';
import { restaurant } from '../../config/restaurant.config';
import { useReveal } from '../../hooks/useReveal';
import { cn } from '../../lib/cn';

/** Bloque "nuestro local": foto, dirección y horario. */
export function VenueSection() {
  const { ref, visible } = useReveal<HTMLElement>();
  const { brand, contact, hours, hoursNote } = restaurant;

  return (
    <section
      ref={ref}
      id="local"
      aria-labelledby="local-title"
      className={cn(
        'mx-auto mt-16 max-w-[86rem] scroll-mt-40 px-gutter md:mt-24',
        visible ? 'reveal-in' : 'reveal',
      )}
    >
      <div className="grid items-center gap-9 md:grid-cols-2 md:gap-14">
        <div className="relative">
          <div className="blob-b overflow-hidden border-[1.5px] border-charcoal/85">
            <div className="aspect-[4/3] w-full">
              <SmartImage
                src={brand.cover.src}
                src2x={brand.cover.src2x}
                baseWidth={900}
                alt={brand.cover.alt}
                sizes="(min-width: 768px) 44vw, 92vw"
                className="lift-img"
              />
            </div>
          </div>
          <Sticker rotate={-8} tone="cream" className="absolute -bottom-4 left-4 shadow-[3px_3px_0_0_var(--mw-charcoal)]">
            Ven a comer aquí
          </Sticker>
        </div>

        <div>
          <span className="label-cap text-orange">Nuestro local</span>
          <h2 id="local-title" className="headline-lg mt-2.5">
            Pasa por la esquina
          </h2>
          <p className="mt-4 max-w-md text-[1rem] leading-relaxed text-charcoal/72">
            {brand.description}
          </p>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <div>
              <h3 className="label-cap flex items-center gap-1.5 text-charcoal/45">
                <MapPin size={14} strokeWidth={2.6} aria-hidden /> Dirección
              </h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed">
                {contact.address}
                <br />
                {contact.city}
              </p>
              <a
                href={contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1.5 font-heading text-[0.82rem] font-semibold uppercase tracking-[0.1em] text-orange underline-offset-4 hover:underline"
              >
                <Navigation size={14} strokeWidth={2.6} aria-hidden /> Cómo llegar
              </a>
            </div>

            <div>
              <h3 className="label-cap flex items-center gap-1.5 text-charcoal/45">
                <Clock size={14} strokeWidth={2.6} aria-hidden /> Horario
              </h3>
              <ul className="mt-2 space-y-1 text-[0.95rem]">
                {hours.map((hour) => (
                  <li key={hour.days}>
                    <span className="text-charcoal/55">{hour.days}:</span> {hour.time}
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[0.8rem] text-charcoal/45">{hoursNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
