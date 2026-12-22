# Undangan Pernikahan Digital Adat Sunda — Erlan & Devi

Website undangan pernikahan digital bertema **Adat Sunda (Tatar Pasundan)** untuk **Erlan Purnama Putra & Devi Niera Mulyani** (Minggu, 10 Januari 2027), dibangun dengan arsitektur **OOP MVC (ES6 Modules)** menggunakan **HTML5, Tailwind CSS, dan JavaScript murni** tanpa *build step*.

## Arsitektur OOP MVC

Seluruh kode dipisah berdasarkan tanggung jawab (*Single Responsibility*) dengan setiap file ringkas di bawah 300 baris:

```text
├── index.html                        # Shell HTML, Favicon E&D, OG meta absolut & mount point MVC
├── styles.css                        # Styling kustom, pola Kawung, animasi scroll
├── 404.html                          # Fallback redirect /to=NamaTamu untuk GitHub Pages
├── docs/
│   └── google-apps-script.gs         # Template backend gratis Google Sheets untuk Ucapan Tamu online
└── src/
    ├── main.js                       # Entry point aplikasi
    ├── config/
    │   └── weddingData.js            # Data terpusat (mempelai, kisah cinta, jadwal, etika, galeri, rekening, turut mengundang)
    ├── models/
    │   ├── AudioModel.js             # Kontrol audio Gamelan Sunda + auto-pause saat pindah tab
    │   ├── CountdownModel.js         # Kalkulasi hitung mundur & timer observer
    │   ├── GalleryModel.js           # State galeri & navigasi lightbox
    │   ├── GuestModel.js             # Parser nama tamu URL (?to=, #to=, /to=)
    │   └── WishModel.js              # RSVP/Ucapan, anti-spam (honeypot, cooldown 60s, anti-duplikat), filter & sync API
    ├── views/
    │   ├── BaseView.js               # Kelas dasar View (mount, query DOM, sanitasi HTML)
    │   ├── ChromeView.js             # Floating music toggle, bottom nav, toast & kelopak melati
    │   ├── CoverView.js              # Tirai cover pembuka & emblem Siger Sunda
    │   ├── EventView.js              # Hitung mundur, Akad/Resepsi, Google Maps & Dress Code/Adab
    │   ├── GalleryView.js            # Galeri Pre-Wedding & modal lightbox
    │   ├── GiftFooterView.js         # Amplop Digital (multi-rekening), alamat kado, Turut Mengundang & footer
    │   ├── HeroCoupleView.js         # Hero section (#wilujeng-sumping) & profil kedua mempelai
    │   ├── RsvpView.js               # Form Ucapan Tamu (sisa karakter real-time) & daftar ucapan
    │   └── StoryView.js              # Timeline Kisah Cinta (Love Story)
    ├── controllers/
    │   ├── AppController.js          # Orkestrator utama aplikasi
    │   ├── CountdownController.js    # Menghubungkan CountdownModel ↔ EventView
    │   ├── CoverAudioController.js   # Menghubungkan Cover, Audio, Guest & auto smooth scroll
    │   ├── GalleryController.js      # Menghubungkan GalleryModel ↔ GalleryView & keyboard
    │   ├── RsvpController.js         # Menghubungkan WishModel ↔ RsvpView & Toast
    │   └── ShareController.js        # Menghubungkan tombol salin & GiftFooterView
    └── utils/
        ├── ClipboardService.js       # Layanan salin clipboard + fallback
        ├── ContentFilterService.js   # Filter URL/link spam, promosi terlarang & kata kasar
        ├── ScrollService.js          # Scroll reveal, smooth scroll, progress bar & active nav
        └── WishApiService.js         # Layanan opsional sinkronisasi Ucapan Tamu ke Google Sheets / REST API
```

## Cara Menjalankan Secara Lokal

```powershell
php -S localhost:8000
# atau
npx serve .
```

Buka `http://localhost:8000` atau `http://localhost:8000/?to=Bapak+Ahmad+%26+Keluarga`.

## Kustomisasi Cepat

- **Nama Orang Tua, Kisah Cinta, Turut Mengundang, atau Rekening Kedua:** Edit di `src/config/weddingData.js`.
- **Aktifkan Ucapan Tamu Online (Google Sheets):** Ikuti panduan 5 langkah di `docs/google-apps-script.gs`, lalu tempel Web App URL ke `rsvpApiUrl` di `src/config/weddingData.js`.
- **Ganti Foto & Musik:** Perbarui file di `assets/images/` dan `assets/audio/sundanese-gamelan.mp3`.
