/**
 * Data Konfigurasi Undangan Pernikahan Adat Sunda — Erlan & Devi
 * Seluruh konten teks, jadwal, galeri, rekening, dan ucapan awal terpusat di sini.
 */
export const WEDDING_DATA = {
  event: {
    dateIso: '2027-01-10T08:00:00+07:00',
    shortDate: '10 • 01 • 2027',
    fullDate: 'Minggu, 10 Januari 2027',
    dateTimeLabel: 'Minggu, 10 Januari 2027 • Pukul 08.00 WIB',
    city: 'Kota Bandung',
    calendarUrl:
      'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Pernikahan+Erlan+%26+Devi&dates=20270110T010000Z/20270110T080000Z&details=Akad+Nikah+%26+Resepsi+Pernikahan+Adat+Sunda+Erlan+Pernama+Putra+%26+Devi+Niera+Mulyani.&location=Jalan+Sindanglaya+RT+02+RW+10+No+21,+Kelurahan+Pasir+Impun,+Kecamatan+Mandalajati,+Kota+Bandung',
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
  },

  couple: {
    shortNames: 'Erlan & Devi',
    groom: {
      role: 'Mempelai Pria',
      fullName: 'Erlan Pernama Putra',
      parentsIntro: 'Putra tercinta dari Keluarga Besar',
      parentsName: 'Bapak & Ibu Mempelai Pria',
      city: 'Kota Bandung, Jawa Barat',
      instagram: '@erlan.pernama',
      instagramUrl: 'https://instagram.com',
      photo: 'assets/images/pria.jpg?v=2',
      photoAlt: 'Erlan Pernama Putra — Mempelai Pria',
      photoClass:
        'w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105',
    },
    bride: {
      role: 'Mempelai Wanita',
      fullName: 'Devi Niera Mulyani',
      parentsIntro: 'Putri tercinta dari Keluarga Besar',
      parentsName: 'Bapak & Ibu Mempelai Wanita',
      city: 'Kota Bandung, Jawa Barat',
      instagram: '@devi.niera',
      instagramUrl: 'https://instagram.com',
      photo: 'assets/images/wanita.jpg?v=2',
      photoAlt: 'Devi Niera Mulyani — Mempelai Wanita',
      photoClass:
        'w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105',
    },
  },

  gallery: [
    {
      src: 'assets/images/couple-1.jpg?v=2',
      alt: 'Foto pre-wedding Erlan dan Devi 1',
      title: 'Momen Penuh Kasih',
      subtitle: 'Ketuk untuk memperbesar',
      caption: 'Momen Penuh Kasih — Kebersamaan dalam balutan busana adat Sunda',
      variant: 'wide',
      reveal: 'zoom-in',
      delay: '',
    },
    {
      src: 'assets/images/siraman-sunda.jpeg?v=2',
      alt: 'Foto pre-wedding Erlan dan Devi di rumah adat Sunda',
      title: 'Harmoni Cinta',
      caption: 'Harmoni Cinta — Kehangatan dalam nuansa adat Tatar Pasundan',
      variant: 'portrait-top',
      reveal: 'zoom-in',
      delay: '100',
    },
    {
      src: 'assets/images/pengantin-sunda.jpg?v=2',
      alt: 'Detail Mahkota Siger Sunda dan Kembang Goyang',
      title: 'Siger Sunda',
      caption: 'Mahkota Siger Sunda — Lambang kebijaksanaan, kehormatan, dan doa',
      variant: 'portrait',
      reveal: 'zoom-in',
      delay: '100',
    },
    {
      src: 'assets/images/couple-3.jpg?v=2',
      alt: 'Foto pre-wedding pasangan Erlan dan Devi',
      title: 'Kesakralan Cinta',
      caption: 'Kesakralan Cinta — Menjaga harmoni dan adat leluhur',
      variant: 'portrait',
      reveal: 'zoom-in',
      delay: '200',
    },
    {
      src: 'assets/images/WhatsApp%20Image%202026-12-23%20at%2000.08.11.jpeg?v=2',
      alt: 'Foto pre-wedding Erlan dan Devi di hutan pinus',
      title: 'Langkah Bersama',
      caption: 'Langkah Bersama — Potret pre-wedding adat Sunda di alam Parahyangan',
      variant: 'portrait-top',
      reveal: 'zoom-in',
      delay: '300',
    },
    {
      src: 'assets/images/flower-ring.jpg?v=2',
      alt: 'Cincin pernikahan dan bunga',
      title: 'Ikatan Janji Suci',
      caption: 'Ikatan Janji Suci — Cincin simbol ketulusan dan kesetiaan',
      variant: 'feature',
      reveal: 'zoom-in',
      delay: '100',
    },
    {
      src: 'assets/images/bandung-tea.jpg?v=2',
      alt: 'Pemandangan alam hijau Tatar Pasundan Bandung',
      eyebrow: 'Tatar Pasundan • Bandung',
      title: 'Bumi Parahyangan, Saksi Kisah Kami',
      caption: 'Tatar Pasundan — Keindahan alam Parahyangan tempat kisah kami bersemi',
      variant: 'banner',
      reveal: 'fade-up',
      delay: '200',
    },
  ],

  gift: {
    bankName: 'BANK BCA',
    accountDisplay: '2833 1496 36',
    accountRaw: '2833149636',
    accountHolder: 'ERLAN PURNAMA PUTRA',
    copyLabel: 'Nomor rekening BCA (2833149636) berhasil disalin!',
    physicalRecipient: 'Erlan & Devi',
    physicalAddress:
      'Jalan Sindanglaya RT 02 RW 10 No. 21, Kelurahan Pasir Impun, Kecamatan Mandalajati, Kota Bandung, Jawa Barat',
    physicalCopyText:
      'Erlan & Devi — Jalan Sindanglaya RT 02 RW 10 No. 21, Kelurahan Pasir Impun, Kecamatan Mandalajati, Kota Bandung',
    physicalCopyLabel: 'Alamat pengiriman kado berhasil disalin!',
  },

  storageKey: 'erlan_devi_wishes_v2',

  defaultWishes: [],
};
