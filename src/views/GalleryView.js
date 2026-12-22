import { BaseView } from './BaseView.js';

/**
 * GalleryView
 * Merender Galeri Pre-Wedding (#galeri) dan modal Lightbox (#lightbox-modal).
 */
export class GalleryView extends BaseView {
  #renderTile(item, idx) {
    const delayAttr = item.delay ? `data-delay="${item.delay}"` : '';

    if (item.variant === 'wide') {
      return `
        <button
          type="button"
          class="gallery-item group relative col-span-2 md:col-span-2 aspect-[16/10] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-goldSunda-500/25 cursor-pointer text-left"
          data-index="${idx}"
          data-src="${this.escapeHtml(item.src)}"
          data-caption="${this.escapeHtml(item.caption)}"
          data-reveal="${item.reveal}"
          ${delayAttr}
        >
          <img src="${this.escapeHtml(item.src)}" alt="${this.escapeHtml(item.alt)}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
          <div class="absolute inset-0 bg-gradient-to-t from-emeraldRoyal-950/75 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity"></div>
          <div class="absolute bottom-3 left-4 right-4 text-ivory-50">
            <p class="font-serif-editorial text-lg sm:text-xl leading-tight">${this.escapeHtml(item.title)}</p>
            <p class="text-[11px] text-goldSunda-200/85">${this.escapeHtml(item.subtitle || '')}</p>
          </div>
        </button>`;
    }

    if (item.variant === 'feature') {
      return `
        <button
          type="button"
          class="gallery-item group relative col-span-2 md:col-span-1 aspect-[16/10] md:aspect-auto rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-goldSunda-500/25 cursor-pointer text-left"
          data-index="${idx}"
          data-src="${this.escapeHtml(item.src)}"
          data-caption="${this.escapeHtml(item.caption)}"
          data-reveal="${item.reveal}"
          ${delayAttr}
        >
          <img src="${this.escapeHtml(item.src)}" alt="${this.escapeHtml(item.alt)}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
          <div class="absolute inset-0 bg-gradient-to-t from-emeraldRoyal-950/75 via-transparent to-transparent opacity-75 group-hover:opacity-95 transition-opacity"></div>
          <div class="absolute bottom-3 left-3.5 right-3 text-ivory-50">
            <p class="font-serif-editorial text-base sm:text-lg leading-tight">${this.escapeHtml(item.title)}</p>
          </div>
        </button>`;
    }

    if (item.variant === 'banner') {
      return `
        <button
          type="button"
          class="gallery-item group relative col-span-2 md:col-span-2 aspect-[16/9] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-goldSunda-500/25 cursor-pointer text-left"
          data-index="${idx}"
          data-src="${this.escapeHtml(item.src)}"
          data-caption="${this.escapeHtml(item.caption)}"
          data-reveal="${item.reveal}"
          ${delayAttr}
        >
          <img src="${this.escapeHtml(item.src)}" alt="${this.escapeHtml(item.alt)}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
          <div class="absolute inset-0 bg-gradient-to-t from-emeraldRoyal-950/75 via-emeraldRoyal-950/15 to-transparent"></div>
          <div class="absolute bottom-4 left-5 right-5 text-ivory-50 flex items-end justify-between gap-4">
            <div>
              <p class="text-[11px] uppercase tracking-[0.22em] text-goldSunda-300">${this.escapeHtml(item.eyebrow || '')}</p>
              <p class="font-serif-editorial text-xl sm:text-2xl">${this.escapeHtml(item.title)}</p>
            </div>
            <span class="hidden sm:inline-flex items-center gap-1 text-xs text-goldSunda-200 bg-emeraldRoyal-950/50 px-3 py-1.5 rounded-full border border-goldSunda-300/35">Lihat Foto</span>
          </div>
        </button>`;
    }

    const isTop = item.variant === 'portrait-top';
    const aspectClass = isTop ? 'aspect-[3/4] md:aspect-auto' : 'aspect-[3/4]';
    const imgPosClass = isTop ? 'object-top' : '';

