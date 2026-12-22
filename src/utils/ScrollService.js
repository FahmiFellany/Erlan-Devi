/**
 * ScrollService
 * Mengelola animasi scroll reveal (IntersectionObserver), progress bar atas,
 * serta penyorotan tautan aktif pada navigasi bawah.
 */
export class ScrollService {
  constructor(sectionIds = ['mempelai', 'acara', 'galeri', 'rsvp', 'hadiah']) {
    this.sectionIds = sectionIds;
    this.revealObserver = null;
    this.boundOnScroll = () => this.#onScroll();
  }

  initTracking() {
    window.addEventListener('scroll', this.boundOnScroll, { passive: true });
    this.#onScroll();
  }

  scrollToElement(selector, topOffset = 16) {
    const target = document.querySelector(selector);
    if (!target) return;

    // Hitung posisi layout asli tanpa terpengaruh transform animasi data-reveal
    let top = 0;
    let node = target;
    while (node) {
      top += node.offsetTop || 0;
      node = node.offsetParent;
    }

    const destination = Math.max(0, top - topOffset);
    window.scrollTo({
      top: destination,
      behavior: 'smooth',
    });
  }

  observeReveals() {
    const elements = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    if (!this.revealObserver) {
      this.revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              this.revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
    }

    elements.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        this.revealObserver.observe(el);
      }
    });
  }

  #onScroll() {
    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
      const scrollTop = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    }

    const sections = this.sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollMid = window.scrollY + window.innerHeight * 0.35;

    let activeId = '';
    for (const sec of sections) {
      if (sec.offsetTop <= scrollMid) {
        activeId = sec.id;
      }
    }

    navLinks.forEach((link) => {
      link.classList.toggle('nav-pill-active', link.dataset.nav === activeId);
    });
  }
}
