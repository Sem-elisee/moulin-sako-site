# Moulin Sako Côte d’Ivoire — Site institutionnel

React 19 · TypeScript · Tailwind CSS v4 · Vite · pnpm

## Commandes

```bash
pnpm install      # installer les dépendances
pnpm dev          # serveur de développement (http://localhost:5173)
pnpm build        # vérification TypeScript + build de production dans dist/
pnpm preview      # prévisualiser le build
```

## Structure

```
public/
  favicon.png
  images/                 # visuels du site (.webp)
src/
  main.tsx                # point d'entrée React
  App.tsx                 # assemblage de la page
  index.css               # Tailwind, thème (couleurs, polices), keyframes
  components/
    layout/               # Header (+ menu), Footer, IntroScreen, ScrollProgress
    ui/                   # Arrow, Mark (logo), SectionLabel
  sections/               # Hero, Ticker, Vision, Industry, Process, People, Commitments, Horizon
  hooks/                  # useIntro, useScrollProgress, useRevealOnScroll
  data/content.ts         # textes et données (étapes, chiffres, engagements, liens)
```

## Thème

Les couleurs sont définies dans `src/index.css` (`@theme`) et utilisables en classes Tailwind :
`night`, `forest`, `signal`, `acid`, `paper`, `ink` (ex. `bg-signal`, `text-night`).

Points de rupture : `tablet:` (≤ 1000px) et `mobile:` (≤ 700px).

Les éléments avec la classe `motion-in` apparaissent au défilement.

## Défilement et animations au scroll

- `src/lib/smoothScroll.ts` : défilement fluide (Lenis) synchronisé avec GSAP ScrollTrigger.
- `src/hooks/useScrollAnimations.ts` : effets déclenchés par des attributs dans le JSX :
  `data-parallax="10"`, `data-clip-in`, `data-curtain`, `data-drift="-20"`, `data-count`, `data-velocity-skew`,
  `data-hero` / `data-hero-media` / `data-hero-content`.
- Section Processus : épinglée sur desktop, le défilement fait avancer les 4 étapes.
- Tout est désactivé si l'utilisateur demande à réduire les animations.
