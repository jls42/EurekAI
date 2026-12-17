/* eslint-disable @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-assignment, no-unused-vars, @typescript-eslint/no-unused-vars -- Codacy lance ESLint sans resolution de types : resolvePricing() est error-typé et le param type-only de TranslateFn est vu unused (faux positifs) ; couvert par lint:ci local type-aware */
import { resolvePricing, usdPerMinute } from '@helpers/pricing';

/** Fonction de traduction minimale (clé → texte). Compatible avec le `t` d'AppContext. */
type TranslateFn = (key: string) => string;

// Prix au million de tokens : 2 décimales, 3 quand le tarif en a besoin (Mistral 5 Nano, 0,105 $ :
// `toFixed(2)` affichait 0.10).
const TOKEN_PRICE = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 3,
});

/**
 * Libellé tarifaire lisible pour un modèle, dérivé de `MODEL_PRICING` (source de vérité unique).
 * Seul le suffixe d'unité est traduit ; les montants viennent du pricing → zéro duplication de
 * prix dans l'i18n.
 */
export function modelPriceLabel(modelId: string, t: TranslateFn): string {
  const pricing = resolvePricing(modelId);
  if (!pricing) return t('settings.priceUnknown');
  switch (pricing.unit) {
    case 'tokens':
      return `$${TOKEN_PRICE.format(pricing.inputPerMillion)} / $${TOKEN_PRICE.format(pricing.outputPerMillion)} ${t('settings.perMTokens')}`;
    case 'pages':
      return `$${pricing.inputPerMillion / 1000} ${t('settings.perKPages')}`;
    case 'characters':
      return `$${pricing.inputPerMillion} ${t('settings.perMChars')}`;
    case 'audio-seconds':
      // Prix STT annoncé par minute (sélecteur « Transcription ») : 4 décimales, comme la ligne de
      // coût (« $0.0035/min », helpers/cost-calc.ts).
      return `$${usdPerMinute(pricing).toFixed(4)} ${t('settings.perMinute')}`;
    default: {
      // Exhaustivité compile-time : une nouvelle BillingUnit casse ce `never` et force
      // un case explicite — évite un "tarif indisponible" silencieux sur un modèle pourtant tarifé.
      const _exhaustive: never = pricing.unit;
      return _exhaustive;
    }
  }
}
