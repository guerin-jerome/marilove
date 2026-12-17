import LoveReason from './components/LoveReason';
import MotivationWheel from './components/MotivationWheel';
import SmileReasons from './components/SmileReasons';
import { introduction } from './content/messages';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#little-joys">Aller aux petites attentions</a>
      <header className="page-header">
        <div className="brand"><span className="brand-heart" aria-hidden="true">♡</span> une parenthèse pour toi <span className="brand-dot" aria-hidden="true">·</span></div>
        <span className="header-note">fait avec beaucoup d’amour</span>
      </header>
      <main>
        <div className="intro">
          <span className="floating-heart heart-left" aria-hidden="true">♡</span>
          <p className="intro-eyebrow"><span aria-hidden="true">✧</span> {introduction.eyebrow} <span aria-hidden="true">✧</span></p>
          <h1>{introduction.title}<span aria-hidden="true">♡</span></h1>
          <p className="intro-text">{introduction.subtitle}</p>
          <span className="intro-rule" aria-hidden="true" />
          <span className="floating-heart heart-right" aria-hidden="true">♡</span>
        </div>
        <div className="cards" id="little-joys" tabIndex={-1}>
          <SmileReasons />
          <div className="right-column"><LoveReason /><MotivationWheel /></div>
        </div>
        <footer><span aria-hidden="true">♡</span><p>{introduction.footer}</p><small>Un peu de nous, pour les jours qui en ont besoin.</small></footer>
      </main>
    </>
  );
}