    return `
      <button
        type="button"
        class="gallery-item group relative col-span-1 ${aspectClass} rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-goldSunda-500/25 cursor-pointer text-left"
        data-index="${idx}"
        data-src="${this.escapeHtml(item.src)}"
        data-caption="${this.escapeHtml(item.caption)}"
        data-reveal="${item.reveal}"
        ${delayAttr}
      >
        <img src="${this.escapeHtml(item.src)}" alt="${this.escapeHtml(item.alt)}" class="w-full h-full object-cover ${imgPosClass} transition-transform duration-700 group-hover:scale-105" loading="lazy" />
        <div class="absolute inset-0 bg-gradient-to-t from-emeraldRoyal-950/75 via-transparent to-transparent opacity-75 group-hover:opacity-95 transition-opacity"></div>
        <div class="absolute bottom-3 left-3.5 right-3 text-ivory-50">
          <p class="font-serif-editorial text-base sm:text-lg leading-tight">${this.escapeHtml(item.title)}</p>
        </div>
      </button>`;
  }

  render(items) {
    const tilesHtml = items.map((item, idx) => this.#renderTile(item, idx)).join('');

    this.setHtml(`
      <section id="galeri" class="relative py-20 sm:py-24 px-5 bg-ivory-200/65 border-y border-goldSunda-400/25">
        <div class="max-w-5xl mx-auto">
          <div class="text-center max-w-xl mx-auto mb-12" data-reveal="fade-up">
            <p class="text-xs uppercase tracking-[0.28em] text-goldSunda-600 font-semibold mb-2">Momen Indah</p>
            <h2 class="font-serif-editorial text-4xl sm:text-5xl font-semibold text-emeraldRoyal-900">Galeri Pre-Wedding</h2>
            <p class="mt-3 text-sm sm:text-base text-[#55615a]">
              Potret kenangan langkah awal menuju mahligai rumah tangga dalam nuansa budaya Nusantara &amp; Tatar Pasundan.
            </p>
          </div>
          <div class="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">${tilesHtml}</div>
        </div>
      </section>

      <div id="lightbox-modal" role="dialog" aria-modal="true" aria-label="Pratinjau Foto Galeri" class="fixed inset-0 z-50 hidden items-center justify-center bg-emeraldRoyal-950/95 backdrop-blur-md p-4">
        <button id="lightbox-close" type="button" aria-label="Tutup galeri" class="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-ivory-50 flex items-center justify-center transition cursor-pointer">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <button id="lightbox-prev" type="button" aria-label="Foto sebelumnya" class="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-goldSunda-400/30 text-ivory-50 flex items-center justify-center transition cursor-pointer">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>

        <figure class="max-w-3xl w-full flex flex-col items-center">
          <img id="lightbox-img" src="" alt="" class="max-h-[75dvh] max-w-full rounded-2xl object-contain shadow-2xl border border-goldSunda-400/30" />
          <figcaption class="mt-4 text-center px-4">
            <p id="lightbox-caption" class="font-serif-editorial text-lg sm:text-xl text-ivory-100"></p>
            <p id="lightbox-counter" class="text-xs text-goldSunda-300/80 mt-1"></p>
          </figcaption>
        </figure>

        <button id="lightbox-next" type="button" aria-label="Foto berikutnya" class="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-goldSunda-400/30 text-ivory-50 flex items-center justify-center transition cursor-pointer">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>
    `);
  }

  bindEvents({ onSelect, onClose, onPrev, onNext }) {
    this.$$('.gallery-item').forEach((item, idx) => {
      item.addEventListener('click', () => onSelect(idx));
    });

    const modal = this.$('#lightbox-modal');
    this.$('#lightbox-close')?.addEventListener('click', onClose);
    this.$('#lightbox-prev')?.addEventListener('click', onPrev);
    this.$('#lightbox-next')?.addEventListener('click', onNext);

    modal?.addEventListener('click', (e) => {
      if (e.target === modal) onClose();
    });
  }

  updateLightbox({ isOpen, index, total, currentItem }) {
    const modal = this.$('#lightbox-modal');
    if (!modal) return;

    if (!isOpen || !currentItem) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      if (!document.body.classList.contains('cover-locked')) {
        document.body.style.overflow = '';
      }
      return;
    }

    const imgEl = this.$('#lightbox-img');
    const captionEl = this.$('#lightbox-caption');
    const counterEl = this.$('#lightbox-counter');

    if (imgEl) {
      imgEl.src = currentItem.src;
      imgEl.alt = currentItem.caption || 'Foto Pre-Wedding';
    }
    if (captionEl) captionEl.textContent = currentItem.caption || '';
    if (counterEl) counterEl.textContent = `${index + 1} / ${total}`;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }
}
