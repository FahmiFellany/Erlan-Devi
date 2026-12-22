/**
 * RsvpController
 * Menghubungkan WishModel & GuestModel ke RsvpView serta notifikasi Toast.
 */
export class RsvpController {
  constructor({ wishModel, guestModel, rsvpView, chromeView }) {
    this.wishModel = wishModel;
    this.guestModel = guestModel;
    this.rsvpView = rsvpView;
    this.chromeView = chromeView;
  }

  init() {
    this.rsvpView.render();
    this.rsvpView.prefillGuestName(this.guestModel.getName());

    this.wishModel.subscribe((state) => {
      this.rsvpView.renderWishes(state);
    });

    this.rsvpView.bindEvents({
      onSubmit: (payload) => this.#handleSubmit(payload),
    });

    this.wishModel.syncFromServer();
  }

  #handleSubmit(payload) {
    const result = this.wishModel.addWish(payload);
    if (!result.ok) {
      if (!result.silent) {
        this.chromeView.showToast(result.error);
      }
      return;
    }
    this.rsvpView.resetMessageInput();
    this.chromeView.showToast('Hatur nuhun! Konfirmasi & ucapan Anda telah tersimpan.');
  }
}
