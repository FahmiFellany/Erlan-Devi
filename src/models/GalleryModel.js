/**
 * GalleryModel
 * Mengelola daftar foto pre-wedding dan state aktif lightbox (open/close/prev/next).
 */
export class GalleryModel {
  constructor(items = []) {
    this.items = items;
    this.currentIndex = 0;
    this.isOpen = false;
    this.listeners = new Set();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  #notify() {
    const state = this.getState();
    this.listeners.forEach((fn) => fn(state));
  }

  getItems() {
    return this.items;
  }

  getState() {
    const total = this.items.length;
    return {
      isOpen: this.isOpen,
      index: this.currentIndex,
      total,
      currentItem: this.items[this.currentIndex] || null,
    };
  }

  open(index = 0) {
    if (!this.items.length) return;
    this.currentIndex = (index + this.items.length) % this.items.length;
    this.isOpen = true;
    this.#notify();
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.#notify();
  }

  next() {
    if (!this.items.length) return;
    this.currentIndex = (this.currentIndex + 1) % this.items.length;
    this.#notify();
  }

  prev() {
    if (!this.items.length) return;
    this.currentIndex =
      (this.currentIndex - 1 + this.items.length) % this.items.length;
    this.#notify();
  }
}
