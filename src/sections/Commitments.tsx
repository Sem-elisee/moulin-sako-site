import { GrainPattern } from '@/components/ui/GrainPattern';
import { Arrow } from '@/components/ui/Arrow';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { commitments } from '@/data/content';

export function Commitments() {
  return (
    <section
      id="engagements"
      data-clip-in
      className="relative isolate overflow-hidden bg-forest px-[6vw] pt-[120px] pb-[140px] text-white mobile:px-6 mobile:pt-[85px] mobile:pb-[100px]"
    >
      <GrainPattern className="text-acid opacity-[.05]" fade="down" />
      <div
        aria-hidden="true"
        data-drift="-30"
        className="pointer-events-none absolute bottom-[40px] left-[4vw] -z-10 font-serif text-[clamp(90px,14vw,220px)] leading-none whitespace-nowrap text-white/[.045] select-none"
      >
        Produire · Garantir · Grandir · Produire · Garantir
      </div>
      <SectionLabel index="05" light>
        Nos engagements
      </SectionLabel>

      <div className="motion-in mt-[85px] mb-[100px] grid grid-cols-[1.3fr_.5fr] items-end gap-[10vw] tablet:grid-cols-1 mobile:my-[65px]">
        <h2 className="text-[clamp(65px,8vw,122px)] leading-[.87] mobile:text-[51px]">
          Nourrir est une
          <br />
          <em data-slide-in className="inline-block">
            responsabilité.
          </em>
        </h2>
        <p className="text-[16px] leading-[1.8] text-white/85 tablet:max-w-[520px]">
          Notre ambition industrielle n’a de sens que si elle crée de la valeur durable pour le pays et ses consommateurs.
        </p>
      </div>

      <ul className="grid grid-cols-3 gap-3 tablet:grid-cols-1">
        {commitments.map(({ number, title, text }, index) => (
          <li key={number} data-speed={40 + index * 45}>
            <div
              style={{ transitionDelay: `${index * 100}ms` }}
              className="motion-in flex h-full min-h-[360px] flex-col bg-white/6 p-[30px] [transition:background_.3s,color_.3s,transform_.3s,translate_.3s] hover:-translate-y-2 hover:bg-signal hover:text-night tablet:min-h-[260px] mobile:min-h-[240px]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[12px]">{number}</span>
              <Arrow data-spin className="h-[19px] w-[19px]" />
            </div>
            <h3 className="mt-auto pt-10 text-[clamp(38px,4vw,60px)] leading-[1.05] tablet:text-[44px]">{title}</h3>
            <p className="mt-4 max-w-[90%] text-[15px] leading-[1.7]">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
