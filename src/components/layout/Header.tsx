import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { Arrow } from '@/components/ui/Arrow';
import { Mark } from '@/components/ui/Mark';
import { contact, menuLinks, navLinks, trackedSections } from '@/data/content';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useHeaderScroll } from '@/hooks/useHeaderScroll';
import { scrollToTarget } from '@/lib/smoothScroll';

const MENU_ID = 'menu-principal';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrolled, hidden } = useHeaderScroll();
  const activeSection = useActiveSection(trackedSections);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Menu ouvert : bloque le défilement, place le focus dans le menu, ferme avec Échap
  useEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    menuRef.current?.querySelector<HTMLAnchorElement>('a')?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    const button = buttonRef.current;
    return () => {
      root.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      button?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  /** Ferme le menu puis défile en douceur jusqu'à la section choisie. */
  const goTo = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setMenuOpen(false);
    // Met à jour l'adresse (#section) pour que le lien soit partageable et que « Retour » fonctionne
    if (window.location.hash !== href) window.history.pushState(null, '', href);
    scrollToTarget(href);
  };
  const isActive = (href: string) => activeSection === href.slice(1);

  const compact = scrolled && !menuOpen;
  const concealed = hidden && !menuOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-60 grid grid-cols-[1fr_auto_1fr] items-center px-[4vw] transition-[height,background-color,color,transform,box-shadow] duration-500 ease-[cubic-bezier(.76,0,.24,1)] tablet:flex tablet:justify-between mobile:px-5 ${
          compact
            ? 'h-[72px] bg-night/90 shadow-[0_1px_0_rgba(255,255,255,.08)] backdrop-blur-md mobile:h-16'
            : 'h-24 mobile:h-[76px]'
        } ${concealed ? '-translate-y-full' : ''} ${menuOpen ? 'text-night' : 'text-white'}`}
      >
        <Mark tone={menuOpen ? 'dark' : 'light'} compact={compact} />

        <nav className="flex gap-[38px] tablet:hidden" aria-label="Navigation principale">
          {navLinks.map(({ label, href }) => {
            const active = isActive(href);
            return (
              <a
                key={label}
                href={href}
                aria-current={active ? 'true' : undefined}
                className={`relative py-3 text-[12px] font-semibold tracking-[.1em] uppercase transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-left after:bg-signal after:transition-transform after:duration-300 after:content-[''] hover:text-signal hover:after:scale-x-100 ${
                  active ? 'text-signal after:scale-x-100' : 'after:scale-x-0'
                }`}
              >
                {label}
              </a>
            );
          })}
        </nav>

        <button
          ref={buttonRef}
          className="relative z-80 flex h-11 min-w-11 items-center gap-1.5 justify-self-end pl-3"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
          aria-controls={MENU_ID}
        >
          <span className="mr-2 text-[12px] font-bold tracking-[.12em] uppercase mobile:hidden">
            {menuOpen ? 'Fermer' : 'Menu'}
          </span>
          <span aria-hidden="true" className="relative block h-[6px] w-[18px]">
            <i
              className={`absolute top-0 left-0 block h-px w-full bg-current [transition:transform_.25s] ${
                menuOpen ? '[transform:translateY(2.5px)_rotate(45deg)]' : ''
              }`}
            />
            <i
              className={`absolute top-[5px] left-0 block h-px w-full bg-current [transition:transform_.25s] ${
                menuOpen ? '[transform:translateY(-2.5px)_rotate(-45deg)]' : ''
              }`}
            />
          </span>
        </button>
      </header>

      <div
        id={MENU_ID}
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!menuOpen}
        data-lenis-prevent
        className={`fixed inset-0 z-55 flex flex-col justify-center overflow-y-auto bg-signal px-[8vw] pt-[110px] pb-[50px] text-night [transition:transform_.7s_cubic-bezier(.76,0,.24,1),opacity_.2s] mobile:px-6 mobile:pt-24 ${
          menuOpen
            ? 'pointer-events-auto opacity-100 [transform:translateY(0)]'
            : 'pointer-events-none opacity-0 [transform:translateY(-100%)]'
        }`}
      >
        <div className="mb-[35px] text-[12px] tracking-[.14em] uppercase">Navigation / 05</div>
        <nav aria-label="Menu principal">
          {menuLinks.map(({ label, href }, index) => {
            const active = isActive(href);
            return (
              <a
                key={label}
                href={href}
                onClick={(event) => goTo(event, href)}
                aria-current={active ? 'true' : undefined}
                className="group grid grid-cols-[60px_1fr_30px] items-center border-t border-night/25 py-3 last:border-b mobile:grid-cols-[35px_1fr_24px]"
              >
                <small className="text-[13px]">{String(index + 1).padStart(2, '0')}</small>
                <span
                  className={`font-serif text-[clamp(42px,7vw,76px)] tracking-[-.03em] transition-[padding] duration-300 group-hover:pl-3 mobile:text-[47px] ${
                    active ? 'italic' : ''
                  }`}
                >
                  {label}
                </span>
                <Arrow className="h-[22px] w-[22px] transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            );
          })}
        </nav>
        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-3 text-[13px] font-semibold">
          <a href={`mailto:${contact.email}`} className="underline-offset-4 hover:underline">
            {contact.email}
          </a>
          <a href={contact.phoneHref} className="underline-offset-4 hover:underline">
            {contact.phoneLabel}
          </a>
        </div>
      </div>
    </>
  );
}
