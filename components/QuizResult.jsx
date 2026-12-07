'use client';

import { ANSWER_FORMATS, modeLabel } from '@/lib/questions';
import PastScores from './PastScores';
import { Star } from './Icons';

function formatDuration(ms) {
  const total = Math.max(0, Math.round(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return minutes > 0 ? `${minutes} min ${seconds} s` : `${seconds} s`;
}

function mistakesLabel(count) {
  if (count === 1) return '1 chyba k opravě';
  if (count >= 2 && count <= 4) return `${count} chyby k opravě`;
  return `${count} chyb k opravě`;
}

export default function QuizResult({
  percent,
  correct,
  total,
  mode,
  format,
  durationMs,
  stars,
  comment,
  ratingSent,
  setComment,
  sendRating,
  submitRating,
  restart,
  onFix,
  wrongCount,
}) {
  const note = percent >= 80 ? 'Tohle máš v malíku' : percent >= 50 ? 'Dobrý základ' : 'Je co dohánět';

  return (
    <section className="result-card">
      <div className="result-head">
        <div>
          <p className="eyebrow">Výsledek · {modeLabel(mode)}</p>
          <h1 className="result-title">{note}</h1>
        </div>
        <div className="result-figure">
          {percent}
          <span>%</span>
        </div>
      </div>

      <p className="result-meta">
        {correct} z {total} správně · {ANSWER_FORMATS.find((item) => item.id === format)?.label} ·{' '}
        {formatDuration(durationMs)}
      </p>
      <div className="result-bar">
        <div className="result-barFill" style={{ width: `${percent}%` }} />
      </div>

      {wrongCount > 0 && (
        <div className="fix-box">
          <div>
            <h3>{mistakesLabel(wrongCount)}</h3>
            <p>Projdi si jen otázky, které jsi pokazil.</p>
          </div>
          <button type="button" className="ghost" onClick={onFix}>
            Opravit chyby
          </button>
        </div>
      )}

      <div className="result-actions">
        <button type="button" className="primary" onClick={restart}>
          Hrát znovu
        </button>
      </div>

      <PastScores />

      <div className="rating">
        <h2>Jak se ti kvíz líbil</h2>
        {ratingSent ? (
          <p className="thanks">Hodnocení je uložené.</p>
        ) : (
          <>
            <div className="stars" role="group" aria-label="Hodnocení">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  className={`star ${stars >= value ? 'is-on' : ''}`}
                  onClick={() => sendRating(value)}
                  aria-label={`${value} z 5`}
                  aria-pressed={stars === value}
                >
                  <Star />
                </button>
              ))}
            </div>
            <textarea
              value={comment}
              maxLength={400}
              onChange={(event) => setComment(event.target.value)}
              placeholder="Co bys vylepšil (nepovinné)"
              rows={2}
            />
            <button type="button" className="primary small" onClick={submitRating} disabled={!stars}>
              Odeslat hodnocení
            </button>
          </>
        )}
      </div>
    </section>
  );
}
