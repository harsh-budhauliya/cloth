// Zero-download Web Audio API procedural luxury runway soundtrack + live 4D spectrum telemetry

export type AudioMood = 'RUNWAY NOIR' | 'VELVET BASS' | 'CHROME AMBIENT';

class HowlxAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private freqData: Uint8Array<ArrayBuffer> | null = null;
  private timerId: number | null = null;
  private step = 0;
  private playing = false;
  private volume = 0.65;
  private mood: AudioMood = 'RUNWAY NOIR';
  private listeners = new Set<() => void>();

  subscribe(fn: () => void) {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private emit() {
    this.listeners.forEach((fn) => fn());
  }

  get isPlaying() {
    return this.playing;
  }

  get currentVolume() {
    return this.volume;
  }

  get currentMood() {
    return this.mood;
  }

  setVolume(val: number) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.playing ? this.volume * 0.45 : 0, this.ctx.currentTime, 0.08);
    }
    this.emit();
  }

  setMood(mood: AudioMood) {
    this.mood = mood;
    this.emit();
  }

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0;

      // Warm subtle compressor so bass never clips
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.knee.value = 18;
      comp.ratio.value = 4;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyser.smoothingTimeConstant = 0.82;
      this.freqData = new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));

      this.masterGain.connect(comp);
      comp.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
  }

  async start(): Promise<boolean> {
    try {
      this.ensureContext();
      if (!this.ctx || !this.masterGain) return false;
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      if (this.playing) return true;

      this.playing = true;
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(this.volume * 0.45, this.ctx.currentTime, 0.45);

      const stepMs = 138; // ~108.7 BPM 16th-note pulse
      if (this.timerId !== null) window.clearInterval(this.timerId);
      this.tick();
      this.timerId = window.setInterval(() => this.tick(), stepMs);
      this.emit();
      return true;
    } catch {
      return false;
    }
  }

  pause() {
    if (!this.ctx || !this.masterGain) return;
    this.playing = false;
    this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.15);
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    this.emit();
  }

  toggle() {
    if (this.playing) {
      this.pause();
    } else {
      void this.start();
    }
  }

  // Returns normalized [bass, mid, high, spectrumArray] for 4D shader & EQ bars
  getTelemetry(): { bass: number; mid: number; high: number; bars: number[] } {
    if (!this.analyser || !this.freqData || !this.playing) {
      return { bass: 0.08, mid: 0.05, high: 0.04, bars: [0.1, 0.15, 0.12, 0.2, 0.14, 0.09, 0.16, 0.1] };
    }
    this.analyser.getByteFrequencyData(this.freqData);
    const d = this.freqData;
    const bass = (d[0] + d[1] + d[2] + d[3]) / (4 * 255);
    const mid = (d[5] + d[6] + d[7] + d[8] + d[9]) / (5 * 255);
    const high = (d[12] + d[14] + d[16] + d[18]) / (4 * 255);
    const bars = [
      d[1] / 255,
      d[2] / 255,
      d[4] / 255,
      d[6] / 255,
      d[8] / 255,
      d[10] / 255,
      d[13] / 255,
      d[16] / 255,
    ];
    return { bass, mid, high, bars };
  }

  private tick() {
    if (!this.ctx || !this.masterGain || !this.playing) return;
    const t = this.ctx.currentTime;
    const s = this.step % 32;

    // 1. Deep Runway 808 Sub-Bass
    const bassPattern =
      this.mood === 'CHROME AMBIENT'
        ? [0, 16]
        : this.mood === 'VELVET BASS'
        ? [0, 6, 10, 16, 22, 26, 30]
        : [0, 6, 12, 16, 22, 28];

    if (bassPattern.includes(s)) {
      const notes = [55.0, 55.0, 48.99, 65.41]; // A1, A1, G1, C2
      const root = notes[Math.floor(s / 8) % notes.length];
      this.playSub(t, root, this.mood === 'CHROME AMBIENT' ? 0.9 : 0.45);
    }

    // 2. Crisp Couture Hat / Rim Shimmer
    if (this.mood !== 'CHROME AMBIENT' && s % 2 === 0) {
      const accent = s % 4 === 2 ? 0.11 : 0.045;
      this.playHat(t, accent);
    }

    // 3. Snare / Velvet Clap on beats 2 & 4
    if (this.mood === 'RUNWAY NOIR' && (s === 8 || s === 24)) {
      this.playClap(t);
    }

    // 4. Luxury Dark Minor-9th Pad every bar
    if (s % 16 === 0) {
      const chords =
        s === 0
          ? [110, 130.81, 164.81, 207.65, 246.94] // Am(maj9) noir luxury
          : [98.0, 116.54, 146.83, 174.61, 220.0]; // Gm9
      this.playPadChord(t, chords);
    }

    // 5. High Gold Chrome Pluck arpeggio
    if (s % 4 === 2 && this.mood !== 'VELVET BASS') {
      const arp = [440, 523.25, 659.25, 830.61, 659.25, 587.33];
      const freq = arp[(s / 2) % arp.length];
      this.playChime(t, freq);
    }

    this.step++;
  }

  private playSub(t: number, freq: number, dur: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 1.8, t);
    osc.frequency.exponentialRampToValueAtTime(freq, t + 0.055);
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.62, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  private playHat(t: number, level: number) {
    if (!this.ctx || !this.masterGain) return;
    const bufferSize = this.ctx.sampleRate * 0.04;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 7800;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(level, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.038);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start(t);
  }

  private playClap(t: number) {
    if (!this.ctx || !this.masterGain) return;
    const bufferSize = this.ctx.sampleRate * 0.14;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1350;
    filter.Q.value = 1.2;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.22, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start(t);
  }

  private playPadChord(t: number, freqs: number[]) {
    if (!this.ctx || !this.masterGain) return;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, t);
    filter.frequency.linearRampToValueAtTime(980, t + 1.1);
    filter.frequency.linearRampToValueAtTime(360, t + 2.2);

    const chordGain = this.ctx.createGain();
    chordGain.gain.setValueAtTime(0.001, t);
    chordGain.gain.linearRampToValueAtTime(0.11, t + 0.45);
    chordGain.gain.exponentialRampToValueAtTime(0.001, t + 2.3);

    filter.connect(chordGain);
    chordGain.connect(this.masterGain);

    freqs.forEach((f, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.value = f;
      osc.detune.value = (idx - 2) * 5;
      osc.connect(filter);
      osc.start(t);
      osc.stop(t + 2.35);
    });
  }

  private playChime(t: number, freq: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.055, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.38);
  }
}

export const howlxAudio = new HowlxAudioEngine();
