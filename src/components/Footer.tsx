import Wordmark from './Wordmark';
import { NAV_LINKS } from './Nav';
import { APK_URL } from '../lib/stores';

interface Props {
  /** False on standalone pages (/privacy, /app): section links then lead back to the home page. */
  home?: boolean;
}

export default function Footer({ home = true }: Props) {
  const base = home ? '' : '/';
  const top = home ? '#top' : '/';

  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <span className="rule" />

        <div className="footer__cols">
          <div className="footer__block footer__about">
            <p className="mono footer__label">FourSets</p>
            <p className="footer__blurb">
              A training journal for Android. Tap a muscle, log the set, watch the month take shape.
            </p>
            <a className="link mono footer__top" href={top}>
              {home ? 'Back to top ↑' : 'Home ←'}
            </a>
          </div>

          <nav className="footer__block" aria-label="Footer">
            <p className="mono footer__label">Sections</p>
            <ul className="footer__links">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a className="link" href={`${base}#${l.id}`}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__block">
            <p className="mono footer__label">Get the app</p>
            <ul className="footer__links">
              <li>
                <a className="link" href={APK_URL}>
                  Android APK <span aria-hidden="true">↓</span>
                </a>
              </li>
              <li className="footer__muted">iPhone · Coming soon</li>
              <li>
                <a className="link" href="/privacy">
                  Privacy policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <a className="footer__giant" href={top} aria-label={home ? 'FourSets — back to top' : 'FourSets — home'}>
          <Wordmark />
        </a>

        <div className="footer__bar">
          <p className="mono">© MMXXVI FourSets · Movement, measured.</p>
          <p className="footer__credit">
            <span className="mono">Made by</span>
            <a className="link" href="https://sofign.com" target="_blank" rel="noopener">
              <strong>Sofign India</strong>
              <span className="vh"> (opens sofign.com in a new tab)</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
