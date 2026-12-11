import { useReveal } from '../lib/hooks';
import { EXAMPLE_BALANCE, EXAMPLE_MONTH, monthStats } from '../lib/example';

const stats = monthStats(EXAMPLE_MONTH);
const peak = Math.max(...EXAMPLE_MONTH);
const busiest = Math.max(...EXAMPLE_BALANCE.map((m) => m.sets));

const NOTES = [
  {
    k: 'Health Connect',
    v: 'Connect it once and the Dashboard shows steps, active energy, heart rate, blood oxygen and sleep from your watch or band.',
  },
  {
    k: 'Timeline',
    v: 'Every workout and meal in one journal. Plan the next session by day and muscle, then mark it done.',
  },
  {
    k: 'Socials',
    v: 'A weekly recap card to share, milestones like your first hundred sets, and a weekly target you set.',
  },
];

export default function Progress() {
  const { ref, className } = useReveal(0.08);

  return (
    <section id="progress" className="section progress" ref={ref}>
      <div className={`shell pg__inner ${className}`}>
        <div className="app__top">
          <p className="eyebrow line">05 — Progress</p>
          <h2 className="display display--l app__head">
            <span className="mask-line">
              <span className="line" style={{ '--i': 1 } as React.CSSProperties}>
                A month,
              </span>
            </span>
            <span className="mask-line">
              <span className="line" style={{ '--i': 2 } as React.CSSProperties}>
                at a<em> glance.</em>
              </span>
            </span>
          </h2>
          <p className="body app__lede line" style={{ '--i': 3 } as React.CSSProperties}>
            The Dashboard turns your log into a picture. Switch between the last 7 and 30 days to
            see how often you trained, how many sets you did and which muscles got them.
          </p>
        </div>

        <div className="pg__board">
          <figure className="pg__chart">
            <figcaption className="mono pg__caption fade" style={{ '--i': 4 } as React.CSSProperties}>
              Sets by day · 30 days
            </figcaption>
            <div className="pg__bars" role="img" aria-label={`Example month: ${stats.sets} sets across ${stats.days} training days`}>
              {EXAMPLE_MONTH.map((sets, i) => (
                <span
                  key={i}
                  className={`pg__bar fade ${sets === 0 ? 'is-rest' : ''}`}
                  style={{ '--i': 4 + i * 0.22, '--h': `${(sets / peak) * 100}%` } as React.CSSProperties}
                />
              ))}
            </div>
            <div className="mono pg__axis" aria-hidden="true">
              <span>Day 1</span>
              <span>15</span>
              <span>30</span>
            </div>
          </figure>

          <dl className="pg__stats">
            {[
              { k: 'Training days', v: stats.days },
              { k: 'Sets logged', v: stats.sets },
              { k: 'Muscle groups', v: EXAMPLE_BALANCE.length },
            ].map((s, i) => (
              <div className="pg__stat fade" key={s.k} style={{ '--i': 6 + i } as React.CSSProperties}>
                <dt className="mono">{s.k}</dt>
                <dd className="display pg__value">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="pg__balance">
          <p className="mono app__label fade" style={{ '--i': 9 } as React.CSSProperties}>
            Muscle balance
          </p>
          <ul className="pg__muscles">
            {EXAMPLE_BALANCE.map((m, i) => (
              <li className="pg__muscle" key={m.name}>
                <span className="pg__muscle-name">{m.name}</span>
                <span className="pg__track">
                  <span
                    className="pg__fill wipe"
                    style={{ '--i': 10 + i * 0.5, width: `${(m.sets / busiest) * 100}%` } as React.CSSProperties}
                  />
                </span>
                <span className="metric pg__muscle-sets">{m.sets}</span>
              </li>
            ))}
          </ul>
          <p className="mono pg__foot fade" style={{ '--i': 12 } as React.CSSProperties}>
            Example month · Your Dashboard draws this from your own log
          </p>
        </div>

        <ul className="pg__notes">
          {NOTES.map((n, i) => (
            <li className="mission__cell" key={n.k} style={{ '--i': 13 + i } as React.CSSProperties}>
              <span className="rule wipe" />
              <span className="mono mission__index fade">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mission__title line">{n.k}</h3>
              <p className="body mission__copy line">{n.v}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
