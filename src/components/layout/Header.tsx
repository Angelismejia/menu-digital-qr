import { memo, useEffect, useState } from 'react';
import { MessageCircle, QrCode, ShoppingBag } from 'lucide-react';
import { Wordmark } from './Wordmark';
import { Marquee } from '../ui/Marquee';
import { restaurant } from '../../config/restaurant.config';
import { assetUrl } from '../../lib/asset';
import { features } from '../../config/features';
import { buildContactUrl } from '../../lib/whatsapp';
import { cn } from '../../lib/cn';

interface HeaderProps {
  cartCount: number;
  pulse: number;
  onOpenCart: () => void;
  onOpenContact: () => void;
  onGoToQr: () => void;
}

export const Header = memo(function Header({
  cartCount,
  pulse,
  onOpenCart,
  onOpenContact,
  onGoToQr,
}: HeaderProps) {
  const [bumping, setBumping] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (pulse === 0) return;
    setBumping(true);
    const timer = window.setTimeout(() => setBumping(false), 460);
    return () => window.clearTimeout(timer);
  }, [pulse]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappHref = restaurant.demoMode
    ? undefined
    : buildContactUrl(`Hola ${restaurant.brand.name}, quisiera hacer un pedido.`);

  return (
    <>
      <div className="bg-charcoal py-2 text-cream">
        <Marquee items={restaurant.brand.hero.ticker} />
      </div>

      <header
        className={cn(
          'sticky top-0 z-40 h-(--mw-header) border-b bg-cream/92 backdrop-blur-md transition-shadow',
          scrolled ? 'border-charcoal/12 shadow-[0_6px_24px_-18px_rgba(32,32,30,0.9)]' : 'border-transparent',
        )}
      >
        <div className="mx-auto flex h-full max-w-[86rem] items-center justify-between gap-4 px-gutter">
          <a href="#inicio" className="flex items-center gap-3" aria-label={`${restaurant.brand.name} — inicio`}>
            <img
              src={assetUrl(restaurant.brand.logo)}
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 shrink-0"
            />
            <Wordmark size="sm" />
          </a>

          <nav
            className="hidden shrink-0 items-center gap-4 whitespace-nowrap md:flex lg:gap-7"
            aria-label="Secciones"
          >
            <a href="#menu" className="font-heading text-sm font-semibold uppercase tracking-[0.12em] hover:text-orange">
              Menú
            </a>
            {features.venueSection && (
              <a href="#local" className="font-heading text-sm font-semibold uppercase tracking-[0.12em] hover:text-orange">
                El local
              </a>
            )}
            {features.qr && (
              <button
                type="button"
                onClick={onGoToQr}
                className="flex items-center gap-1.5 font-heading text-sm font-semibold uppercase tracking-[0.12em] hover:text-orange"
              >
                <QrCode size={15} strokeWidth={2.4} aria-hidden />
                Código QR
              </button>
            )}
          </nav>

          <div className="flex items-center gap-2">
            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="press hidden h-11 items-center gap-2 rounded-2xl bg-olive px-4 font-heading text-[0.82rem] font-semibold uppercase tracking-[0.1em] text-cream sm:inline-flex"
              >
                <MessageCircle size={16} strokeWidth={2.4} aria-hidden />
                WhatsApp
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenContact}
                className="press hidden h-11 items-center gap-2 rounded-2xl bg-olive px-4 font-heading text-[0.82rem] font-semibold uppercase tracking-[0.1em] text-cream sm:inline-flex"
              >
                <MessageCircle size={16} strokeWidth={2.4} aria-hidden />
                WhatsApp
              </button>
            )}

            {features.cart && (
              <button
                type="button"
                onClick={onOpenCart}
                aria-label={`Ver pedido, ${cartCount} ${cartCount === 1 ? 'producto' : 'productos'}`}
                className={cn(
                  'press relative grid h-11 w-11 place-items-center rounded-2xl bg-charcoal text-cream',
                  bumping && 'anim-bump',
                )}
              >
                <ShoppingBag size={19} strokeWidth={2.2} aria-hidden />
                {cartCount > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 grid h-6 min-w-6 place-items-center rounded-full border-2 border-cream bg-orange px-1 font-display text-[0.72rem] leading-none text-cream tabular-nums">
                    {cartCount}
                  </span>
                )}
              </button>
            )}
          </div>
        </div>
      </header>
    </>
  );
});
