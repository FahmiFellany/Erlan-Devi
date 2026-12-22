/**
 * BaseView
 * Kelas dasar untuk seluruh View MVC agar manajemen mount, query DOM,
 * dan sanitasi teks konsisten di semua komponen tampilan.
 */
export class BaseView {
  constructor(mountSelector) {
    this.mountSelector = mountSelector;
    this.root =
      typeof mountSelector === 'string'
        ? document.querySelector(mountSelector)
        : mountSelector;
  }

  setHtml(html) {
    if (!this.root) return;
    this.root.innerHTML = html;
  }

  $(selector) {
    return this.root ? this.root.querySelector(selector) : null;
  }

  $$(selector) {
    return this.root ? Array.from(this.root.querySelectorAll(selector)) : [];
  }

  escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
}
