import { dump } from '@lightpanda/browser';

// Une page bloquée (boucle JavaScript infinie) n'est arrêtée par rien d'autre : l'attente de
// Lightpanda (5 s par défaut) ne borne que le réseau et les minuteries.
const RENDER_TIMEOUT_MS = 20_000;

/**
 * Rend une page en markdown dans Lightpanda (navigateur sans écran), JavaScript exécuté.
 *
 * SEUL point d'appel de la bibliothèque : ces options portent la sécurité, cf.
 * `.claude/rules/security-sast.md`.
 * - `blockPrivateNetworks` : la page exécute son propre code et suit ses redirections, que
 *   `assertSafeFetchUrl` ne voit pas (elle ne juge que l'adresse de départ).
 * - `LIGHTPANDA_DISABLE_TELEMETRY` : les statistiques d'usage partent par défaut.
 * - `--wait-until done` : au défaut (`load`), une page qui charge son texte par `fetch` est rendue
 *   vide (mesuré le 2026-12-22 : 0 page sur 6, contre 6 sur 6).
 *
 * Rejette si le programme manque, si la page échoue ou si elle est vide (une page qui ne répond pas
 * donne une chaîne vide, sans erreur).
 */
export async function renderPageMarkdown(url: string): Promise<string> {
  const markdown = await dump(url, {
    format: 'markdown',
    blockPrivateNetworks: true,
    timeout: RENDER_TIMEOUT_MS,
    env: { LIGHTPANDA_DISABLE_TELEMETRY: 'true' },
    args: ['--wait-until', 'done'],
  });
  const text = markdown.trim();
  if (!text) throw new Error('Lightpanda could not extract content');
  return text;
}
