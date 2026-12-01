import { GrainPattern } from '@/components/ui/GrainPattern';
import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Arrow } from '@/components/ui/Arrow';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { processSteps } from '@/data/content';
import { gsap, ScrollTrigger, scrollToTarget } from '@/lib/smoothScroll';

const PANEL_ID = 'processus-panneau';

export function Process() {
  const [activeStep, setActiveStep] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pinRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const stepRef = useRef(0);
  const step = processSteps[activeStep];

  // Précharge les visuels des étapes pour un changement d'onglet instantané
  useEffect(() => {
    const timer = window.setTimeout(() => {
      processSteps.forEach(({ image }) => {
        const img = new Image();
        img.src = image;
      });
    }, 2500);
    return () => window.clearTimeout(timer);
  }, []);

  // Desktop : le module reste épinglé à l'écran et le défilement fait avancer les étapes
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1001px) and (prefers-reduced-motion: no-preference)', () => {
      const trigger = ScrollTrigger.create({
        trigger: pinRef.current,
        start: 'center center',
        end: () => `+=${window.innerHeight * 2.4}`,
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          if (progressRef.current) progressRef.current.style.transform = `scaleX(${self.progress})`;
          const next = Math.min(processSteps.length - 1, Math.floor(self.progress * processSteps.length));
          if (next !== stepRef.current) {
            stepRef.current = next;
            setActiveStep(next);
          }
        },
      });
      triggerRef.current = trigger;
      return () => {
        triggerRef.current = null;
        if (progressRef.current) progressRef.current.style.transform = '';
      };
    });
    return () => mm.revert();
  }, []);

  /** Clic ou clavier : en mode épinglé, on défile jusqu'à la position de l'étape. */
  const selectStep = (index: number) => {
    stepRef.current = index;
    setActiveStep(index);
    const trigger = triggerRef.current;
    if (trigger) {
      const position = trigger.start + (trigger.end - trigger.start) * ((index + 0.5) / processSteps.length);
      scrollToTarget(position);
    }
  };

  // Navigation clavier des onglets (flèches, Début, Fin) — motif WAI-ARIA
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = processSteps.length - 1;
    const keys: Record<string, number> = {
      ArrowRight: activeStep === last ? 0 : activeStep + 1,
      ArrowDown: activeStep === last ? 0 : activeStep + 1,
      ArrowLeft: activeStep === 0 ? last : activeStep - 1,
      ArrowUp: activeStep === 0 ? last : activeStep - 1,
      Home: 0,
      End: last,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectStep(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      id="processus"
      className="relative isolate bg-paper px-[6vw] pt-[120px] pb-[150px] mobile:px-6 mobile:pt-[85px] mobile:pb-[100px]"
    >
      {/* Visuels des étapes en fond, en transparence (fondu enchaîné selon l'étape active) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {processSteps.map((item, index) => (
          <img
            key={item.id}
            src={item.image}
            alt=""
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover grayscale-[.3] [transition:opacity_.9s_ease] ${
              activeStep === index ? 'opacity-[.14]' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--color-paper)_0%,transparent_18%,transparent_82%,var(--color-paper)_100%)]" />
      </div>
      <GrainPattern className="text-forest opacity-[.06]" fade="edges" />
      <SectionLabel index="03">La chaîne de valeur</SectionLabel>

      <div className="motion-in mt-[85px] mb-[90px] mobile:mt-[65px] mobile:mb-[60px]">
        <p className="mb-[18px] text-[12px] font-bold tracking-[.14em] text-signal uppercase">Du grain au pain</p>
        <h2 className="text-[clamp(60px,7.8vw,118px)] leading-[.9] mobile:text-[51px]">
          Maîtriser chaque étape.
          <br />
          <em>Garantir chaque fournée.</em>
        </h2>
      </div>

      <div ref={pinRef}>
      <div className="motion-in relative grid min-h-[620px] bg-paper/80 backdrop-blur-[2px] grid-cols-[.55fr_1fr_.7fr] border border-ink/22 tablet:grid-cols-[.65fr_1.35fr] mobile:flex mobile:flex-col">
        <div
          role="tablist"
          aria-label="Étapes de transformation"
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
          className="flex flex-col border-r border-ink/22 mobile:grid mobile:grid-cols-2 mobile:border-r-0 mobile:border-b"
        >
          {processSteps.map((item, index) => {
            const active = activeStep === index;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                id={`processus-onglet-${item.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={PANEL_ID}
                tabIndex={active ? 0 : -1}
                onClick={() => selectStep(index)}
                className={`grid flex-1 grid-cols-[35px_1fr_25px] items-center border-b border-ink/22 px-[25px] py-5 text-left [transition:background_.25s,color_.25s] last:border-b-0 focus-visible:-outline-offset-4 mobile:min-h-20 mobile:grid-cols-[28px_1fr] mobile:p-[15px] mobile:nth-[odd]:border-r mobile:nth-3:border-b-0 ${
                  active ? 'bg-signal text-night' : 'text-ink hover:bg-ink/5'
                }`}
              >
                <span className="text-[12px]">{item.id}</span>
                <b className="font-serif text-[clamp(22px,2vw,30px)] font-normal mobile:text-[20px]">{item.label}</b>
                <i
                  className={`flex h-[25px] w-[25px] items-center justify-center rounded-full border border-current [transition:.25s] mobile:hidden ${
                    active ? 'opacity-100 [transform:translateX(0)]' : 'opacity-0 [transform:translateX(-8px)]'
                  }`}
                >
                  <Arrow className="h-3 w-3" />
                </i>
              </button>
            );
          })}
        </div>

        <div className="relative overflow-hidden after:absolute after:inset-0 after:bg-process-shade after:content-[''] mobile:h-[380px]">
          <img
            key={step.image}
            src={step.image}
            alt=""
            className="h-full w-full animate-[image-in_.65s_cubic-bezier(.2,.7,.2,1)] object-cover"
          />
          <div className="absolute bottom-7 left-[30px] z-1 flex flex-col text-white">
            <strong className="font-serif text-[55px] leading-none font-normal">{step.metric}</strong>
            <span className="text-[12px] tracking-[.13em] uppercase">{step.metricLabel}</span>
          </div>
          <span className="absolute top-[25px] right-[25px] z-1 text-[12px] tracking-[.13em] text-white uppercase">
            {step.id} / 04
          </span>
        </div>

        <div
          key={step.id}
          id={PANEL_ID}
          role="tabpanel"
          aria-labelledby={`processus-onglet-${step.id}`}
          aria-live="polite"
          className="animate-[copy-in_.55s_ease] self-end px-[38px] py-[45px] tablet:col-span-2 mobile:px-[25px] mobile:pt-[35px] mobile:pb-[45px]"
        >
          <span className="text-[12px] font-bold tracking-[.13em] text-signal uppercase">{step.label}</span>
          <h3 className="mt-[22px] mb-7 text-[clamp(35px,3.5vw,54px)] leading-none">{step.title}</h3>
          <p className="text-[16px] leading-[1.8]">{step.text}</p>
        </div>
        {/* progression du défilement épinglé (desktop) */}
        <span aria-hidden="true" className="absolute inset-x-0 -bottom-px h-[2px] overflow-hidden tablet:hidden">
          <span ref={progressRef} className="block h-full origin-left bg-signal [transform:scaleX(0)]" />
        </span>
      </div>
      </div>
    </section>
  );
}
