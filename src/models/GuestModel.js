/**
 * GuestModel
 * Mengelola ekstraksi nama tamu dari URL (?to=, ?kepada=, #to=, /to=)
 * serta pembuatan link undangan personal dan pesan WhatsApp.
 */
export class GuestModel {
  constructor(locationObj = window.location) {
    this.location = locationObj;
    this.guestName = this.#parseGuestName();
  }

  #parseGuestName() {
    try {
      const params = new URLSearchParams(this.location.search);
      let raw = params.get('to') || params.get('kepada') || params.get('guest');

      if (!raw && this.location.hash) {
        const hashMatch = this.location.hash.match(/(?:^|[#&?])to=([^&]+)/i);
        if (hashMatch?.[1]) raw = hashMatch[1];
      }

      if (!raw && this.location.pathname) {
        const pathMatch = this.location.pathname.match(/\/to=([^/?#]+)/i);
        if (pathMatch?.[1]) raw = pathMatch[1];
      }

      if (!raw) return null;

      const decoded = decodeURIComponent(raw.replace(/\+/g, ' '))
        .replace(/_/g, ' ')
        .trim();

      return decoded.length > 0 ? decoded : null;
    } catch {
      return null;
    }
  }

  getName() {
    return this.guestName;
  }

  getDisplayName() {
    return this.guestName || 'Tamu Undangan';
  }

  buildPersonalizedShare(rawGuestName) {
    const guest = (rawGuestName || '').trim() || 'Tamu Undangan';
    const cleanPath = this.location.pathname.replace(/\/to=[^/]*$/i, '');
    const fullUrl = `${this.location.origin}${cleanPath}?to=${encodeURIComponent(guest)}`;

    const waText =
      `Sampurasun 🙏\n\n` +
      `Kepada Yth. *${guest}*,\n` +
      `Tanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan *Erlan & Devi* pada Minggu, 10 Januari 2027 di Bandung.\n\n` +
      `Buka undangan digital:\n${fullUrl}\n\n` +
      `Hatur nuhun atas doa restunya.`;

    return {
      guest,
      url: fullUrl,
      whatsappUrl: `https://wa.me/?text=${encodeURIComponent(waText)}`,
    };
  }
}
