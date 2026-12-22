import { BaseView } from './BaseView.js';

/**
 * CoverView
 * Merender tirai cover pembuka (Opening Curtain) lengkap dengan ornamen Siger Sunda
 * dan kotak nama tamu dinamis.
 */
export class CoverView extends BaseView {
  #renderCornerFlourish(extraClass = '') {
    return `
      <svg class="absolute w-12 h-12 text-goldSunda-300/75 ${extraClass}" viewBox="0 0 64 64" fill="none">
        <path d="M2 62V18C2 9.16 9.16 2 18 2H62" stroke="currentColor" stroke-width="1.5"/>
        <path d="M10 50V22C10 15.37 15.37 10 22 10H50" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.6"/>
        <circle cx="14" cy="14" r="2.2" fill="currentColor"/>
      </svg>`;
  }

  render({ coupleNames, shortDate, guestDisplayName }) {
    this.setHtml(`
      <section
        id="opening-cover"
        aria-label="Cover Undangan Pernikahan Erlan dan Devi"
        class="fixed inset-0 z-50 flex flex-col items-center justify-center bg-emeraldRoyal-900 text-ivory-100 overflow-hidden px-5 py-8"
      >
        <div class="absolute inset-0">
          <img
            src="assets/images/prewed-3.jpg"
            alt=""
            class="w-full h-full object-cover object-center opacity-25 scale-105"
          />
          <div class="absolute inset-0 bg-gradient-to-b from-emeraldRoyal-950/90 via-emeraldRoyal-900/80 to-emeraldRoyal-950/95"></div>
          <div class="absolute inset-0 bg-kawung-emerald opacity-45"></div>
        </div>

        <div class="pointer-events-none absolute inset-4 sm:inset-7 border border-goldSunda-400/30 rounded-3xl">
          ${this.#renderCornerFlourish('-top-px -left-px')}
          ${this.#renderCornerFlourish('-top-px -right-px scale-x-[-1]')}
          ${this.#renderCornerFlourish('-bottom-px -left-px scale-y-[-1]')}
          ${this.#renderCornerFlourish('-bottom-px -right-px scale-[-1]')}
        </div>

        <div class="relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center">
          <div class="mb-3 animate-gentle-pulse" aria-hidden="true">
            <svg class="w-24 h-14 text-goldSunda-300 drop-shadow-[0_2px_12px_rgba(228,197,128,0.35)]" viewBox="0 0 180 90" fill="none">
              <path d="M90 10C95 26 104 38 118 48C105 51 97 56 90 66C83 56 75 51 62 48C76 38 85 26 90 10Z" stroke="currentColor" stroke-width="1.6" fill="rgba(228,197,128,0.12)"/>
              <path d="M62 48C46 43 32 45 18 56C34 62 48 66 66 64" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
              <path d="M118 48C134 43 148 45 162 56C146 62 132 66 114 64" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
              <path d="M90 22C93 33 98 41 107 47C98 49 94 52 90 58C86 52 82 49 73 47C82 41 87 33 90 22Z" fill="currentColor" fill-opacity="0.35"/>
              <path d="M44 54C52 51 60 53 68 58" stroke="currentColor" stroke-width="1" stroke-opacity="0.7"/>
              <path d="M136 54C128 51 120 53 112 58" stroke="currentColor" stroke-width="1" stroke-opacity="0.7"/>
              <circle cx="90" cy="43" r="3.2" fill="#f4e3b8"/>
              <circle cx="72" cy="56" r="2" fill="#e4c580"/>
              <circle cx="108" cy="56" r="2" fill="#e4c580"/>
              <circle cx="53" cy="58" r="1.6" fill="#e4c580" fill-opacity="0.8"/>
              <circle cx="127" cy="58" r="1.6" fill="#e4c580" fill-opacity="0.8"/>
              <path d="M36 74H144" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.45"/>
              <circle cx="90" cy="74" r="2.5" fill="currentColor"/>
            </svg>
          </div>

          <p class="text-[11px] sm:text-xs uppercase tracking-[0.34em] text-goldSunda-300/90 font-medium mb-2">
            Sampurasun • The Wedding Of
          </p>

          <h1 class="font-script text-6xl sm:text-7xl text-gold-foil leading-tight py-1 drop-shadow">
            ${this.escapeHtml(coupleNames)}
          </h1>

          <div class="flex items-center gap-3 mt-1 mb-6 text-ivory-200/85 text-xs sm:text-sm tracking-[0.22em] uppercase font-serif-editorial">
            <span class="w-8 h-px bg-goldSunda-400/55"></span>
            <span>${this.escapeHtml(shortDate)}</span>
            <span class="w-8 h-px bg-goldSunda-400/55"></span>
          </div>

          <div class="w-full max-w-xs sm:max-w-sm rounded-2xl bg-emeraldRoyal-950/60 backdrop-blur-md border border-goldSunda-400/35 px-6 py-5 mb-7 shadow-2xl">
            <p class="text-[11px] uppercase tracking-[0.2em] text-ivory-200/70 mb-1.5">
              Kepada Yth. Bapak/Ibu/Saudara/i
            </p>
            <p id="guest-name-display" class="font-serif-editorial text-2xl sm:text-3xl font-semibold text-goldSunda-200 break-words leading-snug">
              ${this.escapeHtml(guestDisplayName)}
            </p>
            <p class="text-[11px] text-ivory-200/60 mt-2">
              Di Tempat • Mohon maaf apabila ada kesalahan penulisan nama/gelar
            </p>
          </div>

          <button
            id="btn-open-invitation"
            type="button"
            class="group relative inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-goldSunda-600 via-goldSunda-400 to-goldSunda-500 text-emeraldRoyal-950 font-semibold text-sm tracking-wide shadow-[0_12px_32px_rgba(197,154,69,0.4)] hover:shadow-[0_16px_40px_rgba(228,197,128,0.55)] active:scale-[0.98] transition-all duration-300 cursor-pointer"
          >
            <svg class="w-4 h-4 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 7.00005L10.2 11.65C11.2667 12.45 12.7333 12.45 13.8 11.65L20 7"/>
              <rect x="3" y="5" width="18" height="14" rx="2"/>
            </svg>
            <span>Buka Undangan</span>
          </button>

          <p class="mt-4 text-[11px] text-ivory-200/55 flex items-center gap-1.5">
            <svg class="w-3.5 h-3.5 text-goldSunda-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 18V5l12-2v13"/>
              <circle cx="6" cy="18" r="3"/>
              <circle cx="18" cy="16" r="3"/>
            </svg>
            <span>Klik untuk membuka &amp; memutar alunan Gamelan Sunda</span>
          </p>
        </div>
      </section>
    `);
  }

  bindOpenClick(handler) {
    const btn = this.$('#btn-open-invitation');
    if (btn) btn.addEventListener('click', handler);
  }

  openCurtain() {
    const cover = this.$('#opening-cover');
    if (!cover) return;
    clearTimeout(this.hideTimer);
    cover.classList.add('is-opened');
    document.body.classList.remove('cover-locked');
    this.hideTimer = setTimeout(() => {
      cover.setAttribute('aria-hidden', 'true');
    }, 1100);
  }

  showCurtain() {
    const cover = this.$('#opening-cover');
    if (!cover) return;
    clearTimeout(this.hideTimer);
    cover.removeAttribute('aria-hidden');
    cover.classList.remove('is-opened');
    document.body.classList.add('cover-locked');
  }
}
