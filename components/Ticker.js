// components/Ticker.js
import { TICKER_ITEMS } from '../lib/articles';

export default function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS]; // duplicate for seamless loop

  return (
    <div className="ticker-bar">
      <div className="ticker-inner">
        {items.map((item, i) => (
          <span key={i} className="ticker-item">
            {item.label}{' '}
            <span className={`tick-${item.dir}`}>{item.value}</span>
            {item.change && <span className={`tick-${item.dir}`}> {item.change}</span>}
          </span>
        ))}
      </div>
    </div>
  );
}
