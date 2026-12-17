import { useEffect, useRef, useState } from 'react';
import { themes, wheelMessages, type ThemeId } from '../content/messages';
import { pickIndex } from '../lib/random';
import { nextRotation, SPIN_DURATION } from '../lib/wheel';

type Result = { label: string; message: string; theme: ThemeId };

export default function MotivationWheel() {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<Result>();
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const busy = useRef(false);
  const finishSpin = useRef<(() => void) | null>(null);
  const previous = useRef<Partial<Record<ThemeId, number>>>({});

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => {
      setReducedMotion(preference.matches);
      if (preference.matches) finishSpin.current?.();
    };
    preference.addEventListener('change', onChange);
    return () => {
      preference.removeEventListener('change', onChange);
      clearTimeout(timer.current);
    };
  }, []);

  function spin() {
    if (busy.current) return;
    busy.current = true;
    const theme = themes[pickIndex(themes.length)];
    const messageIndex = pickIndex(wheelMessages[theme.id].length, previous.current[theme.id]);
    previous.current[theme.id] = messageIndex;
    setSpinning(true);
    setResult(undefined);
    setRotation(current => nextRotation(current, themes.indexOf(theme)));

    const finish = () => {
      clearTimeout(timer.current);
      finishSpin.current = null;
      setResult({ label: theme.label, message: wheelMessages[theme.id][messageIndex], theme: theme.id });
      setSpinning(false);
      busy.current = false;
    };
    finishSpin.current = finish;
    if (reducedMotion) finish();
    else timer.current = setTimeout(finish, SPIN_DURATION + 150);
  }

  return (
    <section className="card wheel-card" aria-labelledby="wheel-title">
      <div className="card-heading">
        <span className="section-icon lavender" aria-hidden="true">✧</span>
        <span className="eyebrow">UNE DOSE DE BONNE HUMEUR</span>
      </div>
      <h2 id="wheel-title">La roue de <em>la motivation</em></h2>
      <p className="section-description">Un peu de hasard, une petite attention pour toi.</p>
      <div className="wheel-area" aria-hidden="true">
        <div className="wheel-pointer" />
        <div
          className={`wheel${reducedMotion ? ' no-motion' : ''}`}
          style={{ transform: `rotate(${rotation}deg)`, transitionDuration: reducedMotion ? '0ms' : `${SPIN_DURATION}ms` }}
          onTransitionEnd={event => {
            if (event.target === event.currentTarget && event.propertyName === 'transform') {
              finishSpin.current?.();
            }
          }}
        >
          {themes.map((theme, index) => (
            <div className={`wheel-label wheel-label-${index}`} key={theme.id}>
              <span>{theme.symbol}</span>{theme.shortLabel}
            </div>
          ))}
        </div>
        <div className="wheel-center">♡</div>
      </div>
      <p className="wheel-legend">Amour <span>·</span> Poésie <span>·</span> Blague nulle</p>
      <button className="button wheel-button" onClick={spin} disabled={spinning}>
        <span aria-hidden="true">✧</span> {spinning ? 'La douceur arrive…' : 'Faire tourner la roue'}
      </button>
      <div className={`wheel-result${result ? ` result-${result.theme}` : ''}`} role="status" aria-live="polite" aria-atomic="true">
        {result ? <><h3>{result.label}</h3><p>{result.message}</p></> : <p>{spinning ? 'Une petite surprise se prépare…' : 'Un tour de roue, et on voit ce que la vie nous réserve ?'}</p>}
      </div>
    </section>
  );
}
