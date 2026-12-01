import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'msci-intro-seen';

function shouldSkipIntro() {
  try {
    return (
      // Arrivée par un lien vers une section (ex. …/#processus) : on va droit au but
      (window.location.hash.length > 1 && window.location.hash !== '#accueil') ||
      sessionStorage.getItem(STORAGE_KEY) === '1' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  } catch {
    return false;
  }
}

function rememberIntro() {
  try {
    sessionStorage.setItem(STORAGE_KEY, '1');
  } catch {
    /* stockage indisponible (navigation privée) : on ignore */
  }
}

/**
 * Écran d'introduction :
 * - affiché une seule fois par session (pas à chaque rechargement) ;
 * - ignoré si l'utilisateur a demandé à réduire les animations ;
 * - peut être passé d'un clic ou avec une touche du clavier ;
 * - bloque le défilement tant qu'il est visible.
 */
export function useIntro(duration = 1650) {
  const [skipped] = useState(shouldSkipIntro);
  const [done, setDone] = useState(skipped);

  const finish = useCallback(() => {
    setDone(true);
    rememberIntro();
  }, []);

  useEffect(() => {
    if (done) return;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';

    const timer = window.setTimeout(finish, duration);
    window.addEventListener('keydown', finish, { once: true });

    return () => {
      root.style.overflow = previousOverflow;
      window.clearTimeout(timer);
      window.removeEventListener('keydown', finish);
    };
  }, [done, duration, finish]);

  return { done, skipped, finish };
}
