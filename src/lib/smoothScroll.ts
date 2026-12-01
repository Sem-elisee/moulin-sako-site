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

/** Défile jusqu'à une section (`#id`) ou une position en pixels, même si le défilement est en pause. */
export function scrollToTarget(target: string | number) {
  const element = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : null;
  if (typeof target === 'string' && !element) return;

  if (lenis) {
    lenis.scrollTo(element ?? (target as number), { duration: 1.4, easing: easeOutExpo, force: true });
    return;
  }
  if (element) element.scrollIntoView({ behavior: 'smooth' });
  else window.scrollTo({ top: target as number, behavior: 'smooth' });
}

export { gsap, ScrollTrigger };
