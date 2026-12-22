import { BaseView } from './BaseView.js';

/**
 * StoryView
 * Merender seksi Kisah Cinta (Love Story) dengan garis waktu bernuansa adat Sunda.
 */
export class StoryView extends BaseView {
  render(stories = []) {
    if (!stories.length) return;

    const itemsHtml = stories
      .map((item, idx) => {
        const delay = (idx % 3) * 100;
        const delayAttr = delay ? `data-delay="${delay}"` : '';
        return `
          <article class="relative pl-9 sm:pl-11 pb-8 last:pb-0" data-reveal="fade-up" ${delayAttr}>
            <span class="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-emeraldRoyal-900 border-2 border-goldSunda-400 flex items-center justify-center shadow-md">
              <span class="w-2 h-2 rounded-full bg-goldSunda-300"></span>
            </span>
            <div class="rounded-2xl bg-ivory-50 border border-goldSunda-500/30 p-5 sm:p-6 shadow-[0_10px_30px_-18px_rgba(12,38,29,0.22)]">
              <span class="inline-block text-[10px] uppercase tracking-[0.24em] text-goldSunda-600 font-semibold mb-1">
                ${this.escapeHtml(item.phase)}
              </span>
              <h3 class="font-serif-editorial text-xl sm:text-2xl font-semibold text-emeraldRoyal-900 leading-snug">
                ${this.escapeHtml(item.title)}
              </h3>
              <p class="mt-2 text-xs sm:text-sm text-[#55615a] leading-relaxed">
                ${this.escapeHtml(item.description)}
              </p>
            </div>
          </article>`;
      })
      .join('');

    this.setHtml(`
      <section id="kisah" class="relative py-20 sm:py-24 px-5 bg-ivory-200/55 border-t border-goldSunda-400/25">
        <div class="max-w-3xl mx-auto">
          <div class="text-center max-w-xl mx-auto mb-12" data-reveal="fade-up">
            <p class="text-xs uppercase tracking-[0.28em] text-goldSunda-600 font-semibold mb-2">
              Perjalanan Hati
            </p>
            <h2 class="font-serif-editorial text-4xl sm:text-5xl font-semibold text-emeraldRoyal-900">
              Kisah Cinta Kami
            </h2>
            <p class="mt-3 text-sm sm:text-base text-[#55615a]">
              Setiap pertemuan memiliki rencana indah dari Allah SWT hingga membawa kami menuju hari bahagia.
            </p>
          </div>

          <div class="relative before:content-[''] before:absolute before:left-[11px] before:top-3 before:bottom-6 before:w-px before:bg-gradient-to-b before:from-goldSunda-400 before:via-goldSunda-400/50 before:to-transparent">
            ${itemsHtml}
          </div>
        </div>
      </section>
    `);
  }
}
