'use client';

import { ALL_MODES, ANSWER_FORMATS } from '@/lib/questions';

const COUNT_OPTIONS = [
  { value: 10, label: '10' },
  { value: 20, label: '20' },
  { value: 30, label: '30' },
  { value: 'all', label: 'Vše' },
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
  const planned = count === 'all' ? available : Math.min(Number(count), available);

  return (
    <section className="intro-card">
      <div className="intro-main">
        <p className="eyebrow">Dějepis · kultura 17. a 18. století</p>
        <h1>Baroko, rokoko a klasicismus</h1>
        <p className="lead">
          {available} otázek z evropské kultury 17. a 18. století. Vybereš si, jestli budeš psát,
          nebo vybírat z pěti možností – a po každé odpovědi uvidíš odůvodnění.
        </p>

        <label className="field">
          <span>Jméno nebo přezdívka (nepovinné)</span>
          <input
            type="text"
            value={nickname}
            maxLength={40}
            onChange={(event) => setNickname(event.target.value)}
            placeholder="Adam"
          />
        </label>

        <ul className="intro-facts">
          <li>Po každé odpovědi uvidíš odůvodnění s ilustrací.</li>
          <li>Špatné otázky si na konci zopakuješ v opravě chyb.</li>
          <li>Minulá skóre zůstávají uložená v tomto prohlížeči.</li>
        </ul>

        <div className="intro-start">
          <button type="button" className="primary" onClick={startQuiz}>
            Spustit kvíz
          </button>
          <p className="intro-summary">
            {planned} otázek · obtížnost {ALL_MODES.find((item) => item.id === mode)?.label} · formát{' '}
            {ANSWER_FORMATS.find((item) => item.id === format)?.label}
          </p>
        </div>
      </div>

      <div className="intro-settings">
        <div>
          <div className="setting-head">
            <span className="tick">01</span>
            <h2>Formát odpovědí</h2>
          </div>
          <div className="choice-grid">
            {ANSWER_FORMATS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`choice ${format === item.id ? 'is-active' : ''}`}
                onClick={() => setFormat(item.id)}
                aria-pressed={format === item.id}
              >
                <strong>{item.label}</strong>
                <small>{item.description}</small>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="setting-head">
            <span className="tick">02</span>
            <h2>Obtížnost</h2>
            <span className="hint">{available} v sadě</span>
          </div>
          <div className="choice-grid">
            {ALL_MODES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`choice ${mode === item.id ? 'is-active' : ''}`}
                onClick={() => setMode(item.id)}
                aria-pressed={mode === item.id}
              >
                <strong>{item.label}</strong>
                <small>{item.description}</small>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="setting-head">
            <span className="tick">03</span>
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
                  aria-pressed={count === option.value}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          {count !== 'all' && Number(count) > available && (
            <p className="hint" style={{ marginTop: 8 }}>
              V této sadě je jen {available} otázek, použijí se všechny.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
