// Official Apple Music "Casino" (Nine Vicious) preview audio controller + telemetry

export const CASINO_APPLE_MUSIC_URL = 'https://music.apple.com/in/song/casino/6810007040';
const CASINO_PREVIEW_URL =
  'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/88/01/8c/88018cd4-fd14-3a2b-8f41-41d497c2b21e/mzaf_9486374280030259888.plus.aac.p.m4a';

class HowlxAudioEngine {
  private audio: HTMLAudioElement | null = null;
  private playing = false;
  private volume = 0.72;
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

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audio) {
      const el = new Audio(CASINO_PREVIEW_URL);
      el.loop = true;
      el.preload = 'none';
      el.volume = this.volume;
      el.addEventListener('play', () => {
        if (!this.playing) {
          this.playing = true;
          this.emit();
        }
      });
      el.addEventListener('pause', () => {
        if (this.playing) {
          this.playing = false;
          this.emit();
        }
      });
      this.audio = el;
    }
    return this.audio;
  }

  async start(): Promise<boolean> {
    const el = this.ensureAudio();
    if (!el) return false;
    this.playing = true;
    this.emit();
    try {
      await el.play();
      return true;
    } catch {
      // Headless / strict autoplay environments may block audio playback; keep toggle responsive
      return false;
    }
  }

  pause() {
    if (this.audio) {
      this.audio.pause();
    }
    this.playing = false;
    this.emit();
  }

  toggle() {
    if (this.playing) {
      this.pause();
    } else {
      void this.start();
    }
  }

  getTelemetry(): { bars: number[] } {
    if (!this.playing) {
      return { bars: [0.18, 0.24, 0.18, 0.28, 0.2] };
    }
    const t = (this.audio?.currentTime ?? performance.now() * 0.001) * 4.6;
    return {
      bars: [
        0.38 + 0.52 * Math.abs(Math.sin(t * 1.1)),
        0.32 + 0.58 * Math.abs(Math.sin(t * 1.45 + 0.8)),
        0.42 + 0.52 * Math.abs(Math.sin(t * 1.85 + 1.6)),
        0.35 + 0.56 * Math.abs(Math.sin(t * 1.3 + 2.4)),
        0.3 + 0.54 * Math.abs(Math.sin(t * 1.65 + 3.1)),
      ],
    };
  }
}

export const howlxAudio = new HowlxAudioEngine();
