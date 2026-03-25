# Language Glossaries

This directory contains jurisdiction-specific legal glossaries for each supported language.

## Adding a New Language Glossary

1. Create a JSON file named `{language-code}.json` (e.g., `es.json` for Spanish, `zh.json` for Chinese)
2. Follow this format:

```json
{
  "language": "es",
  "jurisdiction": "general",
  "version": "1.0.0",
  "entries": [
    {
      "termEn": "motion to dismiss",
      "termTarget": "mocion de desestimacion",
      "definition": "A request to the court to throw out a case",
      "category": "civil-procedure"
    }
  ]
}
```

3. Run validation: `npm run validate-glossary -- path/to/file.json`
4. Submit a pull request with your glossary

## Supported Languages

Add glossary files here as they become available. See CONTRIBUTING.md for guidelines on legal terminology accuracy.
