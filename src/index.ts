/**
 * @justice-os/multilingual-justice
 *
 * Main entry point for the Multilingual Justice Engine.
 * Exports translation engine, glossary tools, voice interfaces,
 * and UI components for building language-accessible justice applications.
 */

export * from './translation/engine';
export * from './translation/language-detector';
export * from './translation/quality-checker';

export * from './glossary/registry';
export * from './glossary/loader';

export * from './voice/speech-to-text';
export * from './voice/text-to-speech';

export * from './types';
