/**
 * GalleryController
 * Menghubungkan GalleryModel ke GalleryView beserta navigasi keyboard Lightbox.
 */
export class GalleryController {
  constructor({ galleryModel, galleryView }) {
    this.galleryModel = galleryModel;
    this.galleryView = galleryView;
  }

  init() {
    this.galleryView.render(this.galleryModel.getItems());

    this.galleryModel.subscribe((state) => {
      this.galleryView.updateLightbox(state);
    });

    this.galleryView.bindEvents({
      onSelect: (index) => this.galleryModel.open(index),
      onClose: () => this.galleryModel.close(),
      onPrev: () => this.galleryModel.prev(),
      onNext: () => this.galleryModel.next(),
    });

    document.addEventListener('keydown', (e) => {
      if (!this.galleryModel.isOpen) return;
      if (e.key === 'Escape') this.galleryModel.close();
      if (e.key === 'ArrowLeft') this.galleryModel.prev();
      if (e.key === 'ArrowRight') this.galleryModel.next();
    });
  }
}
