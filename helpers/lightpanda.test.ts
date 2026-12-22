import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { renderPageMarkdown } from './lightpanda.js';

// Vraie bibliothèque, faux programme : il écrit ce qu'il reçoit (statistiques, puis un argument par
// ligne), ce qui vérifie l'appel réel sans réseau ni navigateur.
const REPORT_CALL = 'printf "%s\\n" "telemetrie=$LIGHTPANDA_DISABLE_TELEMETRY" "$@"';

describe('renderPageMarkdown', () => {
  let dir: string;
  const useProgram = (script: string): void => {
    const path = join(dir, 'lightpanda');
    writeFileSync(path, `#!/bin/sh\n${script}\n`, { mode: 0o700 });
    vi.stubEnv('LIGHTPANDA_EXECUTABLE_PATH', path);
  };

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'eurekai-lightpanda-'));
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    rmSync(dir, { recursive: true, force: true });
  });

  it('bloque le réseau local, coupe les statistiques et attend la fin du chargement', async () => {
    useProgram(REPORT_CALL);
    const lines = (await renderPageMarkdown('https://example.com/')).split('\n');
    expect(lines).toContain('telemetrie=true');
    expect(lines).toContain('--block-private-networks');
    expect(lines[lines.indexOf('--dump') + 1]).toBe('markdown');
    expect(lines[lines.indexOf('--wait-until') + 1]).toBe('done');
  });

  it('borne la durée des scripts et la taille du texte', async () => {
    useProgram(REPORT_CALL);
    const lines = (await renderPageMarkdown('https://example.com/')).split('\n');
    expect(lines[lines.indexOf('--terminate-ms') + 1]).toBe('15000');
    expect(lines[lines.indexOf('--dump-max-bytes') + 1]).toBe('2000000');
  });

  // La 1.6.0 collait l'adresse dans une ligne de commande : le shell l'interprétait.
  it('transmet l’adresse telle quelle, sans interprétation par un shell', async () => {
    useProgram(REPORT_CALL);
    const url = 'https://example.com/?a=$(echo${IFS}x)&b=`id`;c|d';
    expect((await renderPageMarkdown(url)).split('\n')).toContain(url);
  });

  // La 1.6.0 appelait process.exit(1) : tout le serveur s'arrêtait.
  it('rejette quand le programme manque, sans arrêter le processus', async () => {
    const exit = vi.spyOn(process, 'exit').mockImplementation(() => undefined as never);
    vi.stubEnv('LIGHTPANDA_EXECUTABLE_PATH', join(dir, 'absent'));
    await expect(renderPageMarkdown('https://example.com/')).rejects.toThrow('not found');
    expect(exit).not.toHaveBeenCalled();
    exit.mockRestore();
  });

  it('rejette quand le programme échoue', async () => {
    useProgram('echo "err=CouldntConnect" >&2; exit 1');
    await expect(renderPageMarkdown('https://example.com/')).rejects.toThrow('CouldntConnect');
  });

  it('rejette une page vide (serveur qui ne répond pas)', async () => {
    useProgram('echo');
    await expect(renderPageMarkdown('https://example.com/')).rejects.toThrow(
      'could not extract content',
    );
  });
});
