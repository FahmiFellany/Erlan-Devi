import { WEDDING_DATA } from '../config/weddingData.js?v=7';
import { GuestModel } from '../models/GuestModel.js?v=3';
import { CountdownModel } from '../models/CountdownModel.js?v=3';
import { WishModel } from '../models/WishModel.js?v=7';
import { GalleryModel } from '../models/GalleryModel.js?v=3';
import { AudioModel } from '../models/AudioModel.js?v=3';
import { CoverView } from '../views/CoverView.js?v=3';
import { HeroCoupleView } from '../views/HeroCoupleView.js?v=8';
import { EventView } from '../views/EventView.js?v=3';
import { GalleryView } from '../views/GalleryView.js?v=3';
import { RsvpView } from '../views/RsvpView.js?v=4';
import { GiftFooterView } from '../views/GiftFooterView.js?v=3';
import { ChromeView } from '../views/ChromeView.js?v=3';
import { ClipboardService } from '../utils/ClipboardService.js';
import { ScrollService } from '../utils/ScrollService.js?v=8';
import { CoverAudioController } from './CoverAudioController.js?v=8';
import { CountdownController } from './CountdownController.js';
import { GalleryController } from './GalleryController.js';
import { RsvpController } from './RsvpController.js?v=4';
import { ShareController } from './ShareController.js';

/**
 * AppController
 * Orkestrator utama aplikasi Undangan Pernikahan Erlan & Devi (Arsitektur OOP MVC).
 */
export class AppController {
  constructor(data = WEDDING_DATA) {
    this.data = data;

    // Models
    this.guestModel = new GuestModel();
    this.countdownModel = new CountdownModel(data.event.dateIso);
    this.wishModel = new WishModel(data.storageKey, data.defaultWishes);
    this.galleryModel = new GalleryModel(data.gallery);
    this.audioModel = new AudioModel(document.getElementById('bg-music'));

    // Services
    this.clipboardService = new ClipboardService();
    this.scrollService = new ScrollService();

    // Views
    this.coverView = new CoverView('#cover-root');
    this.heroCoupleView = new HeroCoupleView('#hero-couple-root');
    this.eventView = new EventView('#event-root');
    this.galleryView = new GalleryView('#gallery-root');
    this.rsvpView = new RsvpView('#rsvp-root');
    this.giftFooterView = new GiftFooterView('#gift-footer-root');
    this.chromeView = new ChromeView('#chrome-root');
  }

  init() {
    // 1. Render UI global (floating music toggle, bottom nav, toast)
    this.chromeView.render();

    // 2. Render Hero & Profil Kedua Mempelai
    this.heroCoupleView.render({
      couple: this.data.couple,
      event: this.data.event,
    });

    // 3. Inisialisasi seluruh sub-controller fitur
    new CoverAudioController({
      guestModel: this.guestModel,
      audioModel: this.audioModel,
      coverView: this.coverView,
      chromeView: this.chromeView,
      scrollService: this.scrollService,
      weddingData: this.data,
    }).init();

    new CountdownController({
      countdownModel: this.countdownModel,
      eventView: this.eventView,
      eventData: this.data.event,
    }).init();

    new GalleryController({
      galleryModel: this.galleryModel,
      galleryView: this.galleryView,
    }).init();

    new RsvpController({
      wishModel: this.wishModel,
      guestModel: this.guestModel,
      rsvpView: this.rsvpView,
      chromeView: this.chromeView,
    }).init();

    new ShareController({
      giftFooterView: this.giftFooterView,
      chromeView: this.chromeView,
      clipboardService: this.clipboardService,
      weddingData: this.data,
    }).init();

    // 4. Aktifkan scroll progress bar & navigasi aktif
    this.scrollService.initTracking();
  }
}
