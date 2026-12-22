# Undangan Pernikahan Digital Adat Sunda — Erlan & Devi

Website undangan pernikahan digital bertema **Adat Sunda (Tatar Pasundan)** yang elegan, responsif (*mobile-first*), dan dilengkapi animasi scroll yang halus menggunakan **HTML5, Tailwind CSS, dan JavaScript**.

## Fitur Utama

1. **Cover Pembuka & Nama Tamu Dinamis**
   - Otomatis membaca nama tamu dari parameter URL:
     - `?to=Nama+Tamu` (disarankan untuk GitHub Pages, contoh: `https://fahmifellany.github.io/Erlan-Devi/?to=Bapak+Ahmad+%26+Keluarga`)
     - `#to=NamaTamu`
     - `/to=NamaTamu`
   - Tombol **Buka Undangan** membuka tirai cover dengan animasi halus sekaligus memutar alunan musik latar **Kacapi Suling Sunda** secara otomatis.
2. **Profil Mempelai**
   - **Erlan Pernama Putra** & **Devi Niera Mulyani** dalam bingkai lengkung khas Sunda.
3. **Hitung Mundur (Countdown Timer)**
   - Menghitung mundur secara *real-time* menuju **Minggu, 10 Januari 2029, pukul 08.00 WIB** dilengkapi tombol **Simpan ke Google Calendar**.
4. **Jadwal Akad & Resepsi + Google Maps**
   - Detail **Akad Nikah** (08.00–10.00 WIB) & **Resepsi** (11.00–15.00 WIB) pada **Minggu, 10 Januari 2029**.
   - Peta interaktif & tombol **Buka Google Maps** langsung ke: *Jalan Sindanglaya RT 02 RW 10 No. 21, Kelurahan Pasir Impun, Kecamatan Mandalajati, Kota Bandung*.
5. **Galeri Pre-Wedding & Lightbox**
   - Tata letak editorial responsif dengan *modal lightbox* penuh (navigasi panah & keyboard).
6. **RSVP & Kolom Ucapan Doa**
   - Formulir konfirmasi kehadiran (*Hadir / Ragu / Tidak Hadir*), jumlah tamu, dan ucapan doa yang tersimpan otomatis di `localStorage`.
7. **Amplop Digital (Bank BCA)**
   - Kartu virtual elegan untuk **BANK BCA — 2833149636 — a.n. ERLAN PURNAMA PUTRA** dengan tombol salin nomor rekening sekali klik dan alamat pengiriman kado.
8. **Pembuat Link Tamu**
   - Tombol di bagian footer untuk membuat tautan undangan personal & pesan siap kirim ke WhatsApp.

## Cara Kustomisasi Cepat

- **Ganti Foto Asli Mempelai & Pre-Wedding:** Ganti file di folder `assets/images/` atau perbarui atribut `src` pada `index.html`.
- **Ganti Musik Latar:** Ganti `assets/audio/kacapi-suling.wav` dengan file MP3/WAV pilihan Anda (lalu sesuaikan tag `<audio>` di `index.html`).
- **Nama Orang Tua & Instagram:** Cari teks `Bapak & Ibu Mempelai` dan `@erlan.pernama` / `@devi.niera` di `index.html` untuk mengisi nama asli orang tua dan akun media sosial.

## Deploy ke GitHub Pages (`FahmiFellany/Erlan-Devi`)

1. Push seluruh isi folder ini ke repositori `https://github.com/FahmiFellany/Erlan-Devi.git` (branch `main`).
2. Masuk ke **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main` / `root`)**.
3. Setelah aktif, bagikan tautan ke tamu dengan format:
   `https://fahmifellany.github.io/Erlan-Devi/?to=Nama%20Tamu`
