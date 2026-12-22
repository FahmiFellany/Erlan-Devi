/**
 * ShareController
 * Mengelola seksi Amplop Digital / Footer serta tombol salin (rekening BCA, alamat acara/kado).
 */
export class ShareController {
  constructor({ giftFooterView, chromeView, clipboardService, weddingData }) {
    this.giftFooterView = giftFooterView;
    this.chromeView = chromeView;
    this.clipboardService = clipboardService;
    this.weddingData = weddingData;
  }

  init() {
    this.giftFooterView.render({
      gift: this.weddingData.gift,
      couple: this.weddingData.couple,
      coHosts: this.weddingData.coHosts,
    });

    this.#bindGlobalCopyButtons();
  }

  #bindGlobalCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const text = btn.dataset.copyText;
        const label = btn.dataset.copyLabel || 'Berhasil disalin!';
        if (!text) return;

        try {
          await this.clipboardService.copy(text);
          this.chromeView.showToast(label);

          const span = btn.querySelector('span');
          if (span) {
            const original = span.textContent;
            span.textContent = 'Tersalin ✓';
            setTimeout(() => {
              span.textContent = original;
            }, 1800);
          }
        } catch {
          this.chromeView.showToast('Gagal menyalin otomatis. Silakan salin manual.');
        }
      });
    });
  }
}
