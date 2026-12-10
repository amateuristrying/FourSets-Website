import type { Store } from '../lib/stores';

interface Props {
  store: Store;
  /** Reveal stagger index. */
  index: number;
}

/**
 * One store in the downloads list. A live store is a link that opens in a new
 * tab; a store the app isn't on yet is plain text marked "Coming soon", with no
 * arrow or hover, so it never reads as clickable.
 */
export default function StoreRow({ store, index }: Props) {
  const style = { '--i': index } as React.CSSProperties;

  if (store.live && store.href && store.download) {
    return (
      <li className="dl__row line" style={style}>
        <a href={store.href} className="dl__link dl__link--file">
          <span className="rule wipe" />
          <span className="dl__name">{store.name}</span>
          <span className="mono dl__platform">{store.platform}</span>
          <span className="dl__arrow" aria-hidden="true">
            ↓
          </span>
          <span className="vh"> (downloads the app file)</span>
        </a>
      </li>
    );
  }

  if (store.live && store.href) {
    return (
      <li className="dl__row line" style={style}>
        <a href={store.href} className="dl__link" target="_blank" rel="noopener">
          <span className="rule wipe" />
          <span className="dl__name">{store.name}</span>
          <span className="mono dl__platform">{store.platform}</span>
          <span className="dl__arrow" aria-hidden="true">
            ↗
          </span>
          <span className="vh"> (opens in a new tab)</span>
        </a>
      </li>
    );
  }

  return (
    <li className="dl__row line" style={style}>
      <div className="dl__link is-soon">
        <span className="rule wipe" />
        <span className="dl__name">{store.name}</span>
        <span className="mono dl__platform">{store.platform}</span>
        <span className="mono dl__soon">Coming soon</span>
      </div>
    </li>
  );
}
