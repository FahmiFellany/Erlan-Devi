# Undangan Pernikahan Digital Adat Sunda — Erlan & Devi

Website undangan pernikahan digital bertema **Adat Sunda (Tatar Pasundan)** yang elegan, responsif (*mobile-first*), dan dibangun dengan arsitektur **OOP MVC (ES6 Modules)** menggunakan **HTML5, Tailwind CSS, dan JavaScript murni** tanpa *build step*.

## Arsitektur OOP MVC

Seluruh kode dipisah berdasarkan tanggung jawab (*Single Responsibility*) dengan setiap file ringkas di bawah 500 baris:

```text
├── index.html                        # Shell HTML & mount point MVC
├── styles.css                        # Styling kustom, pola Kawung, animasi scroll
├── 404.html                          # Fallback redirect /to=NamaTamu untuk GitHub Pages
└── src/
    ├── main.js                       # Entry point aplikasi
    ├── config/
    │   └── weddingData.js            # Data terpusat (mempelai, jadwal, galeri, rekening, ucapan awal)
    ├── models/
    │   ├── AudioModel.js             # State & kontrol audio latar Gamelan Sunda
    │   ├── CountdownModel.js         # Kalkulasi hitung mundur & timer observer
    │   ├── GalleryModel.js           # State galeri & navigasi lightbox
    │   ├── GuestModel.js             # Parser nama tamu URL (?to=, #to=, /to=) & pembuat link WA
    │   └── WishModel.js              # State RSVP, validasi, statistik & persistensi localStorage
    ├── views/
    │   ├── BaseView.js               # Kelas dasar View (mount, query DOM, sanitasi HTML)
    │   ├── ChromeView.js             # Floating music toggle, bottom nav, toast & kelopak melati
    │   ├── CoverView.js              # Tirai cover pembuka & emblem Siger Sunda
    │   ├── EventView.js              # Hitung mundur, jadwal Akad/Resepsi & Google Maps
    │   ├── GalleryView.js            # Galeri Pre-Wedding & modal lightbox
    │   ├── GiftFooterView.js         # Amplop Digital BCA, alamat kado, footer & modal share
    │   ├── HeroCoupleView.js         # Hero section & profil kedua mempelai
    │   └── RsvpView.js               # Form RSVP, statistik kehadiran & daftar ucapan
    ├── controllers/
    │   ├── AppController.js          # Orkestrator utama aplikasi
    │   ├── CountdownController.js    # Menghubungkan CountdownModel ↔ EventView
    │   ├── CoverAudioController.js   # Menghubungkan Cover, Audio, Guest & ScrollService
    │   ├── GalleryController.js      # Menghubungkan GalleryModel ↔ GalleryView & keyboard
    │   ├── RsvpController.js         # Menghubungkan WishModel ↔ RsvpView & Toast
    │   └── ShareController.js        # Menghubungkan tombol salin & modal pembuat link tamu
    └── utils/
        ├── ClipboardService.js       # Layanan salin clipboard + fallback
        └── ScrollService.js          # Scroll reveal (IntersectionObserver), progress bar & active nav
```

## Cara Menjalankan Secara Lokal

Karena proyek ini menggunakan **ES Modules (`type="module"`)**, jalankan melalui server HTTP lokal (bukan membuka file langsung lewat `file://`):

```powershell
# Menggunakan PHP
php -S localhost:8000

# Atau menggunakan Node.js
npx serve .
```

Lalu buka `http://localhost:8000` atau `http://localhost:8000/?to=Bapak+Ahmad+%26+Keluarga`.

## Cara Kustomisasi Cepat

- **Ubah Data Mempelai, Jadwal, Galeri, Rekening, atau Ucapan Awal:** Edit langsung satu file di `src/config/weddingData.js`.
- **Ganti Foto & Musik:** Perbarui file di folder `assets/images/` dan `assets/audio/sundanese-gamelan.mp3`.

## Deploy ke GitHub Pages (`FahmiFellany/Erlan-Devi`)

1. Push perubahan ke branch `main` di `https://github.com/FahmiFellany/Erlan-Devi.git`.
2. Pastikan **Settings → Pages → Source: Deploy from a branch (`main` / `root`)** aktif.
3. Bagikan tautan personal tamu:
   `https://fahmifellany.github.io/Erlan-Devi/?to=Nama%20Tamu`
