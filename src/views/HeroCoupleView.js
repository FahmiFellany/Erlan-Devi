import { BaseView } from './BaseView.js';

/**
 * HeroCoupleView
 * Merender bagian Hero pembuka (#beranda) dan Profil Kedua Mempelai (#mempelai).
 */
export class HeroCoupleView extends BaseView {
  #renderPersonCard(person, reveal, delay = '') {
    const delayAttr = delay ? `data-delay="${delay}"` : '';
    return `
      <article class="flex flex-col items-center text-center" data-reveal="${reveal}" ${delayAttr}>
        <div class="sunda-arch-frame w-60 h-76 sm:w-64 sm:h-80 overflow-hidden bg-emeraldRoyal-900 shadow-2xl mb-7">
          <img
            src="${this.escapeHtml(person.photo)}"
            alt="${this.escapeHtml(person.photoAlt)}"
            class="${person.photoClass}"
            loading="lazy"
          />
        </div>
        <span class="text-[11px] uppercase tracking-[0.26em] text-goldSunda-600 font-semibold mb-1.5">
          ${this.escapeHtml(person.role)}
        </span>
        <h3 class="font-script text-4xl sm:text-5xl text-emeraldRoyal-900 leading-tight mb-2">
          ${this.escapeHtml(person.fullName)}
        </h3>
        <p class="font-serif-editorial text-lg text-emeraldRoyal-800/90 font-medium">
          ${this.escapeHtml(person.parentsIntro)}
        </p>
        <p class="text-sm text-[#59645e] mt-1 max-w-xs leading-relaxed">
          ${this.escapeHtml(person.parentsName)}<br />
          ${this.escapeHtml(person.city)}
        </p>
        <a
          href="${this.escapeHtml(person.instagramUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-goldSunda-500/40 bg-ivory-50 text-xs font-medium text-emeraldRoyal-800 hover:bg-emeraldRoyal-900 hover:text-goldSunda-200 transition-colors"
        >
          <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <rect x="2" y="2" width="20" height="20" rx="5"/>
            <circle cx="12" cy="12" r="4"/>
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
          </svg>
          <span>${this.escapeHtml(person.instagram)}</span>
        </a>
      </article>`;
  }

  render({ couple, event }) {
    this.setHtml(`
      <header id="beranda" class="relative min-h-[92dvh] flex flex-col justify-between items-center text-center px-5 pt-14 pb-16 bg-kawung-emerald text-ivory-100 overflow-hidden">
        <div class="absolute inset-0">
          <img
            src="assets/images/prewed-1.jpg"
            alt="Erlan dan Devi dalam balutan busana adat"
            class="w-full h-full object-cover object-center opacity-22"
          />
          <div class="absolute inset-0 bg-gradient-to-b from-emeraldRoyal-950/90 via-emeraldRoyal-900/78 to-emeraldRoyal-950"></div>
        </div>

        <div id="wilujeng-sumping" class="relative z-10 flex flex-col items-center scroll-mt-4" data-reveal="fade-down">
          <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-goldSunda-400/35 bg-emeraldRoyal-950/45 text-goldSunda-200 text-[11px] tracking-[0.26em] uppercase">
            <span>Wilujeng Sumping</span>
          </span>
        </div>

        <div class="relative z-10 max-w-xl mx-auto my-8" data-reveal="zoom-in" data-delay="100">
          <p class="text-xs sm:text-sm uppercase tracking-[0.3em] text-goldSunda-300/90 mb-3">
            Walimatul Ursy • Adat Sunda
          </p>
          <h2 class="font-script text-6xl sm:text-7xl md:text-8xl text-gold-foil leading-none pb-2">
            ${this.escapeHtml(couple.shortNames)}
          </h2>
          <p class="font-serif-editorial italic text-lg sm:text-xl text-ivory-200/90 mt-2">
            ${this.escapeHtml(event.fullDate)} • ${this.escapeHtml(event.city)}
          </p>

          <div class="flex items-center justify-center gap-3 my-7" aria-hidden="true">
            <span class="h-px w-14 bg-gradient-to-r from-transparent to-goldSunda-400/75"></span>
            <svg class="w-6 h-6 text-goldSunda-300" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"/>
            </svg>
            <span class="h-px w-14 bg-gradient-to-l from-transparent to-goldSunda-400/75"></span>
          </div>

          <div class="rounded-3xl bg-emeraldRoyal-950/55 backdrop-blur-md border border-goldSunda-400/25 px-6 py-6 sm:px-8 sm:py-7 shadow-xl">
            <p class="font-serif-editorial italic text-base sm:text-lg leading-relaxed text-ivory-100/90">
              &ldquo;Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu istri-istri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.&rdquo;
            </p>
            <p class="mt-3 text-xs uppercase tracking-[0.22em] text-goldSunda-300 font-semibold">
              QS. Ar-Rum : 21
            </p>
          </div>
        </div>

        <a href="#mempelai" class="relative z-10 flex flex-col items-center gap-2 text-goldSunda-200/75 hover:text-goldSunda-200 transition-colors">
          <span class="text-[10px] uppercase tracking-[0.28em]">Gulir ke Bawah</span>
          <span class="w-5 h-8 rounded-full border border-goldSunda-300/50 flex justify-center pt-1.5">
            <span class="w-1 h-2 rounded-full bg-goldSunda-300 animate-bounce"></span>
          </span>
        </a>

        <div class="pointer-events-none absolute -bottom-px left-0 right-0 leading-none">
          <svg viewBox="0 0 1440 72" fill="none" class="w-full h-10 sm:h-14" preserveAspectRatio="none">
            <path d="M0 72V36C240 0 480 0 720 36C960 72 1200 72 1440 36V72H0Z" fill="#faf6ee"/>
          </svg>
        </div>
      </header>

      <section id="mempelai" class="relative py-20 sm:py-24 px-5">
        <div class="max-w-4xl mx-auto">
          <div class="text-center max-w-xl mx-auto mb-14" data-reveal="fade-up">
            <p class="text-xs uppercase tracking-[0.28em] text-goldSunda-600 font-semibold mb-2">
              Bismillahirrahmanirrahim
            </p>
            <h2 class="font-serif-editorial text-4xl sm:text-5xl font-semibold text-emeraldRoyal-900">
              Assalamu&rsquo;alaikum Wr. Wb.
            </h2>
            <p class="mt-4 text-sm sm:text-base text-[#4f5b54] leading-relaxed">
              <em>Sampurasun.</em> Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan akad dan resepsi pernikahan putra-putri kami:
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-12 md:gap-8">
            ${this.#renderPersonCard(couple.groom, 'fade-left')}

            <div class="flex flex-col items-center justify-center py-2" data-reveal="zoom-in" data-delay="100">
              <div class="w-16 h-16 rounded-full bg-emeraldRoyal-900 border border-goldSunda-400/60 flex items-center justify-center shadow-lg">
                <span class="font-script text-4xl text-goldSunda-300 leading-none pt-1">&amp;</span>
              </div>
            </div>

            ${this.#renderPersonCard(couple.bride, 'fade-right', '200')}
          </div>
        </div>
      </section>
    `);
  }
}
