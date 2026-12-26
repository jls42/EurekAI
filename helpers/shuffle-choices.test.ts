import { describe, it, expect } from 'vitest';
import type { QuizQuestion } from '../types.js';
import { stripChoiceLabel } from './choice-labels.js';
import { shuffleChoices } from './shuffle-choices.js';

const flag: QuizQuestion = {
  question: "Combien d'étoiles sur le drapeau européen ?",
  choices: ['A) Dix', 'B) Douze', 'C) Quinze', 'D) Vingt-sept'],
  correct: 1,
  explanation: "Il en compte douze. C'est un nombre fixe, comme 20 °C à midi.",
  sourceRefs: ['Source 1'],
};

// Suite de tirages rejouable (générateur congruentiel) : pas de test qui dépend de la chance.
const seeded = (seed: number) => () => {
  seed = (seed * 16_807) % 2_147_483_647;
  return seed / 2_147_483_647;
};

const correctText = (q: QuizQuestion) => stripChoiceLabel(q.choices[q.correct]);

describe('shuffleChoices', () => {
  it('garde la bonne réponse, les choix et les autres champs', () => {
    const rng = seeded(7);
    for (let i = 0; i < 50; i++) {
      const q = shuffleChoices(flag, rng);
      expect(correctText(q)).toBe('Douze');
      expect(q.choices.map((c) => c.slice(0, 3))).toEqual(['A) ', 'B) ', 'C) ', 'D) ']);
      expect(new Set(q.choices.map(stripChoiceLabel))).toEqual(
        new Set(['Dix', 'Douze', 'Quinze', 'Vingt-sept']),
      );
      expect({ ...q, choices: flag.choices, correct: flag.correct }).toEqual(flag);
    }
  });

  it('répartit la bonne réponse sur les quatre places', () => {
    const rng = seeded(42);
    const places = [0, 0, 0, 0];
    for (let i = 0; i < 4000; i++) places[shuffleChoices(flag, rng).correct]++;
    for (const n of places) expect(n).toBeGreaterThan(900);
  });

  it('ne modifie pas la question reçue', () => {
    const before = structuredClone(flag);
    shuffleChoices(flag, seeded(3));
    expect(flag).toEqual(before);
  });

  it('mélange aussi des choix sans étiquette, sans en ajouter', () => {
    const plain = { ...flag, choices: ['Dix', 'Douze', 'Quinze', 'Vingt-sept'] };
    const q = shuffleChoices(plain, () => 0);
    expect(q.choices).toEqual(['Douze', 'Quinze', 'Vingt-sept', 'Dix']);
    expect(q.correct).toBe(0);
  });

  it('accepte deux choix, et un tirage à la borne haute', () => {
    const vraiFaux = { ...flag, choices: ['A) Vrai', 'B) Faux'], correct: 1 };
    expect(shuffleChoices(vraiFaux, () => 0).choices).toEqual(['A) Faux', 'B) Vrai']);
    expect(shuffleChoices(vraiFaux, () => 1)).toEqual(vraiFaux);
  });

  it.each([
    ['explication', { explanation: 'La réponse B est juste.' }],
    ['explication avec parenthèse', { explanation: 'A) est faux car il y en a plus.' }],
    ['choix', { choices: ['A) Dix', 'B) Douze', 'C) Quinze', 'D) A et B'] }],
  ])('garde l’ordre quand une étiquette est citée (%s)', (_, patch) => {
    const cited = { ...flag, ...patch };
    expect(shuffleChoices(cited, () => 0)).toBe(cited);
  });

  it.each([
    "C'est douze.",
    'D’après la leçon, douze.',
    'À 20 °C.',
    'A star for each month.',
    'Le CO2 et la Convention.',
  ])('mélange quand la majuscule n’est pas une étiquette : %s', (explanation) => {
    expect(shuffleChoices({ ...flag, explanation }, () => 0).correct).toBe(0);
  });
});
