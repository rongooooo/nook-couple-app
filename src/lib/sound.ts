// Cozy Web Audio synthesizer — zero external assets, unlocks cleanly on first touch (iOS Safari safe)

class CozySoundEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.09,
    delay = 0,
    slideTo?: number
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  pop() {
    this.playTone(520, 0.09, 'sine', 0.08, 0, 720);
  }

  boop() {
    this.playTone(340, 0.14, 'triangle', 0.1, 0, 620);
  }

  purr() {
    this.playTone(440, 0.12, 'sine', 0.07, 0, 520);
    this.playTone(587, 0.14, 'sine', 0.07, 0.08, 660);
  }

  toss() {
    this.playTone(320, 0.18, 'sine', 0.07, 0, 760);
  }

  celebrate() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, 0.24, 'triangle', 0.09, i * 0.075);
    });
  }

  fail() {
    this.playTone(310, 0.18, 'sawtooth', 0.05, 0, 250);
    this.playTone(230, 0.28, 'sawtooth', 0.05, 0.16, 175);
  }

  sizzleDing() {
    this.playTone(880, 0.22, 'sine', 0.08, 0, 1175);
  }

  thunder() {
    this.playTone(110, 0.35, 'triangle', 0.09, 0, 55);
  }

  tick() {
    this.playTone(680, 0.035, 'sine', 0.04);
  }
}

export const sfx = new CozySoundEngine();
