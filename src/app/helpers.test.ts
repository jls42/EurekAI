import { describe, it, expect, vi, beforeEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { createHelpers } from './helpers';
import { markRunCancelled } from './auto-runs';
import { fr } from '../i18n/fr';
import type { EventKey } from '../../helpers/event-bus.js';

const helpers = createHelpers();

// Helper to call a method with a mock context
function callWith<T>(method: Function, ctx: any, ...args: any[]): T {
  return method.call(ctx, ...args);
}

// --- Pure functions (no `this` needed) ---

describe('genIcon', () => {
  it('returns correct icon for each known type', () => {
    expect(helpers.genIcon('summary')).toBe('file-text');
    expect(helpers.genIcon('flashcards')).toBe('layers');
    expect(helpers.genIcon('quiz')).toBe('brain');
    expect(helpers.genIcon('podcast')).toBe('headphones');
    expect(helpers.genIcon('quiz-vocal')).toBe('mic');
    expect(helpers.genIcon('image')).toBe('image');
    expect(helpers.genIcon('fill-blank')).toBe('pencil-line');
    expect(helpers.genIcon('auto')).toBe('sparkles');
  });

  it('returns sparkles as fallback for unknown type', () => {
    expect(helpers.genIcon('unknown')).toBe('sparkles');
    expect(helpers.genIcon('')).toBe('sparkles');
  });
});

describe('genColor', () => {
  it('returns correct CSS variable for each known type', () => {
    expect(helpers.genColor('summary')).toBe('var(--color-gen-summary)');
    expect(helpers.genColor('flashcards')).toBe('var(--color-gen-flashcards)');
    expect(helpers.genColor('quiz')).toBe('var(--color-gen-quiz)');
    expect(helpers.genColor('podcast')).toBe('var(--color-gen-podcast)');
    expect(helpers.genColor('quiz-vocal')).toBe('var(--color-gen-quizvocal)');
    expect(helpers.genColor('image')).toBe('var(--color-gen-image)');
    expect(helpers.genColor('fill-blank')).toBe('var(--color-gen-fillblank)');
  });

  it('returns primary color as fallback for unknown type', () => {
    expect(helpers.genColor('unknown')).toBe('var(--color-primary)');
    expect(helpers.genColor('')).toBe('var(--color-primary)');
  });
});

describe('iconChipClass', () => {
  it('returns special class for quiz-vocal', () => {
    expect(helpers.iconChipClass('quiz-vocal')).toBe('icon-chip-quizvocal');
  });

  it('returns special class for fill-blank', () => {
    expect(helpers.iconChipClass('fill-blank')).toBe('icon-chip-fillblank');
  });

  it('returns default pattern icon-chip-{type} for other types', () => {
    expect(helpers.iconChipClass('summary')).toBe('icon-chip-summary');
    expect(helpers.iconChipClass('quiz')).toBe('icon-chip-quiz');
    expect(helpers.iconChipClass('flashcards')).toBe('icon-chip-flashcards');
    expect(helpers.iconChipClass('podcast')).toBe('icon-chip-podcast');
    expect(helpers.iconChipClass('image')).toBe('icon-chip-image');
  });

  it('returns default pattern for unknown type', () => {
    expect(helpers.iconChipClass('custom')).toBe('icon-chip-custom');
  });
});

describe('inferSourceType', () => {
  it('returns sourceType if already set', () => {
    expect(helpers.inferSourceType({ sourceType: 'voice', filename: 'anything' })).toBe('voice');
    expect(helpers.inferSourceType({ sourceType: 'ocr', filename: 'Texte libre' })).toBe('ocr');
  });

  it('returns text for "Texte libre"', () => {
    expect(helpers.inferSourceType({ filename: 'Texte libre' })).toBe('text');
  });

  it('returns voice for "Enregistrement vocal"', () => {
    expect(helpers.inferSourceType({ filename: 'Enregistrement vocal' })).toBe('voice');
  });

  it('returns websearch for filenames starting with "Recherche web"', () => {
    expect(helpers.inferSourceType({ filename: 'Recherche web : python' })).toBe('websearch');
    expect(helpers.inferSourceType({ filename: 'Recherche web' })).toBe('websearch');
  });

  it('returns ocr as default fallback', () => {
    expect(helpers.inferSourceType({ filename: 'photo.jpg' })).toBe('ocr');
    expect(helpers.inferSourceType({ filename: 'document.pdf' })).toBe('ocr');
    expect(helpers.inferSourceType({ filename: '' })).toBe('ocr');
  });
});

describe('isImageFile', () => {
  it('returns true for common image extensions', () => {
    expect(helpers.isImageFile('photo.jpg')).toBe(true);
    expect(helpers.isImageFile('photo.jpeg')).toBe(true);
    expect(helpers.isImageFile('image.png')).toBe(true);
    expect(helpers.isImageFile('anim.gif')).toBe(true);
    expect(helpers.isImageFile('photo.webp')).toBe(true);
    expect(helpers.isImageFile('image.bmp')).toBe(true);
  });

  it('is case insensitive', () => {
    expect(helpers.isImageFile('PHOTO.JPG')).toBe(true);
    expect(helpers.isImageFile('Image.PNG')).toBe(true);
    expect(helpers.isImageFile('test.Jpeg')).toBe(true);
  });

  it('returns false for non-image files', () => {
    expect(helpers.isImageFile('document.pdf')).toBe(false);
    expect(helpers.isImageFile('data.json')).toBe(false);
    expect(helpers.isImageFile('script.ts')).toBe(false);
    expect(helpers.isImageFile('readme.md')).toBe(false);
    expect(helpers.isImageFile('')).toBe(false);
  });

  it('returns false when extension appears in middle of filename', () => {
    expect(helpers.isImageFile('png-file.txt')).toBe(false);
    expect(helpers.isImageFile('my.jpg.backup')).toBe(false);
  });
});

describe('isPdfFile', () => {
  it('returns true for PDF files', () => {
    expect(helpers.isPdfFile('document.pdf')).toBe(true);
  });

  it('is case insensitive', () => {
    expect(helpers.isPdfFile('DOC.PDF')).toBe(true);
    expect(helpers.isPdfFile('file.Pdf')).toBe(true);
  });

  it('returns false for non-PDF files', () => {
    expect(helpers.isPdfFile('image.png')).toBe(false);
    expect(helpers.isPdfFile('data.json')).toBe(false);
    expect(helpers.isPdfFile('')).toBe(false);
    expect(helpers.isPdfFile('pdf')).toBe(false);
  });

  it('returns false when pdf appears in middle of filename', () => {
    expect(helpers.isPdfFile('my.pdf.backup')).toBe(false);
  });
});

describe('avatarStyle', () => {
  it('returns correct style for legacy key "rocket" (index 0)', () => {
    const style = helpers.avatarStyle('rocket');
    expect(style).toContain("background-image:url('/avatars.webp')");
    expect(style).toContain('background-size:500% 400%');
    expect(style).toContain('background-position:0% 0%');
  });

  it('returns correct position for legacy key "star" (index 1)', () => {
    const style = helpers.avatarStyle('star');
    // col=1, row=0 -> x = (1/4)*100 = 25%, y = 0%
    expect(style).toContain('background-position:25% 0%');
  });

  it('returns correct position for legacy key "heart" (index 4)', () => {
    const style = helpers.avatarStyle('heart');
    // col=4, row=0 -> x = (4/4)*100 = 100%, y = 0%
    expect(style).toContain('background-position:100% 0%');
  });

  it('returns correct position for legacy key "sun" (index 5)', () => {
    const style = helpers.avatarStyle('sun');
    // col=0, row=1 -> x = 0%, y = (1/3)*100 = 33.33%
    expect(style).toContain('background-position:0% 33.33');
  });

  it('returns correct position for legacy key "music" (index 11)', () => {
    const style = helpers.avatarStyle('music');
    // col=1, row=2 -> x = (1/4)*100 = 25%, y = (2/3)*100 = 66.66%
    expect(style).toContain('background-position:25% 66.66');
  });

  it('parses numeric string keys', () => {
    const style = helpers.avatarStyle('0');
    expect(style).toContain('background-position:0% 0%');
  });

  it('handles numeric key in second row', () => {
    const style = helpers.avatarStyle('7');
    // col=2, row=1 -> x = (2/4)*100 = 50%, y = (1/3)*100 = 33.33%
    expect(style).toContain('background-position:50% 33.33');
  });

  it('defaults to index 0 for unknown non-numeric key', () => {
    const style = helpers.avatarStyle('unknown');
    expect(style).toContain('background-position:0% 0%');
  });

  it('always includes no-repeat', () => {
    expect(helpers.avatarStyle('rocket')).toContain('background-repeat:no-repeat');
  });
});

describe('formatDuration', () => {
  it('formats zero seconds', () => {
    expect(helpers.formatDuration(0)).toBe('0:00');
  });

  it('formats seconds under a minute with leading zero', () => {
    expect(helpers.formatDuration(5)).toBe('0:05');
    expect(helpers.formatDuration(9)).toBe('0:09');
  });

  it('formats seconds >= 10 without extra leading zero', () => {
    expect(helpers.formatDuration(10)).toBe('0:10');
    expect(helpers.formatDuration(59)).toBe('0:59');
  });

  it('formats exact minutes', () => {
    expect(helpers.formatDuration(60)).toBe('1:00');
    expect(helpers.formatDuration(120)).toBe('2:00');
  });

  it('formats minutes and seconds', () => {
    expect(helpers.formatDuration(65)).toBe('1:05');
    expect(helpers.formatDuration(125)).toBe('2:05');
    expect(helpers.formatDuration(754)).toBe('12:34');
  });

  it('handles large values', () => {
    expect(helpers.formatDuration(3600)).toBe('60:00');
    expect(helpers.formatDuration(3661)).toBe('61:01');
  });
});

describe('projectColor', () => {
  it('returns first color for index 0', () => {
    expect(helpers.projectColor(0)).toBe('var(--color-primary)');
  });

  it('returns different colors for sequential indices', () => {
    const color0 = helpers.projectColor(0);
    const color1 = helpers.projectColor(1);
    const color2 = helpers.projectColor(2);
    expect(color0).not.toBe(color1);
    expect(color1).not.toBe(color2);
  });

  it('cycles through 8 colors', () => {
    expect(helpers.projectColor(8)).toBe(helpers.projectColor(0));
    expect(helpers.projectColor(9)).toBe(helpers.projectColor(1));
    expect(helpers.projectColor(16)).toBe(helpers.projectColor(0));
  });

  it('returns all 8 unique colors', () => {
    const colors = Array.from({ length: 8 }, (_, i) => helpers.projectColor(i));
    const unique = new Set(colors);
    expect(unique.size).toBe(8);
  });
});

describe('initGenProps', () => {
  it('initializes _generatingVoice_all on empty gen', () => {
    const gen: any = { type: 'quiz' };
    helpers.initGenProps(gen);
    expect(gen._generatingVoice_all).toBe(false);
  });

  it('does not overwrite existing _generatingVoice_all', () => {
    const gen: any = { type: 'quiz', _generatingVoice_all: true };
    helpers.initGenProps(gen);
    expect(gen._generatingVoice_all).toBe(true);
  });

  it('adds _scriptOpen=false for podcast type', () => {
    const gen: any = { type: 'podcast' };
    helpers.initGenProps(gen);
    expect(gen._scriptOpen).toBe(false);
  });

  it('does not add _scriptOpen for non-podcast type', () => {
    const gen: any = { type: 'quiz' };
    helpers.initGenProps(gen);
    expect(gen._scriptOpen).toBeUndefined();
  });
});

describe('resolveSourceRef', () => {
  const sources = [
    { id: 's1', filename: 'Photo volcans.jpg' },
    { id: 's2', filename: 'Texte libre' },
    { id: 's3', filename: 'Recherche web : dinosaures' },
  ];

  it('resolves "Source 1" to first source (1-indexed)', () => {
    expect(helpers.resolveSourceRef('Source 1', sources)).toBe(sources[0]);
  });

  it('resolves "source 2" case-insensitively', () => {
    expect(helpers.resolveSourceRef('source 2', sources)).toBe(sources[1]);
  });

  it('resolves "Source 3" to third source', () => {
    expect(helpers.resolveSourceRef('Source 3', sources)).toBe(sources[2]);
  });

  it('returns undefined for out-of-range source number', () => {
    expect(helpers.resolveSourceRef('Source 99', sources)).toBeUndefined();
  });

  it('resolves by exact filename match (case-insensitive)', () => {
    expect(helpers.resolveSourceRef('texte libre', sources)).toBe(sources[1]);
  });

  it('resolves by partial match (ref includes filename)', () => {
    expect(helpers.resolveSourceRef('see Photo volcans.jpg for details', sources)).toBe(sources[0]);
  });

  it('resolves by partial match (filename includes ref)', () => {
    expect(helpers.resolveSourceRef('dinosaures', sources)).toBe(sources[2]);
  });

  it('returns undefined when nothing matches', () => {
    expect(helpers.resolveSourceRef('nonexistent', sources)).toBeUndefined();
  });

  it('handles empty sources array', () => {
    expect(helpers.resolveSourceRef('Source 1', [])).toBeUndefined();
  });

  it('prefers numeric match over text match', () => {
    // "Source 1" should resolve via numeric pattern to first source
    const result = helpers.resolveSourceRef('Source 1', sources);
    expect(result).toBe(sources[0]);
  });
});

describe('referencedSourceNums', () => {
  it('extracts source nums from flashcards sourceRefs', () => {
    const gen = {
      type: 'flashcards',
      data: {
        flashcards: [{ sourceRefs: ['Source 1', 'Source 3'] }, { sourceRefs: ['Source 2'] }],
      },
    };
    const nums = helpers.referencedSourceNums(gen);
    expect(nums).toEqual(new Set([1, 2, 3]));
  });

  it('extracts source nums from flashcards legacy source field', () => {
    const gen = {
      type: 'flashcards',
      data: [{ source: 'Source 1' }, { source: 'Source 2' }],
    };
    const nums = helpers.referencedSourceNums(gen);
    expect(nums).toEqual(new Set([1, 2]));
  });

  it('extracts source nums from quiz sourceRefs', () => {
    const gen = {
      type: 'quiz',
      data: { quiz: [{ sourceRefs: ['Source 1'] }, { sourceRefs: ['Source 2', 'Source 3'] }] },
    };
    const nums = helpers.referencedSourceNums(gen);
    expect(nums).toEqual(new Set([1, 2, 3]));
  });

  it('extracts source nums from quiz legacy sourceRef field', () => {
    const gen = {
      type: 'quiz',
      data: [{ sourceRef: 'Source 1' }, { sourceRef: 'Source 2' }],
    };
    const nums = helpers.referencedSourceNums(gen);
    expect(nums).toEqual(new Set([1, 2]));
  });

  it('extracts source nums from quiz-vocal', () => {
    const gen = {
      type: 'quiz-vocal',
      data: { quiz: [{ sourceRefs: ['Source 1'] }] },
    };
    const nums = helpers.referencedSourceNums(gen);
    expect(nums).toEqual(new Set([1]));
  });

  it('extracts source nums from podcast sourceRefs', () => {
    const gen = {
      type: 'podcast',
      data: { sourceRefs: ['Source 1', 'Source 4'] },
    };
    const nums = helpers.referencedSourceNums(gen);
    expect(nums).toEqual(new Set([1, 4]));
  });

  it('extracts source nums from fill-blank items', () => {
    const gen = {
      type: 'fill-blank',
      data: [{ sourceRefs: ['Source 2'] }, { sourceRefs: ['Source 3'] }],
    };
    const nums = helpers.referencedSourceNums(gen);
    expect(nums).toEqual(new Set([2, 3]));
  });

  it('extracts source nums from summary citations', () => {
    const gen = {
      type: 'summary',
      data: { summary: 'text', citations: [{ sourceRef: 'Source 1' }] },
    };
    const nums = helpers.referencedSourceNums(gen);
    expect(nums).toEqual(new Set([1]));
  });

  it('extracts source nums from summary inline [Source N] references', () => {
    const gen = {
      type: 'summary',
      data: { summary: 'As seen in [Source 2] and [Source 5]', key_points: ['Point [Source 1]'] },
    };
    const nums = helpers.referencedSourceNums(gen);
    expect(nums).toEqual(new Set([1, 2, 5]));
  });

  it('extracts source nums from summary degraded multi-ref [Source N, M]', () => {
    const gen = {
      type: 'summary',
      data: {
        summary: 'Les centrales [Source 13, 20] produisent.',
        key_points: ['Point avec [Source 5, Source 7].'],
      },
    };
    const nums = helpers.referencedSourceNums(gen);
    expect(nums).toEqual(new Set([13, 20, 5, 7]));
  });

  it('returns empty set for unknown generation type', () => {
    const gen = { type: 'image', data: {} };
    const nums = helpers.referencedSourceNums(gen);
    expect(nums.size).toBe(0);
  });

  it('returns empty set when no refs present', () => {
    const gen = { type: 'quiz', data: { quiz: [{ question: 'test' }] } };
    const nums = helpers.referencedSourceNums(gen);
    expect(nums.size).toBe(0);
  });
});

// --- Functions needing mock `this` context ---

describe('apiBase', () => {
  it('returns the API base URL with project ID', () => {
    const ctx = { currentProjectId: 'proj-123' };
    const result = callWith<string>(helpers.apiBase, ctx);
    expect(result).toBe('/api/projects/proj-123');
  });

  it('handles different project IDs', () => {
    const ctx = { currentProjectId: 'abc' };
    expect(callWith<string>(helpers.apiBase, ctx)).toBe('/api/projects/abc');
  });
});

describe('getOriginalFileUrl', () => {
  it('returns /output/ prefixed path when filePath exists', () => {
    const src = { filePath: 'projects/p1/photo.jpg' };
    expect(helpers.getOriginalFileUrl(src)).toBe('/output/projects/p1/photo.jpg');
  });

  it('encode chaque segment : # ? % dans un nom de fichier ne coupent pas l’adresse', () => {
    const src = { filePath: 'projects/p1/uploads/id-Leçon #3 à 100 % ?.jpg' };
    const url = helpers.getOriginalFileUrl(src);
    expect(url).toBe(
      '/output/projects/p1/uploads/id-Le%C3%A7on%20%233%20%C3%A0%20100%20%25%20%3F.jpg',
    );
    expect(decodeURIComponent(new URL(url!, 'http://localhost').pathname)).toBe(
      `/output/${src.filePath}`,
    );
  });

  it('returns null when filePath is absent', () => {
    expect(helpers.getOriginalFileUrl({})).toBeNull();
    expect(helpers.getOriginalFileUrl({ filePath: '' })).toBeNull();
  });
});

describe('isGenerating', () => {
  it('returns true when any loading value is true', () => {
    const ctx = { loading: { summary: false, quiz: true, flashcards: false } };
    expect(callWith<boolean>(helpers.isGenerating, ctx)).toBe(true);
  });

  it('returns false when all loading values are false', () => {
    const ctx = { loading: { summary: false, quiz: false, flashcards: false } };
    expect(callWith<boolean>(helpers.isGenerating, ctx)).toBe(false);
  });

  it('returns false for empty loading object', () => {
    const ctx = { loading: {} };
    expect(callWith<boolean>(helpers.isGenerating, ctx)).toBe(false);
  });
});

describe('recentGenerations', () => {
  it('returns up to 8 most recent generations sorted by date', () => {
    const generations = Array.from({ length: 12 }, (_, i) => ({
      id: `g${i}`,
      type: 'quiz',
      createdAt: new Date(2024, 0, i + 1).toISOString(),
    }));
    const ctx = { generations };
    const result = callWith<any[]>(helpers.recentGenerations, ctx);
    expect(result).toHaveLength(8);
    // Most recent first
    expect(result[0].id).toBe('g11');
    expect(result[7].id).toBe('g4');
  });

  it('returns all generations when fewer than 8', () => {
    const ctx = {
      generations: [
        { id: 'g1', createdAt: '2024-01-01T00:00:00Z' },
        { id: 'g2', createdAt: '2024-01-02T00:00:00Z' },
      ],
    };
    const result = callWith<any[]>(helpers.recentGenerations, ctx);
    expect(result).toHaveLength(2);
    expect(result[0].id).toBe('g2');
  });

  it('returns empty array when no generations', () => {
    const ctx = { generations: [] };
    expect(callWith<any[]>(helpers.recentGenerations, ctx)).toEqual([]);
  });

  it('does not mutate the original array', () => {
    const generations = [
      { id: 'g1', createdAt: '2024-01-02T00:00:00Z' },
      { id: 'g2', createdAt: '2024-01-01T00:00:00Z' },
    ];
    const ctx = { generations };
    callWith<any[]>(helpers.recentGenerations, ctx);
    expect(ctx.generations[0].id).toBe('g1');
  });
});

describe('dashboardStats', () => {
  const categories = [
    { key: 'dashboard' },
    { key: 'sources' },
    { key: 'summary' },
    { key: 'quiz' },
    { key: 'flashcards' },
  ];

  it('counts generations per category, excluding dashboard and sources', () => {
    const ctx = {
      categories,
      generations: [
        { type: 'summary' },
        { type: 'summary' },
        { type: 'quiz' },
        { type: 'flashcards' },
        { type: 'flashcards' },
        { type: 'flashcards' },
      ],
    };
    const stats = callWith<Record<string, number>>(helpers.dashboardStats, ctx);
    expect(stats).toEqual({ summary: 2, quiz: 1, flashcards: 3 });
    expect(stats['dashboard']).toBeUndefined();
    expect(stats['sources']).toBeUndefined();
  });

  it('returns zero counts when no generations exist', () => {
    const ctx = { categories, generations: [] };
    const stats = callWith<Record<string, number>>(helpers.dashboardStats, ctx);
    expect(stats).toEqual({ summary: 0, quiz: 0, flashcards: 0 });
  });

  it('handles categories with no matching generations', () => {
    const ctx = {
      categories: [{ key: 'podcast' }],
      generations: [{ type: 'quiz' }],
    };
    const stats = callWith<Record<string, number>>(helpers.dashboardStats, ctx);
    expect(stats).toEqual({ podcast: 0 });
  });
});

describe('generationsByType', () => {
  it('filters and sorts generations by type', () => {
    const ctx = {
      generations: [
        { type: 'quiz', createdAt: '2024-01-01T00:00:00Z', id: 'older' },
        { type: 'summary', createdAt: '2024-01-02T00:00:00Z', id: 'sum' },
        { type: 'quiz', createdAt: '2024-01-03T00:00:00Z', id: 'newer' },
      ],
    };
    const result = callWith<any[]>(helpers.generationsByType, ctx, 'quiz');
    expect(result).toHaveLength(2);
    expect(result[0].id).toBe('newer');
    expect(result[1].id).toBe('older');
  });

  it('returns empty array when no generations match', () => {
    const ctx = { generations: [{ type: 'quiz', createdAt: '2024-01-01T00:00:00Z' }] };
    expect(callWith<any[]>(helpers.generationsByType, ctx, 'podcast')).toEqual([]);
  });
});

describe('genSources', () => {
  const sources = [
    { id: 's1', filename: 'a.jpg' },
    { id: 's2', filename: 'b.pdf' },
    { id: 's3', filename: 'c.txt' },
  ];

  it('returns all sources when gen has no sourceIds', () => {
    const ctx = { sources };
    const result = callWith<any[]>(helpers.genSources, ctx, { sourceIds: [] });
    expect(result).toEqual(sources);
  });

  it('returns all sources when gen has undefined sourceIds', () => {
    const ctx = { sources };
    const result = callWith<any[]>(helpers.genSources, ctx, {});
    expect(result).toEqual(sources);
  });

  it('filters sources by sourceIds', () => {
    const ctx = { sources };
    const result = callWith<any[]>(helpers.genSources, ctx, { sourceIds: ['s1', 's3'] });
    expect(result).toHaveLength(2);
    expect(result[0].id).toBe('s1');
    expect(result[1].id).toBe('s3');
  });
});

describe('isOcrSource', () => {
  it('returns true when inferSourceType returns ocr', () => {
    const ctx = { inferSourceType: helpers.inferSourceType };
    expect(callWith<boolean>(helpers.isOcrSource, ctx, { filename: 'photo.jpg' })).toBe(true);
  });

  it('returns false for text sources', () => {
    const ctx = { inferSourceType: helpers.inferSourceType };
    expect(callWith<boolean>(helpers.isOcrSource, ctx, { filename: 'Texte libre' })).toBe(false);
  });
});

describe('sourceTypeIcon', () => {
  it('returns correct icons for each source type', () => {
    const ctx = { inferSourceType: helpers.inferSourceType };
    expect(callWith<string>(helpers.sourceTypeIcon, ctx, { filename: 'photo.jpg' })).toBe('scan');
    expect(callWith<string>(helpers.sourceTypeIcon, ctx, { filename: 'Texte libre' })).toBe(
      'pencil',
    );
    expect(
      callWith<string>(helpers.sourceTypeIcon, ctx, { filename: 'Enregistrement vocal' }),
    ).toBe('mic');
    expect(
      callWith<string>(helpers.sourceTypeIcon, ctx, { filename: 'Recherche web : test' }),
    ).toBe('globe');
  });
});

describe('sourceTypeBadge', () => {
  it('returns correct i18n keys', () => {
    const ctx = { inferSourceType: helpers.inferSourceType, t: (k: string) => k };
    expect(callWith<string>(helpers.sourceTypeBadge, ctx, { filename: 'photo.jpg' })).toBe(
      'sourceBadge.ocr',
    );
    expect(callWith<string>(helpers.sourceTypeBadge, ctx, { filename: 'Texte libre' })).toBe(
      'sourceBadge.text',
    );
    expect(
      callWith<string>(helpers.sourceTypeBadge, ctx, { filename: 'Enregistrement vocal' }),
    ).toBe('sourceBadge.voice');
    expect(
      callWith<string>(helpers.sourceTypeBadge, ctx, { filename: 'Recherche web : test' }),
    ).toBe('sourceBadge.web');
  });
});

describe('sourceTypeBadgeColor', () => {
  it('returns correct CSS classes for each source type', () => {
    const ctx = { inferSourceType: helpers.inferSourceType };
    expect(callWith<string>(helpers.sourceTypeBadgeColor, ctx, { filename: 'photo.jpg' })).toBe(
      'bg-blue-100 text-blue-700',
    );
    expect(callWith<string>(helpers.sourceTypeBadgeColor, ctx, { filename: 'Texte libre' })).toBe(
      'bg-green-100 text-green-700',
    );
    expect(
      callWith<string>(helpers.sourceTypeBadgeColor, ctx, { filename: 'Enregistrement vocal' }),
    ).toBe('bg-orange-100 text-orange-700');
    expect(
      callWith<string>(helpers.sourceTypeBadgeColor, ctx, { filename: 'Recherche web : x' }),
    ).toBe('bg-teal-100 text-teal-700');
  });

  it('returns gray fallback for unknown source type', () => {
    const ctx = { inferSourceType: () => 'alien' };
    expect(callWith<string>(helpers.sourceTypeBadgeColor, ctx, {})).toBe(
      'bg-gray-100 text-gray-700',
    );
  });
});

describe('isSourceReferenced', () => {
  it('returns true when source index is in referenced nums', () => {
    const ctx = {
      referencedSourceNums: () => new Set([1, 3]),
    };
    // srcIdx is 0-based, referencedSourceNums stores 1-based
    expect(callWith<boolean>(helpers.isSourceReferenced, ctx, {}, 0)).toBe(true);
    expect(callWith<boolean>(helpers.isSourceReferenced, ctx, {}, 2)).toBe(true);
  });

  it('returns false when source index is not in referenced nums', () => {
    const ctx = {
      referencedSourceNums: () => new Set([1, 3]),
    };
    expect(callWith<boolean>(helpers.isSourceReferenced, ctx, {}, 1)).toBe(false);
  });

  it('returns true for all sources when no refs found (empty set)', () => {
    const ctx = {
      referencedSourceNums: () => new Set(),
    };
    expect(callWith<boolean>(helpers.isSourceReferenced, ctx, {}, 0)).toBe(true);
    expect(callWith<boolean>(helpers.isSourceReferenced, ctx, {}, 5)).toBe(true);
  });
});

describe('questionSources', () => {
  const sources = [
    { id: 's1', filename: 'file1.jpg' },
    { id: 's2', filename: 'file2.jpg' },
  ];

  it('returns empty array when no refs', () => {
    const ctx = {
      genSources: () => sources,
      resolveSourceRef: helpers.resolveSourceRef,
    };
    expect(callWith<any[]>(helpers.questionSources, ctx, {}, {})).toEqual([]);
  });

  it('resolves sourceRefs array', () => {
    const ctx = {
      genSources: () => sources,
      resolveSourceRef: helpers.resolveSourceRef,
    };
    const q = { sourceRefs: ['Source 1', 'Source 2'] };
    const result = callWith<any[]>(helpers.questionSources, ctx, {}, q);
    expect(result).toHaveLength(2);
    expect(result[0]).toBe(sources[0]);
  });

  it('falls back to legacy sourceRef field', () => {
    const ctx = {
      genSources: () => sources,
      resolveSourceRef: helpers.resolveSourceRef,
    };
    const q = { sourceRef: 'Source 1' };
    const result = callWith<any[]>(helpers.questionSources, ctx, {}, q);
    expect(result).toHaveLength(1);
    expect(result[0]).toBe(sources[0]);
  });

  it('filters out unresolved refs', () => {
    const ctx = {
      genSources: () => sources,
      resolveSourceRef: helpers.resolveSourceRef,
    };
    const q = { sourceRefs: ['Source 1', 'Source 99'] };
    const result = callWith<any[]>(helpers.questionSources, ctx, {}, q);
    expect(result).toHaveLength(1);
  });

  it('returns [] without throwing when item is undefined (Alpine transient state)', () => {
    const ctx = {
      genSources: () => sources,
      resolveSourceRef: helpers.resolveSourceRef,
    };
    expect(() => callWith<any[]>(helpers.questionSources, ctx, {}, undefined)).not.toThrow();
    expect(callWith<any[]>(helpers.questionSources, ctx, {}, undefined)).toEqual([]);
  });
});

describe('flashcardSource', () => {
  const sources = [
    { id: 's1', filename: 'file1.jpg' },
    { id: 's2', filename: 'file2.jpg' },
  ];

  it('resolves sourceRefs array', () => {
    const ctx = {
      genSources: () => sources,
      resolveSourceRef: helpers.resolveSourceRef,
    };
    const fc = { sourceRefs: ['Source 1', 'Source 2'] };
    const result = callWith<any[]>(helpers.flashcardSource, ctx, {}, fc);
    expect(result).toHaveLength(2);
    expect(result[0]).toBe(sources[0]);
    expect(result[1]).toBe(sources[1]);
  });

  it('falls back to legacy source field', () => {
    const ctx = {
      genSources: () => sources,
      resolveSourceRef: helpers.resolveSourceRef,
    };
    const fc = { source: 'Source 1' };
    const result = callWith<any[]>(helpers.flashcardSource, ctx, {}, fc);
    expect(result).toHaveLength(1);
    expect(result[0]).toBe(sources[0]);
  });

  it('returns empty array when no refs', () => {
    const ctx = {
      genSources: () => sources,
      resolveSourceRef: helpers.resolveSourceRef,
    };
    const result = callWith<any[]>(helpers.flashcardSource, ctx, {}, {});
    expect(result).toEqual([]);
  });

  it('filters out unresolved refs', () => {
    const ctx = {
      genSources: () => sources,
      resolveSourceRef: helpers.resolveSourceRef,
    };
    const fc = { sourceRefs: ['Source 1', 'Source 99'] };
    const result = callWith<any[]>(helpers.flashcardSource, ctx, {}, fc);
    expect(result).toHaveLength(1);
    expect(result[0]).toBe(sources[0]);
  });
});

describe('currentFlag', () => {
  const uiLanguages = [
    { code: 'fr', flag: '\u{1F1EB}\u{1F1F7}', label: 'Français' },
    { code: 'en', flag: '\u{1F1EC}\u{1F1E7}', label: 'English' },
    { code: 'ar', flag: '\u{1F1F8}\u{1F1E6}', label: 'العربية' },
  ];

  it('returns flag for current locale', () => {
    const ctx = { uiLanguages, locale: 'fr' };
    expect(callWith<string>(helpers.currentFlag, ctx)).toBe('\u{1F1EB}\u{1F1F7}');
  });

  it('returns globe emoji for unknown locale', () => {
    const ctx = { uiLanguages, locale: 'xx' };
    expect(callWith<string>(helpers.currentFlag, ctx)).toBe('\u{1F310}');
  });
});

describe('langLabel', () => {
  const uiLanguages = [
    { code: 'fr', flag: '\u{1F1EB}\u{1F1F7}', label: 'Français' },
    { code: 'en', flag: '\u{1F1EC}\u{1F1E7}', label: 'English' },
  ];

  it('returns label for known code', () => {
    const ctx = { uiLanguages };
    expect(callWith<string>(helpers.langLabel, ctx, 'fr')).toBe('Français');
    expect(callWith<string>(helpers.langLabel, ctx, 'en')).toBe('English');
  });

  it('returns code as fallback for unknown language', () => {
    const ctx = { uiLanguages };
    expect(callWith<string>(helpers.langLabel, ctx, 'xx')).toBe('xx');
  });
});

describe('langFlag', () => {
  const uiLanguages = [
    { code: 'fr', flag: '\u{1F1EB}\u{1F1F7}', label: 'Français' },
    { code: 'en', flag: '\u{1F1EC}\u{1F1E7}', label: 'English' },
  ];

  it('returns flag for known code', () => {
    const ctx = { uiLanguages };
    expect(callWith<string>(helpers.langFlag, ctx, 'fr')).toBe('\u{1F1EB}\u{1F1F7}');
  });

  it('returns globe emoji for unknown code', () => {
    const ctx = { uiLanguages };
    expect(callWith<string>(helpers.langFlag, ctx, 'xx')).toBe('\u{1F310}');
  });
});

describe('refreshIcons', () => {
  it('does not propagate error when createIcons throws', () => {
    // In the test environment, createIcons may throw because there is no DOM.
    // refreshIcons wraps the call in try/catch and swallows the error.
    // This test verifies the catch block prevents any error from propagating.
    expect(() => helpers.refreshIcons()).not.toThrow();
  });
});

describe('getActivityScores', () => {
  it('agrège toutes les activités scorées, pas seulement le quiz', () => {
    const ctx = {
      generations: [
        {
          type: 'quiz',
          stats: {
            attempts: [
              { score: 3, total: 5 },
              { score: 4, total: 5 },
            ],
          },
        },
        {
          type: 'quiz',
          stats: { attempts: [] },
        },
        {
          type: 'dictation',
          stats: { attempts: [{ score: 6, total: 9 }] },
        },
      ],
    };
    const result = callWith<any[]>(helpers.getActivityScores, ctx);
    expect(result).toHaveLength(2);
    expect(result[0].lastScore).toBe(4);
    expect(result[0].total).toBe(5);
    expect(result[0].attempts).toBe(2);
    expect(result[1].gen.type).toBe('dictation');
    expect(result[1].lastScore).toBe(6);
  });

  it('returns empty array when no scored generations', () => {
    const ctx = { generations: [] };
    expect(callWith<any[]>(helpers.getActivityScores, ctx)).toEqual([]);
  });
});

describe('resolveError', () => {
  it('returns translated string when translation differs from key', () => {
    const ctx = { t: (k: string) => (k === 'error.network' ? 'Erreur reseau' : k) };
    expect(callWith<string>(helpers.resolveError, ctx, 'error.network')).toBe('Erreur reseau');
  });

  it('returns original error when no translation found', () => {
    const ctx = { t: (k: string) => k };
    expect(callWith<string>(helpers.resolveError, ctx, 'Something went wrong')).toBe(
      'Something went wrong',
    );
  });

  it('handles context_too_large with percentage', () => {
    const ctx = {
      t: (k: string, params?: any) =>
        k === 'gen.contextTooLarge' ? `Trop gros ${params?.pct}%` : k,
    };
    expect(callWith<string>(helpers.resolveError, ctx, 'context_too_large:95')).toBe(
      'Trop gros 95%',
    );
  });

  it('handles context_too_large at exactly 100%', () => {
    const ctx = {
      t: (k: string, params?: any) => (k === 'gen.contextTooLarge' ? `${params?.pct}%` : k),
    };
    expect(callWith<string>(helpers.resolveError, ctx, 'context_too_large:100')).toBe('100%');
  });

  it('translates stable API codes via errorCode.* prefix', () => {
    const ctx = {
      t: (k: string) => (k === 'errorCode.internal_error' ? 'Erreur interne du serveur' : k),
    };
    expect(callWith<string>(helpers.resolveError, ctx, 'internal_error')).toBe(
      'Erreur interne du serveur',
    );
  });

  // Codes de resolveClient / requireKeyMiddleware (400) : sans clé errorCode.*, le toast affichait
  // le code brut. Dictionnaire fr réel ; i18n-sync impose la même clé aux 8 autres langues.
  it.each(['invalid_api_key', 'unsupported_provider'])('traduit le code serveur %s', (code) => {
    const ctx = { t: (k: string) => fr[k] ?? k };
    const text = callWith<string>(helpers.resolveError, ctx, code);
    expect(text).not.toBe(code);
    expect(text).toBe(fr[`errorCode.${code}`]);
  });

  it('falls back to pass-through when stable code has no errorCode.* key', () => {
    const ctx = { t: (k: string) => k };
    expect(callWith<string>(helpers.resolveError, ctx, 'unknown_code')).toBe('unknown_code');
  });

  it('skips errorCode.* branch for mixed-case inputs (only snake_case codes qualify)', () => {
    // MixedCase fails /^[a-z_]+$/ predicate → goes directly to this.t fallback
    const ctx = {
      t: (k: string) => (k === 'errorCode.MixedCase' ? 'SHOULD NOT MATCH' : k),
    };
    expect(callWith<string>(helpers.resolveError, ctx, 'MixedCase_CODE')).toBe('MixedCase_CODE');
  });

  it('prioritizes context_too_large regex over errorCode.* lookup', () => {
    const ctx = {
      t: (k: string, params?: any) =>
        k === 'gen.contextTooLarge' ? `Trop gros ${params?.pct}%` : k,
    };
    // context_too_large:50 matches the regex branch first → errorCode.* is never consulted
    expect(callWith<string>(helpers.resolveError, ctx, 'context_too_large:50')).toBe(
      'Trop gros 50%',
    );
  });
});

describe('activeGenerations', () => {
  const categories = [
    {
      key: 'summary',
      labelKey: 'nav.summary',
      icon: 'file-text',
      color: 'var(--color-gen-summary)',
    },
    { key: 'quiz', labelKey: 'nav.quiz', icon: 'brain', color: 'var(--color-gen-quiz)' },
    {
      key: 'flashcards',
      labelKey: 'nav.flashcards',
      icon: 'layers',
      color: 'var(--color-gen-flashcards)',
    },
  ];

  it('returns empty array when nothing is loading', () => {
    const ctx = { categories, loading: { summary: false, quiz: false }, t: (k: string) => k };
    const result = callWith<any[]>(helpers.activeGenerations, ctx);
    expect(result).toEqual([]);
  });

  it('returns active generation chips for loading types', () => {
    const ctx = {
      categories,
      loading: { summary: true, quiz: false, flashcards: true },
      t: (k: string) => k,
    };
    const result = callWith<any[]>(helpers.activeGenerations, ctx);
    expect(result).toHaveLength(2);
    expect(result[0].key).toBe('summary');
    expect(result[0].color).toBe('var(--color-gen-summary)');
    expect(result[1].key).toBe('flashcards');
  });

  it('includes extra keys like auto and all', () => {
    const ctx = { categories, loading: { auto: true, summary: false }, t: (k: string) => k };
    const result = callWith<any[]>(helpers.activeGenerations, ctx);
    expect(result).toHaveLength(1);
    expect(result[0].key).toBe('auto');
    expect(result[0].icon).toBe('sparkles');
  });

  it('includes voice and websearch', () => {
    const ctx = { categories, loading: { voice: true, websearch: true }, t: (k: string) => k };
    const result = callWith<any[]>(helpers.activeGenerations, ctx);
    expect(result).toHaveLength(2);
    expect(result.map((r: any) => r.key)).toEqual(['voice', 'websearch']);
  });

  it('returns one chip per gid for tracked pendings', () => {
    const ctx = {
      categories,
      loading: {},
      pendingById: {
        'gid-1': { id: 'gid-1', type: 'summary', status: 'pending' },
        'gid-2': { id: 'gid-2', type: 'summary', status: 'pending' },
      },
      t: (k: string) => k,
    };
    const result = callWith<any[]>(helpers.activeGenerations, ctx);
    expect(result).toHaveLength(2);
    expect(
      result.map((r: any) => r.key).sort((a: string, b: string) => a.localeCompare(b)),
    ).toEqual(['gid-1', 'gid-2']);
    expect(result.every((r: any) => r.label === 'gen.summary')).toBe(true);
  });

  it('prefers gid over type when both loading and pending exist', () => {
    const ctx = {
      categories,
      loading: { summary: true },
      pendingById: { 'gid-X': { id: 'gid-X', type: 'summary', status: 'pending' } },
      t: (k: string) => k,
    };
    const result = callWith<any[]>(helpers.activeGenerations, ctx);
    expect(result).toHaveLength(1);
    expect(result[0].key).toBe('gid-X');
  });

  it('falls back to type when loading without pending tracker', () => {
    const ctx = {
      categories,
      loading: { summary: true },
      pendingById: {},
      t: (k: string) => k,
    };
    const result = callWith<any[]>(helpers.activeGenerations, ctx);
    expect(result).toHaveLength(1);
    expect(result[0].key).toBe('summary');
  });

  it('ignores cancelled or completed pendings', () => {
    const ctx = {
      categories,
      loading: {},
      pendingById: {
        'gid-1': { id: 'gid-1', type: 'summary', status: 'cancelled' },
        'gid-2': { id: 'gid-2', type: 'quiz', status: 'completed' },
      },
      t: (k: string) => k,
    };
    const result = callWith<any[]>(helpers.activeGenerations, ctx);
    expect(result).toEqual([]);
  });
});

// --- Moderation helpers ---

describe('flaggedCategories', () => {
  it('returns empty array when no moderation', () => {
    expect(helpers.flaggedCategories({})).toEqual([]);
    expect(helpers.flaggedCategories(null)).toEqual([]);
    expect(helpers.flaggedCategories({ moderation: {} })).toEqual([]);
  });

  it('returns flagged category keys', () => {
    const src = {
      moderation: {
        status: 'unsafe',
        categories: { sexual: true, violence_and_threats: false, selfharm: true },
      },
    };
    expect(helpers.flaggedCategories(src)).toEqual(['sexual', 'selfharm']);
  });

  it('returns empty array when all categories are false', () => {
    const src = { moderation: { categories: { sexual: false, pii: false } } };
    expect(helpers.flaggedCategories(src)).toEqual([]);
  });
});

describe('flaggedCategoryLabels', () => {
  it('translates and joins flagged categories', () => {
    const ctx = { t: (key: string) => key, ...helpers };
    const src = {
      moderation: { categories: { sexual: true, selfharm: true } },
    };
    const result = callWith<string>(helpers.flaggedCategoryLabels, ctx, src);
    expect(result).toBe('moderation.cat.sexual, moderation.cat.selfharm');
  });

  it('returns empty string when no flagged categories', () => {
    const ctx = { t: (key: string) => key, ...helpers };
    const result = callWith<string>(helpers.flaggedCategoryLabels, ctx, {});
    expect(result).toBe('');
  });
});

describe('defaultModerationCategories', () => {
  it('returns copy of defaults for known age group', () => {
    const ctx = { moderationDefaults: { enfant: ['sexual', 'selfharm'] }, ...helpers };
    const result = callWith<string[]>(helpers.defaultModerationCategories, ctx, 'enfant');
    expect(result).toEqual(['sexual', 'selfharm']);
    // Verify it's a copy
    result.push('test');
    expect(ctx.moderationDefaults.enfant).toHaveLength(2);
  });

  it('returns empty array for unknown age group', () => {
    const ctx = { moderationDefaults: {}, ...helpers };
    const result = callWith<string[]>(helpers.defaultModerationCategories, ctx, 'unknown');
    expect(result).toEqual([]);
  });

  it('returns empty array when moderationDefaults is undefined', () => {
    const ctx = { moderationDefaults: undefined, ...helpers };
    const result = callWith<string[]>(helpers.defaultModerationCategories, ctx, 'enfant');
    expect(result).toEqual([]);
  });
});

// --- OCR confidence helpers ---

describe('ocrConfidenceTier', () => {
  it('returns null when src has no ocrConfidence', () => {
    expect(helpers.ocrConfidenceTier({})).toBeNull();
    expect(helpers.ocrConfidenceTier(null)).toBeNull();
    expect(helpers.ocrConfidenceTier(undefined)).toBeNull();
  });

  it('returns high for average >= 0.9', () => {
    expect(helpers.ocrConfidenceTier({ ocrConfidence: { average: 0.9 } })).toBe('high');
    expect(helpers.ocrConfidenceTier({ ocrConfidence: { average: 0.95 } })).toBe('high');
    expect(helpers.ocrConfidenceTier({ ocrConfidence: { average: 1.0 } })).toBe('high');
  });

  it('returns medium for 0.7 <= average < 0.9', () => {
    expect(helpers.ocrConfidenceTier({ ocrConfidence: { average: 0.7 } })).toBe('medium');
    expect(helpers.ocrConfidenceTier({ ocrConfidence: { average: 0.89 } })).toBe('medium');
  });

  it('returns low for average < 0.7', () => {
    expect(helpers.ocrConfidenceTier({ ocrConfidence: { average: 0.69 } })).toBe('low');
    expect(helpers.ocrConfidenceTier({ ocrConfidence: { average: 0.0 } })).toBe('low');
  });

  it('returns null for NaN average', () => {
    expect(helpers.ocrConfidenceTier({ ocrConfidence: { average: NaN } })).toBeNull();
  });
});

describe('ocrConfidencePercent', () => {
  it('returns empty string when no ocrConfidence', () => {
    expect(helpers.ocrConfidencePercent({})).toBe('');
    expect(helpers.ocrConfidencePercent(null)).toBe('');
  });

  it('returns formatted percentage', () => {
    expect(helpers.ocrConfidencePercent({ ocrConfidence: { average: 0.934 } })).toBe('93%');
    expect(helpers.ocrConfidencePercent({ ocrConfidence: { average: 1.0 } })).toBe('100%');
    expect(helpers.ocrConfidencePercent({ ocrConfidence: { average: 0.0 } })).toBe('0%');
  });

  it('returns empty string for NaN average', () => {
    expect(helpers.ocrConfidencePercent({ ocrConfidence: { average: NaN } })).toBe('');
  });
});

describe('ocrConfidenceColor', () => {
  it('returns success classes for high tier', () => {
    const result = callWith<string>(helpers.ocrConfidenceColor, helpers, {
      ocrConfidence: { average: 0.95 },
    });
    expect(result).toBe('bg-success-light text-success-dark');
  });

  it('returns warning classes for medium tier', () => {
    const result = callWith<string>(helpers.ocrConfidenceColor, helpers, {
      ocrConfidence: { average: 0.8 },
    });
    expect(result).toBe('bg-warning-light text-warning-dark');
  });

  it('returns danger classes for low tier', () => {
    const result = callWith<string>(helpers.ocrConfidenceColor, helpers, {
      ocrConfidence: { average: 0.5 },
    });
    expect(result).toBe('bg-danger-light text-danger-dark');
  });

  it('returns empty string when no confidence', () => {
    const result = callWith<string>(helpers.ocrConfidenceColor, helpers, {});
    expect(result).toBe('');
  });
});

describe('ocrConfidenceIcon', () => {
  it('returns check-circle for high tier', () => {
    const result = callWith<string>(helpers.ocrConfidenceIcon, helpers, {
      ocrConfidence: { average: 0.95 },
    });
    expect(result).toBe('check-circle');
  });

  it('returns alert-circle for medium tier', () => {
    const result = callWith<string>(helpers.ocrConfidenceIcon, helpers, {
      ocrConfidence: { average: 0.8 },
    });
    expect(result).toBe('alert-circle');
  });

  it('returns alert-triangle for low tier', () => {
    const result = callWith<string>(helpers.ocrConfidenceIcon, helpers, {
      ocrConfidence: { average: 0.5 },
    });
    expect(result).toBe('alert-triangle');
  });

  it('returns empty string when no confidence', () => {
    const result = callWith<string>(helpers.ocrConfidenceIcon, helpers, {});
    expect(result).toBe('');
  });
});

describe('ocrConfidenceToneClass', () => {
  it('returns success class for high tier', () => {
    expect(
      callWith<string>(helpers.ocrConfidenceToneClass, helpers, {
        ocrConfidence: { average: 0.95 },
      }),
    ).toBe('text-success-dark');
  });

  it('returns warning class for medium tier', () => {
    expect(
      callWith<string>(helpers.ocrConfidenceToneClass, helpers, {
        ocrConfidence: { average: 0.8 },
      }),
    ).toBe('text-warning-dark');
  });

  it('returns danger class for low tier', () => {
    expect(
      callWith<string>(helpers.ocrConfidenceToneClass, helpers, {
        ocrConfidence: { average: 0.5 },
      }),
    ).toBe('text-danger-dark');
  });

  it('returns primary class when no confidence', () => {
    expect(callWith<string>(helpers.ocrConfidenceToneClass, helpers, {})).toBe('text-text-primary');
  });
});

// --- Moderation helpers ---

describe('moderationStatus', () => {
  const statusOf = (src: unknown) =>
    callWith<string | null>(helpers.moderationStatus, helpers, src);

  it('returns status when present', () => {
    expect(statusOf({ moderation: { status: 'safe' } })).toBe('safe');
    expect(statusOf({ moderation: { status: 'unsafe' } })).toBe('unsafe');
    expect(statusOf({ moderation: { status: 'pending' } })).toBe('pending');
    expect(statusOf({ moderation: { status: 'error' } })).toBe('error');
  });

  it('returns null when no moderation', () => {
    expect(statusOf({})).toBeNull();
    expect(statusOf(null)).toBeNull();
    expect(statusOf(undefined)).toBeNull();
  });

  it('preserves empty string status instead of coercing to null', () => {
    expect(statusOf({ moderation: { status: '' } })).toBe('');
  });
});

// Statut EFFECTIF (MOD-1) : source persistée `safe` alors que ses catégories signalent
// `criminal`. Profil modéré qui bloque criminal → badge `unsafe`, pas de bouclier vert.
describe('badge de modération : statut effectif', () => {
  const t = (key: string) => key;
  const flagged = {
    moderation: { status: 'safe', categories: { sexual: false, criminal: true } },
  };
  const ctxFor = (profile: Record<string, unknown> | null) => ({
    ...helpers,
    t,
    currentProfile: profile,
    moderationDefaults: { enfant: ['sexual'], ado: ['criminal'] },
  });
  const blocking = ctxFor({
    useModeration: true,
    ageGroup: 'enfant',
    moderationCategories: ['criminal'],
  });

  it('profil modéré bloquant criminal : unsafe partout (icône, couleur, titre, ton)', () => {
    expect(callWith(helpers.moderationStatus, blocking, flagged)).toBe('unsafe');
    expect(callWith(helpers.moderationBadgeIcon, blocking, flagged)).toBe('shield-alert');
    expect(callWith(helpers.moderationBadgeColor, blocking, flagged)).toBe(
      'bg-danger-light text-danger-dark',
    );
    expect(callWith(helpers.moderationBadgeTitle, blocking, flagged)).toBe(
      'moderation.unsafe — moderation.cat.criminal',
    );
    expect(callWith(helpers.moderationToneClass, blocking, flagged)).toBe('text-danger-dark');
  });

  it("sans liste propre : défauts de l'âge (ado bloque criminal ici)", () => {
    const ctx = ctxFor({ useModeration: true, ageGroup: 'ado' });
    expect(callWith(helpers.moderationStatus, ctx, flagged)).toBe('unsafe');
  });

  it('catégorie non bloquée par le profil : badge safe inchangé', () => {
    const ctx = ctxFor({
      useModeration: true,
      ageGroup: 'enfant',
      moderationCategories: ['sexual'],
    });
    expect(callWith(helpers.moderationStatus, ctx, flagged)).toBe('safe');
    expect(callWith(helpers.moderationBadgeIcon, ctx, flagged)).toBe('shield-check');
  });

  it.each([
    ['modération inactive', { useModeration: false, moderationCategories: ['criminal'] }],
    ['aucun profil', null],
  ])('%s : badge sur le statut persisté (inchangé)', (_label, profile) => {
    const ctx = ctxFor(profile);
    expect(callWith(helpers.moderationStatus, ctx, flagged)).toBe('safe');
    expect(callWith(helpers.moderationBadgeIcon, ctx, flagged)).toBe('shield-check');
  });

  it('jamais de déclassement : unsafe/pending/error restent tels quels', () => {
    for (const status of ['unsafe', 'pending', 'error']) {
      const src = { moderation: { status, categories: { criminal: false } } };
      expect(callWith(helpers.moderationStatus, blocking, src)).toBe(status);
    }
  });

  // Source jamais vérifiée (sans objet moderation) : en attente pour un profil modéré, comme le
  // serveur la traite (gateModerationStatus) ; aucun badge sans modération.
  it('source jamais vérifiée, profil modéré : badge en attente (icône, couleur, titre)', () => {
    const unverified = { id: 'n' };
    expect(callWith(helpers.moderationStatus, blocking, unverified)).toBe('pending');
    expect(callWith(helpers.moderationBadgeIcon, blocking, unverified)).toBe('loader-circle');
    expect(callWith(helpers.moderationBadgeColor, blocking, unverified)).toBe(
      'bg-primary-light text-primary',
    );
    expect(callWith(helpers.moderationBadgeTitle, blocking, unverified)).toBe('moderation.pending');
  });

  it.each([
    ['modération inactive', { useModeration: false }],
    ['aucun profil', null],
  ])('source jamais vérifiée, %s : aucun badge', (_label, profile) => {
    expect(callWith(helpers.moderationStatus, ctxFor(profile), { id: 'n' })).toBeNull();
  });

  // Le gabarit teste le statut AFFICHÉ, pas `src.moderation?.status` : sinon une source jamais
  // vérifiée d'un profil modéré (bloquée par le serveur) n'aurait aucun badge.
  it('gabarit moderation-badge-src : x-if sur moderationStatus(src)', () => {
    const partial = readFileSync(
      new URL('../partials/moderation-badge-src.html', import.meta.url),
      'utf-8',
    );
    expect(partial).toContain('<template x-if="moderationStatus({{sourceRef}})">');
    expect(partial).not.toContain('.moderation?.status');
  });
});

// Contenu d'une source non sûre masqué pour un profil modéré (aperçu de la carte, dialogue) :
// méthodes des gabarits, sur le statut AFFICHÉ et la liste des sources révélées.
describe('contenu masqué : sourceContentMasked / sourceMaskMessage', () => {
  const t = (key: string) => key;
  const ctxFor = (profile: Record<string, unknown> | null, revealedSourceIds: string[] = []) => ({
    ...helpers,
    t,
    currentProfile: profile,
    moderationDefaults: { enfant: ['sexual'] },
    revealedSourceIds,
  });
  const moderated = ctxFor({ useModeration: true, ageGroup: 'enfant' });
  const src = (status?: string) => ({
    id: 's1',
    markdown: 'texte',
    ...(status ? { moderation: { status, categories: {} } } : {}),
  });

  it('profil modéré : signalée, en erreur, en attente ou jamais vérifiée → masquée', () => {
    for (const s of [src('unsafe'), src('error'), src('pending'), src()]) {
      expect(callWith(helpers.sourceContentMasked, moderated, s)).toBe(true);
    }
    expect(callWith(helpers.sourceContentMasked, moderated, src('safe'))).toBe(false);
  });

  it('révélée par un parent ou profil non modéré → affichée', () => {
    const revealed = ctxFor({ useModeration: true, ageGroup: 'enfant' }, ['s1']);
    expect(callWith(helpers.sourceContentMasked, revealed, src('unsafe'))).toBe(false);
    const free = ctxFor({ useModeration: false });
    expect(callWith(helpers.sourceContentMasked, free, src('unsafe'))).toBe(false);
  });

  it('encart : « vérification en cours » en attente (ou jamais vérifiée), sinon « masqué »', () => {
    expect(callWith(helpers.sourceMaskMessage, moderated, src('pending'))).toBe(
      'sources.contentChecking',
    );
    expect(callWith(helpers.sourceMaskMessage, moderated, src())).toBe('sources.contentChecking');
    for (const status of ['unsafe', 'error', 'blocked']) {
      expect(callWith(helpers.sourceMaskMessage, moderated, src(status))).toBe(
        'sources.contentMasked',
      );
    }
  });
});

// Consigne montrée à l'enfant (dialogue, bandeaux) : même garde que le serveur (consigneUsable),
// pour le profil courant ; les gabarits ne testent jamais `consigne.found` seul.
describe('consigneVisible', () => {
  const CONSIGNE = { found: true, text: 'Reviser', keyTopics: ['dates'], sourceIds: ['a'] };
  const safe = (id: string) => ({ id, moderation: { status: 'safe', categories: {} } });
  const ctxFor = (overrides: Record<string, unknown>) => ({
    ...helpers,
    currentProfile: { useModeration: true, ageGroup: 'enfant', moderationCategories: ['criminal'] },
    moderationDefaults: {},
    sources: [safe('a')],
    consigne: CONSIGNE,
    ...overrides,
  });
  const visible = (ctx: unknown) => callWith<boolean>(helpers.consigneVisible, ctx);

  it('profil modéré, provenance sûre → visible', () => {
    expect(visible(ctxFor({}))).toBe(true);
  });

  it.each([
    ['signalée', { id: 'a', moderation: { status: 'unsafe', categories: {} } }],
    ['en attente', { id: 'a', moderation: { status: 'pending', categories: {} } }],
    ['jamais vérifiée', { id: 'a' }],
    [
      'promue unsafe (catégorie bloquée)',
      { id: 'a', moderation: { status: 'safe', categories: { criminal: true } } },
    ],
  ])('profil modéré, source de la provenance %s → cachée', (_label, source) => {
    expect(visible(ctxFor({ sources: [source] }))).toBe(false);
  });

  it('source de la provenance supprimée → cachée', () => {
    expect(visible(ctxFor({ sources: [safe('b')] }))).toBe(false);
  });

  it("profil non modéré (ou aucun profil) : visible dès qu'elle a des points", () => {
    const unverified = [{ id: 'a' }];
    expect(visible(ctxFor({ currentProfile: { useModeration: false }, sources: unverified }))).toBe(
      true,
    );
    expect(visible(ctxFor({ currentProfile: null, sources: unverified }))).toBe(true);
  });

  it('absente, non trouvée ou sans point → cachée', () => {
    expect(visible(ctxFor({ consigne: null }))).toBe(false);
    expect(visible(ctxFor({ consigne: { ...CONSIGNE, found: false } }))).toBe(false);
    expect(visible(ctxFor({ consigne: { ...CONSIGNE, keyTopics: [] } }))).toBe(false);
  });

  it('gabarits : dialogue et bandeaux sur consigneVisible(), bouton de détection sinon', () => {
    const read = (name: string) =>
      readFileSync(new URL(`../partials/${name}`, import.meta.url), 'utf-8');
    const dialog = read('dialog-consigne.html');
    const view = read('view-sources.html');
    expect(dialog).toContain('<template x-if="consigneVisible()">');
    expect(view).toContain('x-show="consigneVisible() && useConsigne"');
    expect(view).toContain('x-show="consigneVisible() && !useConsigne"');
    expect(view).toContain('x-show="sources.length > 0 && !consigneVisible()"');
    for (const html of [dialog, view]) {
      expect(html).not.toContain('consigne && consigne.found');
      expect(html).not.toContain('!consigne.found');
    }
  });
});

describe('moderationBadgeColor', () => {
  it('returns correct classes for each status', () => {
    expect(
      callWith<string>(helpers.moderationBadgeColor, helpers, { moderation: { status: 'safe' } }),
    ).toBe('bg-success-light text-success-dark');
    expect(
      callWith<string>(helpers.moderationBadgeColor, helpers, { moderation: { status: 'unsafe' } }),
    ).toBe('bg-danger-light text-danger-dark');
    expect(
      callWith<string>(helpers.moderationBadgeColor, helpers, {
        moderation: { status: 'pending' },
      }),
    ).toBe('bg-primary-light text-primary');
    expect(
      callWith<string>(helpers.moderationBadgeColor, helpers, { moderation: { status: 'error' } }),
    ).toBe('bg-warning-light text-warning-dark');
  });

  it('returns empty string when no moderation', () => {
    expect(callWith<string>(helpers.moderationBadgeColor, helpers, {})).toBe('');
  });
});

describe('moderationBadgeIcon', () => {
  it('returns correct icons for each status', () => {
    expect(
      callWith<string>(helpers.moderationBadgeIcon, helpers, { moderation: { status: 'safe' } }),
    ).toBe('shield-check');
    expect(
      callWith<string>(helpers.moderationBadgeIcon, helpers, { moderation: { status: 'unsafe' } }),
    ).toBe('shield-alert');
    expect(
      callWith<string>(helpers.moderationBadgeIcon, helpers, { moderation: { status: 'pending' } }),
    ).toBe('loader-circle');
    expect(
      callWith<string>(helpers.moderationBadgeIcon, helpers, { moderation: { status: 'error' } }),
    ).toBe('shield-x');
  });

  it('returns empty string when no moderation', () => {
    expect(callWith<string>(helpers.moderationBadgeIcon, helpers, {})).toBe('');
  });
});

describe('moderationBadgeIconClass', () => {
  it('returns animate-spin for pending', () => {
    expect(
      callWith<string>(helpers.moderationBadgeIconClass, helpers, {
        moderation: { status: 'pending' },
      }),
    ).toBe('animate-spin');
  });

  it('returns empty string for other statuses', () => {
    expect(
      callWith<string>(helpers.moderationBadgeIconClass, helpers, {
        moderation: { status: 'safe' },
      }),
    ).toBe('');
    expect(
      callWith<string>(helpers.moderationBadgeIconClass, helpers, {
        moderation: { status: 'unsafe' },
      }),
    ).toBe('');
    expect(callWith<string>(helpers.moderationBadgeIconClass, helpers, {})).toBe('');
  });
});

describe('moderationToneClass', () => {
  it('returns correct tone class for each status', () => {
    expect(
      callWith<string>(helpers.moderationToneClass, helpers, { moderation: { status: 'safe' } }),
    ).toBe('text-success-dark');
    expect(
      callWith<string>(helpers.moderationToneClass, helpers, { moderation: { status: 'unsafe' } }),
    ).toBe('text-danger-dark');
    expect(
      callWith<string>(helpers.moderationToneClass, helpers, { moderation: { status: 'pending' } }),
    ).toBe('text-primary');
    expect(
      callWith<string>(helpers.moderationToneClass, helpers, { moderation: { status: 'error' } }),
    ).toBe('text-warning-dark');
  });

  it('returns text-text-primary when no moderation', () => {
    expect(callWith<string>(helpers.moderationToneClass, helpers, {})).toBe('text-text-primary');
  });
});

describe('moderationBadgeTitle', () => {
  const t = (key: string) => key;

  it('returns translated title for safe/pending/error', () => {
    const ctx = { ...helpers, t };
    expect(
      callWith<string>(helpers.moderationBadgeTitle, ctx, { moderation: { status: 'safe' } }),
    ).toBe('moderation.safe');
    expect(
      callWith<string>(helpers.moderationBadgeTitle, ctx, { moderation: { status: 'pending' } }),
    ).toBe('moderation.pending');
    expect(
      callWith<string>(helpers.moderationBadgeTitle, ctx, { moderation: { status: 'error' } }),
    ).toBe('moderation.error');
  });

  it('returns unsafe title with flagged categories when present', () => {
    const ctx = {
      ...helpers,
      t,
      flaggedCategoryLabels: () => 'violence, sexual',
    };
    const result = callWith<string>(helpers.moderationBadgeTitle, ctx, {
      moderation: { status: 'unsafe' },
    });
    expect(result).toBe('moderation.unsafe — violence, sexual');
  });

  it('returns unsafe title without categories when none flagged', () => {
    const ctx = {
      ...helpers,
      t,
      flaggedCategoryLabels: () => '',
    };
    const result = callWith<string>(helpers.moderationBadgeTitle, ctx, {
      moderation: { status: 'unsafe' },
    });
    expect(result).toBe('moderation.unsafe');
  });

  it('returns empty string when no moderation', () => {
    const ctx = { ...helpers, t };
    expect(callWith<string>(helpers.moderationBadgeTitle, ctx, {})).toBe('');
  });
});

// --- Meta popover helpers ---

describe('hideMetaPopover', () => {
  it('resets all popover state', () => {
    const ctx = {
      _metaPopoverPos: { top: 100 },
      _metaPopoverTitle: 'Title',
      _metaPopoverLines: ['line1'],
      _metaPopoverLineClass: 'custom',
      _metaPopoverFooter: 'footer',
      _metaPopoverFooterClass: 'custom',
    };
    callWith<void>(helpers.hideMetaPopover, ctx);
    expect(ctx._metaPopoverPos).toBeNull();
    expect(ctx._metaPopoverTitle).toBe('');
    expect(ctx._metaPopoverLines).toEqual([]);
    expect(ctx._metaPopoverLineClass).toBe('text-text-secondary');
    expect(ctx._metaPopoverFooter).toBe('');
    expect(ctx._metaPopoverFooterClass).toBe('text-text-primary');
  });
});

const mockEl = {
  getBoundingClientRect: () => ({
    top: 100,
    bottom: 130,
    left: 50,
    right: 200,
    width: 150,
    height: 30,
  }),
} as unknown as HTMLElement;

describe('showMetaPopover', () => {
  it('sets all popover state from config', () => {
    const ctx: any = {};
    callWith<void>(helpers.showMetaPopover, ctx, mockEl, {
      title: 'Test Title',
      lines: ['line1', 'line2'],
      lineClass: 'custom-line',
      footer: 'Footer text',
      footerClass: 'custom-footer',
    });
    expect(ctx._metaPopoverPos).toEqual({
      top: 100,
      bottom: 130,
      left: 50,
      right: 200,
      width: 150,
      height: 30,
    });
    expect(ctx._metaPopoverTitle).toBe('Test Title');
    expect(ctx._metaPopoverLines).toEqual(['line1', 'line2']);
    expect(ctx._metaPopoverLineClass).toBe('custom-line');
    expect(ctx._metaPopoverFooter).toBe('Footer text');
    expect(ctx._metaPopoverFooterClass).toBe('custom-footer');
  });

  it('uses defaults for missing config fields', () => {
    const ctx: any = {};
    callWith<void>(helpers.showMetaPopover, ctx, mockEl, {});
    expect(ctx._metaPopoverTitle).toBe('');
    expect(ctx._metaPopoverLines).toEqual([]);
    expect(ctx._metaPopoverLineClass).toBe('text-text-secondary');
    expect(ctx._metaPopoverFooter).toBe('');
    expect(ctx._metaPopoverFooterClass).toBe('text-text-primary');
  });
});

describe('showCostPopover', () => {
  const t = (key: string) => key;

  it('uses costBreakdown when available', () => {
    const ctx: any = { ...helpers, t, showMetaPopover: helpers.showMetaPopover };
    const item = { costBreakdown: ['line A', 'line B'], estimatedCost: 0.0123 };
    callWith<void>(helpers.showCostPopover, ctx, mockEl, item);
    expect(ctx._metaPopoverLines).toEqual(['line A', 'line B']);
    expect(ctx._metaPopoverFooter).toBe('dashboard.totalCost ~$0.0123');
  });

  it('falls back to usage summary when no costBreakdown', () => {
    const ctx: any = { ...helpers, t, showMetaPopover: helpers.showMetaPopover };
    const item = { usage: { totalTokens: 500, callCount: 2 }, estimatedCost: 0.005 };
    callWith<void>(helpers.showCostPopover, ctx, mockEl, item);
    expect(ctx._metaPopoverLines).toEqual(['500 tokens · 2 gen.apiCalls']);
    expect(ctx._metaPopoverFooter).toBe('dashboard.totalCost ~$0.0050');
  });

  it('uses empty lines and footer when no cost data', () => {
    const ctx: any = { ...helpers, t, showMetaPopover: helpers.showMetaPopover };
    callWith<void>(helpers.showCostPopover, ctx, mockEl, {});
    expect(ctx._metaPopoverLines).toEqual([]);
    expect(ctx._metaPopoverFooter).toBe('');
  });
});

describe('toggle popovers (tactile/clavier)', () => {
  const t = (key: string) => key;
  const makeCtx = (): any => ({ ...helpers, t });

  it('ne referme pas pendant la période de grâce (tap iOS = mouseenter + click)', () => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(1000);
    const ctx = makeCtx();
    callWith<void>(helpers.showCostPopover, ctx, mockEl, { costBreakdown: ['l'] });
    now.mockReturnValue(1100); // 100ms plus tard, sous les 250ms
    callWith<void>(helpers.toggleCostPopover, ctx, mockEl, { costBreakdown: ['l'] });
    expect(ctx._metaPopoverPos).not.toBeNull();
    now.mockRestore();
  });

  it('referme après la période de grâce sur la même ancre', () => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(1000);
    const ctx = makeCtx();
    callWith<void>(helpers.showCostPopover, ctx, mockEl, { costBreakdown: ['l'] });
    now.mockReturnValue(1500);
    callWith<void>(helpers.toggleCostPopover, ctx, mockEl, { costBreakdown: ['l'] });
    expect(ctx._metaPopoverPos).toBeNull();
    expect(ctx._metaPopoverAnchor).toBeNull();
    now.mockRestore();
  });

  it('ouvre pour une ancre différente même si un popover est déjà affiché', () => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(1000);
    const ctx = makeCtx();
    callWith<void>(helpers.showCostPopover, ctx, mockEl, { costBreakdown: ['l'] });
    now.mockReturnValue(2000);
    const otherEl = { getBoundingClientRect: () => ({ top: 300, bottom: 320, left: 40 }) } as any;
    callWith<void>(helpers.toggleCostPopover, ctx, otherEl, { costBreakdown: ['m'] });
    expect(ctx._metaPopoverPos).not.toBeNull();
    expect(ctx._metaPopoverAnchor).toBe(otherEl);
    now.mockRestore();
  });

  it('toggleProjectCostPopover construit les lignes depuis le costLog du projet', () => {
    const ctx = makeCtx();
    ctx.currentProject = {
      totalCost: 0.51,
      costLog: [{ route: '/api/p/x/generate/quiz', cost: 0.01, timestamp: 't1' }],
    };
    callWith<void>(helpers.toggleProjectCostPopover, ctx, mockEl);
    expect(ctx._metaPopoverLines).toEqual(['nav.quiz · ~$0.0100']);
    expect(ctx._metaPopoverFooter).toBe('dashboard.totalCost ~$0.5100');
  });

  it("showProjectCostPopover n'ouvre rien sans totalCost", () => {
    const ctx = makeCtx();
    ctx.currentProject = null;
    callWith<void>(helpers.showProjectCostPopover, ctx, mockEl);
    expect(ctx._metaPopoverPos ?? null).toBeNull();
  });

  it('toggleOcrPopover ouvre le popover de confiance OCR', () => {
    const ctx = makeCtx();
    const src = { ocrConfidence: { average: 0.95 } };
    callWith<void>(helpers.toggleOcrPopover, ctx, mockEl, src);
    expect(ctx._metaPopoverTitle).toBe('ocr.confidence');
    expect(ctx._metaPopoverPos).not.toBeNull();
  });

  it('toggleModerationPopover ouvre le popover de modération', () => {
    const ctx = makeCtx();
    const src = { moderation: { status: 'safe', categories: {} } };
    callWith<void>(helpers.toggleModerationPopover, ctx, mockEl, src);
    expect(ctx._metaPopoverPos).not.toBeNull();
  });
});

