// Client-side voice utilities for speech recognition and synthesis

export const SUPPORTED_LANGUAGES = {
  en: { code: 'en-US', name: 'English', flag: '🇺🇸' },
  hi: { code: 'hi-IN', name: 'हिन्दी', flag: '🇮🇳' },
  ta: { code: 'ta-IN', name: 'தமிழ்', flag: '🇮🇳' },
};

export type LanguageCode = keyof typeof SUPPORTED_LANGUAGES;

export class VoiceRecognitionService {
  private recognition: any;
  private isListening = false;

  constructor(language: LanguageCode = 'en') {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition ||
        (window as any).webkitSpeechRecognition;

      if (SpeechRecognition) {
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = true;
        this.recognition.language = SUPPORTED_LANGUAGES[language].code;
      }
    }
  }

  setLanguage(language: LanguageCode) {
    if (this.recognition) {
      this.recognition.language = SUPPORTED_LANGUAGES[language].code;
    }
  }

  startListening(
    onResult: (transcript: string) => void,
    onError?: (error: string) => void
  ): void {
    if (!this.recognition) {
      onError?.('Speech Recognition not supported in this browser');
      return;
    }

    this.isListening = true;
    let interimTranscript = '';

    this.recognition.onstart = () => {
      console.log('[v0] Voice recognition started');
    };

    this.recognition.onresult = (event: any) => {
      interimTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;

        if (event.results[i].isFinal) {
          onResult(transcript);
        } else {
          interimTranscript += transcript;
        }
      }
    };

    this.recognition.onerror = (event: any) => {
      console.error('[v0] Voice recognition error:', event.error);
      onError?.(event.error);
    };

    this.recognition.onend = () => {
      this.isListening = false;
      console.log('[v0] Voice recognition ended');
    };

    this.recognition.start();
  }

  stopListening(): void {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
      this.isListening = false;
    }
  }

  isSupported(): boolean {
    if (typeof window === 'undefined') return false;
    return !!(
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition
    );
  }
}

export class TextToSpeechService {
  private synth: SpeechSynthesis | null = null;
  private isSpeaking = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.synth = window.speechSynthesis;
    }
  }

  speak(
    text: string,
    language: LanguageCode = 'en',
    onEnd?: () => void
  ): void {
    if (!this.synth) {
      console.error('[v0] Text-to-speech not supported');
      return;
    }

    // Cancel any ongoing speech
    this.synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = SUPPORTED_LANGUAGES[language].code;
    utterance.rate = 0.9; // Slightly slower for clarity
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onend = () => {
      this.isSpeaking = false;
      onEnd?.();
    };

    utterance.onerror = (event) => {
      console.error('[v0] Text-to-speech error:', event);
      this.isSpeaking = false;
    };

    this.isSpeaking = true;
    this.synth.speak(utterance);
  }

  stop(): void {
    if (this.synth) {
      this.synth.cancel();
      this.isSpeaking = false;
    }
  }

  getIsSpeaking(): boolean {
    return this.isSpeaking;
  }

  isSupported(): boolean {
    return typeof window !== 'undefined' && !!window.speechSynthesis;
  }
}

// Utility to get available voices
export function getAvailableVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined') return [];
  return window.speechSynthesis.getVoices();
}
