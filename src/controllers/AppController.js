import { WEDDING_DATA } from '../config/weddingData.js?v=12';
import { GuestModel } from '../models/GuestModel.js?v=10';
import { CountdownModel } from '../models/CountdownModel.js?v=10';
import { WishModel } from '../models/WishModel.js?v=10';
import { GalleryModel } from '../models/GalleryModel.js?v=10';
import { AudioModel } from '../models/AudioModel.js?v=10';
import { CoverView } from '../views/CoverView.js?v=10';
import { HeroCoupleView } from '../views/HeroCoupleView.js?v=10';
import { StoryView } from '../views/StoryView.js?v=10';
import { EventView } from '../views/EventView.js?v=12';
import { GalleryView } from '../views/GalleryView.js?v=10';
import { RsvpView } from '../views/RsvpView.js?v=10';
import { GiftFooterView } from '../views/GiftFooterView.js?v=10';
import { ChromeView } from '../views/ChromeView.js?v=10';
import { ClipboardService } from '../utils/ClipboardService.js?v=10';
import { ScrollService } from '../utils/ScrollService.js?v=10';
import { ContentFilterService } from '../utils/ContentFilterService.js?v=10';
import { WishApiService } from '../utils/WishApiService.js?v=10';
import { CoverAudioController } from './CoverAudioController.js?v=10';
import { CountdownController } from './CountdownController.js?v=10';
import { GalleryController } from './GalleryController.js?v=10';
import { RsvpController } from './RsvpController.js?v=10';
import { ShareController } from './ShareController.js?v=10';

/**
 * AppController
 * Orkestrator utama aplikasi Undangan Pernikahan Erlan & Devi (Arsitektur OOP MVC).
 */
export class AppController {
  constructor(data = WEDDING_DATA) {
    this.data = data;

    // Services
    this.clipboardService = new ClipboardService();
    this.scrollService = new ScrollService();
    this.contentFilter = new ContentFilterService();
    this.wishApiService = new WishApiService(data.rsvpApiUrl);

    // Models
    this.guestModel = new GuestModel();
    this.countdownModel = new CountdownModel(data.event.dateIso);
    this.wishModel = new WishModel(
      data.storageKey,
      data.defaultWishes,
      this.contentFilter,
      this.wishApiService
    );
    this.galleryModel = new GalleryModel(data.gallery);
    this.audioModel = new AudioModel(document.getElementById('bg-music'));

    // Views
    this.coverView = new CoverView('#cover-root');
    this.heroCoupleView = new HeroCoupleView('#hero-couple-root');
    this.storyView = new StoryView('#story-root');
    this.eventView = new EventView('#event-root');
    this.galleryView = new GalleryView('#gallery-root');
    this.rsvpView = new RsvpView('#rsvp-root');
    this.giftFooterView = new GiftFooterView('#gift-footer-root');
    this.chromeView = new ChromeView('#chrome-root');
  }

  init() {
    // 1. Render UI global (floating music toggle, bottom nav, toast)
    this.chromeView.render();

    // 2. Render Hero, Profil Mempelai & Kisah Cinta
    this.heroCoupleView.render({
      couple: this.data.couple,
      event: this.data.event,
    });
    this.storyView.render(this.data.story);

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
