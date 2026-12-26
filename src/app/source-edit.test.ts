import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createSourceEdit } from './source-edit';

const edit = createSourceEdit() as any;
const scan = { id: 's1', filename: 'photo.jpg', markdown: 'Les citations de Mai' };

const makeCtx = (overrides: Record<string, unknown> = {}): any => ({
  ...edit,
  currentProjectId: 'p1',
  locale: 'fr',
  isMobile: false,
  sources: [scan, { id: 's2', markdown: 'autre' }],
  viewSource: scan,
  viewSourceDraft: null,
  viewSourceSaving: false,
  viewSourceError: '',
  viewSourceMode: 'ocr',
  viewSourceCompareVertical: true,
  sourceContentMasked: () => false,
  isOcrSource: () => true,
  getOriginalFileUrl: () => '/output/photo.jpg',
  apiBase: () => '/api/projects/p1',
  resolveError: (code: string) => `traduit:${code}`,
  refreshConsigne: vi.fn(),
  refreshIcons: vi.fn(),
  $nextTick: (cb: () => void) => cb(),
  ...overrides,
});

const answer = (ok: boolean, body: unknown) =>
  vi.mocked(fetch).mockResolvedValueOnce({
    ok,
    statusText: 'Erreur',
    json: async () => body,
  } as Response);

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal('fetch', vi.fn());
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('startSourceEdit', () => {
  it('part du texte lu, photo et texte côte à côte', () => {
    const ctx = makeCtx();
    ctx.startSourceEdit();
    expect(ctx.viewSourceDraft).toBe(scan.markdown);
    expect(ctx.viewSourceMode).toBe('compare');
    expect(ctx.viewSourceCompareVertical).toBe(false);
  });

  it.each([
    ['petit écran', { isMobile: true }],
    ['document original absent', { getOriginalFileUrl: () => null }],
    ['source sans OCR', { isOcrSource: () => false }],
  ])('%s : texte seul', (_label, overrides) => {
    const ctx = makeCtx({ viewSourceMode: 'compare', ...overrides });
    ctx.startSourceEdit();
    expect(ctx.viewSourceDraft).toBe(scan.markdown);
    expect(ctx.viewSourceMode).toBe('ocr');
  });

  it('contenu masqué par la modération ou dialogue fermé : rien', () => {
    for (const overrides of [{ sourceContentMasked: () => true }, { viewSource: null }]) {
      const ctx = makeCtx(overrides);
      ctx.startSourceEdit();
      expect(ctx.viewSourceDraft).toBeNull();
    }
  });
});

describe('canSaveSourceEdit', () => {
  it.each([
    [null, false],
    ['   ', false],
    [` ${scan.markdown} `, false],
    ['Les fêtes de mai', true],
  ])('brouillon %j → %s', (viewSourceDraft, expected) => {
    expect(makeCtx({ viewSourceDraft }).canSaveSourceEdit()).toBe(expected);
  });

  it('enregistrement en cours : non', () => {
    const ctx = makeCtx({ viewSourceDraft: 'x', viewSourceSaving: true });
    expect(ctx.canSaveSourceEdit()).toBe(false);
  });
});

describe('cancelSourceEdit', () => {
  it('revient à la lecture, sauf pendant un enregistrement', () => {
    const ctx = makeCtx({ viewSourceDraft: 'x', viewSourceError: 'e' });
    ctx.cancelSourceEdit();
    expect([ctx.viewSourceDraft, ctx.viewSourceError]).toEqual([null, '']);

    const saving = makeCtx({ viewSourceDraft: 'x', viewSourceSaving: true });
    saving.cancelSourceEdit();
    expect(saving.viewSourceDraft).toBe('x');
  });
});

describe('saveSourceEdit', () => {
  const saved = { ...scan, markdown: 'Les fêtes de mai', editedAt: '2026-01-01T00:00:00.000Z' };

  it('envoie le texte, met à jour la source et relit la consigne', async () => {
    const ctx = makeCtx({ viewSourceDraft: ' Les fêtes de mai ' });
    answer(true, saved);

    await ctx.saveSourceEdit();

    const [url, init] = vi.mocked(fetch).mock.calls[0];
    expect(url).toBe('/api/projects/p1/sources/s1');
    expect(init!.method).toBe('PUT');
    expect(JSON.parse(init!.body as string)).toEqual({ text: 'Les fêtes de mai', lang: 'fr' });
    expect(ctx.sources).toEqual([saved, { id: 's2', markdown: 'autre' }]);
    expect(ctx.viewSource).toEqual(saved);
    expect([ctx.viewSourceDraft, ctx.viewSourceSaving]).toEqual([null, false]);
    vi.runAllTimers();
    expect(ctx.refreshConsigne).toHaveBeenCalledOnce();
  });

  it.each([
    [{ error: 'moderation.blocked' }, 'traduit:moderation.blocked'],
    [null, 'traduit:Erreur'],
  ])('refus %j : message affiché, texte saisi gardé', async (body, message) => {
    const ctx = makeCtx({ viewSourceDraft: 'Nouveau' });
    answer(false, body);

    await ctx.saveSourceEdit();

    expect(ctx.viewSourceError).toBe(message);
    expect([ctx.viewSourceDraft, ctx.viewSourceSaving]).toEqual(['Nouveau', false]);
    expect(ctx.sources[0]).toBe(scan);
  });

  it('réseau coupé : message affiché, texte saisi gardé', async () => {
    const ctx = makeCtx({ viewSourceDraft: 'Nouveau' });
    vi.mocked(fetch).mockRejectedValueOnce(new Error('Failed to fetch'));
    await ctx.saveSourceEdit();
    expect(ctx.viewSourceError).toBe('Failed to fetch');
    expect([ctx.viewSourceDraft, ctx.viewSourceSaving]).toEqual(['Nouveau', false]);
  });

  it('cours changé pendant l’enregistrement : rien n’est appliqué', async () => {
    const ctx = makeCtx({ viewSourceDraft: 'Nouveau' });
    vi.mocked(fetch).mockImplementationOnce(async () => {
      ctx.currentProjectId = 'p2';
      return { ok: true, json: async () => saved } as Response;
    });
    await ctx.saveSourceEdit();
    vi.runAllTimers();
    expect(ctx.sources[0]).toBe(scan);
    expect(ctx.refreshConsigne).not.toHaveBeenCalled();
  });

  it('rien à enregistrer ou source absente du cours : aucun appel', async () => {
    await makeCtx({ viewSourceDraft: scan.markdown }).saveSourceEdit();
    await makeCtx({ viewSourceDraft: 'Nouveau', sources: [] }).saveSourceEdit();
    expect(fetch).not.toHaveBeenCalled();
  });
});
