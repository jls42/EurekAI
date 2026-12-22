import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { promises as dns } from 'node:dns';
import {
  stripJsonMarkdown,
  safeParseJson,
  tryParseJson,
  retryTurns,
  unwrapJsonArray,
  extractAllText,
  timer,
  parseWebInput,
  fetchPageContent,
  assertSafeFetchUrl,
  getContent,
} from './index.js';
import { renderPageMarkdown } from './lightpanda.js';

vi.mock('./lightpanda.js', () => ({ renderPageMarkdown: vi.fn() }));

// IPs fixtures pour mock DNS — pas de vrai trafic.
/* eslint-disable sonarjs/no-hardcoded-ip */
const PUBLIC_IPV4 = '93.184.215.14'; // example.com (RFC2606 doc)
const PRIVATE_IPV4 = '10.0.0.5'; // RFC1918
const PUBLIC_IPV6 = '2606:4700:4700::1111'; // résolveur public
const PRIVATE_IPV6 = 'fd00::5'; // ULA (fc00::/7)
/* eslint-enable sonarjs/no-hardcoded-ip */

describe('getContent', () => {
  const response = (content: unknown) => ({ choices: [{ message: { content } }] });

  it('rend une réponse en chaîne telle quelle', () => {
    expect(getContent(response('{"a":1}'))).toBe('{"a":1}');
  });

  // Mesuré (mistral-large-latest, 2026-09-27) : avec toolChoice 'none', le texte arrive en
  // tableau de morceaux `[{ type: 'text', text }]`, qu'une lecture « chaîne seulement » vidait.
  it('concatène les morceaux de texte d’une réponse en tableau, raisonnement ignoré', () => {
    const chunks = [
      { type: 'thinking', thinking: [{ type: 'text', text: 'réflexion' }] },
      { type: 'text', text: 'Bon' },
      { text: 'jour' },
    ];
    expect(getContent(response(chunks))).toBe('Bonjour');
  });

  it('rend une chaîne vide sans contenu exploitable', () => {
    expect(getContent(response(null))).toBe('');
    expect(getContent(response([{ type: 'image_url', imageUrl: 'x' }, null, 42]))).toBe('');
    expect(getContent({ choices: [] })).toBe('');
  });
});

describe('stripJsonMarkdown', () => {
  it('retire les blocs ```json ```', () => {
    const input = '```json\n{"a":1}\n```';
    expect(stripJsonMarkdown(input)).toBe('{"a":1}');
  });

  it('laisse le texte sans markdown inchange', () => {
    expect(stripJsonMarkdown('{"b":2}')).toBe('{"b":2}');
  });

  it('gere une string vide', () => {
    expect(stripJsonMarkdown('')).toBe('');
  });
});

describe('safeParseJson', () => {
  it('parse du JSON valide', () => {
    expect(safeParseJson('{"x":1}')).toEqual({ x: 1 });
  });

  it('parse du JSON wrappe dans du markdown', () => {
    expect(safeParseJson('```json\n{"x":1}\n```')).toEqual({ x: 1 });
  });

  it('throw sur du JSON invalide', () => {
    expect(() => safeParseJson('not json')).toThrow();
  });
});

describe('tryParseJson', () => {
  it('parse du JSON valide, markdown compris', () => {
    expect(tryParseJson('```json\n{"x":1}\n```')).toEqual({ x: 1 });
  });

  it.each([
    ['tronqué', '{"items":[{"word":"a"'],
    ['vide', ''],
    ['texte d emballage', 'Voici le JSON : {"a":1}'],
  ])('JSON %s → null (pas d exception), avertissement journalisé', (_label, text) => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    try {
      expect(tryParseJson(text)).toBeNull();
      expect(warn).toHaveBeenCalledTimes(1);
    } finally {
      warn.mockRestore();
    }
  });

  it('relance toute erreur autre que SyntaxError', () => {
    expect(() => tryParseJson(undefined as unknown as string)).toThrow(TypeError);
  });

  it('null + unwrapJsonArray → [] : la validation du générateur déclenche le retry', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    try {
      expect(unwrapJsonArray(tryParseJson('[{"q":'))).toEqual([]);
    } finally {
      warn.mockRestore();
    }
  });
});

