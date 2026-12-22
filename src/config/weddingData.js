/**
 * Data Konfigurasi Undangan Pernikahan Adat Sunda — Erlan & Devi
 * Seluruh konten teks, jadwal, kisah cinta, galeri, rekening, dan konfigurasi RSVP terpusat di sini.
 */
export const WEDDING_DATA = {
  event: {
    dateIso: '2027-01-10T08:00:00+07:00',
    shortDate: '10 • 01 • 2027',
    fullDate: 'Minggu, 10 Januari 2027',
    dateTimeLabel: 'Minggu, 10 Januari 2027 • Pukul 08.00 WIB',
    city: 'Kota Bandung',
    calendarUrl:
      'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Pernikahan+Erlan+%26+Devi&dates=20270110T010000Z/20270110T080000Z&details=Akad+Nikah+%26+Resepsi+Pernikahan+Adat+Sunda+Erlan+Purnama+Putra+%26+Devi+Niera+Mulyani.&location=Jalan+Sindanglaya+RT+02+RW+10+No+21,+Kelurahan+Pasir+Impun,+Kecamatan+Mandalajati,+Kota+Bandung',
    schedules: [
      {
        type: 'akad',
        tag: 'Prosesi Sakral',
        title: 'Akad Nikah',
        date: 'Minggu, 10 Januari 2027',
        time: '08.00 – 10.00 WIB',
        descriptionHtml:
          'Dilanjutkan dengan prosesi adat Sunda <em>Sungkeman, Sawer Pangantén, &amp; Huap Lingkung</em>.',
        reveal: 'fade-left',
        delay: '',
      },
      {
        type: 'resepsi',
        tag: 'Ramah Tamah',
        title: 'Resepsi Pernikahan',
        date: 'Minggu, 10 Januari 2027',
        time: '11.00 – 15.00 WIB',
        descriptionHtml:
          'Silaturahmi &amp; jamuan bersama keluarga besar serta para tamu undangan tercinta.',
        reveal: 'fade-right',
        delay: '100',
      },
    ],
    venue: {
      title: 'Kediaman Mempelai • Kota Bandung',
      address:
        'Jalan Sindanglaya RT 02 RW 10 No. 21, Kelurahan Pasir Impun, Kecamatan Mandalajati, Kota Bandung, Jawa Barat',
      copyAddress:
        'Jalan Sindanglaya RT 02 RW 10 No. 21, Kelurahan Pasir Impun, Kecamatan Mandalajati, Kota Bandung',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Jalan+Sindanglaya+RT+02+RW+10+No+21+Kelurahan+Pasir+Impun+Kecamatan+Mandalajati+Kota+Bandung',
      embedUrl:
        'https://www.google.com/maps?q=Jalan+Sindanglaya+Pasir+Impun+Mandalajati+Kota+Bandung&output=embed',
    },
    etiquette: [
      {
        icon: 'dress',
        title: 'Dress Code',
        description:
          'Busana Batik, Kebaya, atau pakaian sopan bernuansa Earth-Tone / Hijau Zamrud / Krem.',
      },
      {
        icon: 'time',
        title: 'Kekhidmatan Akad',
        description:
          'Mohon hadir tepat waktu dan menjaga kekhidmatan selama prosesi ijab qabul berlangsung.',
      },
      {
        icon: 'heart',
        title: 'Doa Restu',
        description:
          'Kehadiran serta doa restu Bapak/Ibu/Saudara/i merupakan kebahagiaan terbesar bagi kami.',
      },
    ],
  },

  couple: {
    shortNames: 'Erlan & Devi',
    groom: {
      role: 'Mempelai Pria',
      fullName: 'Erlan Purnama Putra',
      parentsIntro: 'Putra tercinta dari Keluarga Besar',
      parentsName: 'Bapak & Ibu Mempelai Pria',
      city: 'Kota Bandung, Jawa Barat',
      photo: 'assets/images/pria.jpg?v=4',
      photoAlt: 'Erlan Purnama Putra — Mempelai Pria',
      photoClass:
        'w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105',
    },
    bride: {
      role: 'Mempelai Wanita',
      fullName: 'Devi Niera Mulyani',
      parentsIntro: 'Putri tercinta dari Keluarga Besar',
      parentsName: 'Bapak & Ibu Mempelai Wanita',
      city: 'Kota Bandung, Jawa Barat',
      photo: 'assets/images/wanita.jpg?v=4',
      photoAlt: 'Devi Niera Mulyani — Mempelai Wanita',
      photoClass:
        'w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105',
    },
  },

  story: [
    {
      phase: 'Awal Pertemuan',
      title: 'Sapaan Pertama di Tatar Pasundan',
      description:
        'Takdir mempertemukan dua langkah dalam kesederhanaan. Dari perkenalan yang hangat tumbuh rasa nyaman untuk saling mengenal lebih dekat.',
    },
    {
      phase: 'Menjalin Kasih',
      title: 'Tumbuh Bersama dalam Doa',
      description:
        'Seiring waktu berjalan, kami belajar saling memahami, menguatkan, dan menata harapan untuk melangkah menuju masa depan bersama.',
    },
    {
      phase: 'Lamaran • Khitbah',
      title: 'Mengikat Niat Baik Kedua Keluarga',
      description:
        'Dengan restu kedua orang tua dan keluarga besar, kami memantapkan niat suci untuk menyatukan dua hati dalam ikatan pernikahan.',
    },
    {
      phase: '10 Januari 2027',
      title: 'Menuju Mahligai Rumah Tangga',
      description:
        'InsyaAllah kami melangkah ke babak baru kehidupan sebagai pasangan suami istri yang sakinah, mawaddah, warahmah.',
    },
  ],

  gallery: [
    {
      src: 'assets/images/prewed-1.jpg?v=4',
      alt: 'Foto pre-wedding Erlan dan Devi — Huap Lingkung',
      title: 'Momen Penuh Kasih',
      subtitle: 'Ketuk untuk memperbesar',
      caption: 'Momen Penuh Kasih — Kebersamaan dalam balutan busana adat Sunda',
      variant: 'wide',
      reveal: 'zoom-in',
      delay: '',
    },
    {
      src: 'assets/images/prewed-2.jpeg?v=4',
      alt: 'Foto pre-wedding Erlan dan Devi di rumah adat Sunda',
      title: 'Harmoni Cinta',
      caption: 'Harmoni Cinta — Kehangatan dalam nuansa adat Tatar Pasundan',
      variant: 'portrait-top',
      reveal: 'zoom-in',
      delay: '100',
    },
    {
      src: 'assets/images/prewed-3.jpg?v=4',
      alt: 'Detail Mahkota Siger Sunda dan Roncean Melati',
      title: 'Siger Sunda',
      caption: 'Mahkota Siger Sunda — Lambang kebijaksanaan, kehormatan, dan doa',
      variant: 'portrait',
      reveal: 'zoom-in',
      delay: '100',
    },
    {
      src: 'assets/images/prewed-4.jpg?v=4',
      alt: 'Foto pre-wedding pasangan Erlan dan Devi',
      title: 'Kesakralan Cinta',
      caption: 'Kesakralan Cinta — Menjaga harmoni dan adat leluhur',
      variant: 'portrait',
      reveal: 'zoom-in',
      delay: '200',
    },
    {
      src: 'assets/images/prewed-5.jpeg?v=4',
      alt: 'Foto pre-wedding Erlan dan Devi di hutan pinus Parahyangan',
      title: 'Langkah Bersama',
      caption: 'Langkah Bersama — Potret pre-wedding adat Sunda di alam Parahyangan',
      variant: 'portrait-top',
      reveal: 'zoom-in',
      delay: '300',
    },
  ],

  gift: {
    accounts: [
      {
        bankName: 'BANK BCA',
        subtitle: 'Transfer Rekening',
        accountDisplay: '2833 1496 36',
        accountRaw: '2833149636',
        accountHolder: 'ERLAN PURNAMA PUTRA',
        copyLabel: 'Nomor rekening BCA (2833149636) berhasil disalin!',
      },
      // Untuk menambah rekening kedua / e-wallet mempelai wanita, hapus komentar di bawah:
      // {
      //   bankName: 'DANA / BCA',
      //   subtitle: 'Transfer E-Wallet / Rekening',
      //   accountDisplay: '0812 3456 7890',
      //   accountRaw: '081234567890',
      //   accountHolder: 'DEVI NIERA MULYANI',
      //   copyLabel: 'Nomor tujuan berhasil disalin!',
      // },
    ],
    physicalRecipient: 'Erlan & Devi',
    physicalAddress:
      'Jalan Sindanglaya RT 02 RW 10 No. 21, Kelurahan Pasir Impun, Kecamatan Mandalajati, Kota Bandung, Jawa Barat',
    physicalCopyText:
      'Erlan & Devi — Jalan Sindanglaya RT 02 RW 10 No. 21, Kelurahan Pasir Impun, Kecamatan Mandalajati, Kota Bandung',
    physicalCopyLabel: 'Alamat pengiriman kado berhasil disalin!',
  },

  coHosts: [
    'Keluarga Besar Mempelai Pria (Kota Bandung)',
    'Keluarga Besar Mempelai Wanita (Kota Bandung)',
    'Segenap Sesepuh, Kerabat & Handai Taulan',
  ],

  // Opsional: isi dengan URL Web App Google Apps Script (lihat docs/google-apps-script.gs)
  // agar Ucapan Tamu & RSVP tersimpan online untuk semua pengunjung secara real-time.
  rsvpApiUrl: '',

  storageKey: 'erlan_devi_wishes_v4',

  defaultWishes: [],
};
