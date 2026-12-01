import type { ReactNode } from 'react';

type SectionLabelProps = {
  index: string;
  children: ReactNode;
  light?: boolean;
  className?: string;
};

export function SectionLabel({ index, children, light = false, className = '' }: SectionLabelProps) {
  return (
    <div
      className={`motion-in flex items-center gap-[30px] text-[12px] font-bold tracking-[.13em] uppercase ${light ? 'text-white' : ''} ${className}`}
    >
      <span className="flex h-[35px] w-[35px] items-center justify-center rounded-full border border-current">{index}</span>{' '}
      {children}
    </div>
  );
}
