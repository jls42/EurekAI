import { describe, expect, it } from 'vitest';
import {
  CHAT_PREVIEW_MODELS,
  DEFAULT_CHAT_MODEL,
  MISTRAL_LARGE_4,
  MOVING_LARGE_ALIAS,
  pinChatModel,
  withoutFixedSampling,
  withReasoningDefault,
} from './chat-models.js';

const messages = [{ role: 'user' as const, content: 'ok' }];

describe('withReasoningDefault', () => {
  // Large 4 refuse `none` depuis sa GA (400 « supported values: high, low, medium ») : `low`.
  it('réduit la réflexion de Large 4 au minimum accepté (id épinglé et alias)', () => {
    for (const model of [MISTRAL_LARGE_4, 'mistral-large-4']) {
      expect(withReasoningDefault({ model, messages }).reasoningEffort).toBe('low');
    }
  });

  // Mistral 5 n'accepte que low, high et max (400 sinon, mesuré le 2026-12-17).
  it('réduit aussi la réflexion de Mistral 5 Flash et Nano', () => {
    for (const model of CHAT_PREVIEW_MODELS) {
      expect(withReasoningDefault({ model, messages }).reasoningEffort).toBe('low');
    }
  });

  it('garde un choix explicite de l’appelant', () => {
    const request = { model: MISTRAL_LARGE_4, messages, reasoningEffort: 'high' as const };
    expect(withReasoningDefault(request)).toBe(request);
  });

  it('réduit aussi quand la valeur vaut null', () => {
    const request = { model: MISTRAL_LARGE_4, messages, reasoningEffort: null };
    expect(withReasoningDefault(request).reasoningEffort).toBe('low');
  });

  it('ne touche pas aux modèles qui ne raisonnent pas par défaut', () => {
    for (const model of [DEFAULT_CHAT_MODEL, 'mistral-medium-latest', 'mistral-small-latest']) {
      const request = { model, messages };
      expect(withReasoningDefault(request)).toBe(request);
    }
  });
});

// Mistral 5 refuse en 400 toute valeur d'échantillonnage autre que la sienne (mesuré le 2026-12-17).
describe('withoutFixedSampling', () => {
  const sampling = { temperature: 0.9, topP: 0.9, presencePenalty: 0.3, frequencyPenalty: 0.1 };

  it('retire les quatre paramètres refusés par Mistral 5, garde le reste, sans muter la requête', () => {
    for (const model of CHAT_PREVIEW_MODELS) {
      const request = { model, messages, ...sampling, randomSeed: 7, maxTokens: 100 };
      expect(withoutFixedSampling(request)).toEqual({
        model,
        messages,
        randomSeed: 7,
        maxTokens: 100,
      });
      expect(request.temperature).toBe(0.9);
    }
  });

  it('laisse la requête des autres modèles telle quelle', () => {
    const others = [DEFAULT_CHAT_MODEL, MISTRAL_LARGE_4, 'mistral-medium-latest'];
    for (const model of [...others, 'mistral-small-latest']) {
      const request = { model, messages, ...sampling };
      expect(withoutFixedSampling(request)).toBe(request);
    }
  });
});

describe('modèle de génération par défaut', () => {
  it('est Large 3 épinglé, jamais l’alias mouvant', () => {
    expect(DEFAULT_CHAT_MODEL).toBe('mistral-large-2512');
    expect(DEFAULT_CHAT_MODEL).not.toBe(MOVING_LARGE_ALIAS);
  });

  it('n’est jamais un modèle en préversion', () => {
    expect(CHAT_PREVIEW_MODELS).not.toContain(DEFAULT_CHAT_MODEL);
  });

  // Large 4 n'est plus proposé dans les Réglages depuis la v1.7.16 : une config qui le garde
  // revient sur Large 3, comme l'alias mouvant.
  it('pinChatModel ramène l’alias mouvant et Large 4 sur Large 3 et laisse les autres choix', () => {
    for (const retired of [MOVING_LARGE_ALIAS, MISTRAL_LARGE_4]) {
      expect(pinChatModel(retired)).toBe(DEFAULT_CHAT_MODEL);
    }
    const aliases = ['mistral-medium-latest', 'mistral-small-latest'];
    for (const model of [DEFAULT_CHAT_MODEL, ...aliases, ...CHAT_PREVIEW_MODELS]) {
      expect(pinChatModel(model)).toBe(model);
    }
  });
});
