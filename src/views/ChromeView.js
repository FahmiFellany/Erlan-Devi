import { BaseView } from './BaseView.js';

/**
 * ChromeView
 * Merender elemen UI global: tombol musik melayang, navigasi bawah sticky,
 * notifikasi toast, serta efek kelopak melati (petals).
 */
export class ChromeView extends BaseView {
  constructor(mountSelector) {
    super(mountSelector);
    this.toastTimeout = null;
    this.petalsSpawned = false;
  }

  render() {
    this.setHtml(`
      <button
        id="btn-back-cover"
        type="button"
        title="Kembali ke Cover Pembuka"
        aria-label="Kembali ke Cover Pembuka"
        class="fixed top-4 left-4 sm:top-6 sm:left-6 z-40 hidden items-center gap-1.5 px-3.5 py-2 rounded-full bg-emeraldRoyal-900/92 text-goldSunda-200 border border-goldSunda-400/50 shadow-2xl backdrop-blur-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
      >
        <svg class="w-4 h-4 text-goldSunda-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
        <span class="text-[11px] font-medium tracking-wide">Cover</span>
      </button>

      <div id="floating-actions" class="fixed right-4 bottom-20 sm:right-6 sm:bottom-24 z-40 hidden flex-col items-end gap-2.5">
        <button
          id="btn-refresh-page"
          type="button"
          title="Muat ulang halaman"
          aria-label="Muat ulang halaman"
          class="w-11 h-11 rounded-full bg-emeraldRoyal-900/92 text-goldSunda-200 border border-goldSunda-400/50 shadow-2xl backdrop-blur-md flex items-center justify-center hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <svg class="w-4 h-4 text-goldSunda-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="23 4 23 10 17 10"/>
            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
          </svg>
        </button>

        <button
          id="music-toggle"
          type="button"
          aria-label="Putar atau jeda musik latar"
          class="flex items-center gap-2.5 pl-2.5 pr-3.5 py-2 rounded-full bg-emeraldRoyal-900/92 text-goldSunda-200 border border-goldSunda-400/50 shadow-2xl backdrop-blur-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <span id="music-disc" class="w-8 h-8 rounded-full bg-gradient-to-br from-goldSunda-300 to-goldSunda-600 text-emeraldRoyal-950 flex items-center justify-center spin-slow spin-paused shadow-inner">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
            </svg>
          </span>
          <span class="flex items-end gap-0.5 h-3.5" aria-hidden="true">
            <span class="music-bar w-0.5 h-1.5 bg-goldSunda-300 rounded-full"></span>
            <span class="music-bar w-0.5 h-3 bg-goldSunda-300 rounded-full" style="animation-delay:0.2s"></span>
            <span class="music-bar w-0.5 h-2 bg-goldSunda-300 rounded-full" style="animation-delay:0.4s"></span>
          </span>
        </button>
      </div>

      <nav id="bottom-nav" aria-label="Navigasi Undangan" class="fixed bottom-3.5 left-1/2 -translate-x-1/2 z-40 hidden w-[calc(100%-1.5rem)] max-w-md rounded-full bg-emeraldRoyal-950/90 backdrop-blur-lg border border-goldSunda-400/35 px-2 py-1.5 shadow-[0_14px_35px_rgba(8,27,20,0.55)]">
        <ul class="grid grid-cols-5 gap-1 text-center">
          <li>
            <a href="#mempelai" data-nav="mempelai" class="nav-link flex flex-col items-center py-1.5 px-1 rounded-full text-ivory-200/75 hover:text-goldSunda-200 transition-colors">
              <svg class="w-4 h-4 mb-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M12 21s-7-4.5-9-9.5C1.5 7.5 4.5 4 8 4c2 0 3.2 1 4 2.4C12.8 5 14 4 16 4c3.5 0 6.5 3.5 5 7.5-2 5-9 9.5-9 9.5z"/>
              </svg>
              <span class="text-[10px] font-medium">Mempelai</span>
            </a>
          </li>
          <li>
            <a href="#acara" data-nav="acara" class="nav-link flex flex-col items-center py-1.5 px-1 rounded-full text-ivory-200/75 hover:text-goldSunda-200 transition-colors">
              <svg class="w-4 h-4 mb-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <span class="text-[10px] font-medium">Acara</span>
            </a>
          </li>
          <li>
            <a href="#galeri" data-nav="galeri" class="nav-link flex flex-col items-center py-1.5 px-1 rounded-full text-ivory-200/75 hover:text-goldSunda-200 transition-colors">
              <svg class="w-4 h-4 mb-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
              </svg>
              <span class="text-[10px] font-medium">Galeri</span>
            </a>
          </li>
          <li>
            <a href="#rsvp" data-nav="rsvp" class="nav-link flex flex-col items-center py-1.5 px-1 rounded-full text-ivory-200/75 hover:text-goldSunda-200 transition-colors">
              <svg class="w-4 h-4 mb-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
              </svg>
              <span class="text-[10px] font-medium">Ucapan</span>
            </a>
          </li>
          <li>
            <a href="#hadiah" data-nav="hadiah" class="nav-link flex flex-col items-center py-1.5 px-1 rounded-full text-ivory-200/75 hover:text-goldSunda-200 transition-colors">
              <svg class="w-4 h-4 mb-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/>
              </svg>
              <span class="text-[10px] font-medium">Hadiah</span>
            </a>
          </li>
        </ul>
      </nav>

      <div id="toast" role="status" aria-live="polite" class="fixed top-5 left-1/2 -translate-x-1/2 -translate-y-20 opacity-0 z-[70] px-5 py-3 rounded-full bg-emeraldRoyal-950 text-goldSunda-200 border border-goldSunda-400/45 text-xs sm:text-sm font-medium shadow-2xl transition-all duration-300 pointer-events-none flex items-center gap-2 max-w-[92vw]">
        <svg class="w-4 h-4 shrink-0 text-goldSunda-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
        <span id="toast-message">Berhasil disalin!</span>
      </div>
    `);
  }

