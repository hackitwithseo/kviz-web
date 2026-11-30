import { useEffect } from 'react';

// Klávesy 1–5 vybírají odpověď u výběrových otázek.
export function useQuizKeys({ active, question, answer, onPick }) {
  useEffect(() => {
    if (!active) return undefined;

    function onKeyDown(event) {
      if (!question || answer) return;
      if (question.type === 'choice' && ['1', '2', '3', '4', '5'].includes(event.key)) {
        onPick(Number(event.key) - 1);
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active, question, answer, onPick]);
}
