import { useEffect } from 'react';
import { getLenis, gsap, initSmoothScroll, ScrollTrigger } from '@/lib/smoothScroll';

/** Section (ou footer) qui contient l'élément : sert de déclencheur aux effets. */
const scopeOf = (el: Element) => el.closest('section, footer') ?? el.parentElement ?? el;

/**
 * Effets de défilement pilotés par des attributs `data-*` dans le JSX :
 *
 * - `data-hero`, `data-hero-media`, `data-hero-content` : sortie en parallaxe du haut de page
 * - `data-parallax="10"` : l'image glisse plus lentement que la page (amplitude en %)
 * - `data-clip-in` : la section s'ouvre comme une carte qui s'agrandit jusqu'aux bords
 * - `data-curtain` : l'élément se dévoile de haut en bas, comme un rideau
 * - `data-drift="-20"` : glissement horizontal lié au défilement (en %)
 * - `data-count` (+ `data-count-from`) : les chiffres défilent jusqu'à leur valeur
 * - `data-velocity-skew` : légère inclinaison selon la vitesse de défilement
 */
export function useScrollAnimations() {
  useEffect(() => {
    const destroySmoothScroll = initSmoothScroll();
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Haut de page : l'image s'enfonce, le titre remonte et s'efface
      const hero = document.querySelector('[data-hero]');
      if (hero) {
        gsap
          .timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
          .to('[data-hero-media]', { yPercent: 18, scale: 1.08, ease: 'none' }, 0)
          .to('[data-hero-content]', { yPercent: -40, opacity: 0, ease: 'none' }, 0);
      }

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const amount = Number(el.dataset.parallax) || 10;
        const scale = 1 + (amount * 2) / 100;
        gsap.fromTo(
          el,
          { yPercent: -amount, scale },
          {
            yPercent: amount,
            scale,
            ease: 'none',
            scrollTrigger: { trigger: scopeOf(el), start: 'top bottom', end: 'bottom top', scrub: true },
          },
        );
      });

      // Image qui se resserre : très zoomée à l'entrée, cadrée normalement en sortie
      gsap.utils.toArray<HTMLElement>('[data-zoom-out]').forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1.35 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom 40%', scrub: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-clip-in]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(6% 5% 0% 5% round 32px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0px)',
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 10%', scrub: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-curtain]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 30%', scrub: 0.6 },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-drift]').forEach((el) => {
        gsap.fromTo(
          el,
          { xPercent: 0 },
          {
            xPercent: Number(el.dataset.drift) || -20,
            ease: 'none',
            scrollTrigger: { trigger: scopeOf(el), start: 'top bottom', end: 'bottom top', scrub: true },
          },
        );
      });

      // Mot qui glisse depuis la droite en entrant à l'écran
      gsap.utils.toArray<HTMLElement>('[data-slide-in]').forEach((el) => {
        gsap.fromTo(
          el,
          { xPercent: 18, opacity: 0.15 },
          {
            xPercent: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 50%', scrub: 0.6 },
          },
        );
      });

      // Flèches qui pivotent vers la droite au fil du défilement
      gsap.utils.toArray<SVGElement>('[data-spin]').forEach((el) => {
        gsap.fromTo(
          el,
          { rotate: -90 },
          {
            rotate: 0,
            ease: 'none',
            transformOrigin: '50% 50%',
            scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 55%', scrub: 0.6 },
          },
        );
      });

      // Compteurs : « 250 », « 15K », « 06 », « 2026 »…
      const counters = gsap.utils.toArray<HTMLElement>('[data-count]').map((el) => {
        const finalText = el.textContent ?? '';
        const match = finalText.match(/^(\d+)(.*)$/);
        if (match) {
          const [, digits, suffix] = match;
          const counter = { value: Number(el.dataset.countFrom ?? 0) };
          const format = () => `${String(Math.round(counter.value)).padStart(digits.length, '0')}${suffix}`;
          el.textContent = format();
          gsap.to(counter, {
            value: Number(digits),
            duration: 2,
            ease: 'power3.out',
            onUpdate: () => {
              el.textContent = format();
            },
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
        }
        return { el, finalText };
      });

      // Inclinaison selon la vitesse (bandeau défilant)
      const lenis = getLenis();
      const skewTargets = gsap.utils.toArray<HTMLElement>('[data-velocity-skew]');
      const setters = skewTargets.map((el) => gsap.quickTo(el, 'skewX', { duration: 0.5, ease: 'power3.out' }));
      const unsubscribe = lenis?.on('scroll', ({ velocity }) => {
        const skew = gsap.utils.clamp(-7, 7, velocity * 0.35);
        setters.forEach((set) => set(skew));
      });

      ScrollTrigger.refresh();

      return () => {
        unsubscribe?.();
        counters.forEach(({ el, finalText }) => {
          el.textContent = finalText;
        });
      };
    });

    // Desktop uniquement : éléments qui défilent à des vitesses différentes (effet de vague)
    mm.add('(min-width: 1001px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('[data-speed]').forEach((el) => {
        const distance = Number(el.dataset.speed) || 60;
        gsap.fromTo(
          el,
          { y: distance },
          {
            y: -distance,
            ease: 'none',
            scrollTrigger: { trigger: scopeOf(el), start: 'top bottom', end: 'bottom top', scrub: true },
          },
        );
      });
    });

    // Les images chargées en différé modifient la hauteur de la page : on recalcule
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);

    return () => {
      window.removeEventListener('load', refresh);
      mm.revert();
      destroySmoothScroll();
    };
  }, []);
}
