/**
 * AudioModel
 * Mengelola pemutaran musik latar Gamelan Sunda dan state play/pause.
 */
export class AudioModel {
  constructor(audioElement, defaultVolume = 0.55) {
    this.audio = audioElement;
    this.defaultVolume = defaultVolume;
    this.isPlaying = false;
    this.listeners = new Set();

    this.#resetPlaybackDefaults();
  }

  #resetPlaybackDefaults() {
    if (!this.audio) return;
    this.audio.defaultPlaybackRate = 1.0;
    this.audio.playbackRate = 1.0;
    if ('preservesPitch' in this.audio) {
      this.audio.preservesPitch = true;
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
