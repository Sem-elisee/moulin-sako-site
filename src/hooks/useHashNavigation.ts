import { useEffect } from 'react';
import { ScrollTrigger, scrollToTarget } from '@/lib/smoothScroll';

/**
 * Navigation par adresse (#section) :
 * - à l'ouverture d'un lien partagé (ex. …/#processus), place la page sur la bonne section
 *   une fois la mise en page stabilisée (sections épinglées, polices, images) ;
 * - boutons Précédent / Suivant du navigateur : défile jusqu'à la section correspondante.
 */
export function useHashNavigation() {
  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';

    const goToHash = (immediate: boolean) => {
      const hash = window.location.hash;
      if (hash.length > 1) scrollToTarget(hash, { immediate });
      else scrollToTarget(0, { immediate });
    };

    let timer = 0;
    if (window.location.hash.length > 1) {
      timer = window.setTimeout(() => {
        ScrollTrigger.refresh();
        goToHash(true);
      }, 400);
    }

    const onPopState = () => goToHash(false);
    window.addEventListener('popstate', onPopState);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);
}
