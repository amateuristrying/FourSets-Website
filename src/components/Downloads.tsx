import { useReveal } from '../lib/hooks';
import { APP_STORE, GOOGLE_PLAY } from '../lib/stores';
import StoreRow from './StoreRow';

const STORES = [APP_STORE, GOOGLE_PLAY];

export default function Downloads() {
  const { ref, className } = useReveal(0.16);

  return (
    <section id="downloads" className="section downloads" ref={ref}>
      <div className={`shell dl__inner ${className}`}>
        <p className="eyebrow line">04 — Downloads</p>

        <h2 className="display display--xl dl__head">
          <span className="mask-line">
            <span className="line" style={{ '--i': 1 } as React.CSSProperties}>
              Train
            </span>
          </span>
          <span className="mask-line">
            <span className="line" style={{ '--i': 2 } as React.CSSProperties}>
              differently<em>.</em>
            </span>
          </span>
        </h2>

        <ul className="dl__list">
          {STORES.map((s, i) => (
            <StoreRow key={s.name} store={s} index={3 + i} />
          ))}
        </ul>

        <p className="mono dl__note line" style={{ '--i': 5 } as React.CSSProperties}>
          Free to start · No ads · Four sets
        </p>
      </div>
    </section>
  );
}
