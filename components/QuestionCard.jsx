'use client';

import { useState } from 'react';
import { checkTextAnswer } from '@/lib/questions';
import { explainImage } from '@/lib/explain-images';
import { Check, Cross } from './Icons';
import styles from './QuestionCard.module.css';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

export default function QuestionCard({ question, number, total, progress, modeLabel, correct, answer, onAnswer, onNext }) {
  const [typed, setTyped] = useState('');
  const done = Boolean(answer);
  const image = explainImage(question);

  function submit(event) {
    event.preventDefault();
    if (done || !typed.trim()) return;
    onAnswer({ index: null, chosen: typed.trim(), correct: checkTextAnswer(question, typed) });
  }

  const verdictText = answer?.correct
    ? 'Správně'
    : question.type === 'text'
      ? `Špatně – napsal jsi „${answer?.chosen}“`
      : 'Špatně';

  return (
    <section className="quiz-card">
      <div className="quiz-top">
        <div className="quiz-index">
          <span className="tick">{String(number).padStart(2, '0')}</span>
          <span className="quiz-meta">
            Otázka {number} z {total}
          </span>
        </div>
        <span className="quiz-mode">{modeLabel}</span>
      </div>
      <div className="progress">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <h2 className="question">{question.text}</h2>

      {question.type === 'text' ? (
        <form className={styles.textForm} onSubmit={submit}>
          <input
            type="text"
            value={done ? answer.chosen : typed}
            onChange={(event) => setTyped(event.target.value)}
            placeholder="Napiš odpověď"
            disabled={done}
            autoFocus
            aria-label="Odpověď"
          />
          {!done && (
            <button type="submit" className="primary small" disabled={!typed.trim()}>
              Zkontrolovat
            </button>
          )}
        </form>
      ) : (
        <div className="answers">
          {question.options.map((option, optionIndex) => {
            let state = '';
            if (done) {
              if (optionIndex === question.answer) state = 'is-correct';
              else if (optionIndex === answer.index) state = 'is-wrong';
              else state = 'is-dim';
            }
            return (
              <button
                key={option}
                type="button"
                className={`answer ${state}`}
                disabled={done}
                onClick={() =>
                  onAnswer({
                    index: optionIndex,
                    chosen: option,
                    correct: optionIndex === question.answer,
                  })
                }
              >
                <span className="letter">{LETTERS[optionIndex]}</span>
                <span>{option}</span>
              </button>
            );
          })}
        </div>
      )}

      {done && (
        <div className={`${styles.verdict} ${answer.correct ? styles.ok : styles.bad}`}>
          <div className={styles.verdictRow}>
            <figure className={styles.plate}>
              <img src={image.src} alt={image.alt} width={200} height={200} loading="lazy" decoding="async" />
            </figure>
            <div className={styles.verdictBody}>
              <span className={styles.verdictTitle}>
                {answer.correct ? <Check /> : <Cross />}
                {verdictText}
              </span>
              <p className={styles.explain}>{question.explanation}</p>
            </div>
          </div>
        </div>
      )}

      <div className="quiz-bottom">
        <span className="score">
          Správně <strong>{correct}</strong> z {number}
        </span>
        <button type="button" className="primary small" onClick={onNext} disabled={!done}>
          {number === total ? 'Dokončit' : 'Další'}
        </button>
      </div>
    </section>
  );
}
