import { smileReasons } from '../content/messages';

export default function SmileReasons() {
  return (
    <section className="card smile-card" aria-labelledby="smile-title">
      <div className="card-heading">
        <span className="section-icon peach" aria-hidden="true">☀</span>
        <span className="eyebrow">LES PETITS BONHEURS</span>
      </div>
      <h2 id="smile-title">10 raisons de sourire <em>aujourd’hui</em></h2>
      <p className="section-description">Parfois, les plus jolies choses sont déjà là.</p>
      <ol className="reasons">
        {smileReasons.map((reason, index) => (
          <li key={reason}><span className="reason-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><span>{reason}</span></li>
        ))}
      </ol>
      <p className="card-note"><span aria-hidden="true">✧</span> Un petit rappel à garder près du cœur.</p>
    </section>
  );
}
