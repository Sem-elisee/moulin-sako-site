import { Fragment } from 'react';
import { tickerItems } from '@/data/content';

export function Ticker() {
  return (
    <div aria-hidden="true" data-velocity-skew className="overflow-hidden bg-signal py-4 whitespace-nowrap text-night">
      <div className="inline-flex animate-[ticker_22s_linear_infinite] gap-8">
        {tickerItems.map((item, index) => (
          <Fragment key={index}>
            <span className="font-serif text-[22px]">{item}</span>
            {index < tickerItems.length - 1 && <i className="not-italic">—</i>}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
