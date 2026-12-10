import Wordmark from './Wordmark';

/** The header on standalone pages: the wordmark and a way back to the home page. */
export default function PageHead() {
  return (
    <header className="page-head">
      <div className="page-head__bar shell">
        <a className="page-head__logo" href="/" aria-label="FourSets — home">
          <Wordmark />
        </a>
        <a className="link mono page-head__back" href="/">
          <span aria-hidden="true">←</span> Back to FourSets
        </a>
      </div>
    </header>
  );
}
