import { useEffect, useState } from 'react';

type HeaderScrollState = { scrolled: boolean; hidden: boolean };

/**
 * `scrolled` : la page a quitté le haut → le header passe en version compacte.
 * `hidden`   : l'utilisateur descend → le header se masque ; il réapparaît dès qu'il remonte.
 */
export function useHeaderScroll(threshold = 8): HeaderScrollState {
  const [state, setState] = useState<HeaderScrollState>({ scrolled: false, hidden: false });

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      let hidden: boolean | null = null;

      if (y < 40) {
        hidden = false;
        lastY = y;
      } else if (Math.abs(delta) > threshold) {
        hidden = delta > 0 && y > window.innerHeight * 0.6;
        lastY = y;
      }

      const scrolled = y > 40;
      setState((prev) => {
        const next = { scrolled, hidden: hidden ?? prev.hidden };
        return next.scrolled === prev.scrolled && next.hidden === prev.hidden ? prev : next;
      });
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return state;
}