describe('costEntryLabel', () => {
  const t = (key: string) => key;
  const label = (route: string) =>
    callWith<string>(helpers.costEntryLabel, { t } as any, route as any);

  it('maps generation routes to nav labels', () => {
    expect(label('/api/projects/p1/generate/quiz-vocal')).toBe('nav.quiz-vocal');
    expect(label('/api/projects/p1/generate/summary')).toBe('nav.summary');
  });

  it('maps source and pipeline routes to friendly labels', () => {
    expect(label('/api/projects/p1/sources/upload')).toBe('nav.sources');
    expect(label('/api/projects/p1/generate/route')).toBe('cost.route');
    expect(label('/api/projects/p1/generate/batch')).toBe('cost.batch');
  });

  it('labels per-section audio routes with the audio prefix', () => {
    expect(label('/api/projects/p1/generations/g1/tts/key_points')).toBe(
      'cost.audio — summary.audioKeyPoints',
    );
    expect(label('/tts/vocabulary')).toBe('cost.audio — summary.audioVocabulary');
  });

  it('falls back to the raw segment for unknown routes', () => {
    expect(label('/api/whatever/unknown-thing')).toBe('unknown-thing');
  });
});

describe('stripMarkdown', () => {
  it('strips bold, italic, headers and inline code', () => {
    expect(helpers.stripMarkdown('**Programme de contrôle** (Source 1)')).toBe(
      'Programme de contrôle (Source 1)',
    );
    expect(helpers.stripMarkdown('## Titre\n*important* et `code` et __gras__')).toBe(
      'Titre\nimportant et code et gras',
    );
  });

  it('leaves plain text untouched', () => {
    expect(helpers.stripMarkdown('Révise les fleuves de France.')).toBe(
      'Révise les fleuves de France.',
    );
  });
});

