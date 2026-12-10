import Wordmark from './Wordmark';
import { NAV_LINKS } from './Nav';

interface Props {
  /** False on standalone pages (/privacy, /app): section links then lead back to the home page. */
  home?: boolean;
}

export default function Footer({ home = true }: Props) {
  const base = home ? '' : '/';

  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <span className="rule" />
        <div className="footer__cols">
          <a
            className="footer__mark"
            href={home ? '#top' : '/'}
            aria-label={home ? 'FourSets — back to top' : 'FourSets — home'}
          >
            <Wordmark />
          </a>

          <nav aria-label="Footer">
            <ul className="footer__links">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a className="link" href={`${base}#${l.id}`}>
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a className="link" href="/privacy">
                  Privacy policy
                </a>
              </li>
            </ul>
          </nav>

          <p className="mono footer__legal">
            © MMXXVI FourSets
            <br />
            Movement, measured.
          </p>
        </div>
      </div>
    </footer>
  );
}
