/**
 * Speech-to-Text Service
 *
 * Converts spoken input to text for users who prefer or need
 * voice interaction. Supports multiple languages with legal
 * vocabulary awareness. Handles noisy environments (courthouses
 * are loud) and accented speech common in multilingual communities.
 */

export interface SpeechToTextConfig {
  language: string;
  enableLegalVocabulary?: boolean;
  noiseReduction?: boolean;
}

export interface TranscriptionResult {
  text: string;
  confidence: number;
  language: string;
}

export async function transcribe(
  _audioStream: ReadableStream,
  _config: SpeechToTextConfig,
): Promise<TranscriptionResult> {
  // TODO: Implement speech-to-text with legal vocabulary support
  throw new Error('Not implemented');
}
