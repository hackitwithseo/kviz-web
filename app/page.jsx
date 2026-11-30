'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ALL_MODES, poolFor } from '@/lib/questions';
import { getVisitorId, track } from '@/lib/tracking';
import QuestionCard from '@/components/QuestionCard';
import QuizIntro from '@/components/QuizIntro';
import QuizResult from '@/components/QuizResult';

function shuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function QuizPage() {
  const [stage, setStage] = useState('intro');
  const [mode, setMode] = useState('all');
  const [format, setFormat] = useState('mix');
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
  const wrongRef = useRef([]);
  const visitSent = useRef(false);

  const pool = useMemo(() => poolFor(mode, format), [mode, format]);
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
    wrongRef.current = [];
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
      format,
      questionCount: chosen.length,
      name: name || null,
    });
  }, [count, mode, format, nickname, pool]);

  const submitAnswer = useCallback(
    (result) => {
      if (answer || !questions[index]) return;
      const question = questions[index];
      setAnswer(result);
      if (result.correct) {
        correctRef.current += 1;
        setCorrect(correctRef.current);
      }
      const correctChoice =
        question.type === 'text' ? question.accepted[0] : question.options[question.answer];
      if (!result.correct && wrongRef.current.length < 60) {
        wrongRef.current.push({
          questionId: question.id,
          question: question.text,
          chosen: result.chosen,
          correct: correctChoice,
        });
      }
      track({
        type: 'answer',
        sessionId,
        visitorId: getVisitorId(),
        questionId: question.id,
        questionText: question.text,
        chosen: result.chosen,
        correctChoice,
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
        wrong: wrongRef.current.slice(0, 60),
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
      if (question.type === 'choice' && ['1', '2', '3', '4', '5'].includes(event.key)) {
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
        <QuizIntro
          nickname={nickname}
          setNickname={setNickname}
          mode={mode}
          setMode={setMode}
          format={format}
          setFormat={setFormat}
          count={count}
          setCount={setCount}
          available={available}
          startQuiz={startQuiz}
        />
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
        <QuizResult
          percent={percent}
          correct={correct}
          total={total}
          mode={mode}
          format={format}
          durationMs={durationMs}
          stars={stars}
          comment={comment}
          ratingSent={ratingSent}
          setComment={setComment}
          sendRating={sendRating}
          submitRating={submitRating}
          restart={restart}
        />
      )}

      <footer className="page-footer">
        <a href="/admin">Administrace</a>
      </footer>
    </main>
  );
}
