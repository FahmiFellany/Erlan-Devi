import { AppController } from './controllers/AppController.js?v=14';

/**
 * Entry point aplikasi — menjalankan AppController setelah DOM siap.
 */
document.addEventListener('DOMContentLoaded', () => {
  const app = new AppController();
  app.init();
});
