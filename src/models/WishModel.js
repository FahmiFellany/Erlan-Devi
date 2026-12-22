/**
 * WishModel
 * Mengelola state RSVP & daftar ucapan doa tamu dengan persistensi LocalStorage.
 */
export class WishModel {
  constructor(storageKey, defaultWishes = []) {
    this.storageKey = storageKey;
    this.defaultWishes = defaultWishes;
    this.listeners = new Set();
    this.wishes = this.#load();
  }

  #load() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return [...this.defaultWishes];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0
        ? parsed
        : [...this.defaultWishes];
    } catch {
      return [...this.defaultWishes];
    }
  }

  #persist() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.wishes));
    } catch {
      // Abaikan error kuota penyimpanan dengan aman
    }
  }

  #notify() {
    const state = this.getState();
    this.listeners.forEach((fn) => fn(state));
  }

  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.getState());
    return () => this.listeners.delete(listener);
  }

  getStats() {
    const hadir = this.wishes.filter((w) => w.attendance === 'Hadir').length;
    const tidak = this.wishes.filter((w) => w.attendance === 'Tidak Hadir').length;
    return {
      hadir,
      tidak,
      total: this.wishes.length,
    };
  }

  getState() {
    return {
      wishes: [...this.wishes],
      stats: this.getStats(),
    };
  }

  addWish({ name, attendance, guests, message }) {
    const cleanName = (name || '').trim();
    const cleanMessage = (message || '').trim();

    if (!cleanName || !cleanMessage) {
      return { ok: false, error: 'Mohon lengkapi nama dan ucapan doa Anda.' };
    }

    const newWish = {
      id: `wish-${Date.now()}`,
      name: cleanName,
      attendance: attendance || 'Hadir',
      guests: attendance === 'Tidak Hadir' ? 0 : Number(guests || 1),
      message: cleanMessage,
      createdAt: new Date().toISOString(),
    };

    this.wishes = [newWish, ...this.wishes];
    this.#persist();
    this.#notify();

    return { ok: true, wish: newWish };
  }
}
