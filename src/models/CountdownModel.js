/**
 * CountdownModel
 * Menghitung sisa waktu menuju tanggal pernikahan dan memberi notifikasi setiap detik.
 */
export class CountdownModel {
  constructor(targetIsoDate) {
    this.targetTime = new Date(targetIsoDate).getTime();
    this.timerId = null;
    this.listeners = new Set();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.getRemaining());
    return () => this.listeners.delete(listener);
  }

  getRemaining(now = Date.now()) {
    const diff = this.targetTime - now;
    if (diff <= 0) {
      return {
        isFinished: true,
        days: '00',
        hours: '00',
        minutes: '00',
        seconds: '00',
      };
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return {
      isFinished: false,
      days: String(days).padStart(2, '0'),
      hours: String(hours).padStart(2, '0'),
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(seconds).padStart(2, '0'),
    };
  }

  start() {
    this.stop();
    const emit = () => {
      const snapshot = this.getRemaining();
      this.listeners.forEach((fn) => fn(snapshot));
    };
    emit();
    this.timerId = setInterval(emit, 1000);
  }

  stop() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}
