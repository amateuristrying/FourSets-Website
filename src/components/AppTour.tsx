import { useReveal } from '../lib/hooks';

/** How a set gets from the gym floor into the app, in the order the Home screen asks for it. */
const STEPS = [
  {
    k: 'Tap',
    v: 'Drag to rotate the 3D body, then tap the muscle you trained. Eleven regions, from chest and traps to glutes and hamstrings.',
  },
  {
    k: 'Choose',
    v: 'Pick from 42 exercises. Search by name or by equipment: barbell, dumbbells, cable, machine or bodyweight.',
  },
  {
    k: 'Log',
    v: 'Enter sets and reps, or seconds for holds like the plank. Add the weight if you used one. Undo in one tap.',
  },
  {
    k: 'See',
    v: 'The muscle lights up on your body map. The more sets it gets, the brighter it glows.',
  },
];

/** The five tabs, described the way the app itself introduces them. */
const SCREENS = [
  { k: 'Home', v: 'Your body, in motion. Tap, log, done.' },
  { k: 'Timeline', v: 'A journal of every workout and meal, and the sessions you’ve planned.' },
  { k: 'Dashboard', v: 'Sets by day across a week or a month, and where they went.' },
  { k: 'Nutrition', v: 'Meals, calories and protein, one plate at a time.' },
  { k: 'Socials', v: 'A weekly recap to share, small milestones and a target of your own.' },
];

export default function AppTour() {
  const { ref, className } = useReveal(0.1);

  return (
    <section id="app" className="section app" ref={ref}>
      <div className={`shell app__inner ${className}`}>
        <div className="app__top">
          <p className="eyebrow line">04 — The app</p>
          <h2 className="display display--l app__head">
            <span className="mask-line">
              <span className="line" style={{ '--i': 1 } as React.CSSProperties}>
                Tap a muscle.
              </span>
            </span>
            <span className="mask-line">
              <span className="line" style={{ '--i': 2 } as React.CSSProperties}>
                Log the<em> work.</em>
              </span>
            </span>
          </h2>
          <p className="body app__lede line" style={{ '--i': 3 } as React.CSSProperties}>
            Home is your body as a 3D model. Logging a set takes three taps, and every entry
            colours the map, so you can see where your training actually goes.
          </p>
        </div>

        <ol className="mission__grid" aria-label="Logging a workout">
          {STEPS.map((s, i) => (
            <li className="mission__cell" key={s.k} style={{ '--i': 4 + i } as React.CSSProperties}>
              <span className="rule wipe" />
              <span className="mono mission__index fade">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mission__title line">{s.k}</h3>
              <p className="body mission__copy line">{s.v}</p>
            </li>
          ))}
        </ol>

        <div className="app__screens">
          <p className="mono app__label fade" style={{ '--i': 8 } as React.CSSProperties}>
            Five tabs
          </p>
          <dl className="vision__list">
            {SCREENS.map((s, i) => (
              <div className="vision__row line" key={s.k} style={{ '--i': 9 + i } as React.CSSProperties}>
                <span className="rule wipe" />
                <dt className="mono">
                  {String(i + 1).padStart(2, '0')} / {s.k}
                </dt>
                <dd className="display display--m">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
