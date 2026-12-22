/**
 * CoverAudioController
 * Menghubungkan CoverView, ChromeView, GuestModel, AudioModel, dan ScrollService.
 */
export class CoverAudioController {
  constructor({ guestModel, audioModel, coverView, chromeView, scrollService, weddingData }) {
    this.guestModel = guestModel;
    this.audioModel = audioModel;
    this.coverView = coverView;
    this.chromeView = chromeView;
    this.scrollService = scrollService;
    this.weddingData = weddingData;
  }

  init() {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }

    this.coverView.render({
      coupleNames: this.weddingData.couple.shortNames,
      shortDate: this.weddingData.event.shortDate,
      guestDisplayName: this.guestModel.getDisplayName(),
    });

    this.audioModel.subscribe((playing) => {
      this.chromeView.setMusicState(playing);
    });

    this.coverView.bindOpenClick(() => {
      this.coverView.openCurtain();
      this.chromeView.showFloatingControls();
      this.audioModel.play();
      this.chromeView.spawnPetals();
      this.scrollService.observeReveals();

      this.#scrollToWilujengSumping();
    });

    this.chromeView.bindMusicToggle(() => {
      this.audioModel.toggle();
    });

    this.chromeView.bindBackToCover(() => {
      this.audioModel.pause();
      this.chromeView.hideFloatingControls();
      this.coverView.showCurtain();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    this.chromeView.bindRefreshPage(() => {
      window.scrollTo(0, 0);
      window.location.reload();
    });
  }

  #scrollToWilujengSumping() {
    const performScroll = () => {
      const target = document.getElementById('wilujeng-sumping');
      if (target) {
        this.scrollService.scrollToElement('#wilujeng-sumping', 16);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    requestAnimationFrame(() => {
      performScroll();
      setTimeout(performScroll, 120);
    });
  }
}
