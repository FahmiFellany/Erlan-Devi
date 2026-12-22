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

      requestAnimationFrame(() => {
        this.scrollService.scrollToElement('#wilujeng-sumping', 16);
      });
    });

    this.chromeView.bindMusicToggle(() => {
      this.audioModel.toggle();
    });
  }
}
