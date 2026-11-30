// Banka otázek – baroko a klasicismus. Otázky výběrové (choice, A–E) i doplňovací (text).
import { EASY_MC } from './questions-easy';
import { HARD_MC_A } from './questions-hard-mc-a';
import { HARD_MC_B } from './questions-hard-mc-b';
import { EASY_TEXT_A } from './questions-easy-text-a';
import { EASY_TEXT_B } from './questions-easy-text-b';
import { HARD_TEXT_A } from './questions-hard-text-a';
import { HARD_TEXT_B } from './questions-hard-text-b';
import { EXTRA_OPTIONS } from './extra-options';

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

// Přidá pátou možnost. Když je označená jako správná, přesune se na ni odpověď
// a její místo zaujme nová (špatná) možnost.
function fiveOptions(options, answer, extra = ['', false]) {
  const [extraText, moveToE] = extra;
  if (!extraText) return { options, answer };
  if (!moveToE) return { options: [...options, extraText], answer };
  const shifted = options.map((option, i) => (i === answer ? extraText : option));
  return { options: [...shifted, options[answer]], answer: options.length };
}

export const QUESTIONS = [
  ...CHOICE.map(([difficulty, text, a, b, c, d, answer, explanation], i) => {
    const { options, answer: right } = fiveOptions([a, b, c, d], answer, EXTRA_OPTIONS[i]);
    return {
      id: i + 1,
      difficulty,
      type: 'choice',
      text,
      options,
      answer: right,
      explanation,
    };
  }),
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

// Jak chce hráč odpovídat.
export const ANSWER_FORMATS = [
  { id: 'mix', label: 'Mix', description: 'Výběr i psaní dohromady' },
  { id: 'choice', label: 'Výběr', description: 'Vybereš z pěti možností A–E' },
  { id: 'text', label: 'Psaní', description: 'Odpověď napíšeš sám' },
];

export function modeLabel(id) {
  if (id === 'fix') return 'Oprava chyb';
  return ALL_MODES.find((item) => item.id === id)?.label || 'Mix';
}

export const ALL_MODES = [
  { id: 'easy', label: 'Jednodušší', description: 'Pojmy, jména, díla' },
  { id: 'hard', label: 'Těžší', description: 'Souvislosti a detaily' },
  { id: 'all', label: 'Mix', description: 'Všechny otázky dohromady' },
];

export function poolFor(mode, format = 'mix') {
  const byFormat =
    format === 'choice'
      ? QUESTIONS.filter((q) => q.type === 'choice')
      : format === 'text'
        ? QUESTIONS.filter((q) => q.type === 'text')
        : QUESTIONS;
  if (mode === 'easy') return byFormat.filter((q) => q.difficulty === 'easy');
  if (mode === 'hard') return byFormat.filter((q) => q.difficulty === 'hard');
  return [...byFormat];
}
