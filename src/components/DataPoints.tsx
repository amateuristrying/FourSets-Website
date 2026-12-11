import { useReveal } from '../lib/hooks';

/**
 * Everything the Android app records, grouped the way it is stored. Keep this in
 * step with the app's data models (Profile, WorkoutEntry, PlannedWorkout,
 * MealEntry and the Health Connect reads) and with /privacy.
 */
const GROUPS = [
  {
    k: 'You',
    items: ['Name', 'Email', 'Age', 'Sex', 'Height', 'Weight', 'BMI, calculated'],
  },
  {
    k: 'Your plan',
    items: ['Diet', 'Muscle ratings, 1–10', 'Weekly split, Mon–Sat'],
  },
  {
    k: 'Workouts',
    items: ['Date', 'Exercise', 'Muscle', 'Sets', 'Reps', 'Seconds', 'Weight, kg'],
  },
  {
    k: 'Planned sessions',
    items: ['Title', 'Day and time', 'Muscles', 'Notes', 'Done or not'],
  },
  {
    k: 'Meals',
    items: ['Dish', 'Portion', 'Servings', 'Calories', 'Protein', 'Photo', 'Notes', 'Time'],
  },
  {
    k: 'Health Connect',
    note: 'Optional · read only',
    items: ['Steps', 'Active energy', 'Heart rate', 'Blood oxygen', 'Sleep'],
  },
];

export default function DataPoints() {
  const { ref, className } = useReveal(0.08);

  return (
    <section id="data" className="section data" ref={ref}>
      <div className={`shell app__inner ${className}`}>
        <div className="app__top">
          <p className="eyebrow line">07 — Your data</p>
          <h2 className="display display--l app__head">
            <span className="mask-line">
              <span className="line" style={{ '--i': 1 } as React.CSSProperties}>
                What FourSets
              </span>
            </span>
            <span className="mask-line">
              <span className="line" style={{ '--i': 2 } as React.CSSProperties}>
                writes<em> down.</em>
              </span>
            </span>
          </h2>
          <p className="body app__lede line" style={{ '--i': 3 } as React.CSSProperties}>
            Every data point the app keeps, and nothing else. It’s all saved on your phone. There’s
            no public profile and no feed.
          </p>
        </div>

        <dl className="data__list">
          {GROUPS.map((g, i) => (
            <div className="data__row" key={g.k}>
              <span className="rule wipe" style={{ '--i': 4 + i } as React.CSSProperties} />
              <dt className="data__term fade" style={{ '--i': 4 + i } as React.CSSProperties}>
                <span className="data__name">{g.k}</span>
                {g.note ? <span className="mono data__note">{g.note}</span> : null}
              </dt>
              <dd className="fade" style={{ '--i': 4.5 + i } as React.CSSProperties}>
                <ul className="data__items">
                  {g.items.map((item) => (
                    <li className="mono data__item" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>

        <div className="data__foot line" style={{ '--i': 11 } as React.CSSProperties}>
          <p className="body">
            Health Connect stays off until you connect it, and you choose which readings to share.
            When you share a weekly recap, only the workout summary leaves your phone.
          </p>
          <a className="link mono" href="/privacy">
            Read the privacy policy
          </a>
        </div>
      </div>
    </section>
  );
}
