// Banka otázek – baroko a klasicismus. Otázky výběrové (choice) i doplňovací (text).
import { EASY_MC } from './questions-easy';
import { HARD_MC_A } from './questions-hard-mc-a';
import { HARD_MC_B } from './questions-hard-mc-b';
import { EASY_TEXT_A } from './questions-easy-text-a';
import { EASY_TEXT_B } from './questions-easy-text-b';
import { HARD_TEXT_A } from './questions-hard-text-a';
import { HARD_TEXT_B } from './questions-hard-text-b';

const CHOICE = [
  ...EASY_MC.map((row) => ['easy', ...row]),
  ...HARD_MC_A.map((row) => ['hard', ...row]),
  ...HARD_MC_B.map((row) => ['hard', ...row]),
];

const TEXT = [
  ...EASY_TEXT_A.map((row) => ['easy', ...row]),
  ...EASY_TEXT_B.map((row) => ['easy', ...row]),
  ...HARD_TEXT_A.map((row) => ['hard', ...row]),
  ...HARD_TEXT_B.map((row) => ['hard', ...row]),
];

export const QUESTIONS = [
  ...CHOICE.map(([difficulty, text, a, b, c, d, answer, explanation], i) => ({
    id: i + 1,
    difficulty,
    type: 'choice',
    text,
    options: [a, b, c, d],
    answer,
    explanation,
  })),
  ...TEXT.map(([difficulty, text, accepted, explanation], i) => ({
    id: CHOICE.length + i + 1,
    difficulty,
    type: 'text',
    text,
    accepted,
    explanation,
  })),
];

// Porovnání psané odpovědi: ignoruje velikost písmen, diakritiku a interpunkci.
export function normalize(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function checkTextAnswer(question, value) {
  const guess = normalize(value);
  if (!guess) return false;
  return (question.accepted || []).some((variant) => {
    const target = normalize(variant);
    if (!target) return false;
    if (guess === target) return true;
    const parts = target.split(' ');
    return parts.length > 1 && guess === parts[parts.length - 1];
  });
}

export const ALL_MODES = [
  { id: 'easy', label: 'Jednodušší', description: 'Výběr i doplňování – pojmy, jména, díla' },
  { id: 'hard', label: 'Těžší', description: 'Výběr i doplňování – souvislosti a detaily' },
  { id: 'all', label: 'Mix', description: 'Všechny otázky dohromady' },
];

export function poolFor(mode) {
  if (mode === 'easy') return QUESTIONS.filter((q) => q.difficulty === 'easy');
  if (mode === 'hard') return QUESTIONS.filter((q) => q.difficulty === 'hard');
  return [...QUESTIONS];
}
