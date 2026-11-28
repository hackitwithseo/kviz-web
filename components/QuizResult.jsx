'use client';

import { ALL_MODES, ANSWER_FORMATS } from '@/lib/questions';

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
}) {
  return (
    <section className="card result-card">
      <span className="pill">Hotovo</span>
      <h1>
        {percent >= 80 ? 'Skvělá práce!' : percent >= 50 ? 'Solidní výsledek!' : 'Ještě to potrénuj'}
      </h1>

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
            <strong>{ALL_MODES.find((item) => item.id === mode)?.label}</strong>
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

      <button type="button" className="ghost" onClick={restart}>
        Hrát znovu
      </button>
    </section>
  );
}
