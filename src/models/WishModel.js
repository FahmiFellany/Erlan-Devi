import { ContentFilterService } from '../utils/ContentFilterService.js?v=5';

/**
 * WishModel
 * Mengelola state RSVP & daftar ucapan doa tamu dengan persistensi LocalStorage
 * serta perlindungan anti-spam (honeypot, filter kata/URL, cooldown 60 detik, batas karakter, anti-duplikat).
 */
export class WishModel {
  static MAX_NAME_LENGTH = 50;
  static MAX_MESSAGE_LENGTH = 300;
  static COOLDOWN_MS = 60_000;

  constructor(
    storageKey,
    defaultWishes = [],
    contentFilter = new ContentFilterService(),
    apiService = null
  ) {
    this.storageKey = storageKey;
    this.lastSubmitKey = `${storageKey}_last_submit`;
    this.lastMessageKey = `${storageKey}_last_message`;
    this.defaultWishes = defaultWishes;
    this.contentFilter = contentFilter;
    this.apiService = apiService;
    this.listeners = new Set();
    this.#cleanupLegacyStorage();
    this.wishes = this.#load();
  }

  async syncFromServer() {
    if (!this.apiService?.isEnabled()) return false;
    const remoteWishes = await this.apiService.fetchWishes();
    if (!Array.isArray(remoteWishes)) return false;

    this.wishes = remoteWishes;
    this.#persist();
    this.#notify();
    return true;
  }

  #cleanupLegacyStorage() {
    try {
      const legacyKeys = [
        'erlan_devi_wishes_v1',
        'erlan_devi_wishes_v2',
        'erlan_devi_wishes_v2_last_submit',
        'erlan_devi_wishes_v2_last_message',
        'erlan_devi_wishes_v3',
        'erlan_devi_wishes_v3_last_submit',
        'erlan_devi_wishes_v3_last_message',
      ];
      legacyKeys.forEach((key) => {
        if (key !== this.storageKey) {
          localStorage.removeItem(key);
        }
      });
    } catch {
      // Abaikan jika localStorage tidak tersedia
    }
  }

  #load() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return [...this.defaultWishes];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [...this.defaultWishes];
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

  #getLastSubmitTime() {
    try {
      const raw = localStorage.getItem(this.lastSubmitKey);
      const ts = Number(raw);
      return Number.isFinite(ts) && ts > 0 ? ts : 0;
    } catch {
      return 0;
    }
  }

  #getLastMessage() {
    try {
      return localStorage.getItem(this.lastMessageKey) || '';
    } catch {
      return '';
    }
  }

  #persistSubmitMeta(timestamp, message) {
    try {
      localStorage.setItem(this.lastSubmitKey, String(timestamp));
      localStorage.setItem(this.lastMessageKey, message);
    } catch {
      // Abaikan error kuota penyimpanan dengan aman
    }
  }

  #normalizeText(text) {
    return (text || '').trim().replace(/\s+/g, ' ').toLowerCase();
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

  addWish({ name, attendance, guests, message, honeypot = '' }, now = Date.now()) {
    // 1. Jebakan Bot (Honeypot): batalkan secara diam-diam tanpa menyimpan data
    if ((honeypot || '').trim().length > 0) {
      return { ok: false, silent: true };
    }

    const cleanName = (name || '').trim();
    const cleanMessage = (message || '').trim();

    if (!cleanName || !cleanMessage) {
      return { ok: false, error: 'Mohon lengkapi nama dan ucapan doa Anda.' };
    }

    // 2. Batas Karakter Nama (50) & Ucapan (300)
    if (cleanName.length > WishModel.MAX_NAME_LENGTH) {
      return {
        ok: false,
        error: `Nama maksimal ${WishModel.MAX_NAME_LENGTH} karakter.`,
      };
    }

    if (cleanMessage.length > WishModel.MAX_MESSAGE_LENGTH) {
      return {
        ok: false,
        error: `Ucapan maksimal ${WishModel.MAX_MESSAGE_LENGTH} karakter.`,
      };
    }

    // 3. Penyaringan Konten (Blokir Link/URL Spam & Kata Kasar)
    const contentCheck = this.contentFilter.validate({
      name: cleanName,
      message: cleanMessage,
    });
    if (!contentCheck.ok) {
      return { ok: false, error: contentCheck.error };
    }

    // 4. Anti-Duplikat terhadap ucapan yang baru saja dikirim
    const normalizedIncoming = this.#normalizeText(cleanMessage);
    const recentStored = this.#normalizeText(this.#getLastMessage());
    const latestWish = this.#normalizeText(this.wishes[0]?.message);

    if (
      (recentStored && normalizedIncoming === recentStored) ||
      (latestWish && normalizedIncoming === latestWish)
    ) {
      return {
        ok: false,
        error:
          'Punten, ucapan yang sama persis baru saja dikirim. Mangga tuliskan ucapan yang berbeda.',
      };
    }

    // 4. Batas Waktu Kirim (Cooldown 60 detik)
    const lastSubmit = this.#getLastSubmitTime();
    const elapsed = now - lastSubmit;
    if (lastSubmit > 0 && elapsed < WishModel.COOLDOWN_MS) {
      const remainingSec = Math.ceil((WishModel.COOLDOWN_MS - elapsed) / 1000);
      return {
        ok: false,
        error: `Punten, mangga tunggu ${remainingSec} detik lagi sebelum mengirim ucapan kembali.`,
      };
    }

    const newWish = {
      id: `wish-${now}`,
      name: cleanName,
      attendance: attendance || 'Hadir',
      guests: attendance === 'Tidak Hadir' ? 0 : Number(guests || 1),
      message: cleanMessage,
      createdAt: new Date(now).toISOString(),
    };

    this.wishes = [newWish, ...this.wishes];
    this.#persist();
    this.#persistSubmitMeta(now, cleanMessage);
    this.#notify();

    if (this.apiService?.isEnabled()) {
      this.apiService.createWish(newWish);
    }

    return { ok: true, wish: newWish };
  }
}
