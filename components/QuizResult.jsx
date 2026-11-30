'use client';

import { ANSWER_FORMATS, modeLabel } from '@/lib/questions';
import PastScores from './PastScores';

function formatDuration(ms) {
  const total = Math.max(0, Math.round(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return minutes > 0 ? `${minutes} min ${seconds} s` : `${seconds} s`;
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
  const headline =
    percent >= 80 ? 'Skvělá práce!' : percent >= 50 ? 'Solidní výsledek!' : 'Ještě to potrénuj';

  return (
    <section className="card result-card">
      <span className="pill">Hotovo</span>
      <h1>{headline}</h1>

      <div className="result-badges">
        <span className="result-chip">
          <strong>{correct}</strong> z {total} správně
        </span>
        <span className="result-chip">{modeLabel(mode)}</span>
        <span className="result-chip">{ANSWER_FORMATS.find((item) => item.id === format)?.label}</span>
        <span className="result-chip">{formatDuration(durationMs)}</span>
      </div>

      <div className="result-score">
        <div className="score-circle" style={{ '--p': `${percent}%` }}>
          <span>{percent}%</span>
        </div>
        <ul className="result-list">
          <li>
            <span>Správně</span>
            <strong>
              {correct} / {total}
            </strong>
          </li>
          <li>
            <span>Obtížnost</span>
            <strong>{modeLabel(mode)}</strong>
          </li>
          <li>
            <span>Formát</span>
            <strong>{ANSWER_FORMATS.find((item) => item.id === format)?.label}</strong>
          </li>
          <li>
            <span>Čas</span>
            <strong>{formatDuration(durationMs)}</strong>
          </li>
        </ul>
      </div>

      {wrongCount > 0 && (
        <div className="fix-box">
          <h3>{wrongCount === 1 ? 'Zbyla ti 1 chyba' : `Zbyly ti ${wrongCount} chyby`}</h3>
          <p>Projdi si jen otázky, které jsi pokazil, a zkus je opravit.</p>
          <button type="button" className="primary small" onClick={onFix}>
            Opravit chyby →
          </button>
        </div>
      )}

      <div className="result-actions">
        <button type="button" className="ghost" onClick={restart}>
          Hrát znovu
        </button>
      </div>

      <PastScores />

      <div className="rating">
        <h2>Jak se ti kvíz líbil?</h2>
        {ratingSent ? (
          <p className="thanks">Díky za hodnocení! ⭐</p>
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
                >
                  ★
                </button>
              ))}
            </div>
            <textarea
              value={comment}
              maxLength={400}
              onChange={(event) => setComment(event.target.value)}
              placeholder="Co bys vylepšil? (nepovinné)"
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
