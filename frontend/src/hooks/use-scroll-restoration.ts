import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const positions = new Map<string, number>();
const USER_SCROLL_EVENTS = ['wheel', 'touchstart', 'keydown'] as const;

// Pages fetch their data after mount, so on Back the document is still short and the browser's
// own restoration gets clamped. This re-applies the saved position while the page grows.
export function useScrollRestoration() {
  const { key, pathname } = useLocation();
  const navigationType = useNavigationType();
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
  }, []);

  // Layout effect: the old key's listener must be gone before the new page's clamp fires a scroll event.
  useLayoutEffect(() => {
    const save = () => positions.set(key, window.scrollY);
    window.addEventListener('scroll', save, { passive: true });
    return () => window.removeEventListener('scroll', save);
  }, [key]);

  useLayoutEffect(() => {
    const pathnameChanged = prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    if (navigationType !== 'POP') {
      if (pathnameChanged) window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = positions.get(key) ?? 0;

    // No early stop: RecipeInfo can load after PopularRecipes and insert content above the target.
    const restore = () => window.scrollTo({ top: target, behavior: 'instant' });
    const observer = new ResizeObserver(restore);
    const timer = window.setTimeout(() => stop(), 3000);
    const stop = () => {
      observer.disconnect();
      window.clearTimeout(timer);
      USER_SCROLL_EVENTS.forEach((type) => window.removeEventListener(type, stop));
    };

    USER_SCROLL_EVENTS.forEach((type) => window.addEventListener(type, stop, { passive: true }));
    observer.observe(document.body);
    restore();

    return stop;
  }, [key, pathname, navigationType]);
}
