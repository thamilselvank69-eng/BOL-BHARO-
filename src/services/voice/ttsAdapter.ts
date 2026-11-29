import { Language } from '../../types';

export interface TTSOptions {
  rate?: number;
  pitch?: number;
  volume?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (err: unknown) => void;
}

export class SpeechSynthesisAdapter {
  private synth: SpeechSynthesis | null = null;
  public currentUtterance: SpeechSynthesisUtterance | null = null;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
    }
  }

  public isSupported(): boolean {
    return !!this.synth;
  }

  public cancel(): void {
    if (this.synth) {
      this.synth.cancel();
      this.currentUtterance = null;
    }
  }

  public speak(text: string, language: Language, options: TTSOptions = {}): Promise<void> {
    return new Promise((resolve) => {
      if (!this.synth) {
        options.onEnd?.();
        resolve();
        return;
      }

      this.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      this.currentUtterance = utterance;

      // Select matching voice
      const voices = this.synth.getVoices();
      if (language === 'ta') {
        utterance.lang = 'ta-IN';
        const tamilVoice = voices.find((v) => v.lang.includes('ta') || v.name.toLowerCase().includes('tamil'));
        if (tamilVoice) utterance.voice = tamilVoice;
      } else {
        utterance.lang = 'en-IN';
        const indianVoice = voices.find((v) => v.lang.includes('en-IN') || v.name.toLowerCase().includes('india'));
        if (indianVoice) utterance.voice = indianVoice;
      }

      utterance.rate = options.rate ?? 0.95; // slightly slower for better comprehension
      utterance.pitch = options.pitch ?? 1.0;
      utterance.volume = options.volume ?? 1.0;

      utterance.onstart = () => {
        options.onStart?.();
      };

      utterance.onend = () => {
        this.currentUtterance = null;
        options.onEnd?.();
        resolve();
      };

      utterance.onerror = (e) => {
        this.currentUtterance = null;
        options.onError?.(e);
        resolve();
      };

      this.synth.speak(utterance);
    });
  }
}

export const ttsAdapter = new SpeechSynthesisAdapter();
