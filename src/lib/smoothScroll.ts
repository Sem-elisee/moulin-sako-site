import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

/** Courbe de décélération « expo out » : départ vif, arrivée très douce. */
const easeOutExpo = (t: number) => Math.min(1, 1.001 - 2 ** (-10 * t));

/**
 * Défilement fluide (inertie) synchronisé avec GSAP ScrollTrigger.
 * - `anchors` : les liens #section défilent en douceur ;
 * - `autoToggle` : se met en pause tout seul quand le menu ou l'intro bloquent la page ;
 * - désactivé si l'utilisateur préfère réduire les animations.
 */
export function initSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  lenis = new Lenis({
    duration: 1.2,
    easing: easeOutExpo,
    anchors: { duration: 1.4, easing: easeOutExpo },
    autoToggle: true,
    allowNestedScroll: true,
  });

  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
  };
}

export const getLenis = () => lenis;

/**
 * Défile jusqu'à une section (`#id`) ou une position en pixels.
 *
 * Si Lenis est en pause (menu ouvert → `overflow` bloqué sur <html>), on attend qu'il redémarre :
 * son redémarrage appelle `reset()`, qui annulerait une animation lancée trop tôt
 * (c'est ce qui empêchait les liens du menu de défiler).
 */
export function scrollToTarget(target: string | number, { immediate = false } = {}) {
  let element: HTMLElement | null = null;
  try {
    element = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : null;
  } catch {
    return; // ancre invalide dans l'adresse
  }
  if (typeof target === 'string' && !element) return;

  const run = () => {
    if (lenis) {
      lenis.scrollTo(element ?? (target as number), { duration: 1.4, easing: easeOutExpo, force: true, immediate });
      return;
    }
    const behavior: ScrollBehavior = immediate ? 'instant' : 'smooth';
    if (element) element.scrollIntoView({ behavior });
    else window.scrollTo({ top: target as number, behavior });
  };

  // Attend (au plus ~1 s) que la page soit débloquée et que Lenis ait repris
  let frames = 0;
  const waitUntilFree = () => {
    const locked = ['hidden', 'clip'].includes(getComputedStyle(document.documentElement).overflowY);
    if ((locked || lenis?.isStopped) && frames++ < 60) {
      window.requestAnimationFrame(waitUntilFree);
      return;
    }
    // une image de plus : laisse passer le `transitionend` qui relance Lenis
    window.requestAnimationFrame(run);
  };
  waitUntilFree();
}

export { gsap, ScrollTrigger };