  bindMusicToggle(handler) {
    this.$('#music-toggle')?.addEventListener('click', handler);
  }

  bindBackToCover(handler) {
    this.$('#btn-back-cover')?.addEventListener('click', handler);
  }

  bindRefreshPage(handler) {
    this.$('#btn-refresh-page')?.addEventListener('click', handler);
  }

  showFloatingControls() {
    const backBtn = this.$('#btn-back-cover');
    const floatingActions = this.$('#floating-actions');
    const bottomNav = this.$('#bottom-nav');

    if (backBtn) {
      backBtn.classList.remove('hidden');
      backBtn.classList.add('flex');
    }
    if (floatingActions) {
      floatingActions.classList.remove('hidden');
      floatingActions.classList.add('flex');
    }
    bottomNav?.classList.remove('hidden');
  }

  hideFloatingControls() {
    const backBtn = this.$('#btn-back-cover');
    const floatingActions = this.$('#floating-actions');
    const bottomNav = this.$('#bottom-nav');

    if (backBtn) {
      backBtn.classList.add('hidden');
      backBtn.classList.remove('flex');
    }
    if (floatingActions) {
      floatingActions.classList.add('hidden');
      floatingActions.classList.remove('flex');
    }
    bottomNav?.classList.add('hidden');
  }

  setMusicState(playing) {
    this.$('#music-disc')?.classList.toggle('spin-paused', !playing);
    this.$$('.music-bar').forEach((bar) => bar.classList.toggle('eq-bar', playing));
    this.$('#music-toggle')?.setAttribute(
      'aria-label',
      playing ? 'Jeda musik latar' : 'Putar musik latar'
    );
  }

  showToast(message) {
    const toast = this.$('#toast');
    const msgEl = this.$('#toast-message');
    if (!toast || !msgEl) return;

    msgEl.textContent = message;
    toast.classList.remove('-translate-y-20', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');

    clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => {
      toast.classList.add('-translate-y-20', 'opacity-0');
      toast.classList.remove('translate-y-0', 'opacity-100');
    }, 2800);
  }

  spawnPetals() {
    if (this.petalsSpawned) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const container = document.getElementById('petals-container');
    if (!container) return;

    this.petalsSpawned = true;
    const count = window.innerWidth < 640 ? 7 : 11;

    for (let i = 0; i < count; i++) {
      const petal = document.createElement('div');
      petal.className = 'petal';
      const size = 10 + Math.random() * 10;
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.animationDuration = `${11 + Math.random() * 10}s`;
      petal.style.animationDelay = `${Math.random() * 8}s`;
      petal.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none">
        <path d="M12 2C16 7 19 11 19 15C19 19 15.8 22 12 22C8.2 22 5 19 5 15C5 11 8 7 12 2Z" fill="#f3e6c8" fill-opacity="0.72" stroke="#c59a45" stroke-opacity="0.35" stroke-width="0.8"/>
      </svg>`;
      container.appendChild(petal);
    }
  }
}
