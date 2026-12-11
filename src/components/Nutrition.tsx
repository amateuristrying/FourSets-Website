import { useReveal } from '../lib/hooks';

/** The photo-and-voice meal estimate. Not in the app yet, so the section says so up front. */
const FLOW = [
  {
    k: 'Snap',
    v: 'Take one photo of everything on your plate. Thali, tiffin or a takeaway box.',
  },
  {
    k: 'Speak',
    v: 'Talk it through: “two rotis, a bowl of dal, a spoon of ghee”. Your voice fills in what the photo can’t see.',
  },
  {
    k: 'Review',
    v: 'FourSets estimates the calories. Adjust anything that looks off, then save it to your journal.',
  },
];

export default function Nutrition() {
  const { ref, className } = useReveal(0.1);

  return (
    <section id="nutrition" className="section nutrition" ref={ref}>
      <div className={`shell app__inner ${className}`}>
        <div className="app__top">
          <p className="eyebrow line">06 — Nutrition</p>
          <h2 className="display display--l app__head">
            <span className="mask-line">
              <span className="line" style={{ '--i': 1 } as React.CSSProperties}>
                Snap the plate.
              </span>
            </span>
            <span className="mask-line">
              <span className="line" style={{ '--i': 2 } as React.CSSProperties}>
                Say what’s<em> on it.</em>
              </span>
            </span>
          </h2>
          <p className="mono nu__soon fade" style={{ '--i': 3 } as React.CSSProperties}>
            <span className="dl__soon">Coming soon</span>
          </p>
          <p className="body app__lede line" style={{ '--i': 4 } as React.CSSProperties}>
            Counting calories shouldn’t mean weighing rice. Soon you’ll log a meal with a photo and
            a few spoken words, and FourSets will work out the calories for you.
          </p>
        </div>

        <ol className="pg__notes" aria-label="Logging a meal with a photo and your voice">
          {FLOW.map((s, i) => (
            <li className="mission__cell" key={s.k} style={{ '--i': 5 + i } as React.CSSProperties}>
              <span className="rule wipe" />
              <span className="mono mission__index fade">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mission__title line">{s.k}</h3>
              <p className="body mission__copy line">{s.v}</p>
            </li>
          ))}
        </ol>

        <div className="vision__row nu__today line" style={{ '--i': 8 } as React.CSSProperties}>
          <span className="rule wipe" />
          <p className="mono">Available today</p>
          <p className="body nu__copy">
            Log meals by hand with the dish, portion, servings, calories and protein, plus a photo
            and notes. Nutrition adds up what you’ve eaten each day. Photos stay on your phone,
            saved without location or camera details.
          </p>
        </div>
      </div>
    </section>
  );
}
