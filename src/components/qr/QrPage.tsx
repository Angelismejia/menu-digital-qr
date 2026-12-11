import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { ArrowLeft, Download, Printer, RefreshCw } from 'lucide-react';
import { Wordmark } from '../layout/Wordmark';
import { Button } from '../ui/Button';
import { StarBurst } from '../ui/Doodles';
import { restaurant } from '../../config/restaurant.config';
import { assetUrl } from '../../lib/asset';

const SLUG = restaurant.brand.name
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/(^-|-$)/g, '');

/** Página para el dueño del restaurante: genera, descarga e imprime el QR. */
export function QrPage({ onBack }: { onBack: () => void }) {
  const defaultUrl = useMemo(() => {
    if (restaurant.qr.menuUrl) return restaurant.qr.menuUrl;
    if (typeof window === 'undefined') return '';
    return `${window.location.origin}${window.location.pathname}`.replace(/\/$/, '');
  }, []);

  const [url, setUrl] = useState(defaultUrl);
  const [preview, setPreview] = useState('');
  const [download, setDownload] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const value = url.trim();

    if (!value) {
      setPreview('');
      setDownload('');
      setError('Escribe la dirección donde está publicado el menú.');
      return;
    }

    setError('');
    const options = {
      margin: 1,
      color: { dark: restaurant.theme.colors.charcoal, light: '#FFFFFF' },
      errorCorrectionLevel: 'M' as const,
    };

    Promise.all([
      QRCode.toDataURL(value, { ...options, width: 640 }),
      QRCode.toDataURL(value, { ...options, width: 1400 }),
    ])
      .then(([small, large]) => {
        if (!active) return;
        setPreview(small);
        setDownload(large);
      })
      .catch(() => {
        if (!active) return;
        setPreview('');
        setDownload('');
        setError('No pudimos generar el código con esa dirección.');
      });

    return () => {
      active = false;
    };
  }, [url]);

  return (
    <main className="min-h-dvh bg-cream pb-16">
      <div className="mx-auto max-w-[72rem] px-gutter pt-8">
        <div className="no-print flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="press inline-flex items-center gap-2 font-heading text-[0.85rem] font-semibold uppercase tracking-[0.12em] text-charcoal/65 transition-colors hover:text-orange"
          >
            <ArrowLeft size={16} strokeWidth={2.6} aria-hidden /> Volver al menú
          </button>
          <span className="label-cap rounded-full border-[1.5px] border-charcoal/15 px-3 py-1.5 text-charcoal/50">
            Panel del restaurante
          </span>
        </div>

        <header className="no-print mt-8 max-w-2xl">
          <span className="label-cap text-orange">Código QR</span>
          <h1 className="headline-lg mt-2.5">Tu menú, en cada mesa</h1>
          <p className="mt-4 text-[1rem] leading-relaxed text-charcoal/70">
            Genera el código, descárgalo o imprímelo y colócalo en las mesas, la vitrina o el
            empaque de delivery. Al escanearlo, tus clientes abren este menú al instante.
          </p>
        </header>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[22rem_1fr] lg:gap-14">
          {/* ---------- Controles ---------- */}
          <section className="no-print" aria-label="Configuración del código">
            <label htmlFor="mw-qr-url" className="label-cap text-charcoal/55">
              Dirección del menú publicado
            </label>
            <input
              id="mw-qr-url"
              type="url"
              inputMode="url"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              placeholder="https://turestaurante.pages.dev"
              className="mt-2 h-12 w-full rounded-2xl border-[1.5px] border-charcoal/15 bg-cream px-4 text-[0.95rem] text-charcoal placeholder:text-charcoal/35 focus:border-charcoal/45 focus:outline-none"
            />
            {error ? (
              <p className="mt-2 text-[0.82rem] font-medium text-orange">{error}</p>
            ) : (
              <p className="mt-2 text-[0.82rem] leading-relaxed text-charcoal/50">
                Se usa la dirección actual por defecto. Cámbiala por el dominio final antes de
                imprimir.
              </p>
            )}

            {url.trim() !== defaultUrl && defaultUrl && (
              <button
                type="button"
                onClick={() => setUrl(defaultUrl)}
                className="mt-3 inline-flex items-center gap-1.5 text-[0.82rem] font-medium text-charcoal/55 hover:text-orange"
              >
                <RefreshCw size={14} strokeWidth={2.4} aria-hidden /> Usar la dirección actual
              </button>
            )}

            <div className="mt-7 flex flex-col gap-2.5">
              <a
                href={download || undefined}
                download={`qr-${SLUG}.png`}
                aria-disabled={!download}
                onClick={(event) => {
                  if (!download) event.preventDefault();
                }}
                className="press inline-flex h-13 items-center justify-center gap-2 rounded-2xl bg-charcoal px-6 font-heading text-[0.9rem] font-semibold uppercase tracking-[0.08em] text-cream transition-colors hover:bg-orange aria-disabled:pointer-events-none aria-disabled:opacity-45"
              >
                <Download size={17} strokeWidth={2.5} aria-hidden /> Descargar PNG
              </a>
              <Button variant="outline" size="md" onClick={() => window.print()} disabled={!preview}>
                <Printer size={17} strokeWidth={2.4} aria-hidden /> Imprimir tarjeta
              </Button>
            </div>

            <ul className="mt-8 space-y-2.5 border-t border-charcoal/12 pt-6 text-[0.86rem] leading-relaxed text-charcoal/60">
              <li>• Imprime en tamaño media carta o A5 para las mesas.</li>
              <li>• Deja un margen blanco alrededor: ayuda a que la cámara lo lea.</li>
              <li>• Verifica el código con dos teléfonos distintos antes de mandar a imprimir.</li>
            </ul>
          </section>

          {/* ---------- Tarjeta imprimible ---------- */}
          <section aria-label="Vista previa de la tarjeta" className="flex justify-center">
            <div className="print-sheet w-full max-w-[26rem] rounded-[2rem] border-[1.5px] border-charcoal bg-cream px-7 py-9 text-center shadow-[8px_10px_0_0_var(--mw-charcoal)]">
              <div className="flex items-center justify-center gap-3">
                <img src={assetUrl(restaurant.brand.logo)} alt="" width={44} height={44} className="h-11 w-11" />
                <Wordmark size="md" />
              </div>

              <p className="mt-2 font-heading text-[0.82rem] font-semibold uppercase tracking-[0.18em] text-charcoal/50">
                {restaurant.brand.tagline}
              </p>

              <h2 className="mt-7 font-display text-[2rem] leading-[0.92] text-orange">
                {restaurant.qr.headline}
              </h2>

              <div className="mx-auto mt-6 w-fit rounded-[1.5rem] border-[1.5px] border-charcoal/15 bg-white p-4">
                {preview ? (
                  <img
                    src={preview}
                    alt={`Código QR del menú de ${restaurant.brand.name}`}
                    width={240}
                    height={240}
                    className="h-[14rem] w-[14rem]"
                  />
                ) : (
                  <div className="skeleton h-[14rem] w-[14rem] rounded-xl" aria-hidden />
                )}
              </div>

              <p className="mt-5 font-heading text-[0.95rem] font-semibold uppercase tracking-[0.1em]">
                {restaurant.qr.caption}
              </p>
              <p className="mt-1.5 text-[0.82rem] text-charcoal/55">{restaurant.qr.footnote}</p>

              <div className="mt-7 flex items-center justify-center gap-2 border-t border-charcoal/12 pt-4 text-[0.68rem] uppercase tracking-[0.14em] text-charcoal/40">
                <StarBurst className="h-2.5 w-2.5 text-orange" />
                {restaurant.agency.creditShort ?? restaurant.agency.credit}
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default QrPage;
