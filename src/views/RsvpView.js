import { BaseView } from './BaseView.js';

/**
 * RsvpView
 * Merender seksi RSVP & Ucapan Doa (#rsvp) serta memperbarui statistik & daftar ucapan.
 */
export class RsvpView extends BaseView {
  #getInitials(name) {
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  #formatDateID(isoString) {
    try {
      return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(isoString));
    } catch {
      return 'Baru saja';
    }
  }

  render() {
    this.setHtml(`
      <section id="rsvp" class="relative py-20 sm:py-24 px-5">
        <div class="max-w-4xl mx-auto">
          <div class="text-center max-w-xl mx-auto mb-10" data-reveal="fade-up">
            <p class="text-xs uppercase tracking-[0.28em] text-goldSunda-600 font-semibold mb-2">Konfirmasi &amp; Doa Restu</p>
            <h2 class="font-serif-editorial text-4xl sm:text-5xl font-semibold text-emeraldRoyal-900">Ucapan Tamu</h2>
            <p class="mt-3 text-sm sm:text-base text-[#55615a]">
              Doa restu Bapak/Ibu/Saudara/i merupakan karunia yang sangat berarti bagi kami. Silakan konfirmasi kehadiran dan kirimkan ucapan terbaik Anda.
            </p>
          </div>

          <div class="grid grid-cols-3 gap-3 max-w-lg mx-auto mb-10" data-reveal="fade-up" data-delay="100">
            <div class="rounded-2xl bg-ivory-50 border border-goldSunda-400/35 py-3.5 px-3 text-center shadow-sm">
              <div id="stat-hadir" class="font-serif-editorial text-2xl sm:text-3xl font-bold text-emeraldRoyal-800">0</div>
              <div class="text-[11px] text-[#5c6861] font-medium">Hadir</div>
            </div>
            <div class="rounded-2xl bg-ivory-50 border border-goldSunda-400/35 py-3.5 px-3 text-center shadow-sm">
              <div id="stat-tidak" class="font-serif-editorial text-2xl sm:text-3xl font-bold text-amber-800">0</div>
              <div class="text-[11px] text-[#5c6861] font-medium">Berhalangan</div>
            </div>
            <div class="rounded-2xl bg-ivory-50 border border-goldSunda-400/35 py-3.5 px-3 text-center shadow-sm">
              <div id="stat-total" class="font-serif-editorial text-2xl sm:text-3xl font-bold text-goldSunda-600">0</div>
              <div class="text-[11px] text-[#5c6861] font-medium">Total Ucapan</div>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            <form id="rsvp-form" class="lg:col-span-5 rounded-3xl bg-ivory-50 border border-goldSunda-500/35 p-6 sm:p-7 shadow-[0_14px_38px_-16px_rgba(12,38,29,0.18)] space-y-4" data-reveal="fade-left">
              <input id="rsvp-website" name="website" type="text" value="" tabindex="-1" autocomplete="off" aria-hidden="true" style="display: none;" />
              <div>
                <label for="rsvp-name" class="block text-xs font-semibold uppercase tracking-wider text-emeraldRoyal-900 mb-1.5">
                  Nama Lengkap <span class="text-red-600">*</span>
                </label>
                <input id="rsvp-name" name="name" type="text" required maxlength="50" placeholder="Masukkan nama Anda" class="w-full rounded-xl border border-goldSunda-500/35 bg-white px-4 py-2.5 text-sm text-emeraldRoyal-950 focus:outline-none focus:ring-2 focus:ring-goldSunda-400 focus:border-goldSunda-500 transition" />
              </div>

              <div>
                <span class="block text-xs font-semibold uppercase tracking-wider text-emeraldRoyal-900 mb-1.5">
                  Konfirmasi Kehadiran <span class="text-red-600">*</span>
                </span>
                <div class="grid grid-cols-3 gap-2">
                  <label class="cursor-pointer">
                    <input type="radio" name="attendance" value="Hadir" checked class="peer sr-only" />
                    <span class="block text-center py-2 px-2 rounded-xl border border-goldSunda-500/35 bg-white text-xs font-medium text-[#44524a] peer-checked:bg-emeraldRoyal-900 peer-checked:text-goldSunda-200 peer-checked:border-emeraldRoyal-900 transition">Hadir</span>
                  </label>
                  <label class="cursor-pointer">
                    <input type="radio" name="attendance" value="Masih Ragu" class="peer sr-only" />
                    <span class="block text-center py-2 px-2 rounded-xl border border-goldSunda-500/35 bg-white text-xs font-medium text-[#44524a] peer-checked:bg-amber-700 peer-checked:text-white peer-checked:border-amber-700 transition">Ragu</span>
                  </label>
                  <label class="cursor-pointer">
                    <input type="radio" name="attendance" value="Tidak Hadir" class="peer sr-only" />
                    <span class="block text-center py-2 px-2 rounded-xl border border-goldSunda-500/35 bg-white text-xs font-medium text-[#44524a] peer-checked:bg-stone-700 peer-checked:text-white peer-checked:border-stone-700 transition">Tidak</span>
                  </label>
                </div>
              </div>

              <div id="guest-count-wrapper">
                <label for="rsvp-guests" class="block text-xs font-semibold uppercase tracking-wider text-emeraldRoyal-900 mb-1.5">Jumlah Tamu</label>
                <select id="rsvp-guests" name="guests" class="w-full rounded-xl border border-goldSunda-500/35 bg-white px-4 py-2.5 text-sm text-emeraldRoyal-950 focus:outline-none focus:ring-2 focus:ring-goldSunda-400 transition">
                  <option value="1">1 Orang</option>
                  <option value="2" selected>2 Orang</option>
                  <option value="3">3 Orang</option>
                  <option value="4">4 Orang</option>
                  <option value="5">5 Orang</option>
                </select>
              </div>

              <div>
                <div class="flex items-center justify-between mb-1.5">
                  <label for="rsvp-message" class="block text-xs font-semibold uppercase tracking-wider text-emeraldRoyal-900">
                    Ucapan &amp; Doa Restu <span class="text-red-600">*</span>
                  </label>
                  <span id="char-count" class="text-[11px] text-[#6d7972]">Sisa 300 karakter</span>
                </div>
                <textarea id="rsvp-message" name="message" rows="4" required maxlength="300" placeholder="Tuliskan ucapan selamat dan doa terbaik untuk Erlan &amp; Devi..." class="w-full rounded-xl border border-goldSunda-500/35 bg-white px-4 py-2.5 text-sm text-emeraldRoyal-950 focus:outline-none focus:ring-2 focus:ring-goldSunda-400 transition resize-none"></textarea>
              </div>

              <button type="submit" class="w-full py-3 px-6 rounded-xl bg-emeraldRoyal-900 hover:bg-emeraldRoyal-800 text-goldSunda-200 font-semibold text-sm tracking-wide shadow-md active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
                <span>Kirim Ucapan &amp; Konfirmasi</span>
              </button>
            </form>

            <div class="lg:col-span-7 rounded-3xl bg-ivory-50/90 border border-goldSunda-500/30 p-5 sm:p-6 shadow-sm" data-reveal="fade-right" data-delay="100">
              <div class="flex items-center justify-between pb-3 mb-4 border-b border-goldSunda-400/25">
                <h3 class="font-serif-editorial text-2xl font-semibold text-emeraldRoyal-900">Doa &amp; Ucapan Hangat</h3>
                <span class="text-[11px] uppercase tracking-wider text-goldSunda-600 font-semibold">Terbaru</span>
              </div>
              <div id="wishes-list" class="wishes-scroll space-y-3.5 max-h-[430px] overflow-y-auto pr-1"></div>
            </div>
          </div>
        </div>
      </section>
    `);
  }

  prefillGuestName(name) {
    const input = this.$('#rsvp-name');
    if (name && input && !input.value) {
      input.value = name.slice(0, 50);
    }
  }

  bindEvents({ onSubmit }) {
    const form = this.$('#rsvp-form');
    const msgInput = this.$('#rsvp-message');
    const charCount = this.$('#char-count');
    const guestWrapper = this.$('#guest-count-wrapper');
    const guestSelect = this.$('#rsvp-guests');

    msgInput?.addEventListener('input', () => {
      if (charCount) {
        const remaining = Math.max(0, 300 - msgInput.value.length);
        charCount.textContent = `Sisa ${remaining} karakter`;
      }
    });

    this.$$('input[name="attendance"]').forEach((radio) => {
      radio.addEventListener('change', () => {
        const hideGuests = radio.value === 'Tidak Hadir';
        guestWrapper?.classList.toggle('opacity-45', hideGuests);
        if (guestSelect) guestSelect.disabled = hideGuests;
      });
    });

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = this.$('#rsvp-name')?.value || '';
      const attendance =
        this.$('input[name="attendance"]:checked')?.value || 'Hadir';
      const guests = guestSelect?.value || 1;
      const message = msgInput?.value || '';
      const honeypot = this.$('#rsvp-website')?.value || '';

      onSubmit({ name, attendance, guests, message, honeypot });
    });
  }

  resetMessageInput() {
    const msgInput = this.$('#rsvp-message');
    const charCount = this.$('#char-count');
    if (msgInput) msgInput.value = '';
    if (charCount) charCount.textContent = 'Sisa 300 karakter';
  }

  renderWishes({ wishes, stats }) {
    const statHadir = this.$('#stat-hadir');
    const statTidak = this.$('#stat-tidak');
    const statTotal = this.$('#stat-total');
    const listEl = this.$('#wishes-list');

    if (statHadir) statHadir.textContent = stats.hadir;
    if (statTidak) statTidak.textContent = stats.tidak;
    if (statTotal) statTotal.textContent = stats.total;
    if (!listEl) return;

    if (!wishes.length) {
      listEl.innerHTML = `
        <div class="rounded-2xl border border-dashed border-goldSunda-400/40 bg-white/70 px-5 py-10 text-center">
          <p class="font-serif-editorial text-lg text-emeraldRoyal-900 font-medium">Belum ada ucapan doa</p>
          <p class="text-xs sm:text-sm text-[#6d7871] mt-1">
            Jadilah yang pertama mengirimkan konfirmasi kehadiran &amp; doa restu untuk Erlan &amp; Devi.
          </p>
        </div>`;
      return;
    }

    listEl.innerHTML = wishes
      .map((wish) => {
        const badgeStyle =
          wish.attendance === 'Hadir'
            ? 'bg-emerald-900/10 text-emerald-900 border-emerald-800/20'
            : wish.attendance === 'Masih Ragu'
            ? 'bg-amber-100 text-amber-900 border-amber-300/60'
            : 'bg-stone-100 text-stone-700 border-stone-300/70';

        const metaText =
          wish.attendance === 'Hadir' && wish.guests > 0
            ? `${this.#formatDateID(wish.createdAt)} • ${wish.guests} Tamu`
            : this.#formatDateID(wish.createdAt);

        return `
          <article class="rounded-2xl bg-white border border-goldSunda-400/25 p-4 shadow-[0_4px_16px_-10px_rgba(12,38,29,0.2)]">
            <div class="flex items-start justify-between gap-2 mb-2">
              <div class="flex items-center gap-2.5 min-w-0">
                <div class="w-9 h-9 rounded-full bg-emeraldRoyal-900 text-goldSunda-200 flex items-center justify-center text-xs font-bold shrink-0">
                  ${this.escapeHtml(this.#getInitials(wish.name))}
                </div>
                <div class="min-w-0">
                  <h4 class="text-sm font-semibold text-emeraldRoyal-950 truncate">${this.escapeHtml(wish.name)}</h4>
                  <p class="text-[11px] text-[#78837c]">${this.escapeHtml(metaText)}</p>
                </div>
              </div>
              <span class="shrink-0 text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${badgeStyle}">
                ${this.escapeHtml(wish.attendance)}
              </span>
            </div>
            <p class="text-xs sm:text-sm text-[#3d4942] leading-relaxed pl-11">${this.escapeHtml(wish.message)}</p>
          </article>`;
      })
      .join('');
  }
}
