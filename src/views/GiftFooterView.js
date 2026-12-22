import { BaseView } from './BaseView.js';

/**
 * GiftFooterView
 * Merender seksi Amplop Digital (#hadiah), daftar Turut Mengundang, dan Footer penutup.
 */
export class GiftFooterView extends BaseView {
  #renderBankCard(acc, idx) {
    const gradId = `chipGrad-${idx}`;
    return `
      <div class="bca-luxury-card relative rounded-3xl p-6 sm:p-7 border border-goldSunda-300/40 flex flex-col justify-between min-h-[235px] overflow-hidden" data-reveal="zoom-in">
        <div class="flex items-start justify-between">
          <svg class="w-11 h-8 text-goldSunda-300/90" viewBox="0 0 48 34" fill="none">
            <rect x="1" y="1" width="46" height="32" rx="6" fill="url(#${gradId})" stroke="#f4e3b8" stroke-width="1.2"/>
            <path d="M16 1V33M32 1V33M1 12H16M32 12H47M1 22H16M32 22H47" stroke="#0c261d" stroke-opacity="0.45" stroke-width="1"/>
            <defs>
              <linearGradient id="${gradId}" x1="0" y1="0" x2="48" y2="34">
                <stop stop-color="#f5e3b3"/>
                <stop offset="0.5" stop-color="#c99e48"/>
                <stop offset="1" stop-color="#9e7426"/>
              </linearGradient>
            </defs>
          </svg>

          <div class="text-right">
            <span class="inline-block px-3 py-1 rounded-lg bg-white/12 border border-goldSunda-300/35 text-goldSunda-200 font-bold tracking-[0.18em] text-sm">
              ${this.escapeHtml(acc.bankName)}
            </span>
            <p class="text-[10px] uppercase tracking-[0.2em] text-ivory-200/60 mt-1">
              ${this.escapeHtml(acc.subtitle || 'Transfer Rekening')}
            </p>
          </div>
        </div>

        <div class="my-6">
          <p class="text-[10px] uppercase tracking-[0.22em] text-ivory-200/60 mb-1">Nomor Rekening</p>
          <p class="font-mono text-2xl sm:text-[26px] font-semibold tracking-[0.14em] text-goldSunda-200">
            ${this.escapeHtml(acc.accountDisplay)}
          </p>
          <p class="mt-2.5 text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-ivory-100/95">
            ${this.escapeHtml(acc.accountHolder)}
          </p>
        </div>

        <button
          type="button"
          data-copy-text="${this.escapeHtml(acc.accountRaw)}"
          data-copy-label="${this.escapeHtml(acc.copyLabel)}"
          class="copy-btn w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-goldSunda-500 to-goldSunda-300 text-emeraldRoyal-950 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer shadow-lg"
        >
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
          </svg>
          <span>Salin Nomor Rekening</span>
        </button>
      </div>`;
  }

  #renderCoHosts(coHosts = []) {
    if (!coHosts.length) return '';
    const listHtml = coHosts
      .map(
        (name) =>
          `<li class="text-xs sm:text-sm text-[#4f5b54]">${this.escapeHtml(name)}</li>`
      )
      .join('');

    return `
      <div class="mt-10 rounded-2xl bg-ivory-50/90 border border-goldSunda-400/30 px-6 py-5 shadow-sm">
        <p class="text-[11px] uppercase tracking-[0.26em] text-goldSunda-600 font-semibold mb-2.5">
          Turut Mengundang
        </p>
        <ul class="space-y-1.5">${listHtml}</ul>
      </div>`;
  }

  render({ gift, couple, coHosts = [] }) {
    const accounts = Array.isArray(gift.accounts) ? gift.accounts : [];
    const accountsHtml = accounts
      .map((acc, idx) => this.#renderBankCard(acc, idx))
      .join('');

    this.setHtml(`
      <section id="hadiah" class="relative py-20 sm:py-24 px-5 bg-kawung-emerald text-ivory-100 overflow-hidden">
        <div class="max-w-3xl mx-auto relative z-10">
          <div class="text-center max-w-xl mx-auto mb-11" data-reveal="fade-up">
            <p class="text-xs uppercase tracking-[0.28em] text-goldSunda-300 font-semibold mb-2">Tanda Kasih</p>
            <h2 class="font-serif-editorial text-4xl sm:text-5xl font-semibold text-ivory-50">Amplop Digital</h2>
            <p class="mt-3 text-sm sm:text-base text-ivory-200/80 leading-relaxed">
              Doa restu Anda adalah hadiah terindah bagi kami. Namun apabila Bapak/Ibu/Saudara/i berkenan memberikan tanda kasih secara digital, kami menyediakan fasilitas di bawah ini dengan segala kerendahan hati.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            ${accountsHtml}

            <div class="rounded-3xl bg-emeraldRoyal-950/60 backdrop-blur-md border border-goldSunda-400/30 p-6 sm:p-7 flex flex-col justify-between" data-reveal="zoom-in" data-delay="100">
              <div>
                <div class="w-11 h-11 rounded-2xl bg-goldSunda-400/15 border border-goldSunda-300/35 text-goldSunda-300 flex items-center justify-center mb-4">
                  <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/>
                    <path d="M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z"/>
                  </svg>
                </div>
                <p class="text-[11px] uppercase tracking-[0.24em] text-goldSunda-300 font-semibold">Kirim Kado Fisik</p>
                <h3 class="font-serif-editorial text-2xl text-ivory-50 font-semibold mt-1">Alamat Pengiriman</h3>
                <p class="mt-3 text-xs sm:text-sm text-ivory-200/80 leading-relaxed">
                  <strong>${this.escapeHtml(gift.physicalRecipient)}</strong><br />
                  ${this.escapeHtml(gift.physicalAddress)}
                </p>
              </div>

              <button
                type="button"
                data-copy-text="${this.escapeHtml(gift.physicalCopyText)}"
                data-copy-label="${this.escapeHtml(gift.physicalCopyLabel)}"
                class="copy-btn mt-6 w-full py-2.5 px-4 rounded-xl border border-goldSunda-300/45 text-goldSunda-200 hover:bg-goldSunda-300/15 font-medium text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                </svg>
                <span>Salin Alamat Kado</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer class="relative py-20 px-5 text-center bg-kawung-light">
        <div class="max-w-lg mx-auto" data-reveal="fade-up">
          <p class="text-xs uppercase tracking-[0.28em] text-goldSunda-600 font-semibold mb-3">Hatur Nuhun</p>
          <p class="text-sm sm:text-base text-[#4f5b54] leading-relaxed">
            Atas kehadiran dan doa restu Bapak/Ibu/Saudara/i, kami mengucapkan terima kasih yang sebesar-besarnya. Semoga Allah SWT membalas segala kebaikan Anda.
          </p>
          <p class="font-serif-editorial italic text-xl text-emeraldRoyal-900 mt-5">Wassalamu&rsquo;alaikum Warahmatullahi Wabarakatuh</p>
          <p class="mt-6 text-xs uppercase tracking-[0.26em] text-[#6d7871]">Kami yang berbahagia,</p>
          <h2 class="font-script text-5xl sm:text-6xl text-emeraldRoyal-900 mt-2">${this.escapeHtml(couple.shortNames)}</h2>

          ${this.#renderCoHosts(coHosts)}

          <div class="mt-10 pt-7 border-t border-goldSunda-400/30">
            <p class="text-[11px] text-[#7a857e]">&copy; 2027 The Wedding of ${this.escapeHtml(couple.shortNames)} • Adat Sunda, Bandung</p>
          </div>
        </div>
      </footer>
    `);
  }
}
