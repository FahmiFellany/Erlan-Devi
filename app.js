/* ==========================================================================
   Undangan Pernikahan Adat Sunda — Erlan & Devi
   Interactive Logic: Dynamic URL Guest Parser, Auto Audio, Countdown,
   Scroll Reveal, Lightbox Gallery, Persistent RSVP & Wishes, Digital Gift
   ========================================================================== */

(function () {
  'use strict';

  // Target Event Date: Minggu, 10 Januari 2029, 08:00 WIB (UTC+7)
  const WEDDING_DATE_ISO = '2029-01-10T08:00:00+07:00';
  const STORAGE_KEY = 'erlan_devi_wishes_v1';

  // Default seeded wishes so the guestbook feels warm immediately
  const DEFAULT_WISHES = [
    {
      id: 'seed-1',
      name: 'Kang Dedi & Teh Rina',
      attendance: 'Hadir',
      guests: 2,
      message:
        'Wilujeng ngawangun rumah tangga kanggo Erlan & Devi! Mugi sing janten kulawarga sakinah, mawaddah, warahmah, salawasna dina ridho Allah SWT.',
      createdAt: '2026-12-20T09:15:00+07:00',
    },
    {
      id: 'seed-2',
      name: 'Keluarga Besar H. Suryana',
      attendance: 'Hadir',
      guests: 4,
      message:
        'Barakallahu lakuma wa baraka alaikuma wa jamaa bainakuma fi khair. InsyaAllah kami sekeluarga hadir di Pasir Impun.',
      createdAt: '2026-12-21T14:30:00+07:00',
    },
    {
      id: 'seed-3',
      name: 'Nadia Kartika',
      attendance: 'Hadir',
      guests: 1,
      message:
        'Selamat menempuh hidup baru Devi & Erlan! Lancar sampai hari H, semoga selalu saling melengkapi dan bahagia dunia akhirat.',
      createdAt: '2026-12-22T11:05:00+07:00',
    },
    {
      id: 'seed-4',
      name: 'Fajar Pratama',
      attendance: 'Tidak Hadir',
      guests: 0,
      message:
        'Mohon maaf belum bisa hadir langsung karena tugas di luar kota, namun doa terbaik selalu menyertai pernikahan kalian berdua.',
      createdAt: '2026-12-22T18:40:00+07:00',
    },
  ];

  // =========================================================================
  // 1. DYNAMIC GUEST NAME PARSER
  // Supports: ?to=Nama+Tamu, ?kepada=..., #to=NamaTamu, AND /to=NamaTamu
  // (Matches https://github.com/FahmiFellany/Erlan-Devi.git/to=NamaTamu format)
  // =========================================================================
  function getGuestNameFromUrl() {
    try {
      // 1) Standard query string (?to=NamaTamu or ?kepada=NamaTamu)
      const params = new URLSearchParams(window.location.search);
      let raw = params.get('to') || params.get('kepada') || params.get('guest');

      // 2) Hash parameter (#to=NamaTamu)
      if (!raw && window.location.hash) {
        const hashMatch = window.location.hash.match(/(?:^|[#&?])to=([^&]+)/i);
        if (hashMatch && hashMatch[1]) {
          raw = hashMatch[1];
        }
      }

      // 3) Path segment (/to=NamaTamu) as requested in prompt
      if (!raw && window.location.pathname) {
        const pathMatch = window.location.pathname.match(/\/to=([^/?#]+)/i);
        if (pathMatch && pathMatch[1]) {
          raw = pathMatch[1];
        }
      }

      if (!raw) return null;

      // Decode URI & convert '+' or '_' into clean spaces
      const decoded = decodeURIComponent(raw.replace(/\+/g, ' '))
        .replace(/_/g, ' ')
        .trim();

      return decoded.length > 0 ? decoded : null;
    } catch {
      return null;
    }
  }

  function initGuestName() {
    const guestName = getGuestNameFromUrl();
    const displayEl = document.getElementById('guest-name-display');
    const rsvpNameInput = document.getElementById('rsvp-name');

    if (guestName && displayEl) {
      displayEl.textContent = guestName;
    }
    if (guestName && rsvpNameInput && !rsvpNameInput.value) {
      rsvpNameInput.value = guestName;
    }
  }

  // =========================================================================
  // 2. TOAST NOTIFICATION HELPER
  // =========================================================================
  let toastTimeout = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    const msgEl = document.getElementById('toast-message');
    if (!toast || !msgEl) return;

    msgEl.textContent = message;
    toast.classList.remove('-translate-y-20', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.add('-translate-y-20', 'opacity-0');
      toast.classList.remove('translate-y-0', 'opacity-100');
    }, 2800);
  }

  // =========================================================================
  // 3. BACKGROUND MUSIC & COVER CURTAIN
  // =========================================================================
  const audio = document.getElementById('bg-music');
  const musicToggleBtn = document.getElementById('music-toggle');
  const musicDisc = document.getElementById('music-disc');
  const musicBars = document.querySelectorAll('.music-bar');
  let isPlaying = false;

  function setMusicUI(playing) {
    isPlaying = playing;
    if (musicDisc) {
      musicDisc.classList.toggle('spin-paused', !playing);
    }
    musicBars.forEach((bar) => {
      bar.classList.toggle('eq-bar', playing);
    });
    if (musicToggleBtn) {
      musicToggleBtn.setAttribute(
        'aria-label',
        playing ? 'Jeda musik latar' : 'Putar musik latar'
      );
    }
  }

  async function playMusic() {
    if (!audio) return;
    audio.volume = 0.55;
    try {
      await audio.play();
      setMusicUI(true);
    } catch {
      setMusicUI(false);
    }
  }

  function toggleMusic() {
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setMusicUI(false);
    } else {
      playMusic();
    }
  }

  function initCover() {
    const cover = document.getElementById('opening-cover');
    const openBtn = document.getElementById('btn-open-invitation');
    const bottomNav = document.getElementById('bottom-nav');

    if (!cover || !openBtn) return;

    openBtn.addEventListener('click', () => {
      cover.classList.add('is-opened');
      document.body.classList.remove('cover-locked');

      // Show floating music button & bottom navigation
      if (musicToggleBtn) {
        musicToggleBtn.classList.remove('hidden');
        musicToggleBtn.classList.add('flex');
      }
      if (bottomNav) {
        bottomNav.classList.remove('hidden');
      }

      // Start Sundanese Kacapi Suling music on user gesture
      playMusic();

      // Trigger subtle jasmine petals & scroll reveal observation
      spawnPetals();
      triggerVisibleReveals();

      // Remove cover from flow after animation finishes
      setTimeout(() => {
        cover.setAttribute('aria-hidden', 'true');
      }, 1100);
    });

    if (musicToggleBtn) {
      musicToggleBtn.addEventListener('click', toggleMusic);
    }
  }

  // =========================================================================
  // 4. AMBIENT FLOATING JASMINE (MELATI) PETALS
  // =========================================================================
  let petalsSpawned = false;
  function spawnPetals() {
    if (petalsSpawned) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const container = document.getElementById('petals-container');
    if (!container) return;

    petalsSpawned = true;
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

  // =========================================================================
  // 5. LIVE COUNTDOWN TIMER (Minggu, 10 Januari 2029, 08:00 WIB)
  // =========================================================================
  function initCountdown() {
    const targetTime = new Date(WEDDING_DATE_ISO).getTime();
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-minutes');
    const secsEl = document.getElementById('cd-seconds');
    const statusEl = document.getElementById('countdown-status');

    function update() {
      const now = Date.now();
      const diff = targetTime - now;

      if (diff <= 0) {
        if (daysEl) daysEl.textContent = '00';
        if (hoursEl) hoursEl.textContent = '00';
        if (minsEl) minsEl.textContent = '00';
        if (secsEl) secsEl.textContent = '00';
        if (statusEl) {
          statusEl.textContent = 'Alhamdulillah, Hari Bahagia Telah Tiba!';
          statusEl.classList.remove('hidden');
        }
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
      if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
      if (minsEl) minsEl.textContent = String(minutes).padStart(2, '0');
      if (secsEl) secsEl.textContent = String(seconds).padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
  }

  // =========================================================================
  // 6. SILKY SCROLL REVEAL & PROGRESS BAR & ACTIVE BOTTOM NAV
  // =========================================================================
  let revealObserver = null;

  function triggerVisibleReveals() {
    const elements = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
    }

    elements.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        revealObserver.observe(el);
      }
    });
  }

  function initScrollTracking() {
    const progressBar = document.getElementById('scroll-progress');
    const sections = ['mempelai', 'acara', 'galeri', 'rsvp', 'hadiah']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = document.querySelectorAll('.nav-link');

    function onScroll() {
      // Progress hairline
      if (progressBar) {
        const scrollTop = window.scrollY;
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;
        progressBar.style.width = `${pct}%`;
      }

      // Active section in sticky bottom nav
      const scrollMid = window.scrollY + window.innerHeight * 0.35;
      let activeId = '';
      for (const sec of sections) {
        if (sec.offsetTop <= scrollMid) {
          activeId = sec.id;
        }
      }

      navLinks.forEach((link) => {
        const isTarget = link.dataset.nav === activeId;
        link.classList.toggle('nav-pill-active', isTarget);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // =========================================================================
  // 7. GALLERY LIGHTBOX MODAL
  // =========================================================================
  function initLightbox() {
    const items = Array.from(document.querySelectorAll('.gallery-item'));
    const modal = document.getElementById('lightbox-modal');
    const imgEl = document.getElementById('lightbox-img');
    const captionEl = document.getElementById('lightbox-caption');
    const counterEl = document.getElementById('lightbox-counter');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    if (!modal || !items.length) return;

    let currentIdx = 0;

    function showSlide(index) {
      currentIdx = (index + items.length) % items.length;
      const item = items[currentIdx];
      imgEl.src = item.dataset.src;
      imgEl.alt = item.dataset.caption || 'Foto Pre-Wedding';
      captionEl.textContent = item.dataset.caption || '';
      counterEl.textContent = `${currentIdx + 1} / ${items.length}`;
    }

    function open(index) {
      showSlide(index);
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }

    function close() {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      if (!document.body.classList.contains('cover-locked')) {
        document.body.style.overflow = '';
      }
    }

    items.forEach((item, idx) => {
      item.addEventListener('click', () => open(idx));
    });

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', () => showSlide(currentIdx - 1));
    nextBtn.addEventListener('click', () => showSlide(currentIdx + 1));

    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });

    document.addEventListener('keydown', (e) => {
      if (modal.classList.contains('hidden')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') showSlide(currentIdx - 1);
      if (e.key === 'ArrowRight') showSlide(currentIdx + 1);
    });
  }

  // =========================================================================
  // 8. RSVP & GUESTBOOK WISHES (LocalStorage Persistence)
  // =========================================================================
  function loadWishes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [...DEFAULT_WISHES];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...DEFAULT_WISHES];
    } catch {
      return [...DEFAULT_WISHES];
    }
  }

  function saveWishes(wishes) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  function getInitials(name) {
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function formatDateID(isoString) {
    try {
      const d = new Date(isoString);
      return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(d);
    } catch {
      return 'Baru saja';
    }
  }

  function renderWishes(wishes) {
    const listEl = document.getElementById('wishes-list');
    const statHadir = document.getElementById('stat-hadir');
    const statTidak = document.getElementById('stat-tidak');
    const statTotal = document.getElementById('stat-total');

    if (!listEl) return;

    const hadirCount = wishes.filter((w) => w.attendance === 'Hadir').length;
    const tidakCount = wishes.filter((w) => w.attendance === 'Tidak Hadir').length;

    if (statHadir) statHadir.textContent = hadirCount;
    if (statTidak) statTidak.textContent = tidakCount;
    if (statTotal) statTotal.textContent = wishes.length;

    listEl.innerHTML = '';

    wishes.forEach((wish) => {
      const card = document.createElement('article');
      card.className =
        'rounded-2xl bg-white border border-goldSunda-400/25 p-4 shadow-[0_4px_16px_-10px_rgba(12,38,29,0.2)]';

      const badgeStyle =
        wish.attendance === 'Hadir'
          ? 'bg-emerald-900/10 text-emerald-900 border-emerald-800/20'
          : wish.attendance === 'Masih Ragu'
          ? 'bg-amber-100 text-amber-900 border-amber-300/60'
          : 'bg-stone-100 text-stone-700 border-stone-300/70';

      const header = document.createElement('div');
      header.className = 'flex items-start justify-between gap-2 mb-2';

      const leftWrap = document.createElement('div');
      leftWrap.className = 'flex items-center gap-2.5 min-w-0';

      const avatar = document.createElement('div');
      avatar.className =
        'w-9 h-9 rounded-full bg-emeraldRoyal-900 text-goldSunda-200 flex items-center justify-center text-xs font-bold shrink-0';
      avatar.textContent = getInitials(wish.name);

      const meta = document.createElement('div');
      meta.className = 'min-w-0';

      const nameEl = document.createElement('h4');
      nameEl.className = 'text-sm font-semibold text-emeraldRoyal-950 truncate';
      nameEl.textContent = wish.name;

      const timeEl = document.createElement('p');
      timeEl.className = 'text-[11px] text-[#78837c]';
      timeEl.textContent =
        wish.attendance === 'Hadir' && wish.guests > 0
          ? `${formatDateID(wish.createdAt)} • ${wish.guests} Tamu`
          : formatDateID(wish.createdAt);

      meta.appendChild(nameEl);
      meta.appendChild(timeEl);
      leftWrap.appendChild(avatar);
      leftWrap.appendChild(meta);

      const badge = document.createElement('span');
      badge.className = `shrink-0 text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${badgeStyle}`;
      badge.textContent = wish.attendance;

      header.appendChild(leftWrap);
      header.appendChild(badge);

      const msgEl = document.createElement('p');
      msgEl.className = 'text-xs sm:text-sm text-[#3d4942] leading-relaxed pl-11';
      msgEl.textContent = wish.message;

      card.appendChild(header);
      card.appendChild(msgEl);
      listEl.appendChild(card);
    });
  }

  function initRsvpForm() {
    const form = document.getElementById('rsvp-form');
    const messageInput = document.getElementById('rsvp-message');
    const charCount = document.getElementById('char-count');
    const guestCountWrapper = document.getElementById('guest-count-wrapper');
    const attendanceRadios = document.querySelectorAll('input[name="attendance"]');

    let wishes = loadWishes();
    renderWishes(wishes);

    if (messageInput && charCount) {
      messageInput.addEventListener('input', () => {
        charCount.textContent = `${messageInput.value.length}/300`;
      });
    }

    attendanceRadios.forEach((radio) => {
      radio.addEventListener('change', () => {
        if (!guestCountWrapper) return;
        const hideGuests = radio.value === 'Tidak Hadir';
        guestCountWrapper.classList.toggle('opacity-45', hideGuests);
        const select = document.getElementById('rsvp-guests');
        if (select) select.disabled = hideGuests;
      });
    });

    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('rsvp-name');
      const guestsSelect = document.getElementById('rsvp-guests');
      const selectedAttendance =
        form.querySelector('input[name="attendance"]:checked')?.value || 'Hadir';

      const name = nameInput.value.trim();
      const message = messageInput.value.trim();

      if (!name || !message) {
        showToast('Mohon lengkapi nama dan ucapan doa Anda.');
        return;
      }

      const newWish = {
        id: `wish-${Date.now()}`,
        name,
        attendance: selectedAttendance,
        guests: selectedAttendance === 'Tidak Hadir' ? 0 : Number(guestsSelect.value || 1),
        message,
        createdAt: new Date().toISOString(),
      };

      wishes = [newWish, ...wishes];
      saveWishes(wishes);
      renderWishes(wishes);

      messageInput.value = '';
      if (charCount) charCount.textContent = '0/300';
      showToast('Hatur nuhun! Konfirmasi & ucapan Anda telah tersimpan.');
    });
  }

  // =========================================================================
  // 9. CLIPBOARD COPY (DIGITAL ENVELOPE BCA & ADDRESSES)
  // =========================================================================
  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }

  function initCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const text = btn.dataset.copyText;
        const label = btn.dataset.copyLabel || 'Berhasil disalin!';
        if (!text) return;

        try {
          await copyToClipboard(text);
          showToast(label);

          const span = btn.querySelector('span');
          if (span) {
            const original = span.textContent;
            span.textContent = 'Tersalin ✓';
            setTimeout(() => {
              span.textContent = original;
            }, 1800);
          }
        } catch {
          showToast('Gagal menyalin otomatis. Silakan salin manual.');
        }
      });
    });
  }

  // =========================================================================
  // 10. PERSONALIZED GUEST LINK GENERATOR MODAL
  // =========================================================================
  function initShareModal() {
    const openBtn = document.getElementById('btn-open-share-modal');
    const modal = document.getElementById('share-modal');
    const closeBtn = document.getElementById('share-modal-close');
    const input = document.getElementById('share-guest-input');
    const preview = document.getElementById('share-link-preview');
    const copyBtn = document.getElementById('btn-copy-share-link');
    const waBtn = document.getElementById('btn-wa-share');

    if (!openBtn || !modal) return;

    function buildLink() {
      const guest = (input.value || '').trim() || 'Tamu Undangan';
      const base = `${window.location.origin}${window.location.pathname.replace(/\/to=[^/]*$/i, '')}`;
      const fullUrl = `${base}?to=${encodeURIComponent(guest)}`;
      preview.textContent = fullUrl;

      const waText = `Sampurasun 🙏\n\nKepada Yth. *${guest}*,\nTanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan *Erlan & Devi* pada Minggu, 10 Januari 2029 di Bandung.\n\nBuka undangan digital:\n${fullUrl}\n\nHatur nuhun atas doa restunya.`;
      waBtn.href = `https://wa.me/?text=${encodeURIComponent(waText)}`;
      return fullUrl;
    }

    openBtn.addEventListener('click', () => {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      buildLink();
      input.focus();
    });

    const closeModal = () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    };

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    input.addEventListener('input', buildLink);

    copyBtn.addEventListener('click', async () => {
      const link = buildLink();
      await copyToClipboard(link);
      showToast('Link undangan khusus tamu berhasil disalin!');
    });
  }

  // =========================================================================
  // INITIALIZE ALL MODULES
  // =========================================================================
  document.addEventListener('DOMContentLoaded', () => {
    initGuestName();
    initCover();
    initCountdown();
    initScrollTracking();
    initLightbox();
    initRsvpForm();
    initCopyButtons();
    initShareModal();
  });
})();
