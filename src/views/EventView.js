import { BaseView } from './BaseView.js';

/**
 * EventView
 * Merender seksi Hitung Mundur (#countdown) dan Jadwal Akad & Resepsi + Google Maps (#acara).
 */
export class EventView extends BaseView {
  #renderCountdownBox(id, label, initial = '00') {
    return `
      <div class="rounded-2xl bg-emeraldRoyal-950/65 border border-goldSunda-400/35 px-2 py-4 sm:py-6 shadow-xl backdrop-blur-sm">
        <div id="${id}" class="font-serif-editorial text-3xl sm:text-5xl font-bold text-goldSunda-200 tabular-nums">${initial}</div>
        <div class="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-ivory-200/70 mt-1">${label}</div>
      </div>`;
  }

  #renderScheduleIcon(type) {
    if (type === 'akad') {
      return `
        <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <circle cx="9" cy="14" r="5"/>
          <circle cx="15" cy="14" r="5"/>
          <path d="M12 4l1.5 2.5L12 9l-1.5-2.5L12 4z" fill="currentColor" stroke="none"/>
        </svg>`;
    }
    return `
      <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 21s-7-4.5-9-9.5C1.5 7.5 4.5 4 8 4c2 0 3.2 1 4 2.4C12.8 5 14 4 16 4c3.5 0 6.5 3.5 5 7.5-2 5-9 9.5-9 9.5z"/>
      </svg>`;
  }

  #renderScheduleCard(item) {
    const delayAttr = item.delay ? `data-delay="${item.delay}"` : '';
    return `
      <div
        class="relative rounded-3xl bg-ivory-50 border border-goldSunda-500/35 p-7 sm:p-8 shadow-[0_14px_40px_-18px_rgba(12,38,29,0.2)] flex flex-col items-center text-center overflow-hidden"
        data-reveal="${item.reveal}"
        ${delayAttr}
      >
        <div class="w-12 h-12 rounded-2xl bg-emeraldRoyal-900 text-goldSunda-300 flex items-center justify-center mb-5 shadow-md">
          ${this.#renderScheduleIcon(item.type)}
        </div>
        <p class="text-[11px] uppercase tracking-[0.28em] text-goldSunda-600 font-semibold">${this.escapeHtml(item.tag)}</p>
        <h3 class="font-serif-editorial text-3xl sm:text-4xl font-semibold text-emeraldRoyal-900 mt-1">${this.escapeHtml(item.title)}</h3>
        <div class="w-12 h-0.5 bg-goldSunda-400/70 my-4 rounded-full"></div>
        <div class="space-y-2 text-sm text-[#3c4841]">
          <p class="font-semibold text-emeraldRoyal-900 text-base">${this.escapeHtml(item.date)}</p>
          <p class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emeraldRoyal-900/6 text-emeraldRoyal-900 font-medium text-xs">
            <svg class="w-3.5 h-3.5 text-goldSunda-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="9"/>
              <path d="M12 7v5l3 2"/>
            </svg>
            <span>${this.escapeHtml(item.time)}</span>
          </p>
          <p class="pt-2 leading-relaxed text-[#55615a]">${item.descriptionHtml}</p>
        </div>
      </div>`;
  }

  #renderEtiquetteIcon(icon) {
    if (icon === 'dress') {
      return `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l3 4-1.5 2 3.5 12H7l3.5-12L9 7l3-4z"/></svg>`;
    }
    if (icon === 'time') {
      return `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`;
    }
    return `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7-4.5-9-9.5C1.5 7.5 4.5 4 8 4c2 0 3.2 1 4 2.4C12.8 5 14 4 16 4c3.5 0 6.5 3.5 5 7.5-2 5-9 9.5-9 9.5z"/></svg>`;
  }

  #renderEtiquetteSection(items = []) {
    if (!items.length) return '';
    const gridClass =
      items.length === 1
        ? 'max-w-md mx-auto'
        : items.length === 2
        ? 'grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto'
        : 'grid grid-cols-1 md:grid-cols-3 gap-4';

    const cards = items
      .map(
        (item) => `
          <div class="rounded-2xl bg-ivory-50 border border-goldSunda-500/30 p-5 text-center shadow-sm">
            <div class="w-10 h-10 mx-auto rounded-xl bg-emeraldRoyal-900 text-goldSunda-300 flex items-center justify-center mb-3">
              ${this.#renderEtiquetteIcon(item.icon)}
            </div>
            <h4 class="font-serif-editorial text-xl font-semibold text-emeraldRoyal-900">${this.escapeHtml(item.title)}</h4>
            <p class="mt-1.5 text-xs sm:text-sm text-[#55615a] leading-relaxed">${this.escapeHtml(item.description)}</p>
          </div>`
      )
      .join('');

    return `
      <div class="mt-8" data-reveal="fade-up" data-delay="200">
        <div class="${gridClass}">${cards}</div>
      </div>`;
  }

  render(event) {
    const schedulesHtml = event.schedules
      .map((item) => this.#renderScheduleCard(item))
      .join('');

    this.setHtml(`
      <section id="countdown" class="relative py-20 px-5 bg-kawung-emerald text-ivory-100 overflow-hidden">
        <div class="max-w-3xl mx-auto text-center relative z-10">
          <div data-reveal="fade-up">
            <p class="text-xs uppercase tracking-[0.3em] text-goldSunda-300 font-medium mb-2">Menuju Hari Bahagia</p>
            <h2 class="font-serif-editorial text-3xl sm:text-5xl font-semibold text-ivory-50">Hitung Mundur Acara</h2>
            <p class="mt-2 text-sm text-ivory-200/75">${this.escapeHtml(event.dateTimeLabel)}</p>
          </div>

          <div id="countdown-grid" class="grid grid-cols-4 gap-2.5 sm:gap-5 mt-9 max-w-xl mx-auto" data-reveal="zoom-in" data-delay="100">
            ${this.#renderCountdownBox('cd-days', 'Hari', '000')}
            ${this.#renderCountdownBox('cd-hours', 'Jam', '00')}
            ${this.#renderCountdownBox('cd-minutes', 'Menit', '00')}
            ${this.#renderCountdownBox('cd-seconds', 'Detik', '00')}
          </div>

          <p id="countdown-status" class="hidden mt-5 font-serif-editorial text-xl text-goldSunda-200 italic"></p>

          <div class="mt-9" data-reveal="fade-up" data-delay="200">
            <a
              id="btn-add-calendar"
              href="${this.escapeHtml(event.calendarUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-goldSunda-300/60 bg-goldSunda-400/15 hover:bg-goldSunda-400 hover:text-emeraldRoyal-950 text-goldSunda-200 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300"
            >
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <span>Simpan ke Google Calendar</span>
            </a>
          </div>
        </div>
      </section>

      <section id="acara" class="relative py-20 sm:py-24 px-5">
        <div class="max-w-4xl mx-auto">
          <div class="text-center max-w-xl mx-auto mb-12" data-reveal="fade-up">
            <p class="text-xs uppercase tracking-[0.28em] text-goldSunda-600 font-semibold mb-2">Rangkaian Acara</p>
            <h2 class="font-serif-editorial text-4xl sm:text-5xl font-semibold text-emeraldRoyal-900">Akad Nikah &amp; Resepsi</h2>
            <p class="mt-3 text-sm sm:text-base text-[#55615a]">
              Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">${schedulesHtml}</div>

          <div class="mt-8 rounded-3xl bg-emeraldRoyal-900 text-ivory-100 border border-goldSunda-400/35 overflow-hidden shadow-2xl" data-reveal="fade-up" data-delay="200">
            <div class="grid grid-cols-1 lg:grid-cols-2">
              <div class="p-7 sm:p-9 flex flex-col justify-center">
                <span class="inline-flex items-center gap-2 text-goldSunda-300 text-xs uppercase tracking-[0.25em] font-semibold mb-3">
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  <span>Lokasi Acara</span>
                </span>
                <h3 class="font-serif-editorial text-2xl sm:text-3xl font-semibold text-ivory-50 leading-snug">
                  ${this.escapeHtml(event.venue.title)}
                </h3>
                <p id="venue-address-text" class="mt-3 text-sm sm:text-base text-ivory-200/85 leading-relaxed">
                  ${this.escapeHtml(event.venue.address)}
                </p>

                <div class="flex flex-wrap items-center gap-3 mt-6">
                  <a
                    href="${this.escapeHtml(event.venue.mapsUrl)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-goldSunda-500 to-goldSunda-300 text-emeraldRoyal-950 font-semibold text-xs sm:text-sm shadow-lg hover:brightness-105 active:scale-[0.98] transition-all"
                  >
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                      <polygon points="3 11 22 2 13 21 11 13 3 11"/>
                    </svg>
                    <span>Buka Google Maps</span>
                  </a>

                  <button
                    type="button"
                    data-copy-text="${this.escapeHtml(event.venue.copyAddress)}"
                    data-copy-label="Alamat acara berhasil disalin!"
                    class="copy-btn inline-flex items-center gap-2 px-5 py-3 rounded-full border border-goldSunda-300/45 text-goldSunda-200 hover:bg-goldSunda-300/15 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                  >
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="9" y="9" width="13" height="13" rx="2"/>
                      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                    </svg>
                    <span>Salin Alamat</span>
                  </button>
                </div>
              </div>

              <div class="h-64 sm:h-72 lg:h-auto min-h-[260px] bg-emeraldRoyal-950 relative border-t lg:border-t-0 lg:border-l border-goldSunda-400/25">
                <iframe
                  title="Peta Lokasi Pernikahan Erlan dan Devi — Pasir Impun, Mandalajati, Bandung"
                  src="${this.escapeHtml(event.venue.embedUrl)}"
                  class="w-full h-full border-0"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  allowfullscreen
                ></iframe>
              </div>
            </div>
          </div>

          ${this.#renderEtiquetteSection(event.etiquette)}
        </div>
      </section>
    `);
  }

  updateCountdown({ days, hours, minutes, seconds, isFinished }) {
    const daysEl = this.$('#cd-days');
    const hoursEl = this.$('#cd-hours');
    const minsEl = this.$('#cd-minutes');
    const secsEl = this.$('#cd-seconds');
    const statusEl = this.$('#countdown-status');

    if (daysEl) daysEl.textContent = days;
    if (hoursEl) hoursEl.textContent = hours;
    if (minsEl) minsEl.textContent = minutes;
    if (secsEl) secsEl.textContent = seconds;

    if (isFinished && statusEl) {
      statusEl.textContent = 'Alhamdulillah, Hari Bahagia Telah Tiba!';
      statusEl.classList.remove('hidden');
    }
  }
}
