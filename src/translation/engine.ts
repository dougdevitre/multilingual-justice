/**
 * Translation Engine
 *
 * Core translation service that handles real-time legal text translation.
 * Unlike general-purpose translators, this engine integrates with
 * jurisdiction-specific legal glossaries to ensure terms of art are
 * translated correctly (e.g., "motion to dismiss" uses the proper
 * legal term in Spanish, not a literal word-for-word translation).
 */

import type { GlossaryRegistry, GlossaryEntry } from '../glossary/registry';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface TranslationRequest {
  /** Source text to translate */
  text: string;
  /** ISO 639-1 source language code (e.g. "en") */
  sourceLang: string;
  /** ISO 639-1 target language code (e.g. "es") */
  targetLang: string;
  /** Optional jurisdiction for glossary selection (e.g. "CA", "NY") */
  jurisdiction?: string;
  /** Optional explicit glossary ID to use instead of auto-selection */
  glossaryId?: string;
}

export interface TranslationResult {
  /** The translated text */
  translatedText: string;
  /** Detected or confirmed source language */
  sourceLang: string;
  /** Target language used */
  targetLang: string;
  /** Glossary terms that were applied during translation */
  glossaryTermsUsed: string[];
  /** Confidence score 0-1 (1 = high confidence) */
  confidence: number;
}

export interface TranslationEngineOptions {
  /** Glossary registry to use for term lookup */
  glossaryRegistry?: GlossaryRegistry;
  /** Minimum confidence to accept a translation without flagging */
  confidenceThreshold?: number;
  /** Enable back-translation quality check (slower but more accurate) */
  backTranslationCheck?: boolean;
}

/* ------------------------------------------------------------------ */
/*  Engine                                                             */
/* ------------------------------------------------------------------ */

export class TranslationEngine {
  private readonly registry: GlossaryRegistry | null;
  private readonly confidenceThreshold: number;
  private readonly backTranslationCheck: boolean;

  constructor(options: TranslationEngineOptions = {}) {
    this.registry = options.glossaryRegistry ?? null;
    this.confidenceThreshold = options.confidenceThreshold ?? 0.75;
    this.backTranslationCheck = options.backTranslationCheck ?? false;
  }

  /**
   * Translate text with glossary-aware term replacement.
   *
   * The pipeline:
   * 1. Scan source text for known glossary terms
   * 2. Replace matched terms with anchored placeholders
   * 3. Send remaining text to base translation provider
   * 4. Re-insert glossary translations at anchor positions
   * 5. Optionally back-translate and score confidence
   */
  async translate(request: TranslationRequest): Promise<TranslationResult> {
    const { text, sourceLang, targetLang, jurisdiction } = request;

    // Step 1 — find glossary terms in the source text
    const matchedTerms = this.findGlossaryTerms(text, targetLang, jurisdiction);
    const glossaryTermsUsed = matchedTerms.map((m) => m.termEn);

    // Step 2 — replace glossary terms with placeholders
    let processedText = text;
    const replacements = new Map<string, string>();

    matchedTerms.forEach((entry, i) => {
      const placeholder = `__GLOSS_${i}__`;
      processedText = processedText.replace(
        new RegExp(this.escapeRegex(entry.termEn), 'gi'),
        placeholder,
      );
      replacements.set(placeholder, entry.termTarget);
    });

    // Step 3 — translate the remaining text (delegate to provider)
    let translated = await this.callTranslationProvider(
      processedText,
      sourceLang,
      targetLang,
    );

    // Step 4 — re-insert glossary translations
    for (const [placeholder, term] of replacements) {
      translated = translated.replace(new RegExp(placeholder, 'g'), term);
    }

    // Step 5 — score confidence
    let confidence = this.estimateConfidence(text, translated, glossaryTermsUsed);

    if (this.backTranslationCheck) {
      const backResult = await this.callTranslationProvider(
        translated,
        targetLang,
        sourceLang,
      );
      confidence = this.compareBackTranslation(text, backResult, confidence);
    }

    return {
      translatedText: translated,
      sourceLang,
      targetLang,
      glossaryTermsUsed,
      confidence,
    };
  }

  /** Detect the language of a given text */
  async detectLanguage(_text: string): Promise<{ lang: string; confidence: number }> {
    // TODO: integrate language detection provider
    return { lang: 'en', confidence: 0.95 };
  }

  /* ---- private helpers ---- */

  private findGlossaryTerms(
    text: string,
    targetLang: string,
    jurisdiction?: string,
  ): GlossaryEntry[] {
    if (!this.registry) return [];
    const entries = this.registry.list(targetLang, jurisdiction);
    const lowerText = text.toLowerCase();
    return entries.filter((e) => lowerText.includes(e.termEn.toLowerCase()));
  }

  private async callTranslationProvider(
    text: string,
    _sourceLang: string,
    _targetLang: string,
  ): Promise<string> {
    // TODO: plug in real provider (Google Translate, DeepL, etc.)
    return text; // passthrough stub
  }

  private estimateConfidence(
    _source: string,
    _translated: string,
    glossaryTerms: string[],
  ): number {
    // Heuristic: more glossary terms matched -> higher confidence
    const base = 0.7;
    const boost = Math.min(glossaryTerms.length * 0.05, 0.25);
    return Math.min(base + boost, 1);
  }

  private compareBackTranslation(
    original: string,
    backTranslated: string,
    currentConfidence: number,
  ): number {
    // Simple word overlap ratio as a sanity check
    const origWords = new Set(original.toLowerCase().split(/\s+/));
    const backWords = backTranslated.toLowerCase().split(/\s+/);
    const overlap = backWords.filter((w) => origWords.has(w)).length;
    const ratio = overlap / origWords.size;
    return (currentConfidence + ratio) / 2;
  }

  private escapeRegex(str: string): string {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
}
