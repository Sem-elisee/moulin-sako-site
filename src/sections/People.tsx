import { Arrow } from '@/components/ui/Arrow';

export function People() {
  return (
    <section className="grid grid-cols-[1.08fr_.92fr] bg-acid tablet:grid-cols-1">
      <div data-curtain className="relative min-h-[780px] overflow-hidden tablet:min-h-[600px] mobile:min-h-[450px]">
        <img data-parallax="8" src="images/v2/equipe-machine.webp" alt="Les meuniers de MSCI" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute top-0 left-0 bg-night px-6 py-3.5 text-[11px] tracking-[.13em] text-white uppercase">04 — Les talents</div>
      </div>

      <div className="motion-in self-center px-[7vw] py-[90px] mobile:px-6 mobile:py-[85px]">
        <p className="text-[12px] font-bold tracking-[.14em] uppercase">L’humain au cœur de l’outil</p>
        <h2 className="mt-[30px] mb-[45px] text-[clamp(54px,6.5vw,98px)] leading-[.9] [&_em]:text-forest mobile:text-[52px]">
          La technologie avance.
          <br />
          <em>Nos talents la font vivre.</em>
        </h2>
        <p className="max-w-[500px] text-[16px] leading-[1.8]">
          Derrière la précision de nos machines, il y a des femmes et des hommes formés, engagés et fiers de bâtir une
          industrie ivoirienne d’excellence.
        </p>
        <a
          href="#engagements"
          className="group mt-[50px] flex max-w-[320px] items-center justify-between border-b border-ink pb-[13px] text-[12px] font-bold tracking-[.11em] uppercase"
        >
          Découvrir nos engagements <Arrow className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1.5" />
        </a>
      </div>
    </section>
  );
}