describe('showOcrPopover', () => {
  const t = (key: string) => key;

  it('shows confidence percentage and tone class', () => {
    const ctx: any = { ...helpers, t, showMetaPopover: helpers.showMetaPopover };
    const src = { ocrConfidence: { average: 0.95 } };
    callWith<void>(helpers.showOcrPopover, ctx, mockEl, src);
    expect(ctx._metaPopoverTitle).toBe('ocr.confidence');
    expect(ctx._metaPopoverLines).toEqual(['95%']);
    expect(ctx._metaPopoverLineClass).toContain('font-semibold');
  });

  it('uses warning tone for medium confidence', () => {
    const ctx: any = { ...helpers, t, showMetaPopover: helpers.showMetaPopover };
    callWith<void>(helpers.showOcrPopover, ctx, mockEl, { ocrConfidence: { average: 0.75 } });
    expect(ctx._metaPopoverLines).toEqual(['75%']);
    expect(ctx._metaPopoverLineClass).toContain('text-warning-dark');
  });

  it('uses danger tone for low confidence', () => {
    const ctx: any = { ...helpers, t, showMetaPopover: helpers.showMetaPopover };
    callWith<void>(helpers.showOcrPopover, ctx, mockEl, { ocrConfidence: { average: 0.5 } });
    expect(ctx._metaPopoverLines).toEqual(['50%']);
    expect(ctx._metaPopoverLineClass).toContain('text-danger-dark');
  });
});

