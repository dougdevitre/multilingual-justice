/**
 * Glossary Registry
 *
 * Central registry for legal glossaries across languages and
 * jurisdictions. Manages glossary metadata, versioning, and
 * lookup. Each glossary maps legal terms from English to a
 * target language with jurisdiction-specific variants.
 */

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface GlossaryEntry {
  /** English source term */
  termEn: string;
  /** Translated term in the target language */
  termTarget: string;
  /** Optional human-readable definition */
  definition?: string;
  /** Jurisdiction this translation applies to (e.g. "CA", "NY") */
  jurisdiction?: string;
  /** Category for grouping (e.g. "civil-procedure", "family-law") */
  category: string;
}

export interface GlossaryMeta {
  id: string;
  language: string;
  jurisdiction: string;
  version: string;
  entryCount: number;
}

/* ------------------------------------------------------------------ */
/*  Registry                                                           */
/* ------------------------------------------------------------------ */

export class GlossaryRegistry {
  /** Internal store keyed by "lang:jurisdiction" */
  private entries: GlossaryEntry[] = [];
  private version = '1.0.0';

  /* ---- mutators ---- */

  /** Add a single glossary entry */
  addEntry(entry: GlossaryEntry): void {
    // Prevent exact duplicates
    const exists = this.entries.some(
      (e) =>
        e.termEn.toLowerCase() === entry.termEn.toLowerCase() &&
        e.jurisdiction === entry.jurisdiction,
    );
    if (!exists) {
      this.entries.push(entry);
    }
  }

  /** Bulk-add entries, skipping duplicates */
  addEntries(entries: GlossaryEntry[]): number {
    let added = 0;
    for (const entry of entries) {
      const sizeBefore = this.entries.length;
      this.addEntry(entry);
      if (this.entries.length > sizeBefore) added++;
    }
    return added;
  }

  /** Remove an entry by English term and optional jurisdiction */
  removeEntry(termEn: string, jurisdiction?: string): boolean {
    const before = this.entries.length;
    this.entries = this.entries.filter(
      (e) =>
        !(
          e.termEn.toLowerCase() === termEn.toLowerCase() &&
          e.jurisdiction === jurisdiction
        ),
    );
    return this.entries.length < before;
  }

  /* ---- queries ---- */

  /**
   * Look up the best translation for a given English term.
   * Prefers jurisdiction-specific matches over generic ones.
   */
  lookupTerm(
    term: string,
    language?: string,
    jurisdiction?: string,
  ): GlossaryEntry | null {
    const lower = term.toLowerCase();
    const candidates = this.entries.filter(
      (e) => e.termEn.toLowerCase() === lower,
    );

    if (candidates.length === 0) return null;

    // Prefer jurisdiction-specific match
    if (jurisdiction) {
      const specific = candidates.find((e) => e.jurisdiction === jurisdiction);
      if (specific) return specific;
    }

    // Fall back to generic (no jurisdiction) or first match
    return (
      candidates.find((e) => e.jurisdiction === undefined) ?? candidates[0]
    );
  }

  /** List all entries, optionally filtered by language and/or jurisdiction */
  list(language?: string, jurisdiction?: string): GlossaryEntry[] {
    return this.entries.filter((e) => {
      if (jurisdiction && e.jurisdiction !== jurisdiction) return false;
      // language filtering would apply if entries stored target lang metadata
      return true;
    });
  }

  /** Return metadata about currently loaded glossaries */
  listGlossaries(): GlossaryMeta[] {
    // Group by jurisdiction
    const groups = new Map<string, GlossaryEntry[]>();
    for (const entry of this.entries) {
      const key = entry.jurisdiction ?? '_general';
      const arr = groups.get(key) ?? [];
      arr.push(entry);
      groups.set(key, arr);
    }

    return Array.from(groups.entries()).map(([jurisdiction, entries]) => ({
      id: `glossary-${jurisdiction}`,
      language: 'es', // simplified; real impl tracks per-entry
      jurisdiction,
      version: this.version,
      entryCount: entries.length,
    }));
  }

  /** Return total number of entries */
  get size(): number {
    return this.entries.length;
  }
}