describe('retryTurns', () => {
  it('réponse non vide → tour assistant (texte brut) puis consigne de retry', () => {
    expect(retryTurns('{"items":[{"word":"a"', 'Recommence')).toEqual([
      { role: 'assistant', content: '{"items":[{"word":"a"' },
      { role: 'user', content: 'Recommence' },
    ]);
  });

  // L'API Mistral refuse en 400 un tour assistant au contenu vide (mesuré).
  it.each(['', '   ', '\n\t'])('réponse vide ou blanche %j → consigne de retry seule', (raw) => {
    expect(retryTurns(raw, 'Recommence')).toEqual([{ role: 'user', content: 'Recommence' }]);
  });
});

describe('unwrapJsonArray', () => {
  it('retourne un array direct', () => {
    expect(unwrapJsonArray([1, 2, 3])).toEqual([1, 2, 3]);
  });

  it('unwrap un objet {key: [...]}', () => {
    expect(unwrapJsonArray({ items: [1, 2] })).toEqual([1, 2]);
  });

  it('retourne [] pour un objet sans array', () => {
    expect(unwrapJsonArray({ a: 'b' })).toEqual([]);
  });

  it('retourne [] pour null', () => {
    expect(unwrapJsonArray(null)).toEqual([]);
  });
});

describe('extractAllText', () => {
  it('extrait les proprietes .text', () => {
    const result = extractAllText([{ text: 'hello' }, { text: 'world' }]);
    expect(result).toBe('hello\nworld');
  });

  it('extrait les proprietes .content string', () => {
    const result = extractAllText([{ content: 'bonjour' }]);
    expect(result).toBe('bonjour');
  });

  it('extrait recursivement les .content array', () => {
    const result = extractAllText([{ content: [{ text: 'nested' }] }]);
    expect(result).toBe('nested');
  });

  it('extrait recursivement les .outputs', () => {
    const result = extractAllText([{ outputs: [{ text: 'deep' }] }]);
    expect(result).toBe('deep');
  });

  it('extrait les .output string et array', () => {
    const result = extractAllText([{ output: 'direct' }, { output: [{ text: 'arr' }] }]);
    expect(result).toBe('direct\narr');
  });

  it('gere un array vide', () => {
    expect(extractAllText([])).toBe('');
  });
});

describe('parseWebInput', () => {
  it('extracts URLs from input', () => {
    const result = parseWebInput('https://example.com');
    expect(result.urls).toEqual(['https://example.com']);
    expect(result.searchQuery).toBe('');
  });

  it('extracts search query without URLs', () => {
    const result = parseWebInput('les energies renouvelables');
    expect(result.urls).toEqual([]);
    expect(result.searchQuery).toBe('les energies renouvelables');
  });

  it('separates URLs and search query', () => {
    const result = parseWebInput('https://a.com https://b.com les energies');
    expect(result.urls).toEqual(['https://a.com', 'https://b.com']);
    expect(result.searchQuery).toBe('les energies');
  });

  it('handles multiple URLs without keywords', () => {
    const result = parseWebInput('https://a.com https://b.com');
    expect(result.urls).toEqual(['https://a.com', 'https://b.com']);
    expect(result.searchQuery).toBe('');
  });

  it('handles http URLs', () => {
    const result = parseWebInput('http://old-site.org/page');
    expect(result.urls).toEqual(['http://old-site.org/page']);
  });

  it('handles empty input', () => {
    const result = parseWebInput('');
    expect(result.urls).toEqual([]);
    expect(result.searchQuery).toBe('');
  });

  it('handles URL with path and query params', () => {
    const result = parseWebInput('https://site.com/path?q=test&lang=fr');
    expect(result.urls).toEqual(['https://site.com/path?q=test&lang=fr']);
    expect(result.searchQuery).toBe('');
  });
});

