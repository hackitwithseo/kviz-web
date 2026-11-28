'use client';

import { ALL_MODES, ANSWER_FORMATS } from '@/lib/questions';

const COUNT_OPTIONS = [
  { value: 10, label: '10 otázek' },
  { value: 20, label: '20 otázek' },
  { value: 30, label: '30 otázek' },
  { value: 'all', label: 'Všechny' },
];

export default function QuizIntro({
  nickname,
  setNickname,
  mode,
  setMode,
  format,
  setFormat,
  count,
  setCount,
  available,
  startQuiz,
}) {
  return (
    <section className="card intro-card">
      <span className="pill">Dějepis · kultura 17. a 18. století</span>
      <h1>
        Jak dobře to <span>znáš?</span>
      </h1>
      <p className="lead">
        Baroko, rokoko, klasicismus a empír. Sám si vybereš, jestli budeš odpovídat psaním, nebo
        výběrem z pěti možností – a po každé odpovědi uvidíš odůvodnění.
      </p>

      <label className="field">
        <span>Jméno nebo přezdívka (nepovinné)</span>
        <input
          type="text"
          value={nickname}
          maxLength={40}
          onChange={(event) => setNickname(event.target.value)}
          placeholder="např. Adam"
        />
      </label>

      <div className="section">
        <div className="section-head">
          <h2>Jak chceš odpovídat?</h2>
          <span className="hint">{available} otázek v sadě</span>
        </div>
        <div className="choice-grid">
          {ANSWER_FORMATS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`choice ${format === item.id ? 'is-active' : ''}`}
              onClick={() => setFormat(item.id)}
            >
              <strong>{item.label}</strong>
              <small>{item.description}</small>
            </button>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="section-head">
          <h2>Obtížnost</h2>
        </div>
        <div className="choice-grid">
          {ALL_MODES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`choice ${mode === item.id ? 'is-active' : ''}`}
              onClick={() => setMode(item.id)}
            >
              <strong>{item.label}</strong>
              <small>{item.description}</small>
            </button>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="section-head">
          <h2>Počet otázek</h2>
        </div>
        <div className="count-grid">
          {COUNT_OPTIONS.map((option) => {
            const tooMany = option.value !== 'all' && option.value > available;
            return (
              <button
                key={option.value}
                type="button"
                className={`count ${count === option.value ? 'is-active' : ''}`}
                onClick={() => setCount(option.value)}
                disabled={tooMany}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        {count !== 'all' && Number(count) > available && (
          <p className="hint">V této sadě je jen {available} otázek, použijí se všechny.</p>
        )}
      </div>

      <button type="button" className="primary" onClick={startQuiz}>
        Spustit kvíz →
      </button>
      <p className="footnote">
        Počet otázek: {count === 'all' ? available : Math.min(Number(count), available)} ·{' '}
        {ALL_MODES.find((item) => item.id === mode)?.label} ·{' '}
        {ANSWER_FORMATS.find((item) => item.id === format)?.label}
      </p>
    </section>
  );
}
