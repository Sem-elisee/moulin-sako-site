import { useRef } from 'react';
import type { MouseEvent } from 'react';
import { Arrow } from '@/components/ui/Arrow';

type HeroProps = {
  /** true si l’écran d’intro n’a pas été joué : le titre apparaît sans attendre */
  introSkipped?: boolean;
};

export function Hero({ introSkipped = false }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  // Léger effet de parallaxe de l'image selon la position de la souris
  const moveHero = (event: MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;
    heroRef.current.style.setProperty('--mx', `${x * 18}px`);
    heroRef.current.style.setProperty('--my', `${y * 12}px`);
  };

  return (
    <section
      id="accueil"
      data-hero
      ref={heroRef}
      onMouseMove={moveHero}
      className="relative h-svh min-h-[720px] overflow-hidden text-white [--mx:0px] [--my:0px] mobile:min-h-[690px]"
    >
      <div data-hero-media className="absolute inset-0 overflow-hidden bg-night after:absolute after:inset-0 after:bg-hero-shade after:content-['']">
        <img
          src="images/v2/hero-line.webp"
          alt="Équipe MSCI au cœur de la ligne de production"
          fetchPriority="high"
          className="h-[calc(100%+35px)] w-[calc(100%+35px)] object-cover object-[center_56%] [filter:saturate(.72)_contrast(1.05)] [transform:translate(var(--mx),var(--my))_scale(1.07)] [transition:transform_.25s_ease-out] mobile:object-[58%_center]"
        />
      </div>
      <div className="absolute inset-0 bg-noise opacity-[.28] mix-blend-soft-light" />

      <div className="absolute top-24 right-[4vw] left-[4vw] grid grid-cols-3 border-b border-white/20 py-3 text-[11px] tracking-[.15em] uppercase mobile:top-[76px] mobile:right-5 mobile:left-5 mobile:grid-cols-2">
        <span>Industrie meunière</span>
        <span className="text-center mobile:hidden">Abidjan · Côte d’Ivoire</span>
        <span className="text-right">Depuis 2018</span>
      </div>

      <div data-hero-content className="absolute bottom-[20vh] left-[7vw] z-2 mobile:bottom-[24vh] mobile:left-5">
        <p className="mb-[18px] text-[13px] font-bold tracking-[.15em] text-acid uppercase">Un moulin ivoirien. Une vision d’avenir.</p>
        <h1 className="text-[clamp(92px,13.5vw,205px)] leading-[.68] mobile:text-[clamp(68px,23vw,100px)] mobile:leading-[.72]">
          <span className={`-my-[.22em] block py-[.22em] ${introSkipped ? "animate-[title-up_1s_.2s_both]" : "animate-[title-up_1s_1.7s_both]"} overflow-hidden`}>Du grain</span>
          <span className={`-my-[.22em] ml-[12vw] block py-[.22em] ${introSkipped ? "animate-[title-up_1s_.35s_both]" : "animate-[title-up_1s_1.85s_both]"} overflow-hidden mobile:ml-0`}>
            au <em>pain.</em>
          </span>
        </h1>
      </div>

      <div
        aria-hidden="true"
        className="absolute top-[21%] right-[7vw] flex h-[122px] w-[122px] items-center justify-center mobile:top-[20%] mobile:right-5 mobile:h-[92px] mobile:w-[92px]"
      >
        <svg viewBox="0 0 120 120" className="h-full w-full animate-[rotate_18s_linear_infinite]">
          <defs>
            <path id="orbit" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
          </defs>
          <text className="fill-white font-sans text-[6.3px] font-semibold tracking-[1.2px]">
            <textPath href="#orbit">MOULIN SAKO · CÔTE D’IVOIRE · 2026 · </textPath>
          </text>
        </svg>
        <span className="absolute font-serif text-[20px] text-signal">MSCI</span>
      </div>

      <div className="absolute right-[4vw] bottom-[7vh] left-[4vw] z-2 flex items-end justify-between mobile:right-5 mobile:bottom-[45px] mobile:left-5">
        <p className="text-[13px] leading-[1.6] uppercase mobile:hidden">
          Transformer le blé du monde
          <br />
          en pain de chez nous.
        </p>
        <a href="#vision" className="group flex min-h-11 items-center gap-[15px] text-[12px] tracking-[.13em] uppercase mobile:ml-auto">
          <span>Découvrir</span>
          <Arrow className="h-[18px] w-[18px] rotate-90 transition-transform duration-300 group-hover:translate-y-1" />
        </a>
      </div>
    </section>
  );
}
