import { GrainPattern } from '@/components/ui/GrainPattern';
import { SectionLabel } from '@/components/ui/SectionLabel';

export function Vision() {
  return (
    <section id="vision" className="relative isolate bg-paper px-[6vw] pt-[120px] pb-[150px] mobile:px-6 mobile:pt-[85px] mobile:pb-[100px]">
      <GrainPattern className="text-forest opacity-[.07]" fade="down" />
      <SectionLabel index="01">Notre vision</SectionLabel>

      <div className="motion-in mt-[95px] mb-[120px] grid grid-cols-[1.5fr_.5fr] gap-[8vw] tablet:grid-cols-1 mobile:mt-[65px] mobile:mb-[80px]">
        <h2 className="text-[clamp(58px,7.4vw,112px)] leading-[.92] mobile:text-[51px]">
          Ce qui nourrit une nation
          <br />
          devrait pouvoir <em>lui appartenir.</em>
        </h2>
        <p className="self-end text-[16px] leading-[1.85] tablet:max-w-[520px]">
          MSCI est né d’une conviction : construire ici un outil à la hauteur des besoins d’ici. Un nom de famille devenu
          une promesse industrielle.
        </p>
      </div>

      <div className="grid grid-cols-[1.15fr_.7fr_.55fr] items-center gap-[4vw] tablet:grid-cols-[1.15fr_.85fr] mobile:flex mobile:flex-col">
        <figure className="motion-in relative h-[610px] mobile:h-[480px] mobile:w-full">
          <div className="h-full overflow-hidden">
            <img
              data-parallax="8"
              src="images/v2/sacs-palette.jpg"
              alt="Palette de sacs de farine MSCI de 52 kg prête au chargement sur le site industriel"
              loading="lazy"
              className="h-full w-full object-cover object-[55%_50%]"
            />
          </div>
          <figcaption className="absolute -right-[30px] -bottom-[35px] left-[35px] flex items-end justify-between bg-acid p-6 text-night mobile:right-[15px] mobile:left-[15px]">
            <span className="text-[11px] tracking-[.1em] uppercase">Gouvernance</span>
            <b className="font-serif text-[21px] leading-[1.05] font-normal">
              Une vision portée
              <br />
              sur le terrain.
            </b>
          </figcaption>
        </figure>

        <figure className="motion-in py-5 mobile:px-[15px] mobile:pt-[90px] mobile:pb-[30px]">
          <span aria-hidden="true" className="font-serif text-[110px] leading-[.3] text-signal">“</span>
          <blockquote className="mt-[30px] font-serif text-[clamp(29px,3vw,46px)] leading-[1.05]">
            <p>Nous ne voulions plus attendre que d’autres nourrissent notre pays.</p>
          </blockquote>
          <figcaption className="mt-8 block text-[12px] tracking-[.12em] uppercase">Abass Sako · Fondateur</figcaption>
        </figure>

        <figure className="motion-in relative h-[400px] tablet:hidden">
          <div className="h-full overflow-hidden">
            <img
              data-parallax="12"
              src="images/v2/logistique-portrait.webp"
              alt="Opérateur logistique MSCI"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="absolute -bottom-[25px] text-[11px] tracking-[.12em] uppercase">Un savoir-faire local</figcaption>
        </figure>
      </div>
    </section>
  );
}
