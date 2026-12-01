import { Arrow } from '@/components/ui/Arrow';

export function Horizon() {
  return (
    <section className="relative isolate min-h-[1000px] overflow-hidden bg-paper px-[6vw] pt-[180px] pb-[130px] tablet:min-h-0 tablet:pb-[100px] mobile:min-h-0 mobile:px-6 mobile:pt-[150px] mobile:pb-[100px]">
      {/* Grand texte du haut : défile seul + glisse vers la gauche avec le scroll */}
      <div
        aria-hidden="true"
        data-drift="-18"
        className="absolute top-[55px] left-0 -z-10 flex gap-[50px] font-serif text-[clamp(80px,12vw,180px)] whitespace-nowrap text-forest opacity-[.08]"
      >
        <span className="animate-[horizon-track_25s_linear_infinite]">CE N’EST QUE LE PREMIER GRAIN</span>
        <span className="animate-[horizon-track_25s_linear_infinite]">CE N’EST QUE LE PREMIER GRAIN</span>
      </div>

      {/* Second texte en bas : glisse dans le sens inverse */}
      <div
        aria-hidden="true"
        data-drift="20"
        className="absolute right-0 bottom-[20px] -z-10 font-serif text-[clamp(70px,10vw,150px)] leading-none whitespace-nowrap text-signal opacity-[.14] italic"
      >
        Du grain au pain · Du grain au pain · Du grain au pain ·
      </div>

      {/* Photo : se dévoile en rideau puis se resserre (dézoom) au fil du défilement */}
      <div data-curtain className="ml-auto h-[650px] w-[68%] overflow-hidden tablet:w-[85%] mobile:h-[420px] mobile:w-full">
        <img
          data-zoom-out
          src="images/v2/stock-orange.webp"
          alt="Stock de farine MSCI prêt à être distribué"
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Carte : remonte plus vite que la photo (desktop) */}
      <div
        data-speed="110"
        className="absolute top-[390px] left-[6vw] max-w-[610px] tablet:relative tablet:inset-auto tablet:-mt-40 tablet:mr-[10vw] mobile:-mt-24 mobile:mr-0"
      >
        <div className="motion-in bg-signal p-[55px] mobile:px-7 mobile:py-[35px]">
          <span className="text-[11px] font-bold tracking-[.13em] uppercase">
            Horizon{' '}
            <span data-count data-count-from="2018">
              2026
            </span>
            +
          </span>
          <h2 className="mt-[30px] mb-[35px] text-[clamp(52px,5.7vw,86px)] leading-[.88] [&_em]:text-night mobile:text-[50px]">
            Grandir ici.
            <br />
            Rayonner{' '}
            <em data-slide-in className="inline-block">
              plus loin.
            </em>
          </h2>
          <p className="text-[15px] leading-[1.8]">
            Farines, semoules, pâtes, préparations : MSCI imagine une nouvelle génération de produits conçus en Côte
            d’Ivoire pour toute la sous-région.
          </p>
          <a
            href="#contact"
            className="group mt-10 flex items-center justify-between border-b border-night pb-3 text-[12px] font-bold tracking-[.1em] uppercase"
          >
            Écrire la suite avec nous{' '}
            <Arrow
              data-spin
              className="h-[18px] w-[18px] transition-[translate] duration-300 group-hover:translate-x-1.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
