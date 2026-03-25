/**
 * Glossary Registry
 *
 * Central registry for legal glossaries across languages and
 * jurisdictions. Manages glossary metadata, versioning, and
 * lookup. Each glossary maps legal terms from English to a
 * target language with jurisdiction-specific variants.
 */

export interface GlossaryEntry {
  termEn: string;
  termTarget: string;
  definition?: string;
  jurisdiction?: string;
  category: string;
}

export interface GlossaryMeta {
  id: string;
  language: string;
  jurisdiction: string;
  version: string;
  entryCount: number;
}

export function listGlossaries(): GlossaryMeta[] {
  // TODO: Implement glossary registry with versioning
  return [];
}

export function lookupTerm(_term: string, _language: string, _jurisdiction?: string): GlossaryEntry | null {
  // TODO: Implement term lookup across glossaries
  return null;
}