describe('showModerationPopover', () => {
  const t = (key: string) => key;

  it('shows flagged categories when present', () => {
    const ctx: any = {
      ...helpers,
      t,
      showMetaPopover: helpers.showMetaPopover,
      flaggedCategoryLabels: () => 'violence, sexual',
    };
    callWith<void>(helpers.showModerationPopover, ctx, mockEl, {
      moderation: { status: 'unsafe' },
    });
    expect(ctx._metaPopoverLines).toEqual(['violence, sexual']);
    expect(ctx._metaPopoverLineClass).toBe('text-text-secondary');
  });

  it('shows empty lines with tone class when no categories', () => {
    const ctx: any = {
      ...helpers,
      t,
      showMetaPopover: helpers.showMetaPopover,
      flaggedCategoryLabels: () => '',
    };
    callWith<void>(helpers.showModerationPopover, ctx, mockEl, { moderation: { status: 'safe' } });
    expect(ctx._metaPopoverLines).toEqual([]);
    expect(ctx._metaPopoverLineClass).toContain('font-semibold');
  });
});

describe('metaPopoverStyle', () => {
  it('returns display:none when no position', () => {
    const ctx = { _metaPopoverPos: null };
    expect(callWith<string>(helpers.metaPopoverStyle, ctx)).toBe('display:none');
  });

  it('positions below element when near top of viewport', () => {
    const ctx = { _metaPopoverPos: { top: 100, bottom: 130, left: 50 } };
    const result = callWith<string>(helpers.metaPopoverStyle, ctx);
    expect(result).toContain('top:134px');
    expect(result).toContain('left:50px');
  });

  it('positions above element when far from top of viewport', () => {
    const origInnerHeight = globalThis.window?.innerHeight;
    globalThis.window = { innerHeight: 800 } as any;
    const ctx = { _metaPopoverPos: { top: 400, bottom: 430, left: 50 } };
    const result = callWith<string>(helpers.metaPopoverStyle, ctx);
    expect(result).toContain('bottom:404px');
    expect(result).toContain('left:50px');
    globalThis.window = { innerHeight: origInnerHeight } as any;
  });
});

