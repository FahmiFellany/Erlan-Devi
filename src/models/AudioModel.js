/**
 * AudioModel
 * Mengelola pemutaran musik latar Gamelan Sunda, state play/pause,
 * serta auto-pause otomatis ketika pengguna berpindah tab atau aplikasi.
 */
export class AudioModel {
  constructor(audioElement, defaultVolume = 0.55) {
    this.audio = audioElement;
    this.defaultVolume = defaultVolume;
    this.isPlaying = false;
    this.wasPlayingBeforeHide = false;
    this.listeners = new Set();

    this.#resetPlaybackDefaults();
    this.#bindVisibilityEvents();
  }

  #resetPlaybackDefaults() {
    if (!this.audio) return;
    this.audio.defaultPlaybackRate = 1.0;
    this.audio.playbackRate = 1.0;
    if ('preservesPitch' in this.audio) {
      this.audio.preservesPitch = true;
    }
  }

  #bindVisibilityEvents() {
    if (typeof document === 'undefined') return;

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (this.isPlaying) {
          this.wasPlayingBeforeHide = true;
          this.pause();
        }
      } else if (this.wasPlayingBeforeHide) {
        this.wasPlayingBeforeHide = false;
        this.play();
      }
    });

    if (typeof window !== 'undefined') {
      window.addEventListener('pagehide', () => {
        if (this.isPlaying) this.pause();
      });
    }
  }

  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.isPlaying);
    return () => this.listeners.delete(listener);
  }

  #setPlaying(playing) {
    this.isPlaying = playing;
    this.listeners.forEach((fn) => fn(this.isPlaying));
  }

  async play() {
    if (!this.audio) return false;
    this.#resetPlaybackDefaults();
    this.audio.volume = this.defaultVolume;
    try {
      await this.audio.play();
      this.#setPlaying(true);
      return true;
    } catch {
      this.#setPlaying(false);
      return false;
    }
  }

  pause() {
    if (!this.audio) return;
    this.audio.pause();
    this.#setPlaying(false);
  }

  async toggle() {
    if (this.isPlaying) {
      this.pause();
      return false;
    }
    return this.play();
  }
}
