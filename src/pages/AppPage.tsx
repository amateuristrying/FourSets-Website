import { useReveal } from '../lib/hooks';
import { ANDROID_APK, APK_HINT, GOOGLE_PLAY } from '../lib/stores';
import PageHead from '../components/PageHead';
import StoreRow from '../components/StoreRow';
import Footer from '../components/Footer';
import { useScrollMotion } from '../lib/motion';

/**
 * /app and /app/*: where an Android App Link lands for someone who doesn't
 * have FourSets installed. With the app installed, Android opens the app instead.
 */
export default function AppPage() {
  useScrollMotion('footer');
  const { ref, className } = useReveal<HTMLElement>(0.05);

  return (
    <>
      <PageHead />
      <main className="page">
        <section ref={ref} className={`shell app-page dl__inner ${className}`}>
          <p className="eyebrow line">For Android</p>

          <h1 className="display display--xl">
            <span className="mask-line">
              <span className="line" style={{ '--i': 1 } as React.CSSProperties}>
                FourSets<em>.</em>
              </span>
            </span>
          </h1>

          <p className="body line" style={{ '--i': 2 } as React.CSSProperties}>
            A personal fitness journal for your workouts, meals and plans. No account needed, and
            everything stays on your phone.
          </p>

          <ul className="dl__list">
            <StoreRow store={ANDROID_APK} index={3} />
            <StoreRow store={GOOGLE_PLAY} index={4} />
          </ul>

          <div className="dl__notes line" style={{ '--i': 5 } as React.CSSProperties}>
            <p className="mono dl__note">
              {APK_HINT}
            </p>
            <p className="mono dl__note">
              Got here from a FourSets link? Install the app, then open the link again.
            </p>
          </div>
        </section>
      </main>
      <Footer home={false} />
    </>
  );
}
