/**
 * Translate Legal Text -- Example
 *
 * Demonstrates translating a legal passage from English to Spanish
 * using the TranslationEngine with jurisdiction-specific glossary
 * lookup so that terms of art are translated correctly.
 */

import { TranslationEngine } from '../src/translation/engine';
import { GlossaryRegistry } from '../src/glossary/registry';

async function main() {
  // 1. Set up the glossary registry and load the California Spanish glossary
  const registry = new GlossaryRegistry();
  registry.addEntry({
    termEn: 'motion to dismiss',
    termTarget: 'mocion de desestimacion',
    category: 'civil-procedure',
    jurisdiction: 'CA',
  });
  registry.addEntry({
    termEn: 'restraining order',
    termTarget: 'orden de restriccion',
    category: 'family-law',
    jurisdiction: 'CA',
  });
  registry.addEntry({
    termEn: 'plaintiff',
    termTarget: 'demandante',
    category: 'general',
  });

  // 2. Create the translation engine with the registry
  const engine = new TranslationEngine({ glossaryRegistry: registry });

  // 3. Translate a legal passage
  const result = await engine.translate({
    text: 'The plaintiff filed a motion to dismiss. The court will review the restraining order at the next hearing.',
    sourceLang: 'en',
    targetLang: 'es',
    jurisdiction: 'CA',
  });

  // 4. Inspect the result
  console.log('Translated text:', result.translatedText);
  console.log('Confidence:', result.confidence);
  console.log('Glossary terms used:', result.glossaryTermsUsed);
  // Expected glossary terms: ["motion to dismiss", "restraining order", "plaintiff"]
}

main().catch(console.error);
