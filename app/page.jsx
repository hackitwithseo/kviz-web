'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ALL_MODES, poolFor } from '@/lib/questions';
import { getVisitorId, track } from '@/lib/tracking';
import QuestionCard from '@/components/QuestionCard';

const COUNT_OPTIONS = [
  { value: 10, label: '10 otázek' },
  { value: 20, label: '20 otázek' },
  { value: 30, label: '30 otázek' },
  { value: 'all', label: 'Všechny' },
];

function shuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatDuration(ms) {
  const total = Math.max(0, Math.round(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return minutes > 0 ? `${minutes} min ${seconds} s` : `${seconds} s`;
}

export default function QuizPage() {
  const [stage, setStage] = useState('intro');
  const [mode, setMode] = useState('all');
  const [count, setCount] = useState(10);
  const [nickname, setNickname] = useState('');
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState(null);
  const [correct, setCorrect] = useState(0);
  const [sessionId, setSessionId] = useState(null);
  const [durationMs, setDurationMs] = useState(0);
  const [stars, setStars] = useState(0);
  const [comment, setComment] = useState('');
  const [ratingSent, setRatingSent] = useState(false);

  const startedAt = useRef(0);
  const questionAt = useRef(0);
  const correctRef = useRef(0);
  const visitSent = useRef(false);

  const pool = useMemo(() => poolFor(mode), [mode]);
  const available = pool.length;

  useEffect(() => {
    if (visitSent.current) return;
    visitSent.current = true;
    const savedName = window.localStorage.getItem('kviz_name') || '';
    if (savedName) setNickname(savedName);
    if (window.sessionStorage.getItem('kviz_visit_sent')) return;
    window.sessionStorage.setItem('kviz_visit_sent', '1');
    track({
      type: 'visit',
      path: window.location.pathname,
      referrer: document.referrer || null,
      name: savedName || null,
    });
  }, []);

  const startQuiz = useCallback(() => {
    const size = count === 'all' ? pool.length : Math.min(Number(count), pool.length);
    const chosen = shuffle(pool).slice(0, size);
    const sid =
      typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `s-${Date.now()}`;
    const name = nickname.trim();

    setQuestions(chosen);
    setSessionId(sid);
    setIndex(0);
    setAnswer(null);
    setCorrect(0);
    correctRef.current = 0;
    setStars(0);
    setComment('');
    setRatingSent(false);
    setDurationMs(0);
    startedAt.current = Date.now();
    questionAt.current = Date.now();
    setStage('quiz');

    if (name) window.localStorage.setItem('kviz_name', name);
    else window.localStorage.removeItem('kviz_name');

    track({
      type: 'start',
      sessionId: sid,
      visitorId: getVisitorId(),
      mode,
      questionCount: chosen.length,
      name: name || null,
    });
  }, [count, mode, nickname, pool]);

  const submitAnswer = useCallback(
    (result) => {
      if (answer || !questions[index]) return;
      const question = questions[index];
      setAnswer(result);
      if (result.correct) {
        correctRef.current += 1;
        setCorrect(correctRef.current);
      }
      track({
        type: 'answer',
        sessionId,
        visitorId: getVisitorId(),
        questionId: question.id,
        questionText: question.text,
        chosen: result.chosen,
        correctChoice:
          question.type === 'text' ? question.accepted[0] : question.options[question.answer],
        isCorrect: result.correct,
        timeMs: Date.now() - questionAt.current,
      });
    },
    [answer, index, questions, sessionId],
  );

  const goNext = useCallback(() => {
    if (!answer) return;
    if (index + 1 >= questions.length) {
      const total = Date.now() - startedAt.current;
      setDurationMs(total);
      track({
        type: 'finish',
        sessionId,
        visitorId: getVisitorId(),
        answered: questions.length,
        correct: correctRef.current,
        durationMs: total,
      });
      setStage('result');
      return;
    }
    setIndex((value) => value + 1);
    setAnswer(null);
    questionAt.current = Date.now();
  }, [answer, index, questions.length, sessionId]);

  useEffect(() => {
    if (stage !== 'quiz') return undefined;
    function onKeyDown(event) {
      const question = questions[index];
      if (!question || answer) return;
      if (question.type === 'choice' && ['1', '2', '3', '4'].includes(event.key)) {
        const optionIndex = Number(event.key) - 1;
        submitAnswer({
          index: optionIndex,
          chosen: question.options[optionIndex],
          correct: optionIndex === question.answer,
        });
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stage, questions, index, answer, submitAnswer]);

  function sendRating(value) {
    setStars(value);
  }

  function submitRating() {
    if (!stars || ratingSent) return;
    setRatingSent(true);
    track({
      type: 'rating',
      sessionId,
      visitorId: getVisitorId(),
      stars,
      comment: comment.trim() || null,
    });
  }

  function restart() {
    setStage('intro');
    setQuestions([]);
    setAnswer(null);
    setIndex(0);
  }

  const question = questions[index];
  const total = questions.length;
  const percent = total ? Math.round((correct / total) * 100) : 0;
  const progress = total ? ((index + (answer ? 1 : 0)) / total) * 100 : 0;

  return (
    <main className="shell">
      <div className="glow glow-a" />
      <div className="glow glow-b" />

      {stage === 'intro' && (
        <section className="card intro-card">
          <span className="pill">Dějepis · kultura 17. a 18. století</span>
          <h1>
            Jak dobře to <span>znáš?</span>
          </h1>
          <p className="lead">
            Baroko, rokoko, klasicismus a empír. Část otázek je na výběr z možností, část musíš
            napsat sám – a po každé odpovědi uvidíš odůvodnění.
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
              <h2>Obtížnost</h2>
              <span className="hint">{available} otázek v sadě</span>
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
            {ALL_MODES.find((item) => item.id === mode)?.label}
          </p>
        </section>
      )}

      {stage === 'quiz' && question && (
        <QuestionCard
          key={question.id}
          question={question}
          number={index + 1}
          total={total}
          progress={progress}
          modeLabel={ALL_MODES.find((item) => item.id === mode)?.label}
          correct={correct}
          answer={answer}
          onAnswer={submitAnswer}
          onNext={goNext}
        />
      )}

      {stage === 'result' && (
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
      )}

      <footer className="page-footer">
        <a href="/admin">Administrace</a>
      </footer>
    </main>
  );
}
