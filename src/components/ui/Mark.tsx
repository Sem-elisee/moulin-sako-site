type MarkProps = {
  variant?: 'header' | 'footer';
  /** `dark` : logo monochrome foncé, utilisé quand le menu orange est ouvert */
  tone?: 'light' | 'dark';
  /** `compact` : en-tête réduit après défilement */
  compact?: boolean;
};

/**
 * Logo officiel MSCI (version horizontale, fond transparent).
 * Sur les fonds sombres du site, le vert du logo est passé en crème pour rester lisible.
 */
export function Mark({ variant = 'header', tone = 'light', compact = false }: MarkProps) {
  const size =
    variant === 'footer'
      ? 'h-[110px] mobile:h-[90px]'
      : compact
        ? 'h-[44px] mobile:h-[40px]'
        : 'h-[58px] mobile:h-[48px]';

  return (
    <a
      className={`relative inline-flex shrink-0 justify-self-start rounded-sm transition-[height] duration-500 ease-[cubic-bezier(.76,0,.24,1)] ${size} ${
        variant === 'header' ? 'self-center' : 'self-start'
      }`}
      href="#accueil"
      aria-label="MSCI — Moulin Sako Côte d’Ivoire, retour à l’accueil"
    >
      <img
        src="images/brand/logo-msci-light.png"
        alt="Logo MSCI — Moulin Sako Côte d’Ivoire"
        width={569}
        height={300}
        decoding="async"
        className={`h-full w-auto transition-opacity duration-300 ${tone === 'dark' ? 'opacity-0' : 'opacity-100'}`}
      />
      <img
        src="images/brand/logo-msci-dark.png"
        alt=""
        aria-hidden="true"
        width={569}
        height={300}
        decoding="async"
        className={`absolute inset-0 h-full w-auto transition-opacity duration-300 ${tone === 'dark' ? 'opacity-100' : 'opacity-0'}`}
      />
    </a>
  );
}
