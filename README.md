![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)
![Contributions Welcome](https://img.shields.io/badge/contributions-welcome-brightgreen.svg)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)

# Multilingual Justice Engine

**Break the language barrier**

## The Problem

Language is one of the largest barriers to justice in America. Over 25 million people in the US have limited English proficiency, yet court systems overwhelmingly operate in English only. Existing translation tools fail on legal terminology -- translating "motion to dismiss" literally rather than using the correct legal term in the target language. There are no standardized legal glossaries across languages, court interpreters are scarce and expensive, and voice interfaces for non-English speakers are virtually nonexistent.

## The Solution

A real-time translation engine built specifically for legal contexts. Legal-specific glossaries ensure that terms of art are translated correctly, not literally. Voice and text support meets users where they are. ADA-compliant multilingual UI ensures that language access does not come at the cost of accessibility. Jurisdiction-specific glossaries handle the reality that legal terminology varies not just by language, but by state and court system.

```mermaid
graph LR
    subgraph "Input"
        Text
        Voice
        Document
    end

    subgraph "Processing"
        LD["Language Detection"]
        TE["Translation Engine"]
        GL["Legal Glossary Layer"]
        QC["Quality Check"]
    end

    subgraph "Output"
        TextOut["Text"]
        VoiceOut["Voice"]
        DocOut["Document"]
        GS["Glossary Sidebar"]
    end

    Text --> LD
    Voice --> LD
    Document --> LD
    LD --> TE
    GL --> TE
    TE --> QC
    QC --> TextOut
    QC --> VoiceOut
    QC --> DocOut
    QC --> GS
```

## Who This Helps

- **Non-English speakers in court** -- litigants, witnesses, and family members who need to understand proceedings and paperwork
- **Immigrant communities** -- people navigating a legal system in a language they are still learning
- **Court interpreters** -- professionals who can use the glossary and translation tools to improve consistency and speed
- **Legal aid organizations** -- serving diverse populations across dozens of languages with limited interpreter budgets

## Features

- Real-time legal translation with context-aware accuracy
- Jurisdiction-specific legal glossaries per language pair
- Voice input and output for accessibility and convenience
- ADA/WCAG compliant multilingual UI
- Document translation for court forms and filings
- 20+ language support with community-driven glossary contributions

## Quick Start

```bash
npm install @justice-os/multilingual-justice
```

```ts
import { TranslationEngine } from '@justice-os/multilingual-justice';
import { GlossaryRegistry } from '@justice-os/multilingual-justice/glossary';

// Set up a glossary with jurisdiction-specific legal terms
const registry = new GlossaryRegistry();
registry.addEntry({
  termEn: 'motion to dismiss',
  termTarget: 'mocion de desestimacion',
  category: 'civil-procedure',
  jurisdiction: 'CA',
});

// Translate legal text with glossary awareness
const engine = new TranslationEngine({ glossaryRegistry: registry });
const result = await engine.translate({
  text: 'The plaintiff filed a motion to dismiss.',
  sourceLang: 'en',
  targetLang: 'es',
  jurisdiction: 'CA',
});

console.log(result.translatedText);
console.log(result.glossaryTermsUsed); // ["motion to dismiss"]
```

See [`examples/translate-legal-text.ts`](./examples/translate-legal-text.ts) for a full working example.

## Development

```bash
git clone https://github.com/dougdevitre/multilingual-justice.git
cd multilingual-justice
npm install
npm run dev       # Start Next.js dev server
npm run test      # Run tests
npm run build     # Build for production
```

## Roadmap

| Feature | Status |
|---------|--------|
| TranslationEngine with glossary integration | Done |
| GlossaryRegistry with jurisdiction support | Done |
| Voice input (speech-to-text) pipeline | In Progress |
| Back-translation quality checker | In Progress |
| Community glossary contribution portal | Planned |
| Document (PDF/form) translation adapter | Planned |

## License

MIT -- see [LICENSE](./LICENSE) for details.

---

## Justice OS Ecosystem

This repository is part of the **Justice OS** open-source ecosystem — 32 interconnected projects building the infrastructure for accessible justice technology.

### Core System Layer
| Repository | Description |
|-----------|-------------|
| [justice-os](https://github.com/dougdevitre/justice-os) | Core modular platform — the foundation |
| [justice-api-gateway](https://github.com/dougdevitre/justice-api-gateway) | Interoperability layer for courts |
| [legal-identity-layer](https://github.com/dougdevitre/legal-identity-layer) | Universal legal identity and auth |
| [case-continuity-engine](https://github.com/dougdevitre/case-continuity-engine) | Never lose case history across systems |
| [offline-justice-sync](https://github.com/dougdevitre/offline-justice-sync) | Works without internet — local-first sync |

### User Experience Layer
| Repository | Description |
|-----------|-------------|
| [justice-navigator](https://github.com/dougdevitre/justice-navigator) | Google Maps for legal problems |
| [mobile-court-access](https://github.com/dougdevitre/mobile-court-access) | Mobile-first court access kit |
| [cognitive-load-ui](https://github.com/dougdevitre/cognitive-load-ui) | Design system for stressed users |
| [multilingual-justice](https://github.com/dougdevitre/multilingual-justice) | Real-time legal translation |
| [voice-legal-interface](https://github.com/dougdevitre/voice-legal-interface) | Justice without reading or typing |
| [legal-plain-language](https://github.com/dougdevitre/legal-plain-language) | Turn legalese into human language |

### AI + Intelligence Layer
| Repository | Description |
|-----------|-------------|
| [vetted-legal-ai](https://github.com/dougdevitre/vetted-legal-ai) | RAG engine with citation validation |
| [justice-knowledge-graph](https://github.com/dougdevitre/justice-knowledge-graph) | Open data layer for laws and procedures |
| [legal-ai-guardrails](https://github.com/dougdevitre/legal-ai-guardrails) | AI safety SDK for justice use |
| [emotional-intelligence-ai](https://github.com/dougdevitre/emotional-intelligence-ai) | Reduce conflict, improve outcomes |
| [ai-reasoning-engine](https://github.com/dougdevitre/ai-reasoning-engine) | Show your work for AI decisions |

### Infrastructure + Trust Layer
| Repository | Description |
|-----------|-------------|
| [evidence-vault](https://github.com/dougdevitre/evidence-vault) | Privacy-first secure evidence storage |
| [court-notification-engine](https://github.com/dougdevitre/court-notification-engine) | Smart deadline and hearing alerts |
| [justice-analytics](https://github.com/dougdevitre/justice-analytics) | Bias detection and disparity dashboards |
| [evidence-timeline](https://github.com/dougdevitre/evidence-timeline) | Evidence timeline builder |

### Tools + Automation Layer
| Repository | Description |
|-----------|-------------|
| [court-doc-engine](https://github.com/dougdevitre/court-doc-engine) | TurboTax for legal filings |
| [justice-workflow-engine](https://github.com/dougdevitre/justice-workflow-engine) | Zapier for legal processes |
| [pro-se-toolkit](https://github.com/dougdevitre/pro-se-toolkit) | Self-represented litigant tools |
| [justice-score-engine](https://github.com/dougdevitre/justice-score-engine) | Access-to-justice measurement |
| [justice-app-generator](https://github.com/dougdevitre/justice-app-generator) | No-code builder for justice tools |

### Quality + Testing Layer
| Repository | Description |
|-----------|-------------|
| [justice-persona-simulator](https://github.com/dougdevitre/justice-persona-simulator) | Test products against real human realities |
| [justice-experiment-lab](https://github.com/dougdevitre/justice-experiment-lab) | A/B testing for justice outcomes |

### Adoption Layer
| Repository | Description |
|-----------|-------------|
| [digital-literacy-sim](https://github.com/dougdevitre/digital-literacy-sim) | Digital literacy simulator |
| [legal-resource-discovery](https://github.com/dougdevitre/legal-resource-discovery) | Find the right help instantly |
| [court-simulation-sandbox](https://github.com/dougdevitre/court-simulation-sandbox) | Practice before the real thing |
| [justice-components](https://github.com/dougdevitre/justice-components) | Reusable component library |
| [justice-dev-starter-kit](https://github.com/dougdevitre/justice-dev-starter-kit) | Ultimate boilerplate for justice tech builders |

> Built with purpose. Open by design. Justice for all.


---

### ⚠️ Disclaimer

This project is provided for **informational and educational purposes only** and does **not** constitute legal advice, legal representation, or an attorney-client relationship. No warranty is made regarding accuracy, completeness, or fitness for any particular legal matter. **Always consult a licensed attorney** in your jurisdiction before making legal decisions. Use of this software does not create any professional-client relationship.

---

### Built by Doug Devitre

I build AI-powered platforms that solve real problems. I also speak about it.

**[CoTrackPro](https://cotrackpro.com)** · admin@cotrackpro.com

→ **Hire me:** AI platform development · Strategic consulting · Keynote speaking

> *AWS AI/Cloud/Dev Certified · UX Certified (NNg) · Certified Speaking Professional (NSA)*
> *Author of Screen to Screen Selling (McGraw Hill) · 100,000+ professionals trained*
