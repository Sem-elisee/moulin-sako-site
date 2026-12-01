import { GrainPattern } from '@/components/ui/GrainPattern';
import { Arrow } from '@/components/ui/Arrow';
import { Mark } from '@/components/ui/Mark';
import { contact } from '@/data/content';

const linkClass = 'underline-offset-4 transition-colors hover:text-signal hover:underline';

export function Footer() {
  return (
    <footer id="contact" className="relative isolate bg-night px-[6vw] pt-[100px] pb-[35px] text-white mobile:px-6 mobile:pt-20 mobile:pb-[30px]">
      <GrainPattern className="text-white opacity-[.035]" fade="up" />
      <div>
        <p className="text-[12px] font-bold tracking-[.13em] text-acid uppercase">Une question, un projet, une ambition ?</p>
        <a
          href={`mailto:${contact.email}`}
          aria-label={`Parlons-nous : écrire à ${contact.email}`}
          className="cta flex items-center justify-between border-b border-white/25 pt-[15px] pb-[35px] font-serif text-[clamp(80px,13vw,190px)] leading-none tracking-[-.05em] mobile:text-[65px]"
        >
          Parlons-nous
          {/* Pastille qui s'allonge au survol pour afficher « Contactez-Nous » (styles : .cta-pill dans index.css) */}
          <span className="cta-pill bg-signal text-night">
            <span className="cta-pill__text">Contactez-Nous</span>
            <Arrow className="cta-pill__arrow" />
          </span>
        </a>
        <p className="mt-5 text-[15px] text-white/70">
          Écrivez-nous à{' '}
          <a href={`mailto:${contact.email}`} className={`font-semibold text-white ${linkClass}`}>
            {contact.email}
          </a>
        </p>
      </div>

      <div className="mt-[75px] grid grid-cols-[1.3fr_repeat(3,1fr)] gap-[50px] tablet:grid-cols-2 mobile:grid-cols-1 mobile:gap-9">
        <Mark variant="footer" />

        <div>
          <small className="mb-[15px] block text-[11px] tracking-[.12em] text-signal uppercase">Nous trouver</small>
          <address className="text-[15px] leading-[1.6] not-italic">
            <a href={contact.mapsHref} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {contact.address[0]}
              <br />
              {contact.address[1]}
              <span className="sr-only"> (ouvre Google Maps dans un nouvel onglet)</span>
            </a>
          </address>
        </div>

        <div>
          <small className="mb-[15px] block text-[11px] tracking-[.12em] text-signal uppercase">Nous appeler</small>
          <p className="text-[15px] leading-[1.6]">
            <a href={contact.phoneHref} className={linkClass}>
              {contact.phoneLabel}
            </a>
          </p>
        </div>

        <div>
          <small className="mb-[15px] block text-[11px] tracking-[.12em] text-signal uppercase">Nous suivre</small>
          <p className="flex gap-5 text-[15px] leading-[1.6]">
            <span>LinkedIn</span>
            <span>Instagram</span>
          </p>
        </div>
      </div>

      <div className="mt-[70px] flex justify-between border-t border-white/18 pt-5 text-[11px] tracking-[.08em] uppercase mobile:flex-col mobile:gap-3.5">
        <span>© 2026 Moulin Sako Côte d’Ivoire</span>
        <span>Du grain au pain, ivoirien.</span>
        <a href="#accueil" className={linkClass}>
          Retour en haut ↑
        </a>
      </div>
    </footer>
  );
}