describe('fetchPageContent', () => {
  beforeEach(() => {
    vi.spyOn(dns, 'lookup').mockResolvedValue([
      { address: PUBLIC_IPV4, family: 4 },
    ] as unknown as never);
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('extracts text from HTML using Readability', async () => {
    const html = `<html><head><title>Test</title></head><body>
      <nav>Menu</nav>
      <article><h1>Title</h1><p>${'Content paragraph. '.repeat(20)}</p></article>
      <footer>Footer</footer>
    </body></html>`;
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, text: () => Promise.resolve(html) }),
    );
    const result = await fetchPageContent('https://example.com');
    expect(result.text).toContain('Content paragraph');
    expect(result.text.length).toBeGreaterThan(200);
    expect(result.engine).toBe('readability');
    vi.unstubAllGlobals();
  });

  it('throws on HTTP error', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: false, status: 404, text: () => Promise.resolve('') }),
    );
    await expect(fetchPageContent('https://example.com/404')).rejects.toThrow('HTTP 404');
    vi.unstubAllGlobals();
  });

  it('returns engine readability when mode is readability', async () => {
    const html = `<html><body><article><p>${'Long content. '.repeat(20)}</p></article></body></html>`;
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, text: () => Promise.resolve(html) }),
    );
    const result = await fetchPageContent('https://example.com', 'readability');
    expect(result.engine).toBe('readability');
    vi.unstubAllGlobals();
  });

  it('returns engine readability in auto mode with sufficient content', async () => {
    const html = `<html><body><article><p>${'Enough content here. '.repeat(15)}</p></article></body></html>`;
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, text: () => Promise.resolve(html) }),
    );
    const result = await fetchPageContent('https://example.com', 'auto');
    expect(result.engine).toBe('readability');
    vi.unstubAllGlobals();
  });

  it('throws when readability mode returns empty content', async () => {
    const html = '<html><body><script>app.init()</script></body></html>';
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, text: () => Promise.resolve(html) }),
    );
    await expect(fetchPageContent('https://spa.example.com', 'readability')).rejects.toThrow(
      'Readability could not extract content',
    );
    vi.unstubAllGlobals();
  });

  it('returns short readability content in readability mode', async () => {
    const html = '<html><body><article><p>Short.</p></article></body></html>';
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, text: () => Promise.resolve(html) }),
    );
    const result = await fetchPageContent('https://example.com', 'readability');
    expect(result.engine).toBe('readability');
    expect(result.text).toContain('Short');
    vi.unstubAllGlobals();
  });

  describe('relais par Lightpanda', () => {
    const SHORT_PAGE = '<html><body><article><p>Short.</p></article></body></html>';
    const EMPTY_PAGE = '<html><body><script>app.init()</script></body></html>';
    const stubPage = (html: string): void => {
      vi.stubGlobal(
        'fetch',
        vi.fn().mockResolvedValue({ ok: true, text: () => Promise.resolve(html) }),
      );
    };
    const missingBinary = new Error('Lightpanda binary not found');

    beforeEach(() => {
      vi.mocked(renderPageMarkdown).mockReset();
      vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    });
    afterEach(() => {
      vi.unstubAllGlobals();
    });

    it('prend le relais en mode auto quand la page a peu de texte', async () => {
      stubPage(SHORT_PAGE);
      vi.mocked(renderPageMarkdown).mockResolvedValue('Contenu rendu');
      const result = await fetchPageContent('https://spa.example.com/a?b=1', 'auto');
      expect(result).toEqual({ text: 'Contenu rendu', engine: 'lightpanda' });
      expect(renderPageMarkdown).toHaveBeenCalledWith('https://spa.example.com/a?b=1');
    });

    it('garde le texte court, et journalise, quand Lightpanda échoue', async () => {
      stubPage(SHORT_PAGE);
      vi.mocked(renderPageMarkdown).mockRejectedValue(missingBinary);
      const result = await fetchPageContent('https://spa.example.com', 'auto');
      expect(result.engine).toBe('readability');
      expect(result.text).toContain('Short');
      expect(console.warn).toHaveBeenCalledOnce();
    });

    it('échoue quand aucun des deux n’a de texte', async () => {
      stubPage(EMPTY_PAGE);
      vi.mocked(renderPageMarkdown).mockRejectedValue(missingBinary);
      await expect(fetchPageContent('https://spa.example.com', 'auto')).rejects.toThrow(
        'Could not extract content from page',
      );
    });

    it('remonte l’échec en mode lightpanda, sans passer par Readability', async () => {
      stubPage(SHORT_PAGE);
      vi.mocked(renderPageMarkdown).mockRejectedValue(missingBinary);
      await expect(fetchPageContent('https://spa.example.com', 'lightpanda')).rejects.toThrow(
        missingBinary,
      );
      expect(fetch).not.toHaveBeenCalled();
    });

    it('n’appelle jamais Lightpanda pour une adresse privée', async () => {
      await expect(fetchPageContent('http://127.0.0.1/x', 'lightpanda')).rejects.toThrow(
        'IP privee',
      );
      expect(renderPageMarkdown).not.toHaveBeenCalled();
    });
  });
});

