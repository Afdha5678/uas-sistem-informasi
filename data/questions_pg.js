// 45 Soal Pilihan Ganda (Bab 9 - Bab 14 Laudon & Laudon + Bab 3 Valacich & George)
// Setiap soal dilengkapi alasan opsi benar, alasan SEMUA opsi salah, dan rujukan bab & halaman materi.
window.QUESTIONS_PG = [
  // ===================== BAB 9: ENTERPRISE APPLICATIONS (7 SOAL) =====================
  {
    id: "PG-01",
    type: "pg",
    chapter: "Bab 9",
    chapterTitle: "Enterprise Applications",
    difficulty: "Basic",
    question: "Ciri arsitektur paling mendasar dari sistem Enterprise Resource Planning (ERP) yang membedakannya dari aplikasi fungsional terpisah adalah...",
    options: [
      "Setiap departemen memiliki basis data sendiri yang disinkronisasi manual tiap akhir bulan",
      "Rangkaian modul perangkat lunak terintegrasi yang berbagi satu common central database",
      "Fokus eksklusif pada pengelolaan iklan media sosial dan kampanye pelanggan eksternal",
      "Penggantian seluruh keputusan strategis manajemen puncak oleh algoritma otomatis"
    ],
    answer: 1,
    explanation: "ERP terdiri dari modul perangkat lunak terintegrasi (keuangan, SDM, manufaktur, penjualan) yang semuanya mengumpulkan dan berbagi data dari satu basis data terpusat (common central database), sehingga informasi langsung tersedia lintas departemen secara real-time.",
    optionReasons: [
      "Salah: Basis data terpisah per departemen (silo) justru masalah lama yang ingin diselesaikan oleh ERP.",
      "Benar: Common central database dan modul terintegrasi adalah inti definisi ERP di Laudon Bab 9.",
      "Salah: Pengelolaan kampanye & interaksi pelanggan adalah fokus CRM, bukan arsitektur inti ERP.",
      "Salah: Keputusan strategis tak terstruktur tetap dipegang manajemen senior (dibantu ESS), bukan digantikan otomatis oleh ERP."
    ],
    reference: "Bab 9 (Laudon) · 9.1 Enterprise Systems (ERP) · Study Guide hal. 11–12 · Slide hal. 6–8"
  },
  {
    id: "PG-02",
    type: "pg",
    chapter: "Bab 9",
    chapterTitle: "Enterprise Applications",
    difficulty: "Intermediate",
    question: "Ketika informasi permintaan suatu produk terdistorsi saat bergerak dari pengecer ke distributor hingga ke pemasok bahan baku, sehingga menyebabkan penumpukan stok berlebih di hulu, fenomena ini disebut...",
    options: [
      "Just-in-Time (JIT) anomaly",
      "Disintermediation effect",
      "Bullwhip effect",
      "Churn rate amplification"
    ],
    answer: 2,
    explanation: "Bullwhip effect terjadi dalam Supply Chain Management (SCM) ketika ketidakpastian dan keterlambatan informasi permintaan diperbesar sepanjang rantai pasok (dari konsumen ke pemasok), memaksa tiap pihak menimbun safety stock berlebih.",
    optionReasons: [
      "Salah: Just-in-Time (JIT) adalah strategi pengiriman komponen tepat saat dibutuhkan untuk menekan inventori, bukan distorsi informasi.",
      "Salah: Disintermediation adalah pemangkasan perantara dalam rantai distribusi e-commerce (Bab 10).",
      "Benar: Bullwhip effect secara tepat menggambarkan distorsi informasi permintaan yang membesar ke arah hulu rantai pasok.",
      "Salah: Churn rate adalah metrik CRM yang mengukur persentase pelanggan yang berhenti menggunakan layanan perusahaan."
    ],
    reference: "Bab 9 (Laudon) · 9.2 Supply Chain Management (SCM) · Study Guide hal. 13–14 · Slide hal. 13–14"
  },
  {
    id: "PG-03",
    type: "pg",
    chapter: "Bab 9",
    chapterTitle: "Enterprise Applications",
    difficulty: "Intermediate",
    question: "Perbedaan utama antara model rantai pasok Push-Based (build-to-stock) dan Pull-Based (demand-driven / build-to-order) adalah...",
    options: [
      "Push-based memicu produksi berdasarkan pesanan aktual pelanggan, sedangkan pull-based berdasarkan ramalan permintaan",
      "Push-based menjadwalkan produksi berdasarkan estimasi/ramalan permintaan terbaik, sedangkan pull-based dipicu oleh pesanan aktual pelanggan",
      "Push-based hanya digunakan oleh perusahaan jasa, sedangkan pull-based hanya untuk manufaktur berat",
      "Pull-based tidak memerlukan konektivitas internet antar mitra rantai pasok"
    ],
    answer: 1,
    explanation: "Pada model push-based lama, jadwal produksi dibuat berdasarkan estimasi/forecast permintaan dan barang 'didorong' ke pelanggan. Pada model pull-based yang dimungkinkan internet, pesanan aktual pelanggan memicu produksi dan pengiriman.",
    optionReasons: [
      "Salah: Definisi ini terbalik antara push-based dan pull-based.",
      "Benar: Push-based berbasis forecast/estimasi (build-to-stock), sedangkan pull-based dipicu oleh permintaan aktual (demand-driven).",
      "Salah: Keduanya banyak diterapkan di industri manufaktur & ritel (contoh terkenal pull-based: Dell/Amazon).",
      "Salah: Justru model pull-based sangat bergantung pada aliran informasi real-time berbasis internet sepanjang rantai pasok."
    ],
    reference: "Bab 9 (Laudon) · 9.2 Supply Chain Management · Study Guide hal. 14–15 · Slide hal. 17–19"
  },
  {
    id: "PG-04",
    type: "pg",
    chapter: "Bab 9",
    chapterTitle: "Enterprise Applications",
    difficulty: "Basic",
    question: "Dalam sistem Supply Chain Management (SCM), bagian rantai pasok yang mencakup pemasok bahan baku, pemasok tingkat lanjut (tier-2/tier-3), serta proses pengelolaan hubungan dengan mereka disebut...",
    options: [
      "Downstream supply chain",
      "Internal supply chain",
      "Upstream supply chain",
      "Analytical supply chain"
    ],
    answer: 2,
    explanation: "Rantai pasok terbagi 3 segmen: Upstream (pemasok & proses pengelolaan relasi pemasok), Internal (transformasi bahan menjadi produk di dalam perusahaan), dan Downstream (distribusi & pengiriman ke pelanggan akhir).",
    optionReasons: [
      "Salah: Downstream berkaitan dengan distribusi dan pengiriman produk jadi ke distributor, pengecer, dan pelanggan akhir.",
      "Salah: Internal mencakup proses transformasi bahan baku menjadi produk jadi di dalam pabrik/organisasi sendiri.",
      "Benar: Upstream supply chain adalah bagian hulu yang berhubungan dengan pemasok bahan baku dan relasinya.",
      "Salah: Analytical adalah klasifikasi untuk CRM (Operational vs Analytical CRM), bukan segmen fisik rantai pasok."
    ],
    reference: "Bab 9 (Laudon) · 9.2 Supply Chain Management · Study Guide hal. 12–13 · Slide hal. 10–11"
  },
  {
    id: "PG-05",
    type: "pg",
    chapter: "Bab 9",
    chapterTitle: "Enterprise Applications",
    difficulty: "Intermediate",
    question: "Sebuah bank menggunakan data warehouse dan OLAP untuk menghitung Customer Lifetime Value (CLTV) serta memprediksi nasabah mana yang berisiko tinggi berhenti berlangganan (churn). Kemampuan ini merupakan contoh dari...",
    options: [
      "Operational CRM",
      "Analytical CRM",
      "Supply Chain Execution System",
      "Partner Relationship Management (PRM)"
    ],
    answer: 1,
    explanation: "Analytical CRM menganalisis data pelanggan yang dikumpulkan oleh Operational CRM menggunakan data warehouse, OLAP, dan data mining untuk menghasilkan insight strategis seperti CLTV, segmentasi profitabilitas, dan prediksi churn rate.",
    optionReasons: [
      "Salah: Operational CRM berfokus pada aplikasi yang berhadapan langsung dengan pelanggan (customer-facing) seperti SFA, call center, dan otomatisasi pemasaran.",
      "Benar: Perhitungan CLTV dan analisis perilaku/churn berbasis data warehouse adalah fungsi utama Analytical CRM.",
      "Salah: Supply Chain Execution mengelola aliran produk melalui pusat distribusi dan gudang, bukan profitabilitas nasabah.",
      "Salah: PRM digunakan untuk berkolaborasi dengan mitra distribusi/penjualan eksternal ketika perusahaan menjual lewat channel partner."
    ],
    reference: "Bab 9 (Laudon) · 9.3 Customer Relationship Management (CRM) · Study Guide hal. 15–16 · Slide hal. 25–28"
  },
  {
    id: "PG-06",
    type: "pg",
    chapter: "Bab 9",
    chapterTitle: "Enterprise Applications",
    difficulty: "Basic",
    question: "Dalam ekosistem CRM, modul yang membantu tenaga penjual mengelola prospek, menjadwalkan kontak, menyusun penawaran, dan memantau riwayat penjualan guna meningkatkan produktivitas sales disebut...",
    options: [
      "Employee Relationship Management (ERM)",
      "Sales Force Automation (SFA)",
      "Enterprise Content Management (ECM)",
      "Supply Chain Planning (SCP)"
    ],
    answer: 1,
    explanation: "Sales Force Automation (SFA) adalah modul inti CRM yang membantu staf penjualan meningkatkan produktivitas dengan memfokuskan upaya pada pelanggan paling menguntungkan serta menyediakan informasi prospek, kontak, dan konfigurasi produk.",
    optionReasons: [
      "Salah: ERM berkaitan dengan isu karyawan yang dekat dengan CRM seperti penetapan tujuan, manajemen kinerja, kompensasi, dan pelatihan.",
      "Benar: SFA adalah modul khusus dalam CRM untuk mendukung aktivitas penjualan dan pengelolaan prospek.",
      "Salah: ECM adalah sistem manajemen pengetahuan (Bab 11) untuk menyimpan dan mengelola dokumen terstruktur & semistruktur.",
      "Salah: SCP adalah sistem perencanaan rantai pasok (peramalan permintaan, perencanaan inventori), bukan modul CRM."
    ],
    reference: "Bab 9 (Laudon) · 9.3 CRM (SFA, Service, Marketing) · Study Guide hal. 15 · Slide hal. 22–24"
  },
  {
    id: "PG-07",
    type: "pg",
    chapter: "Bab 9",
    chapterTitle: "Enterprise Applications",
    difficulty: "Advanced",
    question: "Mengapa implementasi aplikasi enterprise (ERP/SCM/CRM) sering kali memiliki biaya dan risiko kegagalan tinggi menurut Laudon Bab 9?",
    options: [
      "Karena perangkat lunak ERP tidak mendukung integrasi database terpusat",
      "Karena hanya memerlukan pembelian lisensi software tanpa perubahan cara kerja organisasi",
      "Karena menuntut perubahan proses bisnis mendalam, biaya switching tinggi, pelatihan ulang, serta pembersihan data (data cleansing)",
      "Karena aplikasi enterprise tidak dapat dijalankan di atas layanan cloud maupun perangkat mobile"
    ],
    answer: 2,
    explanation: "Tantangan utama Enterprise Applications meliputi biaya akuisisi & implementasi yang sangat mahal, perubahan fundamental proses bisnis agar sesuai best practices software, switching costs yang tinggi (ketergantungan vendor), serta kerja keras standardisasi dan pembersihan data (data cleansing).",
    optionReasons: [
      "Salah: ERP justru dirancang khusus untuk integrasi database terpusat.",
      "Salah: Sebaliknya, perusahaan hampir selalu harus mengubah proses bisnis dan budaya kerja agar selaras dengan software enterprise.",
      "Benar: Perubahan proses bisnis, switching costs, manajemen perubahan, dan data cleansing adalah 4 tantangan utama di Bab 9.",
      "Salah: Next-generation enterprise applications justru makin banyak hadir dalam versi Cloud, SOA, Mobile, dan Social CRM."
    ],
    reference: "Bab 9 (Laudon) · 9.4 Tantangan & Next-Gen Enterprise Apps · Study Guide hal. 16–17 · Slide hal. 30–34"
  },

  // ===================== BAB 10: E-COMMERCE (7 SOAL) =====================
  {
    id: "PG-08",
    type: "pg",
    chapter: "Bab 10",
    chapterTitle: "E-Commerce: Digital Markets, Digital Goods",
    difficulty: "Basic",
    question: "Di antara 8 fitur unik teknologi e-commerce, kemampuan teknologi internet tersedia di mana saja (di rumah, kantor, maupun perangkat mobile) dan kapan saja sehingga menciptakan 'marketspace' melampaui batas fisik disebut...",
    options: [
      "Universal standards",
      "Ubiquity",
      "Information density",
      "Richness"
    ],
    answer: 1,
    explanation: "Ubiquity berarti teknologi e-commerce hadir di mana saja dan kapan saja, membebaskan pasar dari batasan lokasi geografis (marketplace fisik → marketspace virtual) serta menurunkan transaction costs konsumen.",
    optionReasons: [
      "Salah: Universal standards berarti standar teknis internet dipakai seragam di seluruh dunia sehingga biaya masuk pasar turun.",
      "Benar: Ubiquity adalah fitur ketersediaan teknologi di mana saja & kapan saja yang membentuk marketspace.",
      "Salah: Information density merujuk pada meningkatnya total jumlah dan kualitas informasi yang tersedia bagi seluruh pelaku pasar.",
      "Salah: Richness merujuk pada kompleksitas dan kekayaan konten pesan (video, audio, teks secara bersamaan)."
    ],
    reference: "Bab 10 (Laudon) · 10.1 E-Commerce Today (8 Fitur Unik) · Study Guide hal. 18 · Slide hal. 41–44"
  },
  {
    id: "PG-09",
    type: "pg",
    chapter: "Bab 10",
    chapterTitle: "E-Commerce: Digital Markets, Digital Goods",
    difficulty: "Intermediate",
    question: "Peningkatan information density di pasar digital memungkinkan penjual mengetahui jauh lebih banyak tentang perilaku dan daya beli tiap konsumen, sehingga penjual dapat menetapkan harga berbeda untuk produk yang sama kepada kelompok pelanggan berbeda. Praktik ini disebut...",
    options: [
      "Disintermediation",
      "Price discrimination",
      "Menu cost reduction",
      "Switching cost lock-in"
    ],
    answer: 1,
    explanation: "Information density menghasilkan transparansi harga dan biaya, namun di sisi lain juga memungkinkan penjual melakukan price discrimination — menjual barang yang sama kepada kelompok berbeda dengan harga berbeda berdasarkan informasi profil/perilaku konsumen.",
    optionReasons: [
      "Salah: Disintermediation adalah penghilangan perantara (distributor/agen) dalam rantai distribusi.",
      "Benar: Price discrimination adalah penetapan harga berbeda untuk barang sama pada segmen berbeda akibat tingginya information density.",
      "Salah: Menu cost adalah biaya yang dikeluarkan merchant untuk mengubah harga (di pasar digital biaya ini menjadi sangat murah).",
      "Salah: Switching cost lock-in adalah biaya beralih ke vendor/platform lain, bukan diferensiasi harga per segmen konsumen."
    ],
    reference: "Bab 10 (Laudon) · 10.1 Digital Markets · Study Guide hal. 19 & 69 · Slide hal. 45–47"
  },
  {
    id: "PG-10",
    type: "pg",
    chapter: "Bab 10",
    chapterTitle: "E-Commerce: Digital Markets, Digital Goods",
    difficulty: "Basic",
    question: "Karakteristik ekonomi yang paling membedakan digital goods (seperti e-book, musik MP3, atau perangkat lunak unduhan) dari barang fisik tradisional adalah...",
    options: [
      "Biaya produksi unit pertama sangat rendah, sedangkan biaya penggandaan tiap unit tambahan sangat tinggi",
      "Biaya produksi unit pertama (first unit) tinggi, tetapi biaya marjinal untuk menggandakan unit berikutnya mendekati nol",
      "Biaya pengiriman (delivery cost) meningkat drastis secara linier mengikuti jarak geografis",
      "Stok barang digital selalu terbatas oleh kapasitas gudang fisik"
    ],
    answer: 1,
    explanation: "Untuk digital goods, hampir seluruh biaya berada pada produksi unit pertama (penulisan, rekaman, coding). Setelah jadi, biaya marjinal (marginal cost) memproduksi salinan ke-2 hingga ke-1 juta melalui internet nyaris nol.",
    optionReasons: [
      "Salah: Justru kebalikannya — biaya unit pertama tinggi, sedangkan biaya marjinal unit tambahan hampir nol.",
      "Benar: First-unit cost tinggi dan marginal cost mendekati nol adalah ciri ekonomi utama digital goods.",
      "Salah: Biaya distribusi digital melalui internet sangat rendah dan nyaris tidak bergantung pada jarak geografis.",
      "Salah: Digital goods tidak memerlukan gudang fisik sehingga biaya inventori nyaris nol."
    ],
    reference: "Bab 10 (Laudon) · 10.1 Digital Goods · Study Guide hal. 19–20 · Slide hal. 48–49"
  },
  {
    id: "PG-11",
    type: "pg",
    chapter: "Bab 10",
    chapterTitle: "E-Commerce: Digital Markets, Digital Goods",
    difficulty: "Basic",
    question: "Sebuah platform musik digital memberikan layanan mendengarkan gratis dengan iklan, lalu menawarkan paket berbayar bebas iklan dengan kualitas audio tinggi dan fitur unduh offline. Model pendapatan (revenue model) ini disebut...",
    options: [
      "Transaction fee revenue model",
      "Affiliate revenue model",
      "Freemium revenue model",
      "Pure sales revenue model"
    ],
    answer: 2,
    explanation: "Pada model freemium (free + premium), perusahaan menyediakan layanan atau konten dasar secara gratis untuk menarik basis pengguna besar, lalu mengenakan biaya langganan untuk fitur premium/lanjutan.",
    optionReasons: [
      "Salah: Transaction fee model memperoleh pendapatan berupa komisi dari setiap transaksi yang difasilitasi (contoh: eBay/broker saham).",
      "Salah: Affiliate model memperoleh komisi rujukan (referral fee) saat mengarahkan pengunjung ke situs mitra dan terjadi pembelian.",
      "Benar: Memberi layanan dasar gratis dan menjual fitur tambahan berbayar adalah definisi tepat model Freemium.",
      "Salah: Pure sales model hanya menghasilkan uang dari penjualan langsung barang/jasa tanpa tier gratis."
    ],
    reference: "Bab 10 (Laudon) · 10.1 E-Commerce Revenue Models · Study Guide hal. 20 · Slide hal. 53–54"
  },
  {
    id: "PG-12",
    type: "pg",
    chapter: "Bab 10",
    chapterTitle: "E-Commerce: Digital Markets, Digital Goods",
    difficulty: "Intermediate",
    question: "Kemampuan e-commerce menjangkau audiens yang sangat besar secara murah sehingga produk-produk khusus (niche) yang jarang dicari tetap menguntungkan untuk dijual bersama produk populer dikenal sebagai fenomena...",
    options: [
      "Long tail marketing",
      "Behavioral retargeting",
      "Native advertising",
      "Geo-fencing"
    ],
    answer: 0,
    explanation: "Long tail marketing merujuk pada kemampuan bisnis online menjual produk niche dengan volume per item kecil kepada pasar global yang sangat luas secara ekonomis, karena biaya display/rak digital jauh lebih murah daripada toko fisik.",
    optionReasons: [
      "Benar: Long tail menjelaskan bagaimana produk niche tetap sangat menguntungkan di e-commerce karena jangkauan luas & biaya pajang rendah.",
      "Salah: Behavioral targeting melacak aktivitas klik (clickstream) pengguna lintas situs untuk menampilkan iklan sesuai minat.",
      "Salah: Native advertising adalah iklan yang bentuk dan tampilannya menyatu menyerupai konten editorial platform.",
      "Salah: Geo-fencing adalah pemicu notifikasi/iklan berbasis batas wilayah geografis tertentu pada m-commerce."
    ],
    reference: "Bab 10 (Laudon) · 10.2 E-Commerce Mengubah Marketing · Study Guide hal. 21 · Slide hal. 55–57"
  },
  {
    id: "PG-13",
    type: "pg",
    chapter: "Bab 10",
    chapterTitle: "E-Commerce: Digital Markets, Digital Goods",
    difficulty: "Intermediate",
    question: "Perusahaan otomotif raksasa mengoperasikan jaringan web privat (extranet) yang menghubungkan dirinya secara langsung hanya dengan pemasok komponen dan mitra distribusi terpilih untuk berbagi jadwal produksi dan desain. Jenis e-commerce B2B ini disebut...",
    options: [
      "Exchange (spot market)",
      "Private industrial network",
      "Consumer-to-Consumer (C2C) portal",
      "Public advertising network"
    ],
    answer: 1,
    explanation: "Private industrial network (private exchange) adalah jaringan B2B privat milik satu perusahaan besar yang menghubungkan pemasok dan mitra dagang terpercaya untuk koordinasi rantai pasok kolaboratif jangka panjang.",
    optionReasons: [
      "Salah: Exchange adalah pasar B2B pihak ketiga independen yang mempertemukan banyak pembeli dan pemasok untuk transaksi spot (jangka pendek).",
      "Benar: Jaringan web privat antara satu perusahaan besar dengan pemasok/mitra terpilih untuk kolaborasi rantai pasok disebut Private Industrial Network.",
      "Salah: C2C adalah transaksi antar konsumen individu (seperti marketplace barang bekas), bukan B2B manufaktur.",
      "Salah: Public advertising network adalah jaringan penayangan iklan online, bukan infrastruktur kolaborasi B2B."
    ],
    reference: "Bab 10 (Laudon) · 10.3 E-Commerce dan Transaksi B2B · Study Guide hal. 21–22 · Slide hal. 61–64"
  },
  {
    id: "PG-14",
    type: "pg",
    chapter: "Bab 10",
    chapterTitle: "E-Commerce: Digital Markets, Digital Goods",
    difficulty: "Basic",
    question: "Aplikasi ponsel yang otomatis mengirimkan kupon diskon restoran ketika pengguna berjalan dalam radius 200 meter dari restoran tersebut merupakan contoh layanan m-commerce kategori...",
    options: [
      "Geosocial services",
      "Geoadvertising",
      "Electronic Data Interchange (EDI)",
      "Crowdsourcing"
    ],
    answer: 1,
    explanation: "Location-Based Services (LBS) pada m-commerce terdiri dari 3 kategori: Geosocial (menemukan lokasi teman), Geoadvertising (mengirim iklan/kupon sesuai lokasi toko terdekat), dan Geoinformation (info harga properti/tempat di sekitar).",
    optionReasons: [
      "Salah: Geosocial membantu pengguna mengetahui di mana teman-teman mereka sedang berkumpul.",
      "Benar: Geoadvertising memberi tahu pengguna tentang toko/restoran di dekat lokasi mereka sekaligus mengirim iklan/promosi relevan.",
      "Salah: EDI adalah pertukaran dokumen transaksi standar komputer-ke-komputer antar organisasi dalam B2B.",
      "Salah: Crowdsourcing adalah penggalangan ide, desain, atau solusi dari khalayak luas (wisdom of crowds)."
    ],
    reference: "Bab 10 (Laudon) · 10.4 M-Commerce (LBS) · Study Guide hal. 22 · Slide hal. 65–67"
  },

  // ===================== BAB 11: MANAGING KNOWLEDGE & AI (7 SOAL) =====================
  {
    id: "PG-15",
    type: "pg",
    chapter: "Bab 11",
    chapterTitle: "Managing Knowledge & AI",
    difficulty: "Basic",
    question: "Keahlian intuitif seorang teknisi senior dalam mendiagnosis kerusakan mesin hanya dari suara getarannya — yang tersimpan di benak individu dan sulit dituliskan ke dalam manual — merupakan contoh dari...",
    options: [
      "Explicit knowledge",
      "Tacit knowledge",
      "Structured data",
      "Procedural metadata"
    ],
    answer: 1,
    explanation: "Tacit knowledge adalah pengetahuan informal yang berada di pikiran karyawan dan belum terdokumentasi secara formal (pengalaman, intuisi, keahlian praktik). Sebaliknya, explicit knowledge adalah pengetahuan yang sudah terdokumentasi secara tertulis/digital.",
    optionReasons: [
      "Salah: Explicit knowledge adalah pengetahuan yang sudah dikodifikasi dan didokumentasikan (SOP, buku panduan, laporan).",
      "Benar: Intuisi dan pengalaman personal yang sulit diformulasikan ke dokumen adalah definisi tepat Tacit Knowledge.",
      "Salah: Structured data adalah data mentah terformat rapi dalam tabel/kolom basis data, bukan keahlian intuitif.",
      "Salah: Procedural metadata bukan kategori dikotomi pengetahuan utama dalam Bab 11 Laudon."
    ],
    reference: "Bab 11 (Laudon) · 11.1 Dimensi Pengetahuan · Study Guide hal. 23–24 · Slide hal. 82–84"
  },
  {
    id: "PG-16",
    type: "pg",
    chapter: "Bab 11",
    chapterTitle: "Managing Knowledge & AI",
    difficulty: "Intermediate",
    question: "Urutan empat tahapan utama dalam Knowledge Management Value Chain menurut Laudon Bab 11 adalah...",
    options: [
      "Storage → Acquisition → Application → Dissemination",
      "Acquisition → Storage → Dissemination → Application",
      "Dissemination → Acquisition → Storage → Deletion",
      "Intelligence → Design → Choice → Implementation"
    ],
    answer: 1,
    explanation: "Knowledge Management Value Chain menambah nilai bisnis melalui 4 aktivitas berurutan: Knowledge Acquisition (memperoleh/menciptakan), Storage (menyimpan di repositori), Dissemination (mendistribusikan/berbagi), dan Application (menerapkan ke praktik bisnis & keputusan).",
    optionReasons: [
      "Salah: Pengetahuan harus diperoleh/diciptakan (acquisition) terlebih dahulu sebelum dapat disimpan (storage).",
      "Benar: Acquisition → Storage → Dissemination → Application adalah urutan tepat KM Value Chain di Bab 11.",
      "Salah: Deletion bukan tahap inti dalam rantai nilai KM dan dissemination tidak mendahului acquisition.",
      "Salah: Intelligence → Design → Choice → Implementation adalah 4 tahap proses pengambilan keputusan Simon di Bab 12."
    ],
    reference: "Bab 11 (Laudon) · 11.1 KM Value Chain · Study Guide hal. 24 · Slide hal. 85–86"
  },
  {
    id: "PG-17",
    type: "pg",
    chapter: "Bab 11",
    chapterTitle: "Managing Knowledge & AI",
    difficulty: "Basic",
    question: "Perangkat lunak Computer-Aided Design (CAD) dan Virtual Reality (VR) yang digunakan insinyur serta arsitek untuk menciptakan desain produk dan pengetahuan baru termasuk kategori sistem manajemen pengetahuan...",
    options: [
      "Enterprise-Wide Knowledge Management Systems",
      "Knowledge Work Systems (KWS)",
      "Learning Management Systems (LMS)",
      "Transaction Processing Systems (TPS)"
    ],
    answer: 1,
    explanation: "Knowledge Work Systems (KWS) adalah sistem khusus yang dibangun untuk pekerja pengetahuan (ilmuwan, insinyur, arsitek) guna memfasilitasi penciptaan pengetahuan dan produk baru, seperti CAD, VR/AR, dan workstation grafis canggih.",
    optionReasons: [
      "Salah: Enterprise-wide KMS (seperti ECM dan LMS) bersifat umum untuk seluruh perusahaan dalam mengumpulkan, menyimpan, dan membagikan pengetahuan yang sudah ada.",
      "Benar: CAD dan VR adalah contoh klasik Knowledge Work Systems (KWS) untuk kreasi pengetahuan baru.",
      "Salah: LMS adalah platform manajemen pelatihan, pelacakan kursus, dan pembelajaran karyawan (bagian dari Enterprise-wide KMS).",
      "Salah: TPS mencatat transaksi operasional rutin harian, bukan sistem penciptaan desain teknik."
    ],
    reference: "Bab 11 (Laudon) · 11.2 Knowledge Work Systems (KWS) · Study Guide hal. 25–26 · Slide hal. 93–96"
  },
  {
    id: "PG-18",
    type: "pg",
    chapter: "Bab 11",
    chapterTitle: "Managing Knowledge & AI",
    difficulty: "Intermediate",
    question: "Dalam sistem pakar (Expert System), mesin perangkat lunak yang bertugas mencari aturan-aturan di dalam knowledge base menggunakan strategi forward chaining atau backward chaining untuk menarik kesimpulan disebut...",
    options: [
      "Hidden layer",
      "Inference engine",
      "Genetic mutation module",
      "Taxonomy classifier"
    ],
    answer: 1,
    explanation: "Expert system terdiri dari dua komponen inti: Knowledge Base (kumpulan aturan IF-THEN dari pakar manusia) dan Inference Engine (strategi penalaran untuk menelusuri knowledge base via forward chaining atau backward chaining).",
    optionReasons: [
      "Salah: Hidden layer adalah lapisan pemrosesan di tengah arsitektur Neural Network / Deep Learning.",
      "Benar: Inference engine adalah komponen penalaran dalam Expert System yang menjalankan forward/backward chaining.",
      "Salah: Mutation adalah operator evolusi dalam Genetic Algorithms, bukan bagian dari Expert System.",
      "Salah: Taxonomy adalah skema klasifikasi dokumen dalam Enterprise Content Management (ECM)."
    ],
    reference: "Bab 11 (Laudon) · 11.3 Expert Systems · Study Guide hal. 27 · Slide hal. 102–104"
  },
  {
    id: "PG-19",
    type: "pg",
    chapter: "Bab 11",
    chapterTitle: "Managing Knowledge & AI",
    difficulty: "Intermediate",
    question: "Sebuah algoritma Machine Learning dilatih menggunakan 100.000 contoh transaksi kartu kredit yang sudah diberi label 'Sah' atau 'Penipuan (Fraud)' agar dapat memprediksi transaksi baru. Pendekatan ini disebut...",
    options: [
      "Unsupervised learning",
      "Supervised learning",
      "Genetic crossover",
      "Fuzzy logic inference"
    ],
    answer: 1,
    explanation: "Supervised learning melatih model menggunakan dataset yang sudah memiliki contoh input dan output berlabel (labeled training data). Sebaliknya, unsupervised learning mencari pola/klaster sendiri dari data tanpa label.",
    optionReasons: [
      "Salah: Unsupervised learning bekerja pada data tanpa label (unlabeled data) untuk menemukan pengelompokan/pola tersembunyi.",
      "Benar: Penggunaan data berlabel ('Sah'/'Fraud') untuk melatih prediksi adalah ciri utama Supervised Learning.",
      "Salah: Genetic crossover adalah teknik kombinasi solusi pada Genetic Algorithms untuk optimasi.",
      "Salah: Fuzzy logic adalah teknik berbasis aturan untuk menangani konsep samar/tidak presisi seperti 'hangat' atau 'dingin'."
    ],
    reference: "Bab 11 (Laudon) · 11.3 Machine Learning · Study Guide hal. 28 · Slide hal. 105–107"
  },
  {
    id: "PG-20",
    type: "pg",
    chapter: "Bab 11",
    chapterTitle: "Managing Knowledge & AI",
    difficulty: "Intermediate",
    question: "Dalam sebuah Neural Network untuk deteksi penipuan transaksi, fitur seperti usia pemegang kartu, riwayat pembelian, dan nilai transaksi pertama kali dimasukkan melalui...",
    options: [
      "Output layer",
      "Hidden layer",
      "Input layer",
      "Inference rule base"
    ],
    answer: 2,
    explanation: "Arsitektur Neural Network terdiri dari Input Layer (menerima data fitur mentah seperti usia, pendapatan, riwayat transaksi), satu atau lebih Hidden Layer (memproses pembobotan & pola tersembunyi), dan Output Layer (menghasilkan klasifikasi/prediksi akhir).",
    optionReasons: [
      "Salah: Output layer berada di ujung akhir untuk mengeluarkan hasil keputusan (misal: sah vs penipuan).",
      "Salah: Hidden layer memproses sinyal berbobot dari input layer untuk mengenali pola kompleks.",
      "Benar: Input layer adalah pintu masuk pertama bagi seluruh variabel/data mentah ke dalam jaringan saraf tiruan.",
      "Salah: Inference rule base adalah komponen Expert System, bukan arsitektur Neural Network."
    ],
    reference: "Bab 11 (Laudon) · 11.3 Neural Networks & Deep Learning · Study Guide hal. 28 · Slide hal. 108–110"
  },
  {
    id: "PG-21",
    type: "pg",
    chapter: "Bab 11",
    chapterTitle: "Managing Knowledge & AI",
    difficulty: "Advanced",
    question: "Teknik kecerdasan buatan yang meniru proses evolusi biologis — menggunakan mekanisme inheritance, mutation, selection, dan crossover — untuk menemukan solusi optimal dari ribuan kombinasi jadwal atau desain adalah...",
    options: [
      "Natural Language Processing (NLP)",
      "Computer Vision",
      "Genetic Algorithms",
      "Intelligent Agents"
    ],
    answer: 2,
    explanation: "Genetic Algorithms mengevaluasi ribuan kandidat solusi secara paralel, lalu menerapkan seleksi (selection), pewarisan (inheritance), persilangan (crossover), dan mutasi (mutation) berulang kali untuk menemukan solusi optimal pada masalah optimasi kompleks.",
    optionReasons: [
      "Salah: NLP berfokus pada pemahaman dan pemrosesan bahasa manusia (teks/suara).",
      "Salah: Computer Vision berfokus pada pengenalan gambar, objek, dan video oleh komputer.",
      "Benar: Genetic Algorithms menggunakan analogi evolusi (inheritance, mutation, selection, crossover) untuk optimasi kompleks.",
      "Salah: Intelligent Agents adalah program perangkat lunak otonom yang bekerja di latar belakang menjalankan tugas spesifik berulang bagi pengguna."
    ],
    reference: "Bab 11 (Laudon) · 11.3 Genetic Algorithms · Study Guide hal. 28–29 · Slide hal. 111–113"
  },

  // ===================== BAB 12: ENHANCING DECISION MAKING (7 SOAL) =====================
  {
    id: "PG-22",
    type: "pg",
    chapter: "Bab 12",
    chapterTitle: "Enhancing Decision Making",
    difficulty: "Basic",
    question: "Keputusan yang bersifat rutin, berulang, dan memiliki prosedur penanganan yang jelas sehingga tidak perlu diperlakukan sebagai masalah baru setiap kali muncul — seperti menentukan apakah pelanggan berhak mendapat kredit standar — disebut...",
    options: [
      "Unstructured decision",
      "Semistructured decision",
      "Structured decision",
      "Strategic paradigm decision"
    ],
    answer: 2,
    explanation: "Structured decisions bersifat berulang, rutin, dan memiliki prosedur baku yang pasti (umumnya ditangani manajemen operasional). Unstructured membutuhkan penilaian & intuisi senior management, sedangkan semistructured memiliki sebagian jawaban prosedural dan sebagian butuh penilaian.",
    optionReasons: [
      "Salah: Unstructured decision tidak memiliki prosedur baku dan membutuhkan penilaian, evaluasi, serta wawasan mendalam (level manajemen senior).",
      "Salah: Semistructured hanya sebagian masalahnya memiliki jawaban prosedural jelas (umumnya level manajemen menengah).",
      "Benar: Rutin, berulang, dan prosedural adalah ciri pasti Structured Decision.",
      "Salah: Strategic paradigm decision bukan klasifikasi 3 jenis keputusan standar di Bab 12 Laudon."
    ],
    reference: "Bab 12 (Laudon) · 12.1 Jenis Keputusan · Study Guide hal. 30–31 · Slide hal. 123–125"
  },
  {
    id: "PG-23",
    type: "pg",
    chapter: "Bab 12",
    chapterTitle: "Enhancing Decision Making",
    difficulty: "Basic",
    question: "Dalam model 4 tahap proses pengambilan keputusan (Herbert Simon), tahap di mana pengambil keputusan mengidentifikasi, menemukan, dan memahami masalah yang sedang terjadi dalam organisasi adalah...",
    options: [
      "Design",
      "Intelligence",
      "Choice",
      "Implementation"
    ],
    answer: 1,
    explanation: "Empat tahap pengambilan keputusan Simon berurutan: (1) Intelligence (menemukan & memahami masalah), (2) Design (mengidentifikasi & mengeksplorasi berbagai alternatif solusi), (3) Choice (memilih satu alternatif terbaik), dan (4) Implementation (menjalankan & memantau solusi).",
    optionReasons: [
      "Salah: Design adalah tahap kedua untuk merancang dan mengeksplorasi berbagai alternatif solusi.",
      "Benar: Intelligence adalah tahap pertama untuk menemukan, mengidentifikasi, dan memahami masalah organisasi.",
      "Salah: Choice adalah tahap ketiga untuk memilih satu alternatif terbaik dari opsi yang tersedia.",
      "Salah: Implementation adalah tahap keempat untuk membuat solusi berjalan dan memantau efektivitasnya."
    ],
    reference: "Bab 12 (Laudon) · 12.1 Proses Pengambilan Keputusan · Study Guide hal. 31–32 · Slide hal. 126–127"
  },
  {
    id: "PG-24",
    type: "pg",
    chapter: "Bab 12",
    chapterTitle: "Enhancing Decision Making",
    difficulty: "Intermediate",
    question: "Mengapa investasi teknologi informasi dan data berlimpah di dunia nyata sering kali TIDAK otomatis menghasilkan keputusan manajemen yang berkualitas?",
    options: [
      "Karena komputer tidak mampu menyimpan data dalam jumlah besar",
      "Karena kualitas informasi buruk, management filters (bias manajer), serta organizational inertia dan politik organisasi",
      "Karena sistem Business Intelligence tidak memiliki fitur dashboard",
      "Karena keputusan terstruktur selalu lebih sulit dibanding keputusan tidak terstruktur"
    ],
    answer: 1,
    explanation: "Laudon menjelaskan 3 penyebab utama keputusan di dunia nyata tetap buruk meski ada TI: (1) Information quality (data tidak akurat/tidak lengkap), (2) Management filters (bias selektif manajer menolak informasi yang bertentangan dengan keyakinannya), dan (3) Organizational inertia & politics.",
    optionReasons: [
      "Salah: Justru teknologi big data & data warehouse saat ini mampu menyimpan data sangat masif.",
      "Benar: Information quality, management filters, dan organizational inertia/politics adalah 3 hambatan utama di Bab 12.",
      "Salah: Dashboard dan scorecard justru salah satu dari 6 fungsionalitas analitik utama BI.",
      "Salah: Keputusan terstruktur lebih mudah diotomatisasi dibanding keputusan tidak terstruktur."
    ],
    reference: "Bab 12 (Laudon) · 12.2 Keputusan di Dunia Nyata · Study Guide hal. 33 & 69 · Slide hal. 131"
  },
  {
    id: "PG-25",
    type: "pg",
    chapter: "Bab 12",
    chapterTitle: "Enhancing Decision Making",
    difficulty: "Intermediate",
    question: "Dalam 6 fungsionalitas analitik Business Intelligence (BI), kemampuan berpindah dari ringkasan data tingkat tinggi (misalnya total penjualan nasional) ke tampilan detail yang lebih rinci (penjualan per provinsi → per toko → per produk) disebut...",
    options: [
      "Parameterized report",
      "Drill down",
      "Production report",
      "High-velocity automation"
    ],
    answer: 1,
    explanation: "Drill down adalah kemampuan analitik BI untuk menelusuri data secara bertingkat dari ringkasan tingkat tinggi menuju detail yang jauh lebih granular guna menemukan akar penyebab suatu tren atau anomali.",
    optionReasons: [
      "Salah: Parameterized report memungkinkan pengguna memasukkan beberapa parameter filter (misal wilayah/periode) untuk membatasi tampilan laporan.",
      "Benar: Drill down secara harfiah berarti menelusuri dari ringkasan agregat ke detail data lebih rinci.",
      "Salah: Production report adalah laporan rutin terjadwal dengan format tetap (contoh: laporan penjualan harian).",
      "Salah: High-velocity automated decision making adalah keputusan sangat terstruktur yang dieksekusi algoritma dalam hitungan milidetik (seperti trading saham)."
    ],
    reference: "Bab 12 (Laudon) · 12.3 Business Intelligence & Analytics · Study Guide hal. 34 · Slide hal. 136–139"
  },
  {
    id: "PG-26",
    type: "pg",
    chapter: "Bab 12",
    chapterTitle: "Enhancing Decision Making",
    difficulty: "Intermediate",
    question: "Seorang manajer keuangan menggunakan model spreadsheet DSS untuk menguji bagaimana perubahan satu variabel — misalnya menaikkan harga jual secara bertahap dari Rp15.000 menjadi Rp18.000 — memengaruhi laba bersih, sementara variabel lain tetap. Analisis ini disebut...",
    options: [
      "Balanced Scorecard analysis",
      "Sensitivity analysis",
      "Location analytics (GIS)",
      "Group Decision-Support System"
    ],
    answer: 1,
    explanation: "Sensitivity analysis adalah jenis khusus dari analisis what-if dalam DSS yang menguji dampak perubahan berulang pada satu variabel tertentu terhadap hasil akhir (misal perubahan harga terhadap laba atau titik impas).",
    optionReasons: [
      "Salah: Balanced Scorecard adalah kerangka ESS untuk mengukur kinerja strategis perusahaan melalui 4 dimensi (keuangan, proses bisnis, pelanggan, pembelajaran & pertumbuhan).",
      "Benar: Mengubah satu variabel secara berulang untuk melihat dampaknya terhadap output adalah definisi Sensitivity Analysis di DSS.",
      "Salah: Location analytics / GIS menggunakan peta geografis untuk menganalisis data spasial (misal memilih lokasi gerai baru).",
      "Salah: GDSS adalah sistem interaktif berbasis komputer untuk memfasilitasi pemecahan masalah tak terstruktur oleh sekelompok pengambil keputusan."
    ],
    reference: "Bab 12 (Laudon) · 12.4 Dukungan Keputusan Semistruktur (DSS) · Study Guide hal. 34–35 · Slide hal. 144–146"
  },
  {
    id: "PG-27",
    type: "pg",
    chapter: "Bab 12",
    chapterTitle: "Enhancing Decision Making",
    difficulty: "Intermediate",
    question: "Jika sebuah perusahaan memiliki biaya tetap (fixed cost) sebesar Rp60.000.000, harga jual per unit Rp50.000, dan biaya variabel per unit Rp30.000, maka titik impas (break-even point) perusahaan tersebut adalah...",
    options: [
      "1.200 unit",
      "2.000 unit",
      "3.000 unit",
      "4.000 unit"
    ],
    answer: 2,
    explanation: "Rumus Break-Even Point di Bab 12 adalah: Fixed Cost ÷ (Price − Variable Cost) = 60.000.000 ÷ (50.000 − 30.000) = 60.000.000 ÷ 20.000 = 3.000 unit.",
    optionReasons: [
      "Salah: 1.200 berasal dari 60.000.000 ÷ 50.000 (lupa mengurangi harga jual dengan biaya variabel).",
      "Salah: 2.000 berasal dari 60.000.000 ÷ 30.000 (salah membagi langsung dengan biaya variabel).",
      "Benar: 60.000.000 ÷ (50.000 − 30.000) = 60.000.000 ÷ 20.000 = 3.000 unit.",
      "Salah: 4.000 terlalu besar — pada 4.000 unit perusahaan sudah mencetak laba Rp20.000.000."
    ],
    reference: "Bab 12 (Laudon) · 12.4 DSS & Break-Even Model · Study Guide hal. 34 & 71 · Slide hal. 145"
  },
  {
    id: "PG-28",
    type: "pg",
    chapter: "Bab 12",
    chapterTitle: "Enhancing Decision Making",
    difficulty: "Basic",
    question: "Kerangka Executive Support Systems (ESS) yang melengkapi ukuran keuangan tradisional dengan tiga dimensi tambahan — proses bisnis internal, pelanggan, serta pembelajaran dan pertumbuhan — disebut...",
    options: [
      "Balanced Scorecard",
      "Work Breakdown Structure",
      "Data Flow Diagram",
      "Scoring Model"
    ],
    answer: 0,
    explanation: "Balanced Scorecard adalah kerangka operasionalisasi rencana strategis perusahaan pada ESS yang mengukur kinerja melalui 4 dimensi: Financial, Business Process, Customer, serta Learning & Growth, masing-masing diukur dengan KPI.",
    optionReasons: [
      "Benar: Balanced Scorecard memiliki tepat 4 dimensi (Keuangan, Proses Bisnis, Pelanggan, Pembelajaran & Pertumbuhan) pada ESS.",
      "Salah: Work Breakdown Structure (WBS) adalah teknik dekomposisi tugas proyek di Valacich Bab 3.",
      "Salah: Data Flow Diagram (DFD) adalah alat pemodelan terstruktur aliran data pada Bab 13.",
      "Salah: Scoring Model adalah teknik pembobotan kriteria untuk memilih proyek sistem informasi pada Bab 14."
    ],
    reference: "Bab 12 (Laudon) · 12.5 Dukungan Keputusan Senior Management (ESS) · Study Guide hal. 35 · Slide hal. 148–150"
  },

  // ===================== BAB 13: BUILDING INFORMATION SYSTEMS (8 SOAL) =====================
  {
    id: "PG-29",
    type: "pg",
    chapter: "Bab 13",
    chapterTitle: "Building Information Systems",
    difficulty: "Basic",
    question: "Urutan empat tingkat perubahan organisasi berbasis TI dari risiko & imbal hasil (risk & return) PALING RENDAH hingga PALING TINGGI menurut Laudon Bab 13 adalah...",
    options: [
      "Paradigm shift → BPR → Rationalization → Automation",
      "Automation → Rationalization of procedures → Business process redesign (BPR) → Paradigm shift",
      "Rationalization → Automation → Paradigm shift → BPR",
      "Automation → BPR → Rationalization → Paradigm shift"
    ],
    answer: 1,
    explanation: "Semakin radikal perubahan organisasi, semakin tinggi potensi return sekaligus risikonya: (1) Automation (paling rendah), (2) Rationalization of procedures, (3) Business Process Redesign / BPR, dan (4) Paradigm Shift (paling tinggi risiko & imbal hasilnya).",
    optionReasons: [
      "Salah: Urutan ini terbalik (dari paling tinggi ke paling rendah).",
      "Benar: Automation → Rationalization → BPR → Paradigm Shift adalah spektrum risiko & return resmi Bab 13.",
      "Salah: Automation memiliki risiko/return lebih rendah dari Rationalization, dan Paradigm Shift lebih tinggi dari BPR.",
      "Salah: Rationalization (perampingan SOP) selalu berada di bawah BPR (desain ulang total alur kerja)."
    ],
    reference: "Bab 13 (Laudon) · 13.1 Perubahan Organisasi Berbasis IT · Study Guide hal. 36–37 · Slide hal. 159–161"
  },
  {
    id: "PG-30",
    type: "pg",
    chapter: "Bab 13",
    chapterTitle: "Building Information Systems",
    difficulty: "Basic",
    question: "Jenis pengujian sistem informasi yang menguji setiap modul atau program secara terpisah untuk memastikan tidak ada kesalahan logika/kode di dalam unit tersebut disebut...",
    options: [
      "Acceptance testing",
      "System testing",
      "Unit testing",
      "Parallel testing"
    ],
    answer: 2,
    explanation: "Tiga tahap pengujian inti: (1) Unit testing (menguji tiap program/modul secara terpisah), (2) System testing (menguji fungsi seluruh sistem informasi secara terpadu), dan (3) Acceptance testing (sertifikasi akhir oleh pengguna bahwa sistem siap dipakai produksi).",
    optionReasons: [
      "Salah: Acceptance testing adalah pengujian akhir bersama pengguna untuk menyatakan sistem layak masuk produksi.",
      "Salah: System testing menguji keterpaduan seluruh modul dalam sistem informasi secara keseluruhan.",
      "Benar: Unit testing (program testing) menguji setiap program secara terpisah satu per satu.",
      "Salah: Parallel adalah strategi konversi sistem (parallel strategy), bukan nama tahap pengujian."
    ],
    reference: "Bab 13 (Laudon) · 13.2 Core Activities (Testing) · Study Guide hal. 39 · Slide hal. 176–177"
  },
  {
    id: "PG-31",
    type: "pg",
    chapter: "Bab 13",
    chapterTitle: "Building Information Systems",
    difficulty: "Intermediate",
    question: "Strategi konversi sistem informasi yang menjalankan sistem lama dan sistem baru secara bersamaan hingga sistem baru terbukti andal — paling aman tetapi paling mahal — adalah...",
    options: [
      "Direct cutover strategy",
      "Parallel strategy",
      "Pilot study strategy",
      "Phased approach strategy"
    ],
    answer: 1,
    explanation: "Parallel strategy menjalankan sistem lama dan baru secara paralel sementara waktu. Ini strategi paling aman (ada cadangan langsung jika sistem baru error), tetapi paling mahal karena membutuhkan sumber daya ganda.",
    optionReasons: [
      "Salah: Direct cutover langsung mematikan sistem lama dan menggantinya dengan sistem baru pada hari tertentu (paling berisiko).",
      "Benar: Parallel strategy menjalankan kedua sistem bersamaan sehingga paling aman namun biaya operasionalnya paling tinggi.",
      "Salah: Pilot study memperkenalkan sistem baru hanya di area terbatas (satu cabang/departemen) terlebih dahulu.",
      "Salah: Phased approach memperkenalkan sistem baru secara bertahap per fungsi atau unit organisasi."
    ],
    reference: "Bab 13 (Laudon) · 13.2 Core Activities (Conversion) · Study Guide hal. 39–40 · Slide hal. 178"
  },
  {
    id: "PG-32",
    type: "pg",
    chapter: "Bab 13",
    chapterTitle: "Building Information Systems",
    difficulty: "Intermediate",
    question: "Dalam metodologi terstruktur (Structured Methodologies), alat utama yang menggambarkan aliran data masuk, proses transformasi data, penyimpanan data (data store), dan keluaran sistem secara grafis adalah...",
    options: [
      "Data Flow Diagram (DFD)",
      "Class Inheritance Diagram",
      "Gantt Chart",
      "Balanced Scorecard"
    ],
    answer: 0,
    explanation: "Structured methodologies memisahkan data dari proses, dan alat utamanya untuk memodelkan proses serta aliran data di dalam sistem adalah Data Flow Diagram (DFD), dilengkapi Data Dictionary, Process Specifications, dan Structure Chart.",
    optionReasons: [
      "Benar: Data Flow Diagram (DFD) adalah alat grafis utama pemodelan aliran data & proses pada structured methodologies.",
      "Salah: Class & Inheritance merupakan konsep pemodelan Object-Oriented Development, bukan structured methodology.",
      "Salah: Gantt Chart adalah alat penjadwalan proyek (Bab 14 / Valacich Bab 3), bukan pemodelan aliran data.",
      "Salah: Balanced Scorecard adalah kerangka evaluasi kinerja strategis ESS (Bab 12)."
    ],
    reference: "Bab 13 (Laudon) · 13.3 Structured vs Object-Oriented · Study Guide hal. 40–41 · Slide hal. 181–185"
  },
  {
    id: "PG-33",
    type: "pg",
    chapter: "Bab 13",
    chapterTitle: "Building Information Systems",
    difficulty: "Intermediate",
    question: "Kelebihan utama pendekatan Prototyping dibanding Traditional Systems Life Cycle (Waterfall) ketika kebutuhan antarmuka pengguna masih belum jelas adalah...",
    options: [
      "Tidak memerlukan keterlibatan pengguna sama sekali hingga produk final selesai",
      "Menghasilkan versi kerja awal secara cepat dan iteratif sehingga pengguna dapat langsung mengevaluasi kebutuhan nyata mereka",
      "Menjamin dokumentasi dan pengujian formal selalu lebih lengkap dibanding Waterfall",
      "Menghilangkan kebutuhan untuk konversi dan pemeliharaan sistem"
    ],
    answer: 1,
    explanation: "Prototyping membangun sistem eksperimental secara cepat dan murah agar dievaluasi langsung oleh pengguna secara berulang (4 langkah iteratif). Sangat cocok saat kebutuhan user belum pasti, meski risikonya dokumentasi & pengujian bisa terburu-buru terabaikan.",
    optionReasons: [
      "Salah: Prototyping justru menuntut keterlibatan pengguna sangat intensif sejak awal untuk mengevaluasi prototipe.",
      "Benar: Cepat, iteratif, dan langsung memberi gambaran konkret bagi pengguna adalah keunggulan utama Prototyping.",
      "Salah: Salah satu kelemahan Prototyping justru berisiko mengabaikan dokumentasi dan pengujian menyeluruh jika langsung dijadikan sistem produksi.",
      "Salah: Sistem tetap memerlukan konversi ke produksi dan pemeliharaan berkelanjutan."
    ],
    reference: "Bab 13 (Laudon) · 13.4 Prototyping vs Waterfall · Study Guide hal. 41–42 · Slide hal. 191–194"
  },
  {
    id: "PG-34",
    type: "pg",
    chapter: "Bab 13",
    chapterTitle: "Building Information Systems",
    difficulty: "Basic",
    question: "Dokumen daftar pertanyaan rinci yang dikirimkan perusahaan kepada berbagai vendor perangkat lunak untuk mengevaluasi dan membandingkan paket aplikasi komersial yang akan dibeli disebut...",
    options: [
      "Statement of Work (SOW)",
      "Request for Proposal (RFP)",
      "Project Charter",
      "Service Level Agreement (SLA)"
    ],
    answer: 1,
    explanation: "Ketika memilih Application Software Package dari vendor eksternal, perusahaan menyusun Request for Proposal (RFP) berisi daftar kebutuhan rinci yang dikirimkan ke para vendor untuk menilai kesesuaian fitur, biaya, dan dukungan mereka.",
    optionReasons: [
      "Salah: SOW (Valacich Bab 3) adalah dokumen ringkas kepada pelanggan tentang ruang lingkup proyek yang akan dikerjakan tim internal/kontraktor.",
      "Benar: RFP adalah dokumen evaluasi resmi untuk mengundang dan membandingkan penawaran vendor software package.",
      "Salah: Project Charter adalah dokumen singkat yang mengesahkan dimulainya proyek dan menunjuk manajer proyek.",
      "Salah: SLA adalah kesepakatan tingkat layanan operasional (uptime, waktu respons), bukan dokumen tender pemilihan vendor."
    ],
    reference: "Bab 13 (Laudon) · 13.4 Application Software Packages & RFP · Study Guide hal. 42 · Slide hal. 196–198"
  },
  {
    id: "PG-35",
    type: "pg",
    chapter: "Bab 13",
    chapterTitle: "Building Information Systems",
    difficulty: "Intermediate",
    question: "Praktik pengembangan perangkat lunak modern yang menekankan kolaborasi erat antara tim pengembang (development) dan tim operasi TI (operations) untuk mempercepat perilisan aplikasi secara andal melalui otomatisasi pengujian & deployment adalah...",
    options: [
      "Joint Application Design (JAD)",
      "DevOps",
      "End-User Development",
      "Waterfall Life Cycle"
    ],
    answer: 1,
    explanation: "DevOps (Development + Operations) menggabungkan budaya kolaborasi, otomatisasi integrasi/pengujian, dan pengiriman berkelanjutan (continuous delivery) antara tim software engineering dan IT operations.",
    optionReasons: [
      "Salah: JAD adalah sesi workshop intensif yang mempertemukan pengguna akhir dan analis sistem untuk merumuskan kebutuhan desain secara cepat.",
      "Benar: DevOps secara khusus menyatukan tim development dan IT operations untuk rilis cepat, otomatis, dan andal.",
      "Salah: End-User Development adalah pembuatan aplikasi sederhana langsung oleh pengguna non-TI tanpa bantuan spesialis.",
      "Salah: Waterfall adalah model pengembangan sekuensial tradisional dengan pembagian kerja kaku antar tahap."
    ],
    reference: "Bab 13 (Laudon) · 13.5 Agile, DevOps, RAD · Study Guide hal. 43 · Slide hal. 206–209"
  },
  {
    id: "PG-36",
    type: "pg",
    chapter: "Bab 13",
    chapterTitle: "Building Information Systems",
    difficulty: "Basic",
    question: "Teknik desain situs web yang memprogram tata letak halaman agar otomatis menyesuaikan ukuran layar dan orientasi perangkat pengguna (desktop, tablet, maupun smartphone) tanpa perlu membuat situs terpisah disebut...",
    options: [
      "Native application design",
      "Responsive web design",
      "No-code shadowing",
      "Component-based legacy wrapping"
    ],
    answer: 1,
    explanation: "Responsive Web Design memungkinkan satu situs web secara dinamis menyesuaikan grid, gambar, dan tata letaknya agar nyaman diakses di berbagai ukuran layar (PC, tablet, ponsel).",
    optionReasons: [
      "Salah: Native app adalah aplikasi mandiri yang diprogram khusus untuk satu sistem operasi mobile tertentu (misal Swift untuk iOS atau Kotlin untuk Android).",
      "Benar: Responsive web design secara otomatis mengubah tata letak web mengikuti layar perangkat pengguna.",
      "Salah: No-code shadowing bukan istilah teknik desain layar mobile.",
      "Salah: Component-based development merakit aplikasi dari modul komponen software siap pakai, bukan teknik penyesuaian layar."
    ],
    reference: "Bab 13 (Laudon) · 13.5 Mobile App Development · Study Guide hal. 44 · Slide hal. 211"
  },

  // ===================== BAB 14 (LAUDON) & BAB 3 (VALACICH): MANAGING PROJECTS (9 SOAL) =====================
  {
    id: "PG-37",
    type: "pg",
    chapter: "Bab 14 & V3",
    chapterTitle: "Managing Projects (Laudon 14 & Valacich 3)",
    difficulty: "Basic",
    question: "Lima variabel utama manajemen proyek sistem informasi yang saling memengaruhi menurut Laudon Bab 14 adalah...",
    options: [
      "Scope, Time, Cost, Quality, dan Risk",
      "Hardware, Software, Database, Network, dan People",
      "Input, Process, Output, Feedback, dan Control",
      "Initiating, Planning, Executing, Controlling, dan Closing"
    ],
    answer: 0,
    explanation: "Laudon Bab 14 mendefinisikan 5 variabel utama manajemen proyek: Scope (ruang lingkup kerja), Time (waktu), Cost (biaya), Quality (kualitas), dan Risk (risiko potensi masalah).",
    optionReasons: [
      "Benar: Scope, Time, Cost, Quality, dan Risk adalah 5 variabel manajemen proyek di Bab 14 Laudon.",
      "Salah: Itu adalah komponen infrastruktur TI, bukan 5 variabel manajemen proyek.",
      "Salah: Itu adalah konsep siklus sistem dasar, bukan variabel manajemen proyek.",
      "Salah: Itu adalah fase/kelompok proses manajemen proyek (Valacich Bab 3 memiliki 4 fase: Initiating, Planning, Executing, Closing Down)."
    ],
    reference: "Bab 14 (Laudon) · Variabel Manajemen Proyek · Study Guide hal. 45–46 · Slide hal. 217–218"
  },
  {
    id: "PG-38",
    type: "pg",
    chapter: "Bab 14 & V3",
    chapterTitle: "Managing Projects (Laudon 14 & Valacich 3)",
    difficulty: "Intermediate",
    question: "Dalam Portfolio Analysis (matriks Risiko vs Potensi Manfaat) pada Bab 14 Laudon, proyek sistem informasi yang memiliki Risiko TINGGI namun Manfaat potensial RENDAH sebaiknya...",
    options: [
      "Segera diidentifikasi dan dikembangkan secara agresif",
      "Dihindari sama sekali (totally avoided)",
      "Diperlakukan sebagai proyek rutin yang pasti aman",
      "Diperiksa secara hati-hati untuk dicarikan sponsor eksternal"
    ],
    answer: 1,
    explanation: "Pada matriks Portfolio Analysis: (1) High Benefit + Low Risk → identifikasi & kembangkan; (2) High Benefit + High Risk → evaluasi hati-hati; (3) Low Benefit + Low Risk → proyek rutin; (4) Low Benefit + High Risk → hindari sama sekali (totally avoided).",
    optionReasons: [
      "Salah: 'Identifikasi & kembangkan' adalah tindakan untuk kuadran Manfaat TINGGI dan Risiko RENDAH.",
      "Benar: Proyek berisiko tinggi dengan manfaat rendah tidak layak dikerjakan dan harus sepenuhnya dihindari.",
      "Salah: Proyek rutin adalah kuadran Manfaat RENDAH dan Risiko RENDAH.",
      "Salah: Evaluasi hati-hati (cautiously examine) adalah tindakan untuk kuadran Manfaat TINGGI dan Risiko TINGGI."
    ],
    reference: "Bab 14 (Laudon) · Portfolio Analysis · Study Guide hal. 48 · Slide hal. 224–225"
  },
  {
    id: "PG-39",
    type: "pg",
    chapter: "Bab 14 & V3",
    chapterTitle: "Managing Projects (Laudon 14 & Valacich 3)",
    difficulty: "Intermediate",
    question: "Sebuah perusahaan menilai dua vendor ERP memakai Scoring Model: Kriteria A (bobot 0,40), Kriteria B (bobot 0,60). Vendor X mendapat skor A = 80 dan B = 70. Berapakah total skor tertimbang Vendor X?",
    options: [
      "72",
      "74",
      "75",
      "76"
    ],
    answer: 1,
    explanation: "Total skor pada Scoring Model = Σ (Bobot × Skor) = (0,40 × 80) + (0,60 × 70) = 32 + 42 = 74.",
    optionReasons: [
      "Salah: 72 meleset dari hasil penjumlahan 32 + 42.",
      "Benar: (0,40 × 80) + (0,60 × 70) = 32 + 42 = 74.",
      "Salah: 75 adalah rata-rata biasa (80 + 70) ÷ 2 tanpa memperhitungkan bobot kriteria.",
      "Salah: 76 terjadi jika bobot tertukar menjadi (0,60 × 80) + (0,40 × 70) = 48 + 28 = 76."
    ],
    reference: "Bab 14 (Laudon) · Scoring Models · Study Guide hal. 48–49 · Slide hal. 226"
  },
  {
    id: "PG-40",
    type: "pg",
    chapter: "Bab 14 & V3",
    chapterTitle: "Managing Projects (Laudon 14 & Valacich 3)",
    difficulty: "Intermediate",
    question: "Manakah di bawah ini yang termasuk contoh manfaat TIDAK BERWUJUD (Intangible Benefits) dari investasi sistem informasi yang sulit dikuantifikasi langsung ke dalam nilai moneter?",
    options: [
      "Pengurangan biaya pencetakan kertas sebesar Rp15 juta per bulan",
      "Peningkatan moral kerja karyawan, layanan pelanggan lebih baik, dan pengambilan keputusan lebih cepat",
      "Penurunan biaya sewa gudang fisik sebesar 20%",
      "Penghematan jam lembur operator sebesar Rp25 juta per kuartal"
    ],
    answer: 1,
    explanation: "Tangible benefits dapat diukur langsung dalam satuan uang (penghematan biaya cetak, gudang, lembur). Intangible benefits seperti peningkatan kepuasan pelanggan, moral kerja, dan kualitas keputusan tidak mudah langsung dihitung dalam rupiah tetapi berdampak jangka panjang.",
    optionReasons: [
      "Salah: Penghematan Rp15 juta/bulan dapat diukur langsung dalam uang (Tangible Benefit).",
      "Benar: Moral kerja, kepuasan layanan, dan kualitas keputusan adalah contoh klasik Intangible Benefits.",
      "Salah: Penurunan biaya sewa gudang 20% dapat dikuantifikasi finansial secara langsung (Tangible Benefit).",
      "Salah: Penghematan lembur Rp25 juta/kuartal adalah Tangible Benefit."
    ],
    reference: "Bab 14 (Laudon) · Tangible vs Intangible Benefits · Study Guide hal. 49 · Slide hal. 227"
  },
  {
    id: "PG-41",
    type: "pg",
    chapter: "Bab 14 & V3",
    chapterTitle: "Managing Projects (Laudon 14 & Valacich 3)",
    difficulty: "Intermediate",
    question: "Tiga dimensi utama yang menentukan tingkat risiko suatu proyek sistem informasi menurut Laudon Bab 14 adalah...",
    options: [
      "Project size, project structure, dan experience with technology",
      "Budget cap, vendor country, dan programming language",
      "Hardware speed, internet bandwidth, dan office location",
      "Initiating, executing, dan closing down"
    ],
    answer: 0,
    explanation: "Tingkat risiko proyek sangat dipengaruhi 3 dimensi: (1) Project size (ukuran dana, durasi, jumlah tim), (2) Project structure (apakah kebutuhan sudah jelas & terstruktur atau masih kabur/berubah-ubah), dan (3) Experience with technology (pengalaman tim terhadap teknologi yang dipakai).",
    optionReasons: [
      "Benar: Project size, project structure, dan experience with technology adalah 3 dimensi risiko proyek di Bab 14.",
      "Salah: Ketiga faktor ini bukan 3 dimensi klasifikasi risiko proyek Laudon.",
      "Salah: Itu adalah aspek teknis infrastruktur, bukan dimensi risiko proyek SI.",
      "Salah: Itu adalah fase proses manajemen proyek menurut Valacich Bab 3."
    ],
    reference: "Bab 14 (Laudon) · Dimensions of Project Risk · Study Guide hal. 55 · Slide hal. 232–234"
  },
  {
    id: "PG-42",
    type: "pg",
    chapter: "Bab 14 & V3",
    chapterTitle: "Managing Projects (Laudon 14 & Valacich 3)",
    difficulty: "Intermediate",
    question: "Menurut Valacich & George Bab 3, jika sebuah aktivitas proyek memiliki estimasi waktu optimis (o) = 2 minggu, realistis/most likely (r) = 5 minggu, dan pesimis (p) = 14 minggu, maka Expected Time (PERT) aktivitas tersebut adalah...",
    options: [
      "5 minggu",
      "6 minggu",
      "7 minggu",
      "8 minggu"
    ],
    answer: 1,
    explanation: "Rumus PERT: ET = (o + 4r + p) / 6 = (2 + 4(5) + 14) / 6 = (2 + 20 + 14) / 6 = 36 / 6 = 6 minggu.",
    optionReasons: [
      "Salah: 5 minggu hanya mengambil nilai realistis (r) tanpa memperhitungkan bobot o dan p.",
      "Benar: (2 + 20 + 14) ÷ 6 = 36 ÷ 6 = 6 minggu.",
      "Salah: 7 minggu adalah rata-rata aritmetika biasa (2 + 5 + 14) ÷ 3 tanpa bobot 4 pada r.",
      "Salah: 8 minggu hasil perhitungan yang tidak sesuai rumus PERT."
    ],
    reference: "Valacich & George Bab 3 · PERT Calculation · Study Guide hal. 54 & 71 · Slide hal. 276–278"
  },
  {
    id: "PG-43",
    type: "pg",
    chapter: "Bab 14 & V3",
    chapterTitle: "Managing Projects (Laudon 14 & Valacich 3)",
    difficulty: "Advanced",
    question: "Dalam Network Diagram (PERT/CPM) pada Valacich Bab 3, pernyataan yang PALING TEPAT mengenai Critical Path (jalur kritis) dan Slack Time adalah...",
    options: [
      "Aktivitas pada critical path memiliki slack time paling besar sehingga boleh ditunda kapan saja",
      "Critical path adalah urutan aktivitas dengan total durasi terpanjang yang menentukan waktu tercepat penyelesaian seluruh proyek, dengan slack time = 0",
      "Gantt chart selalu lebih unggul dari Network Diagram dalam menunjukkan ketergantungan antar-aktivitas yang kompleks",
      "Slack time dihitung dengan rumus TE − TL (Earliest minus Latest)"
    ],
    answer: 1,
    explanation: "Critical path adalah jalur terpanjang melintasi network diagram — yang sekaligus menentukan durasi minimum penyelesaian seluruh proyek. Setiap aktivitas pada jalur kritis memiliki Slack Time = TL − TE = 0, artinya keterlambatan sekecil apa pun akan menunda seluruh proyek.",
    optionReasons: [
      "Salah: Aktivitas di jalur kritis justru memiliki slack time = 0 sehingga TIDAK boleh terlambat sedikit pun.",
      "Benar: Critical path adalah jalur terpanjang dengan slack = 0 yang menentukan waktu minimum penyelesaian proyek.",
      "Salah: Sebaliknya — Gantt chart unggul menampilkan durasi & progres waktu, sedangkan Network Diagram unggul menunjukkan ketergantungan tugas dan jalur kritis.",
      "Salah: Rumus Slack Time yang benar adalah TL − TE (Latest completion time dikurangi Earliest completion time)."
    ],
    reference: "Valacich & George Bab 3 · Critical Path & Slack Time · Study Guide hal. 54 & 69 · Slide hal. 278–281"
  },
  {
    id: "PG-44",
    type: "pg",
    chapter: "Bab 14 & V3",
    chapterTitle: "Managing Projects (Laudon 14 & Valacich 3)",
    difficulty: "Intermediate",
    question: "Strategi yang disengaja oleh sebagian pengguna untuk menggagalkan implementasi sistem informasi baru — misalnya meningkatnya kesalahan input, ketidakhadiran, atau penolakan aktif — disebut...",
    options: [
      "Sociotechnical design",
      "Counterimplementation",
      "External integration",
      "Formal planning control"
    ],
    answer: 1,
    explanation: "Counterimplementation adalah strategi sadar untuk menggagalkan implementasi sistem informasi atau inovasi dalam organisasi (seperti sabotase halus, lonjakan error, hingga penolakan penggunaan) akibat kurangnya manajemen perubahan.",
    optionReasons: [
      "Salah: Sociotechnical design adalah pendekatan desain yang menyeimbangkan efisiensi teknis sekaligus kepuasan sosial/manusia.",
      "Benar: Counterimplementation adalah istilah spesifik Laudon Bab 14 untuk strategi menggagalkan implementasi sistem baru.",
      "Salah: External integration tools menghubungkan tim proyek dengan pengguna di seluruh level organisasi untuk menekan resistensi.",
      "Salah: Formal planning & control tools (Gantt, PERT) membantu mengendalikan jadwal, anggaran, dan pencapaian proyek."
    ],
    reference: "Bab 14 (Laudon) · Change Management & Counterimplementation · Study Guide hal. 56–57 · Slide hal. 236–238"
  },
  {
    id: "PG-45",
    type: "pg",
    chapter: "Bab 14 & V3",
    chapterTitle: "Managing Projects (Laudon 14 & Valacich 3)",
    difficulty: "Basic",
    question: "Dalam pendekatan Iterative Object-Oriented Systems Analysis and Design (OOSAD) pada Valacich Bab 3, empat fase besar yang membagi 6 hingga 9 iterasi proyek secara berurutan adalah...",
    options: [
      "Analysis → Design → Coding → Testing",
      "Inception → Elaboration → Construction → Transition",
      "Initiating → Planning → Executing → Closing Down",
      "Acquisition → Storage → Dissemination → Application"
    ],
    answer: 1,
    explanation: "Iterative OOSAD (Valacich Bab 3 akhir) membagi 6–9 iterasi pengembangan menjadi 4 fase: Inception (ruang lingkup & kelayakan awal), Elaboration (arsitektur inti & analisis detail), Construction (pembangunan fitur iteratif), dan Transition (deployment ke pengguna).",
    optionReasons: [
      "Salah: Itu adalah tahap linear dasar pengembangan perangkat lunak (Waterfall), bukan 4 fase Iterative OOSAD.",
      "Benar: Inception → Elaboration → Construction → Transition adalah 4 fase resmi Iterative OOSAD di Valacich Bab 3.",
      "Salah: Itu adalah 4 fase umum Project Management Process di awal Valacich Bab 3.",
      "Salah: Itu adalah 4 tahap Knowledge Management Value Chain di Bab 11 Laudon."
    ],
    reference: "Valacich & George Bab 3 · Iterative OOSAD · Study Guide hal. 59–60 · Slide hal. 288–296"
  }
];
