/**
 * CountdownController
 * Menghubungkan CountdownModel ke EventView.
 */
export class CountdownController {
  constructor({ countdownModel, eventView, eventData }) {
    this.countdownModel = countdownModel;
    this.eventView = eventView;
    this.eventData = eventData;
  }

  init() {
    this.eventView.render(this.eventData);
    this.countdownModel.subscribe((snapshot) => {
      this.eventView.updateCountdown(snapshot);
    });
    this.countdownModel.start();
  }
}
