import { useEffect } from 'react';

/** Ajoute la classe `show` aux éléments `.motion-in` lorsqu'ils entrent dans l'écran. */
export function useRevealOnScroll(selector = '.motion-in', threshold = 0.13) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('show');
        });
      },
      { threshold },
    );
    document.querySelectorAll(selector).forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [selector, threshold]);
}
