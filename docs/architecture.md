# Multilingual Justice Engine -- Architecture

## System Overview

The engine processes text, voice, and document inputs through a pipeline of language detection, glossary-aware translation, and quality checking before delivering output in the target language.

```mermaid
graph TD
    subgraph "Input Adapters"
        TI["Text Input"]
        VI["Voice Input<br/>(speech-to-text)"]
        DI["Document Input<br/>(PDF / form parser)"]
    end

    subgraph "Detection Layer"
        LD["Language Detector"]
        JD["Jurisdiction Detector"]
    end

    subgraph "Translation Core"
        TE["Translation Engine"]
        GL["Glossary Layer"]
        GR["Glossary Registry"]
        CF["Confidence Scorer"]
    end

    subgraph "Quality Assurance"
        QC["Quality Checker"]
        BT["Back-Translation Verifier"]
    end

    subgraph "Output Adapters"
        TO["Text Output"]
        VO["Voice Output<br/>(text-to-speech)"]
        DO["Document Output"]
        GS["Glossary Sidebar"]
    end

    TI --> LD
    VI --> LD
    DI --> LD
    LD --> JD
    JD --> TE
    GR --> GL
    GL --> TE
    TE --> CF
    CF --> QC
    QC --> BT
    BT --> TO
    BT --> VO
    BT --> DO
    BT --> GS
```

## Translation Pipeline Data Flow

```mermaid
sequenceDiagram
    participant C as Client
    participant LD as LanguageDetector
    participant GR as GlossaryRegistry
    participant TE as TranslationEngine
    participant QC as QualityChecker

    C->>LD: Submit text + target language
    LD->>LD: Detect source language
    LD->>GR: Request glossary (lang pair + jurisdiction)
    GR-->>TE: Glossary entries
    LD->>TE: Source text + detected language
    TE->>TE: Replace glossary terms with anchors
    TE->>TE: Translate remaining text
    TE->>TE: Re-insert glossary translations
    TE->>QC: Candidate translation
    QC->>QC: Back-translate and compare
    QC->>QC: Score confidence
    QC-->>C: TranslationResult (text + confidence + glossary terms used)
```

## Glossary System Architecture

Glossaries are organized by language pair and jurisdiction, with community contributions flowing through a moderation pipeline.

```mermaid
graph TD
    subgraph "Glossary Sources"
        OG["Official Court Glossaries"]
        CC["Community Contributions"]
        AI["AI-Suggested Terms"]
    end

    subgraph "Moderation"
        MR["Moderator Review"]
        VL["Validation Layer"]
    end

    subgraph "Registry"
        GR["GlossaryRegistry"]
        VS["Version Store"]
        IX["Search Index"]
    end

    OG --> VL
    CC --> MR
    AI --> MR
    MR --> VL
    VL --> GR
    GR --> VS
    GR --> IX
```

## Voice I/O Flow

```mermaid
sequenceDiagram
    participant U as User
    participant STT as Speech-to-Text
    participant TE as TranslationEngine
    participant TTS as Text-to-Speech
    participant U2 as Listener

    U->>STT: Speak in source language
    STT->>TE: Transcribed text
    TE->>TE: Translate with glossary
    TE->>TTS: Translated text
    TTS->>U2: Synthesized speech in target language
```