describe('podcastSpeaker* helpers', () => {
  const makeGen = (speakers?: { host?: string; guest?: string }) =>
    ({ type: 'podcast', data: { script: [], speakers } }) as any;
  const hostLine = { speaker: 'host' as const, text: '' };
  const guestLine = { speaker: 'guest' as const, text: '' };

  describe('podcastSpeakerName', () => {
    it('returns host/guest name when speakers present', () => {
      const gen = makeGen({ host: 'Camille', guest: 'Sasha' });
      expect(helpers.podcastSpeakerName(gen, hostLine)).toBe('Camille');
      expect(helpers.podcastSpeakerName(gen, guestLine)).toBe('Sasha');
    });

    it('returns empty string when speakers absent (legacy gen)', () => {
      expect(helpers.podcastSpeakerName(makeGen(), hostLine)).toBe('');
      expect(helpers.podcastSpeakerName(makeGen(), guestLine)).toBe('');
    });

    it('returns empty string when speaker field is empty or whitespace', () => {
      expect(helpers.podcastSpeakerName(makeGen({ host: '', guest: 'X' }), hostLine)).toBe('');
      expect(helpers.podcastSpeakerName(makeGen({ host: '   ', guest: 'X' }), hostLine)).toBe('');
    });
  });

  describe('podcastSpeakerInitial', () => {
    it('uses first char of name uppercased when present', () => {
      const gen = makeGen({ host: 'camille', guest: 'sasha' });
      expect(helpers.podcastSpeakerInitial(gen, hostLine)).toBe('C');
      expect(helpers.podcastSpeakerInitial(gen, guestLine)).toBe('S');
    });

    it('falls back to role initial (H/G) when name is empty', () => {
      expect(helpers.podcastSpeakerInitial(makeGen(), hostLine)).toBe('H');
      expect(helpers.podcastSpeakerInitial(makeGen(), guestLine)).toBe('G');
      expect(helpers.podcastSpeakerInitial(makeGen({ host: '' }), hostLine)).toBe('H');
    });
  });

  describe('podcastSpeakerTitle', () => {
    it('returns the speaker name when present', () => {
      const ctx = { t: (k: string) => k };
      const gen = makeGen({ host: 'Camille', guest: 'Sasha' });
      expect(callWith<string>(helpers.podcastSpeakerTitle, ctx, gen, hostLine)).toBe('Camille');
      expect(callWith<string>(helpers.podcastSpeakerTitle, ctx, gen, guestLine)).toBe('Sasha');
    });

    it('falls back to i18n keys when name is missing', () => {
      const ctx = { t: (k: string) => (k === 'podcast.speakerHost' ? 'Animateur' : 'Invité') };
      expect(callWith<string>(helpers.podcastSpeakerTitle, ctx, makeGen(), hostLine)).toBe(
        'Animateur',
      );
      expect(callWith<string>(helpers.podcastSpeakerTitle, ctx, makeGen(), guestLine)).toBe(
        'Invité',
      );
    });
  });
});

