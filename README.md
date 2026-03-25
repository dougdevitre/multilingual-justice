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

```tsx
import { TranslationWidget, GlossarySidebar, LanguagePicker } from '@justice-os/multilingual-justice';
```

## Development

```bash
git clone https://github.com/dougdevitre/multilingual-justice.git
cd multilingual-justice
npm install
npm run dev       # Start Next.js dev server
npm run test      # Run tests
npm run build     # Build for production
```

## License

MIT -- see [LICENSE](./LICENSE) for details.
