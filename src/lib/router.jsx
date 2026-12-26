import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { PAGES } from '../content';

const Ctx = createContext(null);
export const useRoute = () => useContext(Ctx);

const clean = (p) => p.replace(/\.html$/, '').replace(/\/+$/, '').replace(/^\/index$/, '') || '/';
const read = () => ({ path: clean(location.pathname), hash: location.hash.slice(1) });

export function Router({ initial, children }) {
  const [route, setRoute] = useState(initial ?? read);

  useEffect(() => {
    setRoute((r) => { const now = read(); return r.path === now.path && r.hash === now.hash ? r : now; });
    const sync = () => setRoute(read());
    addEventListener('popstate', sync);
    return () => removeEventListener('popstate', sync);
  }, []);

  const go = useCallback((to) => {
    history.pushState(null, '', to);
    setRoute(read());
    if (!location.hash) scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useLayoutEffectBrowser(() => { document.title = (PAGES[route.path] ?? PAGES['/404']).title; }, [route.path]);

  const value = useMemo(() => ({ ...route, go }), [route, go]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

const useLayoutEffectBrowser = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** A normal link that changes page without reloading. */
export function Link({ to, onClick, ...rest }) {
  const { go } = useRoute();
  return (
    <a
      href={to}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
        e.preventDefault();
        go(to);
      }}
      {...rest}
    />
  );
}