// --- applyGenerationEvent: SSE event application ---
describe('applyGenerationEvent', () => {
  function makeCtx() {
    return {
      currentProfile: { id: 'p1' } as { id: string } | null,
      currentProjectId: 'pid-1',
      pendingById: {} as Record<string, any>,
      generations: [] as any[],
      openGens: {} as Record<string, boolean>,
      shownToastEventKeys: new Set<string>(),
      notificationsVersion: 0,
      showToast: vi.fn(),
      currentProject: { totalCost: 0, costLog: [] } as any,
      upsertGenerationById: helpers.upsertGenerationById,
      initGenProps: helpers.initGenProps,
      goToView: vi.fn(),
      t: (k: string) => k,
      applyGenerationEvent: helpers.applyGenerationEvent,
    };
  }

  const completedEvent = (generation: any) =>
    ({
      pid: 'pid-1',
      gid: generation.id,
      type: generation.type,
      status: 'completed',
      generation,
      at: '2026-10-28T10:00:00Z',
      eventKey: `generation:${generation.id}:completed`,
    }) as any;

  // Génération reçue par le seul SSE (autre onglet, étape d'un Auto du serveur) : traitée comme une
  // réponse 200 (registerGeneration) — normalisée, initialisée, coût compté une fois, « Voir ».
  it('completed event seul : fiche normalisée, propriétés d’affichage, coût et bouton Voir', () => {
    const ctx = makeCtx();
    const gen = { id: 'g9', type: 'summary', data: { title: 'T' }, estimatedCost: 0.002 };
    ctx.applyGenerationEvent.call(ctx as any, completedEvent(gen));
    expect(gen.data).toMatchObject({ key_points: [], vocabulary: [], citations: [] });
    expect((gen as any)._generatingVoice_all).toBe(false);
    expect(ctx.currentProject.totalCost).toBeCloseTo(0.002);
    const action = ctx.showToast.mock.calls[0][3];
    expect(action.label).toBe('toast.view');
    action.fn();
    expect(ctx.goToView).toHaveBeenCalledWith('summary');
  });

  it('coût compté une fois : événement SSE répété ou génération déjà présente', () => {
    const ctx = makeCtx();
    const gen = { id: 'g10', type: 'quiz', data: [], estimatedCost: 0.001 };
    ctx.applyGenerationEvent.call(ctx as any, completedEvent(gen));
    ctx.applyGenerationEvent.call(ctx as any, completedEvent({ ...gen }));
    expect(ctx.currentProject.totalCost).toBeCloseTo(0.001);
    expect(ctx.generations).toHaveLength(1);
  });

  it('hydrates pendingById on pending event', () => {
    const ctx = makeCtx();
    ctx.applyGenerationEvent.call(
      ctx as any,
      {
        pid: 'pid-1',
        gid: 'g1',
        type: 'summary',
        status: 'pending',
        at: '2026-04-26T10:00:00Z',
        eventKey: 'generation:g1:pending',
      } as any,
    );

    expect(ctx.pendingById['g1']).toBeDefined();
    expect(ctx.pendingById['g1'].type).toBe('summary');
  });

  it('completed event: openGens before upsert + push gen + toast with eventKey', () => {
    const ctx = makeCtx();
    ctx.pendingById = { g2: { id: 'g2', type: 'quiz', status: 'pending' } };
    const gen = { id: 'g2', type: 'quiz', data: {} };
    ctx.applyGenerationEvent.call(
      ctx as any,
      {
        pid: 'pid-1',
        gid: 'g2',
        type: 'quiz',
        status: 'completed',
        generation: gen,
        at: '2026-04-26T10:00:00Z',
        eventKey: 'generation:g2:completed',
      } as any,
    );

    expect(ctx.pendingById['g2']).toBeUndefined();
    expect(ctx.generations).toContainEqual(gen);
    expect(ctx.openGens['g2']).toBe(true);
    expect(ctx.showToast).toHaveBeenCalledWith(
      'notif.generationDone',
      'success',
      null,
      { label: 'toast.view', fn: expect.any(Function) },
      'generation:g2:completed',
      { messageKey: 'notif.generationDone', paramKeys: { type: 'gen.quiz' } },
    );
  });

  // Lot Auto annulé en entier : un seul message pour le lot (auto-runs.ts), pas un par étape.
  it('étape d’un lot annulé en entier : pending retiré, aucun toast', () => {
    const ctx = makeCtx();
    markRunCancelled('lot-annule');
    ctx.pendingById = { g7: { id: 'g7', type: 'quiz', status: 'pending', runId: 'lot-annule' } };
    ctx.applyGenerationEvent.call(
      ctx as any,
      {
        pid: 'pid-1',
        gid: 'g7',
        type: 'quiz',
        status: 'cancelled',
        failureCode: 'cancelled',
        runId: 'lot-annule',
        at: '2026-10-28T10:00:00Z',
        eventKey: 'generation:g7:cancelled',
      } as any,
    );
    expect(ctx.pendingById.g7).toBeUndefined();
    expect(ctx.showToast).not.toHaveBeenCalled();
  });

  it('pending d’une étape de lot : runId gardé (« Tout annuler » l’annule avec son lot)', () => {
    const ctx = makeCtx();
    ctx.applyGenerationEvent.call(
      ctx as any,
      {
        pid: 'pid-1',
        gid: 'g8',
        type: 'quiz',
        status: 'pending',
        runId: 'lot-1',
        at: '2026-10-28T10:00:00Z',
        eventKey: 'generation:g8:pending',
      } as any,
    );
    expect(ctx.pendingById.g8.runId).toBe('lot-1');
  });

  it('cancelled event: removes pending + info toast (no upsert)', () => {
    const ctx = makeCtx();
    ctx.pendingById = { g3: { id: 'g3', type: 'podcast', status: 'pending' } };
    ctx.applyGenerationEvent.call(
      ctx as any,
      {
        pid: 'pid-1',
        gid: 'g3',
        type: 'podcast',
        status: 'cancelled',
        at: '2026-04-26T10:00:00Z',
        eventKey: 'generation:g3:cancelled',
      } as any,
    );

    expect(ctx.pendingById['g3']).toBeUndefined();
    expect(ctx.generations).toEqual([]);
    expect(ctx.showToast).toHaveBeenCalledWith(
      'notif.generationCancelled',
      'info',
      null,
      null,
      'generation:g3:cancelled',
      { messageKey: 'notif.generationCancelled', paramKeys: { type: 'gen.podcast' } },
    );
  });

  it('failed event: removes pending + error toast', () => {
    const ctx = makeCtx();
    ctx.pendingById = { g4: { id: 'g4', type: 'image', status: 'pending' } };
    ctx.applyGenerationEvent.call(
      ctx as any,
      {
        pid: 'pid-1',
        gid: 'g4',
        type: 'image',
        status: 'failed',
        failureCode: 'quota_exceeded',
        at: '2026-04-26T10:00:00Z',
        eventKey: 'generation:g4:failed',
      } as any,
    );

    expect(ctx.pendingById['g4']).toBeUndefined();
    expect(ctx.showToast).toHaveBeenCalledWith(
      'notif.generationFailed',
      'error',
      null,
      null,
      'generation:g4:failed',
      { messageKey: 'notif.generationFailed', paramKeys: { type: 'gen.image' } },
    );
  });

  it('completed event without generation payload: removes pending but no upsert', () => {
    const ctx = makeCtx();
    ctx.pendingById = { g5: { id: 'g5', type: 'flashcards', status: 'pending' } };
    ctx.applyGenerationEvent.call(
      ctx as any,
      {
        pid: 'pid-1',
        gid: 'g5',
        type: 'flashcards',
        status: 'completed',
        at: '2026-04-26T10:00:00Z',
        eventKey: 'generation:g5:completed',
      } as any,
    );

    expect(ctx.pendingById['g5']).toBeUndefined();
    expect(ctx.generations).toEqual([]);
  });

  it('skips entirely when currentProfile is null', () => {
    const ctx = makeCtx();
    ctx.currentProfile = null;
    ctx.applyGenerationEvent.call(
      ctx as any,
      {
        pid: 'pid-1',
        gid: 'g6',
        type: 'summary',
        status: 'pending',
        at: '2026-04-26T10:00:00Z',
        eventKey: 'generation:g6:pending',
      } as any,
    );

    expect(ctx.pendingById['g6']).toBeUndefined();
  });
});

