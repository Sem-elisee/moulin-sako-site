import { SectionLabel } from '@/components/ui/SectionLabel';
import { industryMetrics } from '@/data/content';

export function Industry() {
  return (
    <section id="industrie" data-clip-in className="bg-night text-white">
      <div className="relative min-h-[980px] overflow-hidden px-[6vw] pt-[110px] pb-20 mobile:min-h-[auto] mobile:px-6 mobile:pt-[85px] mobile:pb-[70px]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            data-parallax="10"
            src="images/v2/silos-graphic.webp"
            alt="Les silos du complexe MSCI"
            loading="lazy"
            className="h-full w-full object-cover [filter:grayscale(1)_contrast(1.1)]"
          />
        </div>
        <div className="absolute inset-0 bg-industry-shade" />

        <SectionLabel index="02" light className="relative">
          Puissance industrielle
        </SectionLabel>

        <div className="motion-in relative mt-[145px] mobile:mt-[100px]">
          <p className="mb-5 text-[12px] font-bold tracking-[.14em] text-acid uppercase">La preuve par l’acier</p>
          <h2 className="text-[clamp(70px,9.3vw,142px)] leading-[.82] mobile:text-[59px]">
            Un outil pensé
            <br />
            pour la <em>constance.</em>
          </h2>
        </div>

        <div className="relative mt-[130px] grid grid-cols-4 border-t border-white/25 tablet:grid-cols-2 mobile:mt-[90px] mobile:grid-cols-1">
          {industryMetrics.map(({ number, unit, label }, index) => (
            <article
              key={number}
              style={{ transitionDelay: `${index * 90}ms` }}
              className="motion-in min-h-[230px] border-r border-white/25 px-[25px] py-5 last:border-r-0 tablet:nth-2:border-r-0 tablet:nth-[-n+2]:border-b mobile:min-h-[185px] mobile:border-r-0 mobile:border-b mobile:px-0 mobile:last:border-b-0"
            >
              <span className="text-[11px] opacity-55">0{index + 1}</span>
              <div className="mt-[42px] flex items-baseline gap-2.5 mobile:mt-[25px]">
                <strong
                  data-count
                  data-count-from={number === '2026' ? 2018 : 0}
                  className="font-serif text-[clamp(55px,6vw,88px)] leading-[.8] font-normal tracking-[-.05em] text-signal">
                  {number}
                </strong>
                <b className="text-[12px] font-medium uppercase">{unit}</b>
              </div>
              <p className="mt-[35px] text-[12px] tracking-[.08em] uppercase">{label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
