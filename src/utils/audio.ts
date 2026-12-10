// Procedural Web Audio API Sound Effects & Web Speech API English Pronunciation

class SoundEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.08,
    delay = 0,
    endFreq?: number
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playFlip() {
    this.playTone(360, 0.09, 'triangle', 0.06, 0, 540);
  }

  playMatch(combo = 1) {
    const pitchBoost = Math.min(combo - 1, 5) * 45;
    this.playTone(523.25 + pitchBoost, 0.14, 'sine', 0.08, 0);
    this.playTone(659.25 + pitchBoost, 0.18, 'sine', 0.08, 0.07);
    if (combo >= 2) {
      this.playTone(783.99 + pitchBoost, 0.22, 'triangle', 0.07, 0.14);
    }
  }

  playMismatch() {
    // Gentle, encouraging wooden marimba tap — never harsh
    this.playTone(260, 0.12, 'sine', 0.06, 0, 210);
  }

  playCoin() {
    this.playTone(987.77, 0.09, 'sine', 0.06, 0);
    this.playTone(1318.51, 0.16, 'sine', 0.06, 0.06);
  }

  playHint() {
    this.playTone(587.33, 0.16, 'triangle', 0.05, 0);
    this.playTone(880, 0.2, 'triangle', 0.05, 0.08);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.25, 'triangle', 0.08, idx * 0.09);
    });
  }
}

export const soundFX = new SoundEngine();

export function speakEnglish(text: string, enabled = true, rate = 0.92): void {
  if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    utterance.pitch = 1.02;

    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => v.lang.startsWith('en-US') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha'))) ||
      voices.find((v) => v.lang.startsWith('en'));
    if (preferred) {
      utterance.voice = preferred;
    }

    window.speechSynthesis.speak(utterance);
  } catch {
    // Silently ignore speech synthesis restrictions
  }
}

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function isAudioRecordingSupported(): boolean {
  return typeof window !== 'undefined' && !!navigator.mediaDevices && typeof MediaRecorder !== 'undefined';
}
