import { useId } from 'react';

type GrainPatternProps = {
  /** Couleur et opacité du motif, ex. "text-forest opacity-[.06]" */
  className?: string;
  /** Direction du fondu vers la transparence */
  fade?: 'down' | 'up' | 'edges' | 'none';
  /** Taille d'un brin (1 = taille par défaut) */
  scale?: number;
};

const masks: Record<NonNullable<GrainPatternProps['fade']>, string> = {
  down: '[mask-image:linear-gradient(to_bottom,black_0%,black_25%,transparent_75%)]',
  up: '[mask-image:linear-gradient(to_top,black_0%,black_25%,transparent_75%)]',
  edges: '[mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]',
  none: '',
};

/** Grain de blé, orienté vers la droite depuis son point d'attache (0,0). */
const GRAIN = 'M0 0C5-8.5 19-10.5 30-4 21 4.5 8 6 0 0Z';

/** Grains d'un rameau gauche : [x, y, angle]. Le rameau droit en est le miroir. */
const LEFT_GRAINS: [number, number, number][] = [
  [64, 44, -117],
  [50, 37, -192],
  [37, 30, -117],
  [32, 27, -152],
];

/** Un épi : deux rameaux de grains qui s'ouvrent depuis une courte tige centrale. */
function Sprig() {
  return (
    <>
      <path
        d="M26 25L80 53Q88 57 96 53L150 25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {LEFT_GRAINS.map(([x, y, angle]) => (
        <g key={`${x}-${angle}`}>
          <path d={GRAIN} transform={`translate(${x} ${y}) rotate(${angle})`} />
          <path d={GRAIN} transform={`translate(${176 - x} ${y}) rotate(${-180 - angle}) scale(1 -1)`} />
        </g>
      ))}
    </>
  );
}

/**
 * Motif décoratif d'épis de blé en quinconce, placé en arrière-plan d'une section.
 * La section parente doit avoir `relative isolate`.
 */
export function GrainPattern({ className = 'text-forest opacity-[.06]', fade = 'none', scale = 1 }: GrainPatternProps) {
  const id = `grain-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const width = 260 * scale;
  const height = 220 * scale;

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 h-full w-full select-none ${masks[fade]} ${className}`}
    >
      <defs>
        <pattern id={id} width={width} height={height} patternUnits="userSpaceOnUse">
          <g fill="currentColor" transform={`scale(${scale})`}>
            {/* quinconce : un épi par rangée, décalé d'une demi-largeur (avec sa copie de raccord) */}
            <g transform="translate(6 18)">
              <Sprig />
            </g>
            <g transform="translate(136 128)">
              <Sprig />
            </g>
            <g transform="translate(-124 128)">
              <Sprig />
            </g>
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
