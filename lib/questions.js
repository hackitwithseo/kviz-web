// Banka otázek – dějepis: baroko a klasicismus (kultura 17. a 18. století).
// Data jsou ve dvou modulech: questions-easy.js a questions-hard.js.
import { EASY_RAW } from './questions-easy';
import { HARD_RAW } from './questions-hard';

const RAW = [...EASY_RAW, ...HARD_RAW];

// Pořadí možností je v datech už rozprostřené, tady se jen převádí na objekty.
export const QUESTIONS = RAW.map(([difficulty, text, a, b, c, d, answer], i) => ({
  id: i + 1,
  difficulty,
  text,
  options: [a, b, c, d],
  answer,
}));

export const ALL_MODES = [
  { id: 'easy', label: 'Jednodušší', description: 'Základní pojmy, jména a díla' },
  { id: 'hard', label: 'Těžší', description: 'Souvislosti, autoři a detaily' },
  { id: 'all', label: 'Mix', description: 'Všechny otázky dohromady' },
];

export function poolFor(mode) {
  if (mode === 'easy') return QUESTIONS.filter((q) => q.difficulty === 'easy');
  if (mode === 'hard') return QUESTIONS.filter((q) => q.difficulty === 'hard');
  return [...QUESTIONS];
}
