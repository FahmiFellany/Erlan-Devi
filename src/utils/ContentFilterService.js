/**
 * ContentFilterService
 * Layanan penyaringan konten untuk mencegah link/URL spam, promosi terlarang,
 * dan kata kasar (Bahasa Indonesia, Sunda, & Inggris) pada formulir Ucapan Tamu.
 */
export class ContentFilterService {
  static URL_PATTERN =
    /(?:https?:\/\/|www\.|[a-z0-9-]+\.(?:com|net|org|id|co\.id|xyz|site|online|info|biz|me|io|ly|gg|link|shop|store|top|vip|cc|tv|icu|click)(?:\/|\b)|(?:bit\.ly|tinyurl\.com|t\.me|wa\.me|linktr\.ee)\b)/i;

  static SPAM_PHRASES = [
    'slot gacor',
    'judi online',
    'judol',
    'maxwin',
    'togel',
    'sbobet',
    'bandar togel',
    'situs slot',
    'agen slot',
    'rtp slot',
    'scatter',
    'pinjol',
    'dana kaget',
    'casino',
    'poker online',
    'bonus new member',
  ];

  static PROFANITY_WORDS = [
    // Bahasa Indonesia
    'anjing',
    'anjir',
    'anjay',
    'bangsat',
    'bajingan',
    'brengsek',
    'kampret',
    'keparat',
    'kontol',
    'memek',
    'ngentot',
    'entot',
    'pepek',
    'jembut',
    'perek',
    'lonte',
    'pelacur',
    'bego',
    'goblok',
    'tolol',
    'idiot',
    'tai',
    'taik',
    'setan',
    'iblis',
    'babi',
    'monyet',
    'asu',
    'jancok',
    'jancuk',
    'cok',
    'kimak',
    'pukimak',
    // Bahasa Sunda kasar
    'goblog',
    'koplok',
    'jurig',
    'bagong',
    'belegug',
    'boloon',
    'bangke',
    // Bahasa Inggris
    'fuck',
    'shit',
    'bitch',
    'asshole',
    'bastard',
    'dick',
    'pussy',
    'slut',
    'whore',
  ];

  #normalizeLeet(text) {
    return (text || '')
      .toLowerCase()
      .replace(/[@4]/g, 'a')
      .replace(/[3]/g, 'e')
      .replace(/[1!|]/g, 'i')
      .replace(/[0]/g, 'o')
      .replace(/[$5]/g, 's')
      .replace(/[7]/g, 't')
      .replace(/(.)\1{2,}/g, '$1$1');
  }

  hasUrlOrSpam(text) {
    const raw = (text || '').trim();
    if (!raw) return false;
    if (ContentFilterService.URL_PATTERN.test(raw)) return true;

    const lower = raw.toLowerCase();
    return ContentFilterService.SPAM_PHRASES.some((phrase) =>
      lower.includes(phrase)
    );
  }

  hasProfanity(text) {
    const normalized = this.#normalizeLeet(text);
    if (!normalized) return false;

    const words = normalized.split(/[^a-z]+/).filter(Boolean);
    const wordSet = new Set(words);

    return ContentFilterService.PROFANITY_WORDS.some((bad) =>
      wordSet.has(bad)
    );
  }

  validate({ name = '', message = '' }) {
    const combined = `${name} ${message}`;

    if (this.hasUrlOrSpam(combined)) {
      return {
        ok: false,
        reason: 'spam',
        error:
          'Punten, nama atau ucapan tidak diperkenankan mengandung tautan (URL) maupun promosi.',
      };
    }

    if (this.hasProfanity(combined)) {
      return {
        ok: false,
        reason: 'profanity',
        error:
          'Punten, mangga gunakan bahasa yang santun dan sopan dalam menuliskan ucapan doa.',
      };
    }

    return { ok: true };
  }
}