describe('clearProfileNotifications', () => {
  it('clears per-tab shownToastEventKeys along with visible notifications', () => {
    (globalThis as any).localStorage = {
      getItem: vi.fn(() => null),
      setItem: vi.fn(),
    };
    const ctx = {
      currentProfile: { id: 'profile-A' },
      shownToastEventKeys: new Set<EventKey>(['generation:g1:completed' as EventKey]),
      notificationsVersion: 0,
      clearProfileNotifications: helpers.clearProfileNotifications,
    };

    ctx.clearProfileNotifications.call(ctx as any);

    expect(ctx.shownToastEventKeys.size).toBe(0);
    expect(ctx.notificationsVersion).toBe(1);
  });
});

// --- reconcilePendings: snapshot-driven reconciliation ---
describe('reconcilePendings', () => {
  let storage: Record<string, string>;
  beforeEach(() => {
    storage = {};
    (globalThis as any).localStorage = {
      getItem: (k: string) => storage[k] ?? null,
      setItem: (k: string, v: string) => {
        storage[k] = v;
      },
    };
  });

  function makeCtx(currentProjectId: string | null = 'pid-1') {
    return {
      currentProfile: { id: 'profile-A' } as { id: string } | null,
      currentProjectId,
      pendingById: {} as Record<string, any>,
      generations: [] as any[],
      notificationsVersion: 0,
      hydratePendingByIdFromTracker: helpers.hydratePendingByIdFromTracker,
      mergeReconciledGenerations: helpers.mergeReconciledGenerations,
      backfillCompletedNotifs: helpers.backfillCompletedNotifs,
      backfillTerminalNotifs: helpers.backfillTerminalNotifs,
      upsertGenerationById(this: any, gen: any) {
        const idx = this.generations.findIndex((g: any) => g.id === gen.id);
        if (idx === -1) this.generations.push(gen);
        else this.generations[idx] = gen;
      },
      t: (k: string) => k,
      reconcilePendings: helpers.reconcilePendings,
    };
  }

  function mockProjectFetch(project: any): void {
    (globalThis as any).fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => project,
    });
  }

  it('hydrates pendingById + merges new completed gens + bumps notificationsVersion', async () => {
    const ctx = makeCtx();
    mockProjectFetch({
      results: {
        pendingTracker: [
          { id: 'p1', type: 'summary', status: 'pending', startedAt: '2026-04-26T10:00:00Z' },
        ],
        generations: [
          {
            id: 'g-completed',
            type: 'quiz',
            data: {},
            completedAt: '2026-04-26T11:30:00Z',
          },
        ],
      },
    });

    await ctx.reconcilePendings.call(ctx as any, 'pid-1', '2026-04-26T11:00:00Z');

    // Snapshot demandé au nom du profil courant (rattachement d'un projet orphelin).
    expect((globalThis as any).fetch).toHaveBeenCalledWith(
      '/api/projects/pid-1?profileId=profile-A',
    );
    expect(ctx.pendingById['p1']).toBeDefined();
    expect(ctx.generations).toHaveLength(1);
    expect(ctx.generations[0].id).toBe('g-completed');
    expect(ctx.notificationsVersion).toBe(1);
  });

  it('aborts silently when fetch returns non-ok', async () => {
    const ctx = makeCtx();
    (globalThis as any).fetch = vi.fn().mockResolvedValue({ ok: false, json: async () => ({}) });

    await ctx.reconcilePendings.call(ctx as any, 'pid-1', '2026-04-26T11:00:00Z');

    expect(ctx.pendingById).toEqual({});
    expect(ctx.generations).toEqual([]);
    expect(ctx.notificationsVersion).toBe(0);
  });

  it('aborts when currentProjectId changed during await fetch (race)', async () => {
    const ctx = makeCtx();
    (globalThis as any).fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => {
        ctx.currentProjectId = 'pid-other';
        return {
          results: {
            pendingTracker: [{ id: 'p1', type: 'summary', status: 'pending' }],
            generations: [],
          },
        };
      },
    });

    await ctx.reconcilePendings.call(ctx as any, 'pid-1', '2026-04-26T11:00:00Z');

    expect(ctx.pendingById).toEqual({});
  });

  it('skips when currentProfile is null', async () => {
    const ctx = makeCtx();
    ctx.currentProfile = null;
    const fetchMock = vi.fn();
    (globalThis as any).fetch = fetchMock;

    await ctx.reconcilePendings.call(ctx as any, 'pid-1', '2026-04-26T11:00:00Z');

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('catches network error silently (silent: réseau down)', async () => {
    const ctx = makeCtx();
    (globalThis as any).fetch = vi.fn().mockRejectedValue(new Error('network down'));

    await expect(
      ctx.reconcilePendings.call(ctx as any, 'pid-1', '2026-04-26T11:00:00Z'),
    ).resolves.toBeUndefined();
  });

  // Régression-lock : le watermark lastSeenAt DOIT être set avec
  // reconcileStartedAt (timestamp PRÉ-fetch), pas Date.now() post-backfill.
  // Sinon un event arrivé entre le snapshot et l'ouverture SSE serait masqué
  // par un lastSeenAt trop tardif et perdu silencieusement.
  it('persiste lastSeenAt = reconcileStartedAt exact (pas Date.now post-backfill)', async () => {
    const ctx = makeCtx();
    mockProjectFetch({
      results: {
        pendingTracker: [],
        generations: [],
      },
    });
    const reconcileStartedAt = '2026-04-26T11:00:00.000Z';
    await ctx.reconcilePendings.call(ctx as any, 'pid-1', reconcileStartedAt);

    const stored = JSON.parse(storage['sf-profile-projects-seen'] || '{}');
    expect(stored['profile-A']?.['pid-1']).toBe(reconcileStartedAt);
  });

  // Régression-lock : zero-backfill au 1er load post-migration. Quand
  // lastSeenAt est absent, le cutoff est computeReconcileCutoff(... ?? reconcileStartedAt) =
  // reconcileStartedAt → toutes les gens dont completedAt < reconcileStartedAt
  // sont AU-DESSOUS du cutoff et ne génèrent PAS de notif. Sinon un user qui
  // ouvre EurekAI pour la 1re fois après le déploiement verrait spammer 200+
  // notifs historiques d'un coup.
  it('aucun backfill historique au 1er load (lastSeenAt absent → cutoff = reconcileStartedAt)', async () => {
    const ctx = makeCtx();
    // 5 gens complétées AVANT reconcileStartedAt — toutes doivent être ignorées.
    const oldGens = Array.from({ length: 5 }, (_, i) => ({
      id: `g-${i}`,
      type: 'summary',
      data: {},
      completedAt: '2026-04-26T09:00:00Z',
    }));
    mockProjectFetch({
      results: {
        pendingTracker: [
          // Aussi un terminal failed/cancelled antérieur — backfill terminal idem.
          {
            id: 't-old',
            type: 'quiz',
            status: 'failed',
            failureCode: 'internal_error',
            startedAt: '2026-04-26T09:00:00Z',
            completedAt: '2026-04-26T09:30:00Z',
          },
        ],
        generations: oldGens,
      },
    });
    const reconcileStartedAt = '2026-04-26T11:00:00.000Z';

    // sf-profile-projects-seen absent → 1er load post-migration.
    expect(storage['sf-profile-projects-seen']).toBeUndefined();

    await ctx.reconcilePendings.call(ctx as any, 'pid-1', reconcileStartedAt);

    // Watermark a été posé pour les prochains loads.
    const seen = JSON.parse(storage['sf-profile-projects-seen']);
    expect(seen['profile-A']['pid-1']).toBe(reconcileStartedAt);

    // ZÉRO notification créée — toutes les gens et terminaux historiques sont
    // sous le cutoff. Sans ce verrou, l'user serait spammé au 1er load.
    const notifs = JSON.parse(storage['sf-profile-notifications'] ?? '{}');
    expect(notifs['profile-A'] ?? []).toEqual([]);
  });
});

