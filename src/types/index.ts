/**
 * Shared Type Definitions
 *
 * Common types used across the Multilingual Justice Engine.
 * Defines interfaces for language configuration, translation
 * options, and glossary structures.
 */

/** Supported language codes (ISO 639-1) */
export type LanguageCode = string;

/** Translation direction */
export interface LanguagePair {
  source: LanguageCode;
  target: LanguageCode;
}

/** Jurisdiction identifier for glossary selection */
export type JurisdictionId = string;

/** Configuration for the translation service */
export interface TranslationConfig {
  defaultSourceLang: LanguageCode;
  defaultTargetLang: LanguageCode;
  jurisdiction?: JurisdictionId;
  enableVoice: boolean;
  enableGlossaryHighlights: boolean;
  qualityCheckThreshold: number;
}

/** Supported input/output modalities */
export type Modality = 'text' | 'voice' | 'document';
