import { Suspense, lazy, useEffect } from 'react';
import { MenuPage } from './components/MenuPage';
import { CartProvider } from './hooks/useCart';
import { useHashRoute } from './hooks/useHashRoute';
import { applyTheme } from './lib/theme';
import { restaurant } from './config/restaurant.config';
import { features } from './config/features';

/* La página del QR solo la usa el dueño: se carga bajo demanda. */
const QrPage = lazy(() => import('./components/qr/QrPage'));

function QrFallback() {
  return (
    <div className="grid min-h-dvh place-items-center bg-cream">
      <div className="skeleton h-64 w-64 rounded-[2rem]" aria-label="Cargando" />
    </div>
  );
}

export default function App() {
  const { route, navigate } = useHashRoute();

  useEffect(() => {
    applyTheme(restaurant.theme);
  }, []);

  useEffect(() => {
    document.title = restaurant.seo.title;
  }, []);

  return (
    <CartProvider>
      <div aria-hidden className="texture-grain" />
      {route === 'qr' && features.qr ? (
        <Suspense fallback={<QrFallback />}>
          <QrPage onBack={() => navigate('menu')} />
        </Suspense>
      ) : (
        <MenuPage onGoToQr={() => navigate('qr')} />
      )}
    </CartProvider>
  );
}
