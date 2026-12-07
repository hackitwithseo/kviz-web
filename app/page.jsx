'use client';

import { useCallback, useMemo, useRef, useState } from 'react';
import { QUESTIONS, modeLabel, poolFor } from '@/lib/questions';
import { addScore } from '@/lib/history';
import { shuffle } from '@/lib/quiz-utils';
import { getVisitorId, track } from '@/lib/tracking';
import { useQuizKeys } from '@/lib/use-quiz-keys';
import { useVisitTracking } from '@/lib/use-visit-tracking';
import QuestionCard from '@/components/QuestionCard';
import QuizIntro from '@/components/QuizIntro';
import QuizResult from '@/components/QuizResult';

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
  const [fixMode, setFixMode] = useState(false);
  const [wrongCount, setWrongCount] = useState(0);

  const startedAt = useRef(0);
  const questionAt = useRef(0);
  const correctRef = useRef(0);
  const wrongRef = useRef([]);

  const pool = useMemo(() => poolFor(mode, format), [mode, format]);
  const available = pool.length;

  useVisitTracking(setNickname);

  const beginQuiz = useCallback(
    (list, opts = {}) => {
      const isFix = Boolean(opts.fix);
      const sid =
        typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `s-${Date.now()}`;
      const name = nickname.trim();

      setQuestions(list);
      setFixMode(isFix);
      setSessionId(sid);
      setIndex(0);
      setAnswer(null);
      setCorrect(0);
      correctRef.current = 0;
      wrongRef.current = [];
      setWrongCount(0);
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
        mode: isFix ? 'fix' : mode,
        format,
        questionCount: list.length,
        name: name || null,
      });
    },
    [format, mode, nickname],
  );

  const startQuiz = useCallback(() => {
    const size = count === 'all' ? pool.length : Math.min(Number(count), pool.length);
    beginQuiz(shuffle(pool).slice(0, size));
  }, [beginQuiz, count, pool]);

  const startFix = useCallback(() => {
    const ids = [...new Set(wrongRef.current.map((item) => item.questionId))];
    const list = ids.map((id) => QUESTIONS.find((question) => question.id === id)).filter(Boolean);
    if (!list.length) return;
    beginQuiz(shuffle(list), { fix: true });
  }, [beginQuiz]);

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
      const answered = questions.length;
      const right = correctRef.current;
      setDurationMs(total);
      setWrongCount(wrongRef.current.length);
      addScore({
        at: Date.now(),
        percent: answered ? Math.round((right / answered) * 100) : 0,
        correct: right,
        total: answered,
        mode: fixMode ? 'fix' : mode,
        format,
        durationMs: total,
      });
      track({
        type: 'finish',
        sessionId,
        visitorId: getVisitorId(),
        answered,
        correct: right,
        durationMs: total,
        wrong: wrongRef.current.slice(0, 60),
      });
      setStage('result');
      return;
    }
    setIndex((value) => value + 1);
    setAnswer(null);
    questionAt.current = Date.now();
  }, [answer, fixMode, format, index, mode, questions.length, sessionId]);

  const onPick = useCallback(
    (optionIndex) => {
      const question = questions[index];
      if (!question) return;
      submitAnswer({
        index: optionIndex,
        chosen: question.options[optionIndex],
        correct: optionIndex === question.answer,
      });
    },
    [index, questions, submitAnswer],
  );

  useQuizKeys({ active: stage === 'quiz', question: questions[index], answer, onPick });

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
    setFixMode(false);
  }

  const question = questions[index];
  const total = questions.length;
  const percent = total ? Math.round((correct / total) * 100) : 0;
  const progress = total ? ((index + (answer ? 1 : 0)) / total) * 100 : 0;
  const sessionMode = fixMode ? 'fix' : mode;

  return (
    <main className={`shell ${stage === 'intro' ? '' : 'is-focus'}`}>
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
          key={`${question.id}-${sessionId}`}
          question={question}
          number={index + 1}
          total={total}
          progress={progress}
          modeLabel={modeLabel(mode)}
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
          mode={sessionMode}
          format={format}
          durationMs={durationMs}
          stars={stars}
          comment={comment}
          ratingSent={ratingSent}
          setComment={setComment}
          sendRating={sendRating}
          submitRating={submitRating}
          restart={restart}
          onFix={startFix}
          wrongCount={wrongCount}
        />
      )}

      <footer className="page-footer">
        <a href="/admin">Administrace</a>
      </footer>
    </main>
  );
}
