import { useEffect, useState } from 'react';

export type Route = 'menu' | 'qr';

const parse = (): Route => (window.location.hash.replace('#', '').replace(/^\//, '') === 'qr' ? 'qr' : 'menu');

/** Enrutado mínimo por hash: evita una dependencia de router completa. */
export function useHashRoute() {
  const [route, setRoute] = useState<Route>(() =>
    typeof window === 'undefined' ? 'menu' : parse(),
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parse());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (next: Route) => {
    window.location.hash = next === 'menu' ? '/' : '/qr';
  };

  return { route, navigate } as const;
}