describe('assertSafeFetchUrl', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('rejette les URL invalides', async () => {
    await expect(assertSafeFetchUrl('pas une url')).rejects.toThrow('URL invalide');
  });

  it('rejette les protocoles non http(s)', async () => {
    await expect(assertSafeFetchUrl('file:///etc/passwd')).rejects.toThrow('Protocole');
    await expect(assertSafeFetchUrl('ftp://example.com')).rejects.toThrow('Protocole');
    await expect(assertSafeFetchUrl('gopher://example.com')).rejects.toThrow('Protocole');
  });

  it('rejette localhost et IPs de loopback', async () => {
    await expect(assertSafeFetchUrl('http://localhost/x')).rejects.toThrow();
    await expect(assertSafeFetchUrl('http://127.0.0.1/x')).rejects.toThrow('IP privee');
    await expect(assertSafeFetchUrl('http://[::1]/x')).rejects.toThrow('IP privee');
    await expect(assertSafeFetchUrl('http://[::ffff:127.0.0.1]/x')).rejects.toThrow('IP privee');
  });

  it('rejette les IPs privees RFC 1918', async () => {
    await expect(assertSafeFetchUrl('http://10.0.0.1/x')).rejects.toThrow('IP privee');
    await expect(assertSafeFetchUrl('http://192.168.1.1/x')).rejects.toThrow('IP privee');
    await expect(assertSafeFetchUrl('http://172.16.0.1/x')).rejects.toThrow('IP privee');
  });

  it('rejette les endpoints metadata cloud', async () => {
    await expect(assertSafeFetchUrl('http://169.254.169.254/latest/meta-data/')).rejects.toThrow();
    await expect(assertSafeFetchUrl('http://metadata.google.internal/')).rejects.toThrow();
  });

  it('rejette les IPs reservees benchmark', async () => {
    await expect(assertSafeFetchUrl('http://198.18.0.1/x')).rejects.toThrow('IP privee');
  });

  it('rejette les TLD internes', async () => {
    vi.spyOn(dns, 'lookup').mockResolvedValue([
      { address: PUBLIC_IPV4, family: 4 },
    ] as unknown as never);
    await expect(assertSafeFetchUrl('http://server.local/x')).rejects.toThrow('Hostname interdit');
    await expect(assertSafeFetchUrl('http://api.internal/x')).rejects.toThrow('Hostname interdit');
  });

  it('rejette un hostname qui resout vers une IP privee', async () => {
    vi.spyOn(dns, 'lookup').mockResolvedValue([
      { address: PRIVATE_IPV4, family: 4 },
    ] as unknown as never);
    await expect(assertSafeFetchUrl('http://evil.example.com/x')).rejects.toThrow('IP privee');
  });

  it('rejette un hostname dont une des adresses résolues est une IPv6 privee', async () => {
    vi.spyOn(dns, 'lookup').mockResolvedValue([
      { address: PUBLIC_IPV4, family: 4 },
      { address: PRIVATE_IPV6, family: 6 },
    ] as unknown as never);
    await expect(assertSafeFetchUrl('http://evil.example.com/x')).rejects.toThrow('IP privee');
  });

  it('accepte un hostname qui resout vers une IPv6 publique', async () => {
    vi.spyOn(dns, 'lookup').mockResolvedValue([
      { address: PUBLIC_IPV6, family: 6 },
    ] as unknown as never);
    const url = await assertSafeFetchUrl('https://example.com/');
    expect(url.hostname).toBe('example.com');
  });

  it('rejette un hostname que le DNS ne resout pas', async () => {
    vi.spyOn(dns, 'lookup').mockRejectedValue(new Error('ENOTFOUND'));
    await expect(assertSafeFetchUrl('http://inconnu.example.com/x')).rejects.toThrow(
      'Resolution DNS impossible',
    );
  });

  it('accepte une URL https publique', async () => {
    // eslint-disable-next-line sonarjs/no-hardcoded-ip -- example.com public IP (test fixture)
    vi.spyOn(dns, 'lookup').mockResolvedValue([
      { address: PUBLIC_IPV4, family: 4 },
    ] as unknown as never);
    const url = await assertSafeFetchUrl('https://example.com/path?q=1');
    expect(url.hostname).toBe('example.com');
  });
});

describe('timer', () => {
  it('retourne une fonction', () => {
    const stop = timer();
    expect(typeof stop).toBe('function');
  });

  it('retourne un temps >= 0', () => {
    const stop = timer();
    const elapsed = stop();
    expect(elapsed).toBeGreaterThanOrEqual(0);
  });
});
