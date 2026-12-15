import type { LocalePagesDictionary } from "@/i18n/types";

export const ID_PAGES: LocalePagesDictionary = {
  stepBadgePrefix: "LANGKAH",
  home: {
    metaTitle: "Konverter MP3 ke MIDI Gratis Online — Tanpa Batas, Lokal & Tanpa Daftar",
    metaDescription:
      "Ubah audio MP3 dan WAV menjadi file MIDI (.mid) standar gratis langsung di browser. Dilengkapi potong audio, rekam mikrofon, Piano Roll, dan tanpa unggah ke server.",
    h1: "Konverter MP3 ke MIDI Gratis Online",
    subtitle:
      "Buka file MP3 atau WAV, rekam dari mikrofon, potong bagian yang diinginkan, cek not di Piano Roll, lalu unduh file .mid standar.",
    howKicker: "01 / CARA KERJA",
    howHeading: "Ubah MP3 ke MIDI di browser dalam 3 langkah",
    steps: [
      {
        title: "Pilih file audio atau rekam lewat mikrofon",
        desc: "Tarik file MP3, WAV, M4A, FLAC, atau OGG, atau senandungkan melodi langsung ke mikrofon. Tidak ada file yang dikirim ke server.",
      },
      {
        title: "Potong bagian lagu dan pilih tingkat akurasi",
        desc: "Gunakan pemotong audio untuk memilih 15–120 detik melodi yang jernih, lalu pilih mode Bersih, Seimbang, atau Detail.",
      },
      {
        title: "Pratinjau di Piano Roll lalu unduh .mid",
        desc: "Periksa nada dan ritme dengan sintesizer bawaan, kemudian simpan file .mid standar dalam sekali klik.",
      },
    ],
    casesKicker: "02 / HASIL TERBAIK & BATASAN",
    casesHeading: "Audio seperti apa yang paling cocok diubah ke MIDI?",
    bestTitle: "Sumber audio terbaik",
    bestPoints: [
      "Piano solo, electric piano, gitar akustik petikan, dan vokal yang jernih",
      "Ide melodi atau senandung yang direkam di perekam suara HP",
      "Track instrumen terpisah (stem) piano, bas, atau vokal",
      "File WAV tanpa kompresi atau MP3 jernih minimal 192 kbps",
    ],
    limitsTitle: "Batasan secara jujur",
    limitsPoints: [
      "Mix band penuh (drum, bas, gitar, dan vokal bersamaan) dapat memunculkan not tambahan",
      "Reverb yang terlalu tebal atau kebisingan latar menurunkan ketepatan deteksi awal nada",
      "Hanya mendukung file lokal di perangkat (tidak mengekstrak tautan YouTube atau Spotify)",
      "Pastikan Anda hanya mengonversi audio yang Anda miliki hak atau izinnya",
    ],
    faqs: [
      {
        question: "Apakah MP3toMIDI.cc benar-benar 100% gratis tanpa batas tersembunyi?",
        lead: "Ya, konverter MP3 ke MIDI dan seluruh 10 alat audio gratis sepenuhnya tanpa batas pemakaian.",
        body: "Tidak perlu mendaftar, tanpa kartu kredit, dan file .mid yang diunduh bebas watermark maupun pembatasan.",
      },
      {
        question: "Apakah file audio saya diunggah ke server?",
        lead: "Tidak, file audio Anda tidak pernah keluar dari perangkat.",
        body: "Proses dekode, pemotongan, transkripsi AI open-source, hingga pembuatan .mid berjalan seluruhnya di memori browser Anda.",
      },
      {
        question: "Seberapa akurat hasil konversi lagu MP3 penuh ke MIDI?",
        lead: "Sangat akurat pada instrumen solo dan vokal bersih, namun bersifat perkiraan pada mix yang padat.",
        body: "Agar lebih rapi, potong bagian melodi 15–120 detik atau gunakan stem piano/vokal yang sudah dipisahkan.",
      },
      {
        question: "Di aplikasi apa saja file .mid bisa dibuka?",
        lead: "Bisa langsung dibuka di semua DAW (aplikasi produksi musik) dan aplikasi belajar piano.",
        body: "Impor ke FL Studio, Ableton Live, Logic Pro, Cubase, atau GarageBand untuk mengganti suara instrumen, atau buka di MuseScore dan Synthesia.",
      },
      {
        question: "Mengapa suara pratinjau MIDI berbeda dari MP3 aslinya?",
        lead: "Karena MIDI menyimpan data instruksi musik (tinggi nada, durasi, dan tempo), bukan rekaman suara asli.",
        body: "Sintesizer ringan di browser berfungsi untuk mengecek ketepatan not; di DAW Anda bebas memilih instrumen virtual apa saja.",
      },
    ],
  },

  tools: {
    "wav-to-midi": {
      metaTitle: "Konverter WAV ke MIDI Gratis Online — Tanpa Kompresi, Lokal & Tanpa Daftar",
      metaDescription:
        "Ubah rekaman WAV (PCM) tanpa kompresi menjadi file MIDI (.mid) gratis di browser. Dilengkapi potong audio, Piano Roll, dan tanpa unggah ke server.",
      h1: "Konverter WAV ke MIDI Gratis Online",
      subtitle:
        "Ubah rekaman WAV PCM tanpa kompresi (juga mendukung MP3) menjadi file .mid yang siap diedit langsung di browser dengan Piano Roll.",
      ctaLabel: "Pilih file WAV / audio",
      stepsKicker: "01 / LANGKAH KONVERSI",
      stepsHeading: "Ubah WAV berkualitas tinggi ke MIDI dalam 3 langkah",
      steps: [
        {
          title: "Buka file WAV PCM Anda",
          desc: "Tarik file WAV 16-bit atau 24-bit (atau MP3). File berukuran besar sekalipun langsung terbuka tanpa waktu unggah.",
        },
        {
          title: "Pilih potongan melodi terbaik",
          desc: "Potong 15–120 detik bagian solo yang bersih agar deteksi nada lebih cepat dan akurat.",
        },
        {
          title: "Cek di Piano Roll lalu unduh .mid",
          desc: "Dengarkan hasil transkripsi di browser dan simpan file .mid standar untuk DAW Anda.",
        },
      ],
      table: {
        kicker: "02 / PERBANDINGAN FORMAT",
        heading: "WAV vs MP3 saat konversi ke MIDI",
        columns: ["Aspek", "WAV (PCM tanpa kompresi)", "MP3 (kompresi lossy)"],
        rows: [
          ["Ketajaman transien & harmonik", "Menjaga transien dan harmonik asli tetap utuh", "Bitrate rendah dapat meredam nada tinggi"],
          ["Ukuran per menit", "~10 MB (44,1 kHz, 16-bit)", "~1–1,5 MB (128–192 kbps)"],
          ["Proses lokal", "100% di browser, tanpa menunggu unggah", "100% di browser, tanpa menunggu unggah"],
          ["Cocok untuk", "Stem DAW, rekaman studio, transkripsi presisi", "Potongan lagu biasa, rekaman suara HP"],
        ],
      },
      faqs: [
        {
          question: "Mengapa WAV menghasilkan MIDI lebih bersih daripada MP3 bitrate rendah?",
          lead: "WAV PCM mempertahankan setiap transien dan harmonik tanpa artefak kompresi.",
          body: "Hal ini membantu AI lokal menangkap awal dan durasi not piano atau gitar dengan lebih tepat.",
        },
        {
          question: "Apakah file WAV berukuran besar membuat browser lambat?",
          lead: "Karena tidak ada proses unggah lewat internet, file langsung dibaca dari perangkat Anda.",
          body: "Dengan memotong segmen 15–120 detik, konversi biasanya selesai hanya dalam beberapa detik.",
        },
        {
          question: "Bolehkah saya membuka file MP3 di halaman WAV ke MIDI ini?",
          lead: "Ya, mesin yang sama mendukung WAV, MP3, FLAC, M4A, dan OGG sekaligus.",
          body: "Anda tidak perlu berpindah halaman untuk format audio lain yang didukung.",
        },
      ],
    },

    "audio-to-midi": {
      metaTitle: "Konverter Audio ke MIDI Gratis Online — MP3, WAV, M4A, FLAC & Suara",
      metaDescription:
        "Transkripsikan file MP3, WAV, M4A, FLAC, OGG, atau rekaman mikrofon menjadi MIDI (.mid) gratis langsung di browser. 100% lokal dan tanpa daftar.",
      h1: "Konverter Audio ke MIDI Gratis Online",
      subtitle:
        "Ubah MP3, WAV, M4A, FLAC, OGG, atau rekaman mikrofon menjadi file .mid siap edit menggunakan AI lokal di browser.",
      stepsKicker: "01 / LANGKAH TRANSKRIPSI",
      stepsHeading: "Transkripsikan berbagai format audio ke MIDI dalam 3 langkah",
      steps: [
        {
          title: "Pilih file audio atau rekam suara",
          desc: "Gunakan rekaman suara HP (M4A), file FLAC/WAV tanpa kompresi, MP3, atau rekam langsung lewat mikrofon.",
        },
        {
          title: "Potong segmen dan atur akurasi",
          desc: "Pilih bagian melodi paling jernih lalu atur sensitivitas Bersih, Seimbang, atau Detail.",
        },
        {
          title: "Ekspor .mid ke DAW Anda",
          desc: "Periksa hasilnya di Piano Roll lalu buka di FL Studio, Ableton Live, Logic Pro, atau GarageBand.",
        },
      ],
      table: {
        kicker: "02 / FORMAT DIDUKUNG",
        heading: "Format audio yang dapat diproses lokal di browser",
        columns: ["Format", "Sumber umum", "Dukungan browser"],
        rows: [
          ["MP3 (.mp3)", "Lagu, minus one, podcast", "Didukung langsung di semua browser"],
          ["WAV (.wav)", "Ekspor DAW, perekam digital", "Dekode tanpa kompresi di semua browser"],
          ["M4A / AAC", "Voice Memo iPhone & perekam HP", "Didukung di Chrome, Edge, dan Safari"],
          ["FLAC / OGG", "Koleksi audio lossless & open-source", "Didukung langsung di browser modern"],
        ],
      },
      faqs: [
        {
          question: "Bisakah rekaman suara HP (M4A) diubah menjadi MIDI?",
          lead: "Ya, cukup buka file M4A atau rekam langsung lewat tab Rekam mikrofon.",
          body: "Senandung melodi tunggal tanpa iringan biasanya terdeteksi sangat rapi untuk sketsa lagu.",
        },
        {
          question: "Apakah alat ini memisahkan vokal dan instrumen ke banyak track MIDI?",
          lead: "Saat ini hasil ekspor berupa satu track MIDI polifonik terpadu.",
          body: "Untuk lagu penuh, sebaiknya pisahkan dulu stem piano atau vokal sebelum dikonversi.",
        },
        {
          question: "Apakah ada batas konversi harian?",
          lead: "Tidak ada batas harian dan tidak perlu membuat akun.",
          body: "Semua pemrosesan berjalan di browser perangkat Anda secara gratis.",
        },
      ],
    },

    "midi-player": {
      metaTitle: "Pemutar MIDI Online Gratis — Putar .mid dengan Piano Roll Tanpa DAW",
      metaDescription:
        "Putar file .mid atau .midi langsung di browser dengan sintesizer bawaan dan tampilan Piano Roll penuh. 100% gratis, lokal, dan tanpa daftar.",
      h1: "Pemutar MIDI Online Gratis",
      subtitle:
        "Putar file .mid apa saja langsung di browser dengan sintesizer instan dan tampilan Piano Roll lengkap — tanpa perlu menginstal DAW.",
      stepsKicker: "01 / CARA MENGGUNAKAN",
      stepsHeading: "Putar file MIDI secara online dalam 3 langkah",
      steps: [
        {
          title: "Tarik file .mid atau .midi",
          desc: "Seluruh track dan data not langsung dibaca secara instan di browser.",
        },
        {
          title: "Lihat seluruh rentang not di Piano Roll",
          desc: "Penyesuaian otomatis menampilkan semua not sekaligus tanpa perlu menggulir ke atas dan bawah.",
        },
        {
          title: "Tekan putar dan atur volume",
          desc: "Dengarkan langsung dengan sintesizer web bawaan dan geser posisi waktu sesuka hati.",
        },
      ],
      table: {
        kicker: "02 / KAPAN BERGUNA",
        heading: "Keunggulan pemutar MIDI berbasis browser",
        columns: ["Kebutuhan", "Kendala biasa", "Keunggulan pemutar online"],
        rows: [
          ["Cek file .mid yang baru diunduh", "Windows & macOS tidak memutar .mid secara bawaan", "Langsung berbunyi dalam 1 detik di browser"],
          ["Memilah koleksi pack MIDI", "Merepotkan jika harus membuka DAW berat", "Pratinjau cepat dengan tampilan Piano Roll"],
          ["Kelas musik & latihan", "Komputer sekolah atau HP tidak memiliki DAW", "Cukup buka halaman ini dan putar lokal"],
        ],
      },
      faqs: [
        {
          question: "Mengapa file .mid tidak bersuara saat dibuka langsung di komputer?",
          lead: "MIDI hanya berisi instruksi notasi dan membutuhkan sintesizer untuk menghasilkan suara.",
          body: "Sistem operasi modern tidak lagi menyertakan pemutar MIDI bawaan, sedangkan alat ini sudah memiliki sintesizer internal di browser.",
        },
        {
          question: "Apakah file MIDI multitrack dapat diputar?",
          lead: "Ya, semua track not digabungkan untuk pemutaran instan dan ditampilkan di Piano Roll.",
          body: "Sangat praktis untuk mengecek aransemen piano dan progresi chord dengan cepat.",
        },
        {
          question: "Bisakah MIDI ini langsung diubah ke MP3 atau partitur?",
          lead: "Ya, gunakan menu MIDI ke MP3 atau Partitur di bagian atas halaman.",
          body: "Semuanya gratis dan berjalan lokal di browser.",
        },
      ],
    },

    "bpm-finder": {
      metaTitle: "Cek BPM Lagu Gratis Online — Deteksi Tempo, Metronom & Kunci Nada",
      metaDescription:
        "Cari tahu BPM akurat, tempo setengah/ganda, dan kunci nada dari file MP3 atau WAV gratis di browser. Dilengkapi metronom sinkron dan Tap Tempo manual.",
      h1: "Alat Cek BPM Lagu Gratis Online",
      subtitle:
        "Ukur tempo (BPM), referensi tempo setengah/ganda, dan kunci nada dari MP3 atau WAV secara lokal di browser, lengkap dengan metronom dan Tap Tempo.",
      stepsKicker: "01 / CARA MENGUKUR",
      stepsHeading: "Temukan BPM akurat sebuah lagu dalam 3 langkah",
      steps: [
        {
          title: "Buka file MP3 atau WAV",
          desc: "Analisis DSP lokal di browser langsung menghitung jarak ketukan tanpa mengirim file ke server.",
        },
        {
          title: "Lihat BPM bulat, desimal, dan setengah/ganda",
          desc: "Tampilkan BPM utama, BPM presisi satu angka desimal, istilah tempo, serta referensi 0,5× / 2×.",
        },
        {
          title: "Pastikan dengan metronom atau Tap Tempo",
          desc: "Nyalakan klik metronom bersamaan dengan lagu atau ketuk irama secara manual untuk verifikasi.",
        },
      ],
      table: {
        kicker: "02 / REFERENSI GENRE",
        heading: "Kisaran BPM umum berdasarkan genre musik",
        columns: ["Genre musik", "Kisaran BPM umum", "Penggunaan populer"],
        rows: [
          ["Hip-Hop / Lo-Fi / R&B", "70 – 95 BPM", "Beat rap, musik santai, lagu balada"],
          ["Pop / Pop Indo / Akustik", "95 – 128 BPM", "Lagu pop populer, iringan gitar, video pendek"],
          ["House / EDM / Techno", "120 – 135 BPM", "DJ set, musik klub, playlist olahraga"],
          ["Drum & Bass / Trap cepat", "140 – 175 BPM", "Elektronik energik dan ritme double-time"],
        ],
      },
      faqs: [
        {
          question: "Mengapa hasil BPM kadang setengah atau dua kali dari yang saya rasakan?",
          lead: "Pada genre seperti trap, rock, atau EDM, tempo setengah dan ganda sama-sama wajar secara ritmis.",
          body: "Karena itu kami selalu menampilkan referensi 0,5× dan 2× beserta metronom agar Anda mudah memilih.",
        },
        {
          question: "Apa fungsi penggeser kecepatan (0,5× – 1,5×)?",
          lead: "Untuk memperlambat atau mempercepat lagu sambil melihat perhitungan BPM baru secara langsung.",
          body: "Sangat membantu bagi DJ, remixer, dan musisi yang ingin berlatih dengan tempo lebih pelan.",
        },
        {
          question: "Apakah lagu saya diunggah ke server saat dicek?",
          lead: "Tidak, seluruh perhitungan BPM terjadi lokal di browser Anda.",
          body: "Aman digunakan bahkan untuk demo lagu yang belum dirilis.",
        },
      ],
    },

    "key-finder": {
      metaTitle: "Deteksi Kunci Nada Lagu Gratis Online — Tangga Nada, Camelot & Kromagram",
      metaDescription:
        "Cari tahu kunci nada (mayor/minor), kunci relatif, kode Camelot untuk DJ, 7 nada tangga nada, dan kromagram dari MP3 atau WAV gratis di browser.",
      h1: "Alat Deteksi Kunci Nada (Key) Gratis Online",
      subtitle:
        "Deteksi kunci nada lagu, relatif mayor/minor, kode Camelot, 7 nada tangga nada, dan kromagram 12 nada secara lokal di browser.",
      stepsKicker: "01 / CARA ANALISIS",
      stepsHeading: "Temukan kunci nada dan tangga nada lagu dalam 3 langkah",
      steps: [
        {
          title: "Pilih file MP3 atau WAV",
          desc: "Browser menghitung distribusi energi dari 12 nada kromatis (kromagram) secara lokal.",
        },
        {
          title: "Cek kunci utama, relatif, dan kode Camelot",
          desc: "Dapatkan estimasi kunci nada terkuat, pasangan relatifnya, serta kunci yang cocok untuk harmonic mixing.",
        },
        {
          title: "Gunakan 7 nada tangga nada atau atur Auto-Tune",
          desc: "Terapkan 7 nada yang tampil untuk solo melodi, bassline, atau pengaturan koreksi vokal.",
        },
      ],
      table: {
        kicker: "02 / PANDUAN CAMELOT",
        heading: "Kunci nada populer dan roda Camelot untuk mixing harmonis",
        columns: ["Kunci nada (Mayor / Relatif Minor)", "Kode Camelot", "Kunci sekitar yang cocok"],
        rows: [
          ["C Mayor / A Minor", "8B / 8A", "7B (F) · 9B (G) · 8A (Am)"],
          ["G Mayor / E Minor", "9B / 9A", "8B (C) · 10B (D) · 9A (Em)"],
          ["D Mayor / B Minor", "10B / 10A", "9B (G) · 11B (A) · 10A (Bm)"],
          ["F Mayor / D Minor", "7B / 7A", "6B (Bb) · 8B (C) · 7A (Dm)"],
          ["Eb Mayor / C Minor", "5B / 5A", "4B (Ab) · 6B (Bb) · 5A (Cm)"],
        ],
      },
      faqs: [
        {
          question: "Apa itu kode Camelot (misalnya 8B atau 8A)?",
          lead: "Kode angka yang dipakai DJ dan produser untuk memadukan dua lagu tanpa nada sumbang.",
          body: "Nomor yang sama, nomor bersebelahan ±1 (8B→9B), atau perpindahan A↔B pada angka yang sama (8B↔8A) selalu selaras.",
        },
        {
          question: "Mengapa kunci relatif (seperti C Mayor dan A Minor) ditampilkan bersamaan?",
          lead: "Karena kunci mayor dan relatif minornya memiliki 7 nada yang persis sama.",
          body: "Menampilkan keduanya membantu Anda memastikan apakah nuansa lagu lebih ceria (mayor) atau sendu (minor).",
        },
        {
          question: "Bagaimana cara memasukkan hasilnya ke Auto-Tune atau Melodyne?",
          lead: "Pilih nada dasar dan mode (Major/Minor) hasil deteksi pada kolom Scale di plugin.",
          body: "Koreksi vokal akan otomatis mengikuti 7 nada tangga nada lagu tersebut.",
        },
      ],
    },

    "chord-detector": {
      metaTitle: "Deteksi Chord Lagu Gratis Online — Tuts Piano, Transpos & Ekspor .mid",
      metaDescription:
        "Cari chord lagu dari file MP3 atau WAV gratis di browser. Dilengkapi tuts piano sinkron, kecepatan 0,5×, transpos (kapo), dan ekspor file chord .mid.",
      h1: "Alat Deteksi Chord Lagu Gratis Online",
      subtitle:
        "Deteksi progresi chord dari MP3 atau WAV secara lokal, lengkap dengan tuts piano langsung, pemutaran lambat, transpos (±6 semiton), dan ekspor .mid.",
      stepsKicker: "01 / CARA MENCARI CHORD",
      stepsHeading: "Temukan dan mainkan chord lagu dalam 3 langkah",
      steps: [
        {
          title: "Buka lagu MP3 atau WAV Anda",
          desc: "Analisis lokal mengekstrak linimasa triad mayor dan minor beserta kunci nada dan BPM.",
        },
        {
          title: "Ikuti tuts piano dengan mode lambat & ulangi bagian",
          desc: "Chord aktif dan berikutnya tersorot otomatis saat diputar; gunakan 0,5×, loop bagian sulit, atau transpos ±6 semiton.",
        },
        {
          title: "Salin daftar chord atau ekspor track .mid",
          desc: "Salin urutan chord lengkap dengan cap waktu atau unduh file .mid untuk DAW Anda.",
        },
      ],
      table: {
        kicker: "02 / PROGRESI POPULER",
        heading: "Progresi chord paling sering dipakai di Pop, Rock, dan Akustik",
        columns: ["Progresi (Kunci C)", "Derajat harmoni", "Nuansa & genre"],
        rows: [
          ["C – G – Am – F", "I – V – vi – IV", "Progresi universal lagu pop hits dan balada"],
          ["Am – F – C – G", "vi – IV – I – V", "Nuansa akustik emosional, gitar, dan rock alternatif"],
          ["F – G – Em – Am", "IV – V – iii – vi", "Alur melodis favorit di pop Indonesia dan OST"],
          ["Dm – G – C – Am", "ii – V – I – vi", "Nuansa lembut untuk R&B, soul, dan jazz pop"],
        ],
      },
      faqs: [
        {
          question: "Apa manfaat fitur transpos ±6 semiton?",
          lead: "Langsung menyesuaikan chord untuk penggunaan kapo pada gitar atau menyesuaikan tinggi suara vokal Anda.",
          body: "Kartu linimasa, diagram tuts piano, hingga file .mid yang diekspor semuanya ikut tertranspos secara real-time.",
        },
        {
          question: "Apa isi file \"Ekspor chord .mid\"?",
          lead: "Track MIDI standar berisi triad chord terdeteksi yang sudah selaras dengan tempo dan BPM lagu.",
          body: "Tarik ke FL Studio, Logic, Ableton, atau GarageBand untuk langsung dijadikan iringan piano atau pad.",
        },
        {
          question: "Bisakah saya mengulang satu bagian chord yang sulit untuk berlatih?",
          lead: "Ya, aktifkan \"Ulangi bagian\" lalu turunkan kecepatan ke 0,5× atau 0,75×.",
          body: "Klik kartu chord mana saja, maka pemutar akan mengulang bagian tersebut secara otomatis.",
        },
      ],
    },

    "midi-to-mp3": {
      metaTitle: "Konverter MIDI ke MP3 Gratis Online — MP3 & WAV Tanpa Daftar",
      metaDescription:
        "Ubah file MIDI (.mid) menjadi audio MP3 128 kbps dan WAV tanpa kompresi gratis langsung di browser. Sintesizer piano lokal dan tanpa unggah ke server.",
      h1: "Konverter MIDI ke MP3 Gratis Online",
      subtitle:
        "Sintesis file .mid apa saja dengan piano bawaan di browser lalu unduh audio MP3 (128 kbps) dan WAV tanpa kompresi secara instan.",
      stepsKicker: "01 / LANGKAH KONVERSI",
      stepsHeading: "Ubah MIDI menjadi audio MP3 dan WAV dalam 3 langkah",
      steps: [
        {
          title: "Pilih file .mid Anda",
          desc: "Tarik file MIDI standar apa saja. Tanpa antrean server dan tanpa batasan berbayar.",
        },
        {
          title: "Sintesis piano lokal & encoding MP3",
          desc: "Sintesizer bawaan merender semua not lalu otomatis membuat MP3 (128 kbps) dan WAV lossless.",
        },
        {
          title: "Dengarkan pratinjau lalu unduh",
          desc: "Cek hasilnya langsung di halaman dan unduh .mp3 atau .wav dalam sekali klik.",
        },
      ],
      table: {
        kicker: "02 / FORMAT KELUARAN",
        heading: "MIDI ke MP3 vs MIDI ke WAV: mana yang lebih cocok?",
        columns: ["Format", "Perkiraan ukuran", "Rekomendasi pemakaian"],
        rows: [
          ["MIDI (.mid)", "~1–50 KB", "Edit di DAW, latihan di Synthesia, not balok di MuseScore"],
          ["MP3 (128 kbps)", "~1 MB / menit", "Kirim lewat WhatsApp atau email, putar di HP, demo cepat"],
          ["WAV (PCM 16-bit)", "~5 MB / menit", "Impor kualitas utuh ke editor video atau proses mixing"],
        ],
      },
      faqs: [
        {
          question: "Mengapa hasil MP3 berbunyi suara piano?",
          lead: "Kami menggunakan sintesizer piano ringan agar konversi selesai dalam hitungan detik tanpa mengunduh soundfont ratusan MB.",
          body: "Untuk suara orkestra atau gitar, buka file .mid di DAW Anda dan pilih instrumen virtual sesuai selera.",
        },
        {
          question: "Bisakah saya menambahkan judul, artis, dan sampul ke MP3 hasilnya?",
          lead: "Ya, buka MP3 tersebut di Editor Tag MP3 kami untuk mengubah metadata dan sampul tanpa menurunkan kualitas.",
          body: "Semuanya gratis dan diproses lokal di browser.",
        },
        {
          question: "Apakah file MIDI saya dikirim ke server?",
          lead: "Tidak, baik sintesis maupun encoding LAME MP3 berjalan 100% di browser Anda.",
          body: "Karya musik Anda tetap sepenuhnya pribadi.",
        },
      ],
    },

    "midi-to-sheet-music": {
      metaTitle: "Konverter MIDI ke Partitur Gratis Online — Not Balok PDF, SVG & MusicXML",
      metaDescription:
        "Ubah file MIDI (.mid) menjadi partitur not balok piano interaktif (kunci G & F) gratis di browser. Kursor live, label nama not, cetak PDF, SVG, dan MusicXML.",
      h1: "Konverter MIDI ke Partitur Not Balok Gratis",
      subtitle:
        "Tampilkan file .mid sebagai partitur piano interaktif lengkap dengan kursor live, nama not, pemutaran lambat, transpos, cetak PDF bersih, SVG, dan MusicXML.",
      stepsKicker: "01 / CARA MEMBUAT PARTITUR",
      stepsHeading: "Ubah MIDI menjadi partitur interaktif & PDF dalam 3 langkah",
      steps: [
        {
          title: "Buka file .mid atau .midi Anda",
          desc: "Not dibagi otomatis pada C tengah (C4) ke tangan kanan (kunci G) dan tangan kiri (kunci F).",
        },
        {
          title: "Atur tampilan, nama not, dan ikuti kursor live",
          desc: "Aktifkan label C D E atau Do Re Mi, pilih 2 tangan atau 1 tangan, pelankan ke 0,5×, dan ikuti sorotan not saat diputar.",
        },
        {
          title: "Cetak PDF bersih atau unduh MusicXML / SVG",
          desc: "Ubah judul partitur lalu cetak/simpan lembar PDF bersih, gambar vektor .svg, atau .musicxml untuk MuseScore.",
        },
      ],
      table: {
        kicker: "02 / PILIHAN EKSPOR",
        heading: "Cetak PDF, vektor SVG, dan MusicXML: apa bedanya?",
        columns: ["Format ekspor", "Bisa diedit lagi?", "Paling cocok untuk"],
        rows: [
          ["Cetak / Simpan PDF", "Tata letak bersih siap cetak", "Murid piano, pengajar, dan membaca partitur di tablet/kertas"],
          ["MusicXML (.musicxml)", "100% bisa diedit (not, penjarian, lirik)", "Pengguna MuseScore, Sibelius, Finale, dan Dorico"],
          ["Vektor SVG (.svg)", "Grafis tajam di segala ukuran", "Menyisipkan cuplikan not balok ke materi ajar atau presentasi"],
        ],
      },
      faqs: [
        {
          question: "Aplikasi apa saja yang bisa membuka file MusicXML?",
          lead: "Hampir semua perangkat lunak notasi musik profesional.",
          body: "Anda dapat membukanya langsung di MuseScore (gratis), Dorico, Sibelius, Finale, dan Guitar Pro.",
        },
        {
          question: "Bisakah lagu MP3 diubah menjadi partitur not balok?",
          lead: "Ya, cukup dua langkah gratis: ubah MP3 ke MIDI di beranda lalu buka file .mid hasilnya di halaman ini.",
          body: "Kedua langkah berjalan lokal di browser tanpa pendaftaran.",
        },
        {
          question: "Apakah nama not (Do, Re, Mi) bisa ditampilkan untuk pemula?",
          lead: "Ya, pada bilah atas ubah \"Nama not\" menjadi \"C D E\" atau \"Do Re\".",
          body: "Label nada akan muncul di dekat setiap not dan ikut tercetak saat menyimpan PDF.",
        },
      ],
    },

    "mp3-to-sheet-music": {
      metaTitle: "Konverter MP3 ke Partitur Gratis Online — PDF, MusicXML & MIDI",
      metaDescription:
        "Ubah MP3, WAV, M4A, atau rekaman mikrofon langsung menjadi partitur piano interaktif di browser. 100% gratis, tanpa daftar, kursor live, cetak PDF, MusicXML & MIDI.",
      h1: "Konverter MP3 ke Partitur Gratis Online",
      subtitle:
        "Transkripsikan MP3, WAV, atau melodi mikrofon langsung ke partitur piano interaktif (kunci G & F) dengan kursor live, nama not, cetak PDF bersih, MusicXML, SVG, dan .mid.",
      stepsKicker: "01 / Audio ke Partitur",
      stepsHeading: "Ubah MP3 menjadi partitur siap cetak dalam 3 langkah",
      steps: [
        {
          title: "Pilih MP3 / WAV atau rekam mikrofon",
          desc: "Buka audio lokal atau senandungkan melodi, lalu potong bagian 15–120 detik yang ingin ditranskripsi.",
        },
        {
          title: "Pilih kualitas AI & jenis paranada",
          desc: "Tentukan Bersih, Seimbang, atau Detail, serta Piano (G & F), Kunci G saja, atau Kunci F saja.",
        },
        {
          title: "Dengarkan live & ekspor PDF / MusicXML / MIDI",
          desc: "Nyalakan nama not Do Re atau C D E, lalu cetak PDF bersih atau unduh .musicxml, .svg, dan .mid.",
        },
      ],
      table: {
        kicker: "02 / Pengaturan Terbaik per Instrumen",
        heading: "Preset rekomendasi untuk hasil MP3 ke partitur yang rapi",
        columns: ["Sumber audio", "Preset rekomendasi", "Mengapa lebih rapi"],
        rows: [
          ["Piano solo / keyboard", "Seimbang + Piano (2 tangan)", "Memisahkan tangan kanan & kiri otomatis di Do tengah (C4)"],
          ["Vokal, seruling, biola", "Bersih + Kunci G saja", "Menyaring derau rendah agar melodi tunggal lebih bersih"],
          ["Bas / selo / riff kiri", "Bersih + Kunci F saja", "Fokus pada nada rendah tanpa garis bantu berlebihan"],
          ["Lagu penuh multi-instrumen", "Potong 15–60 detik + mode Bersih", "Bagian reff tenang atau stem piano/vokal menghasilkan notasi paling rapi"],
        ],
      },
      faqs: [
        {
          question: "Bisakah mengubah MP3 jadi partitur piano PDF gratis tanpa daftar akun?",
          lead: "Bisa — 100% gratis, tanpa login, dan tanpa batasan pratinjau 15 detik.",
          body: "AI lokal kami memproses audio di browser dan langsung membuka cetak PDF bersih, MusicXML, SVG, dan .mid.",
        },
        {
          question: "Mengapa sebaiknya memotong 15–120 detik sebelum membuat partitur?",
          lead: "Bagian singkat lebih cepat diproses dan menghasilkan notasi yang jauh lebih mudah dibaca.",
          body: "Melewati intro drum mengurangi not liar di paranada.",
        },
        {
          question: "Bisakah menampilkan nama not (Do Re Mi) untuk pemula?",
          lead: "Bisa, ubah \"Nama not\" ke \"Do Re\" atau \"C D E\" di bilah atas partitur.",
          body: "Label not tampil di samping setiap not dan tetap tercetak di PDF.",
        },
      ],
    },

    "piano-to-midi": {
      metaTitle: "Konverter Piano ke MIDI Gratis Online — 2 Track untuk Synthesia",
      metaDescription:
        "Ubah rekaman piano solo (MP3, WAV, M4A, atau mikrofon) menjadi MIDI 2 track (tangan kanan/kiri) untuk Synthesia dan DAW. 100% gratis, tanpa daftar, lokal di browser.",
      h1: "Konverter Piano ke MIDI Gratis Online",
      subtitle:
        "Transkripsikan rekaman piano menjadi MIDI 2 track (tangan kanan & kiri) siap pakai untuk Synthesia — lengkap dengan Piano Roll dua warna, titik pisah G3/C4/E4, dan latihan satu tangan.",
      stepsKicker: "01 / Transkripsi Piano",
      stepsHeading: "Ubah audio piano ke MIDI 2 track dalam 3 langkah",
      steps: [
        {
          title: "Pilih rekaman piano atau rekam lewat mikrofon",
          desc: "Buka file MP3, WAV, atau M4A piano solo, lalu potong bagian yang diinginkan.",
        },
        {
          title: "Atur titik pisah tangan & dengarkan per tangan",
          desc: "Tangan kanan (oranye) dan tangan kiri (biru): ubah G3, C4, atau E4 langsung dan putar di kecepatan 0.5×–1×.",
        },
        {
          title: "Unduh .mid 2 track untuk Synthesia atau DAW",
          desc: "Ekspor file .mid 2 track standar yang langsung terpisah warnanya di Synthesia, MuseScore, FL Studio, atau Logic Pro.",
        },
      ],
      table: {
        kicker: "02 / MIDI 2 Track vs 1 Track",
        heading: "Mengapa MIDI piano 2 track (kanan/kiri) lebih cocok untuk latihan?",
        columns: ["Fitur", "MIDI Piano 2 Track (di sini)", "MIDI 1 Track standar"],
        rows: [
          ["Synthesia (not jatuh)", "Otomatis membedakan warna Tangan Kanan (Track 1) & Kiri (Track 2)", "Semua not satu warna saja"],
          ["Titik pisah tangan", "Bisa ganti G3, C4, atau E4 langsung tanpa ulang AI", "Tidak ada pemisahan tangan"],
          ["Latihan satu tangan", "Putar hanya tangan kanan atau kiri di 0.5×–1×", "Hanya putar bersamaan"],
          ["Rentang 88 tuts & velocity", "Difilter ke A0–C8 dengan dinamika sentuhan (velocity) utuh", "Rentang instrumen umum"],
        ],
      },
      faqs: [
        {
          question: "Apakah file .mid 2 track otomatis memisahkan tangan kanan dan kiri di Synthesia?",
          lead: "Ya — file menyimpan track terpisah untuk Piano Right Hand dan Piano Left Hand.",
          body: "Saat dibuka di Synthesia, Flowkey, atau MuseScore, kedua tangan langsung tampil dengan warna berbeda.",
        },
        {
          question: "Bagaimana cara memilih titik pisah tangan (G3, C4, atau E4)?",
          lead: "Mulai dari Do tengah (C4), lalu sesuaikan sambil melihat warna Piano Roll.",
          body: "Perubahan langsung memperbarui warna dan hasil ekspor tanpa perlu mengulang transkripsi.",
        },
        {
          question: "Apakah dinamika sentuhan tuts (velocity) tetap tersimpan?",
          lead: "Ya, setiap not mempertahankan kekuatan sentuhan dan durasi aslinya.",
          body: "Nuansa lembut dan keras tetap terasa alami di Synthesia maupun DAW.",
        },
      ],
    },

    "vocal-to-midi": {
      metaTitle: "Konverter Vokal & Senandung ke MIDI Gratis — Mode Monofonik",
      metaDescription:
        "Ubah nyanyian, senandung, acapella, atau memo suara M4A menjadi MIDI monofonik bersih di browser. Kunci monofonik, filter napas, rentang vokal & transpos ±12.",
      h1: "Konverter Vokal & Senandung ke MIDI Gratis",
      subtitle:
        "Nyanyikan atau senandungkan melodi ke mikrofon — atau masukkan memo suara M4A — untuk membuat melodi .mid monofonik bersih dengan filter napas dan transpos ±12.",
      stepsKicker: "01 / Vokal ke MIDI",
      stepsHeading: "Ubah suara atau senandung jadi MIDI bersih dalam 3 langkah",
      steps: [
        {
          title: "Rekam suara atau pilih memo suara M4A",
          desc: "Senandungkan melodi di mikrofon atau buka MP3, WAV, atau M4A lalu potong frasa vokal yang diinginkan.",
        },
        {
          title: "Aktifkan kunci monofonik, filter napas & transpos",
          desc: "Bersihkan not napas pendek (80/140ms) dan geser nada ±12 semitone langsung tanpa ulang analisis.",
        },
        {
          title: "Dengarkan & unduh .mid siap pakai di DAW",
          desc: "Seret file .mid ke FL Studio, Ableton Live, Logic Pro, atau GarageBand dengan instrumen apa saja.",
        },
      ],
      table: {
        kicker: "02 / MIDI Vokal Monofonik vs Standar",
        heading: "Mengapa mode vokal monofonik menghasilkan melodi jauh lebih rapi?",
        columns: ["Fitur", "Vokal ke MIDI (di sini)", "Konverter polifonik biasa"],
        rows: [
          ["Kunci monofonik", "Hanya mempertahankan satu not melodi terkuat di setiap saat", "Sering muncul akor liar dari harmonik vokal"],
          ["Filter napas (80/140ms)", "Menghapus titik not singkat akibat napas dan konsonan", "Menyisakan titik not acak"],
          ["Rentang Pria / Wanita", "Menyaring ke E2–G4, F3–C6, atau E2–C6", "Menangkap dengung ruangan rendah"],
          ["Transpos langsung (±12)", "Geser nada atau oktaf sebelum mengunduh .mid", "Harus diubah manual di DAW"],
        ],
      },
      faqs: [
        {
          question: "Bisakah saya cukup bersenandung ke mikrofon untuk membuat melodi MIDI?",
          lead: "Bisa — klik Mulai Rekam, senandungkan ide Anda, dan dapatkan file .mid standar dalam hitungan detik.",
          body: "Cocok bagi pencipta lagu yang tidak memiliki keyboard MIDI.",
        },
        {
          question: "Apa fungsi kunci monofonik dan filter napas?",
          lead: "Keduanya membersihkan not liar dari napas dan harmonik suara secara instan tanpa analisis ulang.",
          body: "Hasil pembersihan langsung terlihat di Piano Roll.",
        },
        {
          question: "Apakah memo suara iPhone (.m4a) didukung?",
          lead: "Ya — file .m4a, .mp3, dan .wav diproses 100% lokal di browser Anda.",
          body: "Demo vokal Anda tidak pernah diunggah ke server mana pun.",
        },
      ],
    },

    "m4a-to-midi": {
      metaTitle: "Konverter M4A ke MIDI Gratis Online — Memo Suara iPhone ke .mid",
      metaDescription:
        "Ubah file M4A (AAC) dan memo suara iPhone langsung menjadi not MIDI (.mid) di browser. 100% gratis, tanpa daftar, tanpa perlu ubah ke MP3 dulu.",
      h1: "Konverter M4A ke MIDI Gratis Online",
      subtitle:
        "Ubah memo suara iPhone dan rekaman M4A (AAC) langsung jadi not .mid yang bisa diedit di browser — dengan pemotong gelombang dan Piano Roll.",
      ctaLabel: "Pilih M4A / Memo Suara",
      stepsKicker: "01 / Memo Suara ke MIDI",
      stepsHeading: "Ubah M4A & memo suara iPhone ke MIDI dalam 3 langkah",
      steps: [
        {
          title: "Buka file M4A atau memo suara iPhone",
          desc: "Di Memo Suara iPhone ketuk Bagikan → Simpan ke File (atau AirDrop), lalu jatuhkan .m4a langsung di sini.",
        },
        {
          title: "Potong suara bising awal & pilih kualitas",
          desc: "Buang bunyi sentuhan ponsel di awal/akhir dengan pemotong gelombang, lalu pilih Bersih, Seimbang, atau Detail.",
        },
        {
          title: "Pratinjau di Piano Roll & unduh .mid",
          desc: "Impor file .mid standar langsung ke GarageBand, Logic Pro, Ableton Live, atau FL Studio.",
        },
      ],
      table: {
        kicker: "02 / M4A vs MP3 vs WAV",
        heading: "Mengapa ubah M4A langsung ke MIDI lebih baik daripada lewat MP3?",
        columns: ["Format", "Sumber umum", "Catatan transkripsi MIDI"],
        rows: [
          ["M4A / AAC (.m4a)", "Memo suara iPhone, Android, ekspor Apple", "Didekode langsung di browser tanpa kompresi ulang yang menurunkan kualitas"],
          ["MP3 (.mp3)", "Lagu, musik pengiring, demo", "Sangat umum, sedikit kurang efisien dibanding AAC pada bitrate sama"],
          ["WAV (.wav)", "Stem studio & PCM tanpa kompresi", "Ketajaman tertinggi untuk piano polifonik kompleks"],
        ],
      },
      faqs: [
        {
          question: "Bagaimana cara mengubah Memo Suara iPhone (.m4a) menjadi MIDI?",
          lead: "Ketuk Bagikan → Simpan ke File (atau AirDrop) di iPhone lalu letakkan file .m4a di halaman ini.",
          body: "Potong bagian yang bersih dan unduh .mid standar dalam hitungan detik.",
        },
        {
          question: "Perlukah mengubah M4A ke MP3 atau WAV terlebih dahulu?",
          lead: "Tidak perlu — browser langsung mendekode M4A (AAC) secara lokal.",
          body: "Melewati konversi MP3 mencegah kompresi ganda dan menjaga akurasi not.",
        },
        {
          question: "Apakah file .mid bisa dibuka di GarageBand dan Logic Pro?",
          lead: "Bisa, formatnya adalah SMF (.mid) standar untuk semua DAW di Mac, iPad, dan Windows.",
          body: "Cukup seret ke track instrumen virtual untuk mengganti suara.",
        },
      ],
    },

    "mp3-tag-editor": {
      metaTitle: "Editor Tag MP3 Gratis Online — Ubah Metadata ID3v2 & Sampul Tanpa Kompresi",
      metaDescription:
        "Edit judul lagu, artis, album, tahun, genre, komentar, dan gambar sampul MP3 gratis di browser. Penyimpanan ID3v2.3 tanpa encoding ulang audio.",
      h1: "Editor Tag MP3 Gratis Online",
      subtitle:
        "Edit judul, artis, album, genre, dan gambar sampul file MP3 langsung di browser — 100% tanpa penurunan kualitas audio dan tanpa unggah ke server.",
      stepsKicker: "01 / CARA MENGEDIT",
      stepsHeading: "Ubah metadata dan sampul MP3 tanpa kompresi ulang dalam 3 langkah",
      steps: [
        {
          title: "Tarik file MP3 Anda",
          desc: "Tag ID3v2.3 / ID3v2.4 / ID3v1 beserta sampul album yang sudah ada langsung dibaca secara lokal.",
        },
        {
          title: "Edit informasi lagu dan pilih sampul",
          desc: "Perbarui judul, artis, album, tahun, nomor trek, genre, komentar, lalu pilih gambar sampul JPG, PNG, atau WebP.",
        },
        {
          title: "Simpan dan unduh .mp3 tanpa kompresi ulang",
          desc: "Hanya bagian header ID3v2.3 yang ditulis ulang; data audio MP3 asli disalin utuh bit demi bit.",
        },
      ],
      table: {
        kicker: "02 / KOLOM ID3v2.3 DIDUKUNG",
        heading: "Metadata MP3 dan frame ID3v2 yang bisa diedit",
        columns: ["Kolom", "Frame ID3v2", "Tampilan di pemutar musik"],
        rows: [
          ["Judul lagu", "TIT2", "Apple Music, Windows, Android, iOS, dan head unit mobil"],
          ["Artis / Artis album", "TPE1 / TPE2", "Nama penyanyi dan pengelompokan album kompilasi"],
          ["Album / Tahun / Nomor trek", "TALB / TYER / TRCK", "Pengurutan album dan nomor lagu (mis. 1/12)"],
          ["Genre / Komentar", "TCON / COMM", "Pengelompokan genre atau catatan BPM & kunci nada"],
          ["Sampul album", "APIC", "Gambar persegi JPG/PNG disematkan langsung di header MP3"],
        ],
      },
      faqs: [
        {
          question: "Apakah mengedit tag MP3 menurunkan kualitas suara?",
          lead: "Tidak, pengeditan tag ID3v2 100% tanpa kompresi ulang (lossless).",
          body: "Kami hanya mengganti header metadata di awal file, sementara frame audio MP3 asli tetap utuh.",
        },
        {
          question: "Apakah judul dan nama artis tampil rapi di HP, Windows, dan audio mobil?",
          lead: "Ya, tag disimpan dalam standar ID3v2.3 dengan pengodean Unicode UTF-16 yang paling kompatibel.",
          body: "Tampil rapi tanpa karakter rusak di Windows, macOS, iOS, Android, VLC, dan pemutar mobil.",
        },
        {
          question: "Berapa ukuran gambar sampul album yang disarankan?",
          lead: "Disarankan gambar persegi JPG atau PNG berukuran 500×500 hingga 1000×1000 piksel.",
          body: "Jika Anda memilih gambar WebP, browser akan otomatis mengonversinya ke JPEG yang kompatibel.",
        },
      ],
    },
  },

  legal: {
    about: {
      metaTitle: "Tentang MP3toMIDI.cc — Alat Audio & MIDI Gratis Lokal di Browser",
      metaDescription:
        "Pelajari bagaimana MP3toMIDI.cc menyediakan 10 alat audio dan MIDI gratis 100% lokal di browser beserta kredit open-source.",
      kicker: "TENTANG",
      h1: "Tentang MP3toMIDI.cc",
      intro:
        "MP3toMIDI.cc adalah kumpulan 100% gratis dan ramah privasi berisi alat audio dan MIDI di browser, dirancang untuk musisi, produser independen, pengajar, dan pelajar.",
      sections: [
        {
          heading: "Mengapa 100% diproses lokal di browser?",
          body: "Untuk menghilangkan antrean, batasan berbayar tersembunyi, dan pengiriman file ke server pihak ketiga, seluruh 10 alat dirancang agar berjalan sepenuhnya di dalam browser Anda.",
        },
        {
          heading: "Kredit open-source",
          body: "Transkripsi audio ke MIDI menggunakan @spotify/basic-pitch (Apache-2.0), pembacaan dan sintesis MIDI menggunakan @tonejs/midi dan Tone.js (MIT), serta encoding MP3 lokal menggunakan @breezystack/lamejs (LGPL-3.0).",
        },
      ],
      contactPrompt: "Masukan, laporan bug, atau kerja sama:",
    },
    privacy: {
      metaTitle: "Kebijakan Privasi — MP3toMIDI.cc",
      metaDescription:
        "Kebijakan Privasi MP3toMIDI.cc: seluruh file audio, MIDI, dan gambar diproses secara lokal di browser tanpa diunggah ke server.",
      kicker: "PRIVASI",
      h1: "Kebijakan Privasi",
      updatedLabel: "Pembaruan terakhir: 2026",
      sections: [
        {
          heading: "1. Tanpa unggah audio atau file ke server",
          body: "Semua alat konversi dan analisis berjalan secara eksklusif di memori lokal browser Anda. Tidak ada file MP3, WAV, MIDI, rekaman mikrofon, atau sampul gambar yang dikirim atau disimpan di server kami.",
        },
        {
          heading: "2. Cookie analitik opsional",
          body: "Google Analytics 4, Microsoft Clarity, dan Ahrefs Analytics hanya dimuat jika Anda mengklik \"Terima\" pada banner cookie. Jika memilih \"Esensial saja\", tidak ada skrip analitik yang dijalankan.",
        },
      ],
      contactPrompt: "Pertanyaan terkait privasi:",
    },
    "cookie-policy": {
      metaTitle: "Kebijakan Cookie — MP3toMIDI.cc",
      metaDescription:
        "Cara MP3toMIDI.cc menggunakan penyimpanan lokal esensial dan cookie analitik opsional.",
      kicker: "COOKIE",
      h1: "Kebijakan Cookie",
      sections: [
        {
          heading: "1. Penyimpanan lokal esensial",
          body: "Kami menyimpan pilihan banner cookie Anda di localStorage browser agar pemberitahuan tidak muncul berulang kali. Karena tidak ada akun pengguna, kami tidak memakai cookie sesi login.",
        },
        {
          heading: "2. Cookie statistik opsional",
          body: "Hanya aktif jika Anda menekan \"Terima\" untuk membantu meningkatkan stabilitas dan performa alat.",
        },
      ],
      contactPrompt: "Pertanyaan terkait cookie:",
    },
    terms: {
      metaTitle: "Ketentuan Layanan — MP3toMIDI.cc",
      metaDescription:
        "Ketentuan Layanan MP3toMIDI.cc: pemrosesan lokal, tanggung jawab hak cipta, dan penyangkalan akurasi.",
      kicker: "KETENTUAN",
      h1: "Ketentuan Layanan",
      sections: [
        {
          heading: "1. Hak cipta dan penggunaan yang sah",
          body: "Anda menyatakan memiliki hak atau izin yang sah atas file audio, MIDI, atau gambar yang diproses melalui MP3toMIDI.cc. Mengubah lagu komersial menjadi MIDI tidak mengalihkan hak cipta karya aslinya.",
        },
        {
          heading: "2. Layanan disediakan \"sebagaimana adanya\"",
          body: "Semua alat disediakan secara gratis sebagaimana adanya. Hasil analisis otomatis (not, BPM, kunci nada, chord) dapat bervariasi pada mix kompleks dan ditujukan sebagai alat bantu kreatif serta latihan.",
        },
      ],
      contactPrompt: "Pertanyaan hukum atau hak cipta:",
    },
    contact: {
      metaTitle: "Kontak & Hak Cipta — MP3toMIDI.cc",
      metaDescription:
        "Hubungi tim MP3toMIDI.cc untuk melaporkan bug, mengusulkan fitur, atau menyampaikan pertanyaan hak cipta.",
      kicker: "DUKUNGAN",
      h1: "Kontak & Hak Cipta",
      intro:
        "Jika Anda menemukan kendala kompatibilitas browser, ingin mengusulkan fitur baru, atau mengirim pemberitahuan terkait hak cipta, silakan hubungi email di bawah ini.",
      sections: [
        {
          heading: "Pemberitahuan tanpa hosting file",
          body: "MP3toMIDI.cc hanya menyediakan alat audio dan MIDI lokal di browser serta tidak menghosting, menyimpan, maupun mendistribusikan file pengguna atau konten berhak cipta dari platform streaming.",
        },
      ],
      contactPrompt: "Email kontak resmi:",
    },
  },
};
