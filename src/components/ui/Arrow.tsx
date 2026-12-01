import type { SVGProps } from 'react';

type ArrowProps = SVGProps<SVGSVGElement> & { [key: `data-${string}`]: string | number | boolean | undefined };

export function Arrow({ className = '', ...props }: ArrowProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      {...props}
    >
      <path d="M4 12h15M14 6l6 6-6 6" />
    </svg>
  );
}
