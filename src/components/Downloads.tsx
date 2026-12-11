import { useReveal } from '../lib/hooks';
import { ANDROID_APK, APK_HINT, APP_STORE, GOOGLE_PLAY } from '../lib/stores';
import StoreRow from './StoreRow';

const STORES = [ANDROID_APK, GOOGLE_PLAY, APP_STORE];

export default function Downloads() {
  const { ref, className } = useReveal(0.16);

  return (
    <section id="downloads" className="section downloads" ref={ref}>
      <div className={`shell dl__inner ${className}`}>
        <p className="eyebrow line">08 — Downloads</p>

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

        <div className="dl__notes line" style={{ '--i': 6 } as React.CSSProperties}>
          <p className="mono dl__note">
            {APK_HINT}
          </p>
          <p className="mono dl__note">
            Free to start · No ads · Four sets
          </p>
        </div>
      </div>
    </section>
  );
}
