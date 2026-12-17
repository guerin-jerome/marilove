import { useState } from 'react';
import { loveReasons } from '../content/messages';
import { pickIndex } from '../lib/random';

export default function LoveReason() {
  const [index, setIndex] = useState<number>();
  return (
    <section className="card love-card" aria-labelledby="love-title">
      <div className="card-heading">
        <span className="section-icon rose" aria-hidden="true">♡</span>
        <span className="eyebrow">TOI + MOI</span>
      </div>
      <h2 id="love-title">Pourquoi je suis <em>fou de toi ?</em></h2>
      <p className="section-description">J’ai un tas de raisons. En voici une, juste pour toi.</p>
      <div className="love-message" role="status" aria-live="polite" aria-atomic="true">
        <span className="quote-mark" aria-hidden="true">“</span>
        <p>{index === undefined ? 'Il y a mille petits détails chez toi qui font battre mon cœur…' : loveReasons[index]}</p>
        <span className="tiny-heart" aria-hidden="true">♡</span>
      </div>
      <button className="button love-button" onClick={() => setIndex(previous => pickIndex(loveReasons.length, previous))}>
        <span aria-hidden="true">♡</span> {index === undefined ? 'Dis-moi pourquoi' : 'Encore une raison'}
      </button>
      <p className="button-note">Et je pourrais continuer longtemps.</p>
    </section>
  );
}
