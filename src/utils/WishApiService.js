/**
 * WishApiService
 * Layanan opsional untuk menyinkronkan Ucapan Tamu & RSVP ke backend online
 * (mis. Google Sheets via Apps Script Web App URL di weddingData.rsvpApiUrl).
 */
export class WishApiService {
  constructor(endpointUrl = '') {
    this.endpointUrl = (endpointUrl || '').trim();
  }

  isEnabled() {
    return this.endpointUrl.length > 0;
  }

  async fetchWishes() {
    if (!this.isEnabled()) return null;
    try {
      const res = await fetch(this.endpointUrl, {
        method: 'GET',
        cache: 'no-store',
      });
      if (!res.ok) return null;
      const data = await res.json();
      return Array.isArray(data?.wishes) ? data.wishes : null;
    } catch {
      return null;
    }
  }

  async createWish(wish) {
    if (!this.isEnabled()) return false;
    try {
      const res = await fetch(this.endpointUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(wish),
      });
      return res.ok;
    } catch {
      return false;
    }
  }
}
