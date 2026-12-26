/**
 * Ordre des choix d'un QCM, tiré au sort côté code.
 *
 * Le modèle place mal le hasard : mesuré le 2026-12-26 avec Large 3 (trois quiz, 45 questions), la
 * bonne réponse était « B » 38 fois. Un élève qui coche toujours B avait 84 %. L'ordre rendu par le
 * modèle n'est donc jamais montré à l'élève.
 */
import type { QuizQuestion } from '../types.js';
import { parseChoiceLabel } from './choice-labels.js';

type Rng = () => number;

const FIRST_LABEL = 'A'.charCodeAt(0);
const labelAt = (index: number): string => String.fromCharCode(FIRST_LABEL + index);

// Texte qui désigne un choix par sa lettre (« la réponse B », « A) et C) ») : mélanger le rendrait
// faux. « A » seul n'est pas retenu (mot courant en français et en anglais), ni une lettre suivie
// d'une apostrophe (« C'est », « D’après ») ou précédée d'un degré (« 20 °C »).
const CITED_LABEL = /(?<![\p{L}\p{N}°])(?:[A-D]\)|[B-D](?![\p{L}\p{N}'’]))/u;

const citesLabel = (text: unknown): boolean => typeof text === 'string' && CITED_LABEL.test(text);

// Fisher-Yates sur les positions. Math.min : garde-fou pour un rng de test qui rendrait 1.
const shuffledIndexes = (length: number, rng: Rng): number[] => {
  const order = Array.from({ length }, (_, i) => i);
  for (let i = length - 1; i > 0; i--) {
    const j = Math.min(Math.floor(rng() * (i + 1)), i);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
};

/**
 * Même question, choix dans un ordre tiré au sort, `correct` suivi. Les étiquettes A) à D) restent
 * dans l'ordre à l'écran : seuls les textes bougent. Question rendue telle quelle si une étiquette
 * est citée dans l'explication ou dans un choix.
 */
export function shuffleChoices(question: QuizQuestion, rng: Rng = Math.random): QuizQuestion {
  const parsed = question.choices.map(parseChoiceLabel);
  const labelled = parsed.every((choice) => choice !== null);
  const texts = labelled ? parsed.map((choice) => choice.text) : question.choices;
  if (citesLabel(question.explanation) || (labelled && texts.some(citesLabel))) return question;

  const order = shuffledIndexes(texts.length, rng);
  return {
    ...question,
    choices: order.map((from, to) => (labelled ? `${labelAt(to)}) ${texts[from]}` : texts[from])),
    correct: order.indexOf(question.correct),
  };
}
