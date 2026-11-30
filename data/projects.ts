const projects = [
  {
    number: "01",
    title: "Sentiment Analysis using IndoBERTweet",
    category: "Data Science / NLP",
    description:
      "Analisis sentimen masyarakat terhadap penggunaan ChatGPT dalam pendidikan menggunakan IndoBERTweet dan perbandingan empat teknik augmentasi data.",
    detailDescription:
      "Penelitian ini mengeksplorasi sentimen masyarakat terhadap penggunaan ChatGPT dalam pendidikan. Data dikumpulkan, diproses, dan diklasifikasikan ke dalam tiga label kelas, kemudian diklasifikasikan menggunakan model IndoBERTweet dengan empat teknik augmentasi data yang dibandingkan kinerjanya. Augmentasi backtranslation memberikan hasil terbaik dengan akurasi 86% dan macro average F1-Score 83%. Model paling baik memprediksi label netral (F1-Score 88%), namun masih terbatas pada label positif (F1-Score 73%) akibat jumlah data yang lebih sedikit pada kategori tersebut.",

    technologies: ["Python", "IndoBERTweet", "PyTorch", "NLP"],
    year: "2026",
    image: "/images/projects/tugas-akhir-0.png",
    gallery: [
      "/images/projects/tugas-akhir-1.png",
      "/images/projects/tugas-akhir-2.png",
    ],
    featureTitle: "Project Features",
    features: [
      "Klasifikasi sentimen tiga kelas menggunakan IndoBERTweet",
      "Perbandingan empat teknik augmentasi data",
      "Akurasi 86% dengan augmentasi backtranslation",
    ],
    sourceUrl: "https://eprints.umm.ac.id/id/eprint/34673/",
    sourceLabel: "Lihat Hasil Penelitian",
  },
  {
    number: "02",
    title: "Agricultural Report",
    category: "Web Development",
    description:
      "Aplikasi web pencatatan kelompok tani dengan dashboard produktivitas tanaman, perbandingan varietas bibit, dan pemakaian pupuk.",
    detailDescription:
      "Agricultural Report adalah aplikasi web berbasis Laravel untuk mencatat kegiatan kelompok tani, mulai dari data petani, lahan, desa, bibit, pupuk, riwayat tanam, hingga riwayat pembelian pupuk. Data tersebut diolah menjadi dashboard laporan yang menampilkan produktivitas per hektar, perbandingan varietas bibit, pupuk yang dibeli dibanding yang dipakai, serta penyebab gagal panen. Struktur database dirancang ulang dengan relasi antar tabel yang rapi dan satuan yang seragam. Seluruh data pada demo adalah data dummy.",
    technologies: [
      "Laravel",
      "PHP",
      "MySQL",
      "Bootstrap",
      "Chart.js",
    ],
    year: "2026",
    image: "/images/projects/agricultural-report.png",
    featureTitle: "Fitur Project",
    features: [
      "Pengelolaan data (CRUD) petani, lahan, lokasi, desa, bibit, dan pupuk",
      "Riwayat tanam dengan beberapa jenis pupuk per musim, lengkap dengan musim dan status tanam (sedang tanam, panen, gagal)",
      "Riwayat pembelian pupuk dengan konversi sak ke kilogram",
      "Produktivitas per hektar menurut tahun dan desa, dengan filter tahun dan jenis tanaman",
      "Perbandingan varietas bibit dan analisis dosis pupuk terhadap hasil panen",
      "Grafik pupuk dibeli dan dipakai per tahun, serta penyebab gagal panen",
    ],
    github:
      "https://github.com/ungghaputra/agricultural-report",
    sourceUrl: "https://agricultural-report.freehosting.dev/",
    sourceLabel: "Lihat Demo Aplikasi",
  },
  {
    number: "03",
    title: "Tanya Jawab Putusan MA (RAG)",
    category: "Generative AI",
    description:
      "Sistem tanya jawab berbasis RAG yang menjawab pertanyaan dari dokumen putusan Mahkamah Agung.",
    detailDescription:
      "Project ini adalah pengembangan lanjutan dari sistem Temu Kembali Informasi yang sebelumnya berjalan di Google Colab, kini disusun ulang menjadi skrip Python modular yang berjalan di lingkungan lokal. Dokumen putusan dalam format PDF diproses secara batch menjadi database vektor lokal. Saat pengguna mengajukan pertanyaan, sistem mengambil potongan konteks yang paling relevan, lalu Google Gemini merumuskan jawabannya berdasarkan konteks tersebut. Antarmuka chat dibangun dengan Streamlit dan menyimpan session state selama percakapan. Project ini dibuat untuk pembelajaran dan tidak berafiliasi dengan Mahkamah Agung; jawaban yang dihasilkan bukan nasihat hukum.",
    technologies: [
      "Python",
      "LangChain",
      "Google Gemini API",
      "ChromaDB",
      "Streamlit",
    ],
    year: "2026",
    image: "/images/projects/rag-document-qa.png",
    featureTitle: "Fitur Project",
    features: [
      "Pemrosesan massal puluhan dokumen PDF dengan pengaturan jeda waktu (rate limit) untuk membangun database vektor lokal",
      "Retrieval-Augmented Generation: mengambil konteks yang relevan dari putusan sebelum menjawab",
      "Antarmuka chat interaktif dengan Streamlit yang mempertahankan riwayat percakapan",
      "Penyimpanan vektor lokal menggunakan ChromaDB",
    ],
    github:
      "https://github.com/unggaputra/rag-document-qa",
    sourceUrl: "https://unggaputra-tanyaputusan.streamlit.app/",
    sourceLabel: "Lihat Demo Aplikasi",
  },
  {
    number: "04",
    title: "SIBI Sign Language Recognition",
    category: "Computer Vision",
    description:
      "Proyek computer vision untuk mengenali Bahasa Isyarat Indonesia.",
    detailDescription:
      "Proyek ini mengeksplorasi pengenalan Bahasa Isyarat Indonesia menggunakan teknik computer vision. OpenCV dan MediaPipe digunakan sebagai bagian dari alur pengolahan citra dan pengenalan gestur.",
    technologies: [
      "Python",
      "OpenCV",
      "MediaPipe",
      "Roboflow",
    ],
    year: "2026",
    image: "/images/projects/sibi-recognition.png",
    gallery: [
      "/images/projects/sibi-documentation-1.png",
      "/images/projects/sibi-documentation-2.png",
    ],
    featureTitle: "Project Features",
    features: [
      "Pengolahan citra menggunakan OpenCV",
      "Deteksi landmark tangan menggunakan MediaPipe",
      "Dataset bahasa isyarat dari Roboflow",
    ],
    github:
      "https://github.com/unggaputra/sibi-sign-language-recognition",
    sourceUrl: "https://github.com/unggaputra/sibi-sign-language-recognition",
    sourceLabel: "Lihat Sumber",
  },
  {
    number: "05",
    title: "News Summarizer (Web Scraping + NLP)",
    category: "Natural Language Processing",
    description:
      "Aplikasi web yang mengambil artikel dari CNN Indonesia lewat URL dan meringkasnya otomatis menggunakan model T5 berbahasa Indonesia.",
    detailDescription:
      "Project ini adalah aplikasi peringkas berita berbasis Streamlit. Pengguna cukup menempelkan URL artikel CNN Indonesia, lalu sistem mengambil halaman dengan Requests, mengekstrak judul dan isi berita menggunakan BeautifulSoup, dan membersihkan teks dari elemen pengganggu seperti iklan, daftar isi, dan tautan 'Lihat Juga' dengan regex. Teks yang sudah bersih kemudian diringkas oleh model T5 berbahasa Indonesia (cahya/t5-base-indonesian-summarization-cased) dari Hugging Face dengan beam search untuk menghasilkan ringkasan yang ringkas dan tidak repetitif. Model di-cache agar hanya dimuat sekali per sesi server. Project ini dibuat untuk pembelajaran dan tidak berafiliasi dengan CNN Indonesia; ringkasan dihasilkan oleh model AI sehingga dapat mengandung ketidakakuratan dan perlu dibandingkan dengan artikel aslinya.",
    technologies: [
      "Python",
      "Streamlit",
      "Hugging Face Transformers",
      "PyTorch",
      "BeautifulSoup",
      "Requests",
    ],
    year: "2024",
    image: "/images/projects/cnn-news-summarizer.png",
    gallery: [
      "/images/projects/cnn-news-summarizer-1.png",
      "/images/projects/cnn-news-summarizer-2.png",
    ],
    featureTitle: "Fitur Project",
    features: [
      "Web scraping otomatis untuk mengambil judul dan isi artikel CNN Indonesia dari URL yang dimasukkan pengguna",
      "Pembersihan teks berbasis regex untuk membuang iklan, daftar isi, dan tautan 'Lihat Juga'",
      "Peringkasan abstraktif dengan model T5 berbahasa Indonesia, memakai beam search dan pencegahan pengulangan n-gram",
      "Penanganan error yang jelas untuk URL tidak valid, halaman tanpa isi berita, dan artikel yang terlalu pendek",
      "Caching model dengan st.cache_resource agar pemrosesan berikutnya lebih cepat",
    ],
    github:
      "https://github.com/unggaputra/cnn-news-summarizer",
    sourceUrl: "https://unggaputra-cnn-news-summarizer.streamlit.app/",
    sourceLabel: "Lihat Demo Aplikasi",
  },
  {
    number: "06",
    title: "Project Management Dashboard",
    category: "Data Visualization, Business Intelligence",
    description:
      "Dashboard interaktif di Looker Studio untuk memantau dan menganalisis progres proyek, mencakup status pekerjaan, kemajuan, dan ringkasan kinerja dalam satu tampilan.",
    detailDescription:
      "Proyek ini merupakan dashboard manajemen proyek yang dibangun menggunakan Looker Studio untuk membantu pemantauan proyek secara terpusat. Data proyek divisualisasikan dalam bentuk ringkasan metrik dan grafik interaktif sehingga progres, status, dan kinerja pekerjaan dapat dipahami dengan cepat. Dashboard dapat diakses secara online dan dibagikan kepada pemangku kepentingan tanpa perlu menginstal aplikasi tambahan.",
    technologies: ["Looker Studio", "Google Sheets"],
    year: "2024",
    image: "/images/projects/project-management-dashboard.png",
    gallery: [
      "/images/projects/project-management-dashboard-1.png",
    ],
    featureTitle: "Project Features",
    features: [
      "Ringkasan progres proyek secara interaktif",
      "Pelacakan tugas dan status pekerjaan",
      "Visualisasi data dengan grafik dan scorecard",
      "Dashboard online yang mudah dibagikan",
    ],
    sourceUrl:
      "https://datastudio.google.com/reporting/774b0d75-a19b-47ff-ab3c-f6ff92aaa878",
    sourceLabel: "Lihat Dashboard",
  },
  {
    number: "07",
    title: "Smart IoT-Temperature-Monitoring",
    category: "Internet of Things",
    description:
      "Sistem pemantauan dan pengendalian suhu kandang anak ayam berbasis IoT menggunakan ESP32, sensor DHT22, aplikasi Blynk, dan InfluxDB Cloud untuk pemantauan jarak jauh serta penyimpanan data.",
    detailDescription:
      "Proyek ini merupakan pengembangan alat penghangat kandang anak ayam (chick brooder) yang memanfaatkan ESP32 sebagai mikrokontroler, DHT22 sebagai sensor suhu dan kelembapan, serta modul relay untuk mengendalikan penghangat secara otomatis. Sistem dilengkapi dengan aplikasi Blynk yang memungkinkan peternak memantau kondisi kandang dan mengatur batas bawah serta batas atas suhu melalui perangkat yang terhubung ke internet. InfluxDB Cloud digunakan sebagai media penyimpanan data sensor untuk mendukung pemantauan kondisi kandang.",
    technologies: ["ESP32", "C++", "Blynk", "InfluxDB"],
    year: "2023",
    image: "/images/projects/iot-temperature-monitoring.png",
    gallery: [
      "/images/projects/iot-temperature-monitoring-1.png",
      "/images/projects/iot-temperature-monitoring-2.png",
      "/images/projects/iot-temperature-monitoring-3.png",
      "/images/projects/iot-temperature-monitoring-4.png",
    ],
    featureTitle: "Project Features",
    features: [
      "Pemantauan suhu secara real-time",
      "Pengendalian suhu otomatis",
      "Akses jarak jauh melalui aplikasi Blynk",
      "Penyimpanan data di InfluxDB Cloud",
    ],
    github:
      "https://github.com/unggaputra/ESP32-IoT-Temperature-Monitoring",
    sourceUrl: "https://github.com/unggaputra/ESP32-IoT-Temperature-Monitoring",
    sourceLabel: "Lihat Sumber",
  },
];

export { projects };