// Unit-tests directs sur les helpers de backfill (sans passer par
// reconcilePendings). Verrouillent : (1) la sémantique du cutoff `<= cutoff`
// (off-by-one : un completedAt exactement égal au cutoff est SKIPPED, pas
// notifié) et (2) le mapping cancelled→info / failed→error sur les terminaux.
describe('backfillCompletedNotifs / backfillTerminalNotifs (direct)', () => {
  let storage: Record<string, string>;
  beforeEach(() => {
    storage = {};
    (globalThis as any).localStorage = {
      getItem: (k: string) => storage[k] ?? null,
      setItem: (k: string, v: string) => {
        storage[k] = v;
      },
      removeItem: (k: string) => {
        delete storage[k];
      },
    };
  });

  function makeCtx() {
    return {
      currentProfile: { id: 'profile-B' } as { id: string },
      backfillCompletedNotifs: helpers.backfillCompletedNotifs,
      backfillTerminalNotifs: helpers.backfillTerminalNotifs,
    };
  }

  it('backfillCompletedNotifs : cutoff exclut <= et inclut >', () => {
    const ctx = makeCtx();
    const cutoff = Date.parse('2026-04-26T10:00:00Z');
    const gens: any[] = [
      // <= cutoff : skipped
      { id: 'g-old', type: 'summary', completedAt: '2026-04-26T09:00:00Z' },
      // == cutoff : skipped (sémantique <=)
      { id: 'g-edge', type: 'flashcards', completedAt: '2026-04-26T10:00:00Z' },
      // > cutoff : notifié
      { id: 'g-new', type: 'quiz', completedAt: '2026-04-26T11:00:00Z' },
      // sans completedAt : skipped (legacy/pré-pending-lifecycle)
      { id: 'g-legacy', type: 'image' },
    ];

    ctx.backfillCompletedNotifs.call(ctx as any, gens, cutoff, 'profile-B', 'pid-X');

    const notifs = JSON.parse(storage['sf-profile-notifications'] ?? '{}')['profile-B'] ?? [];
    expect(notifs).toHaveLength(1);
    expect(notifs[0].eventKey).toBe('generation:g-new:completed');
    expect(notifs[0].messageKey).toBe('notif.generationDone');
    expect(notifs[0].type).toBe('success');
    expect(notifs[0].projectId).toBe('pid-X');
    expect(notifs[0].paramKeys.type).toBe('gen.quiz');
  });

  it('backfillTerminalNotifs : cancelled→info, failed→error, cutoff respecté', () => {
    const ctx = makeCtx();
    const cutoff = Date.parse('2026-04-26T10:00:00Z');
    const tracker: any[] = [
      // <= cutoff : skipped
      {
        id: 't-old',
        type: 'summary',
        status: 'failed',
        failureCode: 'internal_error',
        startedAt: '2026-04-26T08:00:00Z',
        completedAt: '2026-04-26T09:00:00Z',
      },
      // > cutoff, failed → error
      {
        id: 't-failed',
        type: 'quiz',
        status: 'failed',
        failureCode: 'quota_exceeded',
        startedAt: '2026-04-26T10:30:00Z',
        completedAt: '2026-04-26T11:00:00Z',
      },
      // > cutoff, cancelled → info
      {
        id: 't-cancelled',
        type: 'podcast',
        status: 'cancelled',
        failureCode: 'cancelled',
        startedAt: '2026-04-26T10:30:00Z',
        completedAt: '2026-04-26T11:30:00Z',
      },
      // status pending : skipped (pas de notif backfill pour les actifs)
      {
        id: 't-pending',
        type: 'image',
        status: 'pending',
        startedAt: '2026-04-26T11:00:00Z',
      },
    ];

    ctx.backfillTerminalNotifs.call(ctx as any, tracker, cutoff, 'profile-B', 'pid-Y');

    const notifs = JSON.parse(storage['sf-profile-notifications'] ?? '{}')['profile-B'] ?? [];
    expect(notifs).toHaveLength(2);
    const failed = notifs.find((n: any) => n.eventKey === 'generation:t-failed:failed');
    const cancelled = notifs.find((n: any) => n.eventKey === 'generation:t-cancelled:cancelled');
    expect(failed.messageKey).toBe('notif.generationFailed');
    expect(failed.type).toBe('error');
    expect(failed.paramKeys.type).toBe('gen.quiz');
    expect(cancelled.messageKey).toBe('notif.generationCancelled');
    expect(cancelled.type).toBe('info');
    expect(cancelled.paramKeys.type).toBe('gen.podcast');
  });

  it('backfillTerminalNotifs : étape annulée d’un lot Auto (interrompue, ou annulée avec lui) : rien', () => {
    const ctx = makeCtx();
    const cutoff = Date.parse('2026-04-26T10:00:00Z');
    const step = (id: string, status: string, failureCode: string): any => ({
      id,
      type: 'quiz',
      status,
      failureCode,
      runId: 'run-1',
      startedAt: '2026-04-26T10:30:00Z',
      completedAt: '2026-04-26T11:00:00Z',
    });
    const tracker = [
      step('s-cancelled', 'cancelled', 'cancelled'),
      step('s-failed', 'failed', 'refused'),
    ];

    ctx.backfillTerminalNotifs.call(ctx as any, tracker, cutoff, 'profile-B', 'pid-Y');

    const notifs = JSON.parse(storage['sf-profile-notifications'] ?? '{}')['profile-B'] ?? [];
    expect(notifs.map((n: any) => n.eventKey)).toEqual(['generation:s-failed:failed']);
  });
});

// --- mergeReconciledGenerations: merge completed gens missed by SSE drop ---
describe('mergeReconciledGenerations', () => {
  function makeCtx() {
    return {
      generations: [] as any[],
      upsertGenerationById(this: any, gen: any) {
        const idx = this.generations.findIndex((g: any) => g.id === gen.id);
        if (idx === -1) this.generations.push(gen);
        else this.generations[idx] = gen;
      },
      mergeReconciledGenerations: helpers.mergeReconciledGenerations,
    };
  }

  it('upserts completed gens with completedAt > cutoff', () => {
    const ctx = makeCtx();
    const cutoff = Date.parse('2026-04-26T10:00:00Z');
    const gens = [
      { id: 'g1', type: 'summary', completedAt: '2026-04-26T10:05:00Z' },
      { id: 'g2', type: 'quiz', completedAt: '2026-04-26T10:10:00Z' },
    ] as any[];

    ctx.mergeReconciledGenerations.call(ctx, gens, cutoff);

    expect(ctx.generations).toHaveLength(2);
    expect(
      ctx.generations.map((g: any) => g.id).sort((a: string, b: string) => a.localeCompare(b)),
    ).toEqual(['g1', 'g2']);
  });

  it('skips gens without completedAt (still pending)', () => {
    const ctx = makeCtx();
    const gens = [{ id: 'g1', type: 'summary' }] as any[];

    ctx.mergeReconciledGenerations.call(ctx, gens, 0);

    expect(ctx.generations).toEqual([]);
  });

  it('skips gens completed before or at cutoff (lastSeenAt watermark)', () => {
    const ctx = makeCtx();
    const cutoff = Date.parse('2026-04-26T10:00:00Z');
    const gens = [
      { id: 'old', type: 'quiz', completedAt: '2026-04-26T09:00:00Z' },
      { id: 'edge', type: 'summary', completedAt: '2026-04-26T10:00:00Z' },
    ] as any[];

    ctx.mergeReconciledGenerations.call(ctx, gens, cutoff);

    expect(ctx.generations).toEqual([]);
  });

  it('idempotent: existing gen by id is replaced not duplicated', () => {
    const ctx = makeCtx();
    ctx.generations = [
      { id: 'g1', type: 'summary', completedAt: '2026-04-26T10:05:00Z', stale: true },
    ];
    const gens = [
      { id: 'g1', type: 'summary', completedAt: '2026-04-26T10:05:00Z', stale: false },
    ] as any[];

    ctx.mergeReconciledGenerations.call(ctx, gens, 0);

    expect(ctx.generations).toHaveLength(1);
    expect(ctx.generations[0].stale).toBe(false);
  });
});

// --- navigateToNotification: bell click → goToView + selectProject + openGens ---
describe('navigateToNotification', () => {
  function makeCtx(currentProjectId: string | null = 'pid-1') {
    return {
      currentProfile: { id: 'profile-A' } as { id: string } | null,
      currentProjectId,
      openGens: {} as Record<string, boolean>,
      notificationsVersion: 0,
      goToView: vi.fn(),
      selectProject: vi.fn(async function (this: any, id: string) {
        this.currentProjectId = id;
      }),
      markNotificationRead: helpers.markNotificationRead,
      navigateToNotification: helpers.navigateToNotification,
    };
  }

  // Stub localStorage pour markRead (consultation du ledger sf-profile-notifications).
  beforeEach(() => {
    (globalThis as any).localStorage = {
      getItem: vi.fn(() => null),
      setItem: vi.fn(),
    };
  });

  it('completed: goToView + openGens + markRead (même projet)', async () => {
    const ctx = makeCtx('pid-1');
    const notif = {
      eventKey: 'generation:gid-1:completed' as EventKey,
      messageKey: 'notif.generationDone',
      paramKeys: { type: 'gen.summary' },
      type: 'success' as const,
      createdAt: '2026-04-26T10:00:00Z',
      read: false,
      projectId: 'pid-1',
    };

    await ctx.navigateToNotification.call(ctx as any, notif);

    expect(ctx.selectProject).not.toHaveBeenCalled();
    expect(ctx.goToView).toHaveBeenCalledWith('summary');
    expect(ctx.openGens['gid-1']).toBe(true);
    expect(ctx.notificationsVersion).toBe(1);
  });

  it('cross-project completed: selectProject AVANT goToView + openGens', async () => {
    const ctx = makeCtx('pid-current');
    const callOrder: string[] = [];
    ctx.selectProject = vi.fn(async function (this: any, id: string) {
      callOrder.push('selectProject:' + id);
      this.currentProjectId = id;
    });
    ctx.goToView = vi.fn(() => {
      callOrder.push('goToView');
    });
    const notif = {
      eventKey: 'generation:gid-2:completed' as EventKey,
      paramKeys: { type: 'gen.quiz-vocal' },
      type: 'success' as const,
      createdAt: '2026-04-26T10:00:00Z',
      read: false,
      projectId: 'pid-other',
    };

    await ctx.navigateToNotification.call(ctx as any, notif);

    expect(ctx.selectProject).toHaveBeenCalledWith('pid-other');
    expect(ctx.goToView).toHaveBeenCalledWith('quiz-vocal');
    expect(callOrder).toEqual(['selectProject:pid-other', 'goToView']);
    expect(ctx.openGens['gid-2']).toBe(true);
  });

  it('failed: markRead seul, pas de navigation', async () => {
    const ctx = makeCtx('pid-1');
    const notif = {
      eventKey: 'generation:gid-3:failed' as EventKey,
      paramKeys: { type: 'gen.image' },
      type: 'error' as const,
      createdAt: '2026-04-26T10:00:00Z',
      read: false,
      projectId: 'pid-1',
    };

    await ctx.navigateToNotification.call(ctx as any, notif);

    expect(ctx.selectProject).not.toHaveBeenCalled();
    expect(ctx.goToView).not.toHaveBeenCalled();
    expect(ctx.openGens['gid-3']).toBeUndefined();
    expect(ctx.notificationsVersion).toBe(1);
  });

  it('cancelled: markRead seul, pas de navigation', async () => {
    const ctx = makeCtx('pid-1');
    const notif = {
      eventKey: 'generation:gid-4:cancelled' as EventKey,
      paramKeys: { type: 'gen.podcast' },
      type: 'info' as const,
      createdAt: '2026-04-26T10:00:00Z',
      read: false,
      projectId: 'pid-1',
    };

    await ctx.navigateToNotification.call(ctx as any, notif);

    expect(ctx.selectProject).not.toHaveBeenCalled();
    expect(ctx.goToView).not.toHaveBeenCalled();
    expect(ctx.openGens['gid-4']).toBeUndefined();
  });

  it('eventKey legacy / corrompu: markRead silencieux, pas de navigation', async () => {
    const ctx = makeCtx('pid-1');
    const notif = {
      eventKey: 'something-else' as EventKey,
      type: 'info' as const,
      createdAt: '2026-04-26T10:00:00Z',
      read: false,
    };

    await ctx.navigateToNotification.call(ctx as any, notif);

    expect(ctx.selectProject).not.toHaveBeenCalled();
    expect(ctx.goToView).not.toHaveBeenCalled();
    expect(ctx.notificationsVersion).toBe(1);
  });

  it('completed sans paramKeys.type: openGens posé mais pas de goToView', async () => {
    const ctx = makeCtx('pid-1');
    const notif = {
      eventKey: 'generation:gid-5:completed' as EventKey,
      message: 'Legacy already-translated message',
      type: 'success' as const,
      createdAt: '2026-04-26T10:00:00Z',
      read: false,
      projectId: 'pid-1',
    };

    await ctx.navigateToNotification.call(ctx as any, notif);

    expect(ctx.goToView).not.toHaveBeenCalled();
    expect(ctx.openGens['gid-5']).toBe(true);
  });
});
