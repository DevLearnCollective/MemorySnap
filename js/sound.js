// Tiny synthesized sound effects (no audio files needed).
const Sound = {
  ctx: null,
  enabled: true,

  tone(freq, duration, { type = 'sine', gain = 0.08, delay = 0 } = {}) {
    if (!this.enabled) return;
    try {
      this.ctx ||= new (window.AudioContext || window.webkitAudioContext)();
      const t = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const amp = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      amp.gain.setValueAtTime(gain, t);
      amp.gain.exponentialRampToValueAtTime(0.0001, t + duration);
      osc.connect(amp).connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + duration);
    } catch {
      // Audio unavailable: stay silent.
    }
  },

  flip() { this.tone(540, 0.07, { type: 'triangle', gain: 0.06 }); },
  match() { this.tone(660, 0.12); this.tone(990, 0.18, { delay: 0.09 }); },
  miss() { this.tone(200, 0.16, { type: 'square', gain: 0.025 }); },
  win() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.22, { delay: i * 0.11 })); },
  lose() { [392, 330, 262].forEach((f, i) => this.tone(f, 0.25, { type: 'triangle', delay: i * 0.14 })); },
};
