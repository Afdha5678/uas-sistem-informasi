// 15 Soal Menjodohkan (Matching) — Masing-masing 4 pasangan (Total 60 konsep penting UAS Sistem Informasi)
// Setiap pasangan dilengkapi penjelasan mengapa cocok + rujukan bab & halaman materi.
window.QUESTIONS_MATCH = [
  {
    id: "MJ-01",
    type: "match",
    chapter: "Bab 9",
    chapterTitle: "Enterprise Applications",
    difficulty: "Basic",
    question: "Jodohkan sistem Enterprise Applications berikut dengan fungsi utamanya:",
    pairs: [
      { left: "ERP (Enterprise Resource Planning)", right: "Mengintegrasikan proses bisnis internal lintas departemen melalui satu common central database", note: "ERP menyatukan keuangan, SDM, manufaktur, dan penjualan dalam 1 basis data terpusat." },
      { left: "SCM (Supply Chain Management)", right: "Mengelola aliran bahan baku, produksi, dan distribusi dari pemasok hingga pelanggan akhir", note: "SCM mengoordinasikan rantai pasok upstream, internal, hingga downstream." },
      { left: "CRM (Customer Relationship Management)", right: "Menyatukan interaksi penjualan, layanan, dan pemasaran untuk memaksimalkan kepuasan & retensi pelanggan", note: "CRM menciptakan single enterprise view atas pelanggan." },
      { left: "PRM (Partner Relationship Management)", right: "Mengoordinasikan kolaborasi, pertukaran info, dan penilaian kinerja dengan mitra saluran distribusi eksternal", note: "PRM dipakai ketika perusahaan tidak menjual langsung melainkan melalui distributor/partner." }
    ],
    reference: "Bab 9 (Laudon) · 9.1–9.3 ERP, SCM, CRM, PRM · Study Guide hal. 11–16 · Slide hal. 6–25"
  },
  {
    id: "MJ-02",
    type: "match",
    chapter: "Bab 9",
    chapterTitle: "Enterprise Applications",
    difficulty: "Intermediate",
    question: "Jodohkan konsep kunci Supply Chain Management (SCM) berikut dengan maknanya:",
    pairs: [
      { left: "Bullwhip Effect", right: "Distorsi informasi permintaan yang membesar saat bergerak ke arah hulu rantai pasok", note: "Menyebabkan penumpukan stok berlebih di distributor dan pemasok." },
      { left: "Just-in-Time (JIT)", right: "Strategi pengiriman komponen tepat saat dibutuhkan produksi guna menekan stok gudang", note: "Meminimalkan biaya penyimpanan inventori berlebih." },
      { left: "Push-Based Model", right: "Produksi dijadwalkan berdasarkan estimasi/ramalan permintaan terbaik (build-to-stock)", note: "Model tradisional sebelum integrasi internet real-time." },
      { left: "Pull-Based Model", right: "Produksi dan pengiriman dipicu langsung oleh pesanan aktual pelanggan (demand-driven)", note: "Dimungkinkan oleh pertukaran informasi cepat berbasis internet." }
    ],
    reference: "Bab 9 (Laudon) · 9.2 Supply Chain Management · Study Guide hal. 12–15 · Slide hal. 12–19"
  },
  {
    id: "MJ-03",
    type: "match",
    chapter: "Bab 9",
    chapterTitle: "Enterprise Applications",
    difficulty: "Intermediate",
    question: "Jodohkan istilah dan metrik dalam Customer Relationship Management (CRM) berikut:",
    pairs: [
      { left: "Operational CRM", right: "Aplikasi customer-facing seperti SFA, call center, dan otomatisasi pemasaran", note: "Berinteraksi langsung dengan pelanggan di garis depan." },
      { left: "Analytical CRM", right: "Menganalisis data pelanggan via data warehouse & OLAP untuk segmentasi & profitabilitas", note: "Mengubah data transaksi menjadi wawasan bisnis pelanggan." },
      { left: "CLTV (Customer Lifetime Value)", right: "Total nilai pendapatan yang dihasilkan seorang pelanggan dibandingkan biaya akuisisi & perawatannya", note: "Membantu membedakan pelanggan paling menguntungkan." },
      { left: "Churn Rate", right: "Persentase jumlah pelanggan yang berhenti membeli atau berhenti berlangganan layanan perusahaan", note: "Metrik kunci untuk mengukur keberhasilan retensi CRM." }
    ],
    reference: "Bab 9 (Laudon) · 9.3 CRM · Study Guide hal. 15–16 · Slide hal. 25–29"
  },
  {
    id: "MJ-04",
    type: "match",
    chapter: "Bab 10",
    chapterTitle: "E-Commerce: Digital Markets, Digital Goods",
    difficulty: "Basic",
    question: "Jodohkan 4 dari 8 fitur unik teknologi E-Commerce dengan penjelasannya:",
    pairs: [
      { left: "Ubiquity", right: "Tersedia di mana saja dan kapan saja sehingga membentuk marketspace melampaui batas fisik", note: "Menurunkan transaction costs dan menghemat waktu konsumen." },
      { left: "Universal Standards", right: "Satu set standar teknis internet digunakan seragam secara global oleh seluruh pelaku pasar", note: "Menurunkan market entry costs bagi penjual & search costs bagi pembeli." },
      { left: "Richness", right: "Kemampuan menyampaikan pesan kompleks berisi teks, audio, dan video sekaligus ke audiens luas", note: "Di pasar tradisional, richness selalu bertolak belakang dengan jangkauan (reach)." },
      { left: "Information Density", right: "Meningkatnya jumlah, akurasi, dan ketepatan waktu informasi yang tersedia bagi semua pihak", note: "Mendorong transparansi harga sekaligus memungkinkan price discrimination." }
    ],
    reference: "Bab 10 (Laudon) · 10.1 Eight Unique Features · Study Guide hal. 18 · Slide hal. 41–44"
  },
  {
    id: "MJ-05",
    type: "match",
    chapter: "Bab 10",
    chapterTitle: "E-Commerce: Digital Markets, Digital Goods",
    difficulty: "Intermediate",
    question: "Jodohkan model pendapatan (Revenue Models) E-Commerce berikut dengan mekanismenya:",
    pairs: [
      { left: "Subscription Model", right: "Pengguna membayar biaya rutin (bulanan/tahunan) untuk mengakses konten atau layanan", note: "Contoh: Netflix, Spotify Premium, koran digital berbayar." },
      { left: "Freemium Model", right: "Menawarkan layanan dasar secara gratis, lalu mengenakan biaya untuk fitur premium", note: "Menarik basis pengguna besar dulu sebelum konversi ke berbayar." },
      { left: "Transaction Fee Model", right: "Memperoleh komisi dari setiap transaksi jual-beli yang difasilitasi platform", note: "Contoh: marketplace atau pialang saham online." },
      { left: "Affiliate Model", right: "Menerima biaya rujukan (referral fee) saat mengarahkan pengunjung ke situs mitra yang bertransaksi", note: "Banyak digunakan blog review, influencer, dan situs pembanding harga." }
    ],
    reference: "Bab 10 (Laudon) · 10.1 Revenue Models · Study Guide hal. 20 · Slide hal. 53–54"
  },
  {
    id: "MJ-06",
    type: "match",
    chapter: "Bab 10",
    chapterTitle: "E-Commerce: Digital Markets, Digital Goods",
    difficulty: "Intermediate",
    question: "Jodohkan konsep E-Commerce B2B & M-Commerce berikut dengan definisi tepatnya:",
    pairs: [
      { left: "EDI (Electronic Data Interchange)", right: "Pertukaran dokumen transaksi bisnis standar (invoice, PO) komputer-ke-komputer antar organisasi", note: "Memangkas kertas dan kesalahan input manual antar mitra dagang." },
      { left: "Private Industrial Network", right: "Jaringan web privat milik perusahaan besar yang menghubungkan pemasok & mitra terpilih", note: "Fokus pada kolaborasi rantai pasok jangka panjang." },
      { left: "Exchange (B2B)", right: "Pasar digital pihak ketiga independen yang mempertemukan banyak pembeli & pemasok untuk pembelian spot", note: "Umumnya fokus pada barang komoditas dan transaksi jangka pendek." },
      { left: "Geosocial Service", right: "Layanan berbasis lokasi (LBS) yang memberi tahu pengguna di mana teman-teman mereka berada", note: "Salah satu dari 3 kategori LBS pada M-Commerce selain geoadvertising & geoinformation." }
    ],
    reference: "Bab 10 (Laudon) · 10.3–10.4 B2B & M-Commerce · Study Guide hal. 21–22 · Slide hal. 59–67"
  },
  {
    id: "MJ-07",
    type: "match",
    chapter: "Bab 11",
    chapterTitle: "Managing Knowledge & AI",
    difficulty: "Basic",
    question: "Jodohkan konsep fundamental Knowledge Management (KM) berikut dengan penjelasannya:",
    pairs: [
      { left: "Tacit Knowledge", right: "Pengetahuan informal dan intuisi yang tersimpan di benak individu serta belum terdokumentasi", note: "Contoh: keahlian pakar membaca masalah dari pengalaman bertahun-tahun." },
      { left: "Explicit Knowledge", right: "Pengetahuan yang telah dikodifikasi dan didokumentasikan secara tertulis maupun digital", note: "Contoh: buku panduan SOP, laporan riset, database kebijakan." },
      { left: "Enterprise Content Management (ECM)", right: "Sistem KM enterprise untuk menyimpan, mengindeks, dan mengambil dokumen terstruktur & semistruktur", note: "Memakai skema taksonomi agar dokumen mudah dicari ulang." },
      { left: "Knowledge Work Systems (KWS)", right: "Sistem khusus (seperti CAD dan VR) yang membantu ilmuwan/insinyur menciptakan pengetahuan baru", note: "Berbeda dari Enterprise-wide KMS yang mengelola pengetahuan yang sudah ada." }
    ],
    reference: "Bab 11 (Laudon) · 11.1–11.2 KM & Tipe KMS · Study Guide hal. 23–26 · Slide hal. 82–96"
  },
  {
    id: "MJ-08",
    type: "match",
    chapter: "Bab 11",
    chapterTitle: "Managing Knowledge & AI",
    difficulty: "Intermediate",
    question: "Jodohkan teknik Artificial Intelligence (AI) berikut dengan cara kerjanya:",
    pairs: [
      { left: "Expert Systems", right: "Menangkap keahlian pakar dalam aturan IF-THEN (knowledge base) dan menalarnya via inference engine", note: "Cocok untuk masalah diagnostik dan aturan bisnis yang jelas." },
      { left: "Neural Networks / Deep Learning", right: "Menemukan pola kompleks dari data masif melalui lapisan input, hidden layer berbobot, dan output", note: "Sangat kuat untuk deteksi fraud, citra, dan suara." },
      { left: "Genetic Algorithms", right: "Menemukan solusi optimal melalui mekanisme evolusi: inheritance, mutation, selection, dan crossover", note: "Digunakan untuk masalah optimasi kombinatorial kompleks." },
      { left: "Intelligent Agents", right: "Program otonom yang bekerja di latar belakang menjalankan tugas spesifik berulang atas nama pengguna", note: "Contoh di slide: simulasi rantai pasok Procter & Gamble (P&G)." }
    ],
    reference: "Bab 11 (Laudon) · 11.3 Intelligent Techniques & AI · Study Guide hal. 27–29 · Slide hal. 101–115"
  },
  {
    id: "MJ-09",
    type: "match",
    chapter: "Bab 12",
    chapterTitle: "Enhancing Decision Making",
    difficulty: "Basic",
    question: "Jodohkan jenis sistem pendukung keputusan berikut dengan target pengguna dan fungsinya:",
    pairs: [
      { left: "MIS (Management Information Systems)", right: "Menyediakan laporan rutin terjadwal dan exception reports bagi manajemen menengah", note: "Mendukung keputusan terstruktur hingga sebagian semistruktur." },
      { left: "DSS (Decision-Support Systems)", right: "Mendukung keputusan semistruktur unik lewat pemodelan what-if, sensitivity analysis, dan pivot table", note: "Menjawab pertanyaan analitis non-rutin manajemen menengah." },
      { left: "ESS (Executive Support Systems)", right: "Menyediakan dashboard kinerja strategis (Balanced Scorecard & BPM) bagi manajemen senior", note: "Menggabungkan data internal dan eksternal untuk keputusan tak terstruktur." },
      { left: "GDSS (Group Decision-Support Systems)", right: "Sistem interaktif berbasis komputer yang memfasilitasi pemecahan masalah tak terstruktur oleh tim", note: "Mendukung brainstorming, pemungutan suara, dan prioritas kelompok." }
    ],
    reference: "Bab 12 (Laudon) · 12.4–12.6 MIS, DSS, ESS, GDSS · Study Guide hal. 34–35 · Slide hal. 142–151"
  },
  {
    id: "MJ-10",
    type: "match",
    chapter: "Bab 12",
    chapterTitle: "Enhancing Decision Making",
    difficulty: "Intermediate",
    question: "Jodohkan empat tahap pengambilan keputusan (Herbert Simon) berikut dengan aktivitasnya:",
    pairs: [
      { left: "Intelligence", right: "Menemukan, mengidentifikasi, dan memahami masalah yang sedang terjadi dalam organisasi", note: "Tahap 1: menjawab 'Apa masalahnya dan di mana letaknya?'." },
      { left: "Design", right: "Mengidentifikasi, merancang, dan mengeksplorasi berbagai alternatif solusi yang mungkin", note: "Tahap 2: menjawab 'Solusi apa saja yang tersedia?'." },
      { left: "Choice", right: "Memilih satu alternatif terbaik di antara berbagai kandidat solusi yang telah dirancang", note: "Tahap 3: mempertimbangkan dampak, biaya, dan risiko tiap opsi." },
      { left: "Implementation", right: "Menjalankan solusi terpilih di lapangan serta memantau seberapa baik kinerjanya", note: "Tahap 4: memastikan solusi benar-benar bekerja dan memberi umpan balik." }
    ],
    reference: "Bab 12 (Laudon) · 12.1 Proses Pengambilan Keputusan · Study Guide hal. 31–32 · Slide hal. 126–127"
  },
  {
    id: "MJ-11",
    type: "match",
    chapter: "Bab 13",
    chapterTitle: "Building Information Systems",
    difficulty: "Basic",
    question: "Jodohkan empat strategi konversi (Conversion Strategies) sistem informasi berikut:",
    pairs: [
      { left: "Parallel Strategy", right: "Menjalankan sistem lama dan baru bersamaan hingga sistem baru terbukti aman (paling aman, paling mahal)", note: "Memberikan jaring pengaman penuh jika sistem baru gagal." },
      { left: "Direct Cutover", right: "Menghentikan sistem lama dan langsung beralih penuh ke sistem baru pada hari tertentu (risiko tertinggi)", note: "Biaya awal murah tetapi sangat berbahaya jika ada bug fatal." },
      { left: "Pilot Study", right: "Memperkenalkan sistem baru hanya pada satu area terbatas (satu cabang/unit) untuk diuji terlebih dahulu", note: "Jika berhasil di unit pilot, baru diperluas ke seluruh organisasi." },
      { left: "Phased Approach", right: "Memperkenalkan sistem baru secara bertahap menurut fungsi modul atau menurut unit organisasi", note: "Mengurangi guncangan perubahan bagi pengguna secara progresif." }
    ],
    reference: "Bab 13 (Laudon) · 13.2 Core Activities (Conversion) · Study Guide hal. 39–40 · Slide hal. 178"
  },
  {
    id: "MJ-12",
    type: "match",
    chapter: "Bab 13",
    chapterTitle: "Building Information Systems",
    difficulty: "Intermediate",
    question: "Jodohkan pendekatan pembangunan sistem modern berikut dengan karakteristik utamanya:",
    pairs: [
      { left: "Prototyping", right: "Membangun versi eksperimental secara cepat dan murah untuk dievaluasi iteratif bersama pengguna", note: "Ideal saat kebutuhan antarmuka pengguna belum pasti." },
      { left: "RAD (Rapid Application Development)", right: "Mempercepat pembuatan sistem lewat visual programming, komponen siap pakai, dan kerja sama erat user", note: "Sering dipadukan dengan sesi Joint Application Design (JAD)." },
      { left: "Agile Development", right: "Memecah proyek besar menjadi sub-proyek kecil berdurasi singkat (iterasi/sprint) dengan rilis berkelanjutan", note: "Menekankan komunikasi tatap muka dan adaptasi cepat terhadap perubahan." },
      { left: "Low-Code / No-Code", right: "Memungkinkan pembuatan aplikasi cepat via pemodelan visual grafis dengan sedikit atau tanpa coding manual", note: "No-code berisiko fungsionalitas terbatas & kurang pengawasan manajemen TI." }
    ],
    reference: "Bab 13 (Laudon) · 13.4–13.5 Alternatif Pembangunan Sistem · Study Guide hal. 41–44 · Slide hal. 191–210"
  },
  {
    id: "MJ-13",
    type: "match",
    chapter: "Bab 13",
    chapterTitle: "Building Information Systems",
    difficulty: "Intermediate",
    question: "Jodohkan empat tingkat perubahan organisasi berbasis TI berikut dengan contoh/cirinya:",
    pairs: [
      { left: "Automation", right: "Mengotomatisasi tugas rutin manual agar lebih cepat dan efisien (risiko & return paling rendah)", note: "Contoh: mengubah pencatatan gaji manual menjadi sistem komputer." },
      { left: "Rationalization of Procedures", right: "Merampingkan Standard Operating Procedures (SOP) dan menghapus hambatan alur kerja rutin", note: "Sering diterapkan bersama program TQM dan Six Sigma." },
      { left: "Business Process Redesign (BPR)", right: "Menganalisis, menyederhanakan, dan mendesain ulang proses bisnis secara radikal", note: "Berpotensi return tinggi namun tingkat kegagalan mencapai 70% jika gagal kelola perubahan." },
      { left: "Paradigm Shift", right: "Memikirkan ulang hakikat bisnis dan menciptakan model bisnis baru secara total (risiko & return tertinggi)", note: "Mengubah sifat dasar organisasi dan cara perusahaan bersaing." }
    ],
    reference: "Bab 13 (Laudon) · 13.1 Perubahan Organisasi · Study Guide hal. 36–37 · Slide hal. 159–161"
  },
  {
    id: "MJ-14",
    type: "match",
    chapter: "Bab 14 & V3",
    chapterTitle: "Managing Projects (Laudon 14 & Valacich 3)",
    difficulty: "Intermediate",
    question: "Jodohkan metode seleksi dan penilaian proyek sistem informasi berikut dengan fungsinya:",
    pairs: [
      { left: "Portfolio Analysis", right: "Memetakan seluruh proyek organisasi pada matriks Risiko vs Potensi Manfaat untuk menyeimbangkan portofolio", note: "Membantu menghindari proyek berisiko tinggi tetapi manfaat rendah." },
      { left: "Scoring Model", right: "Menilai berbagai alternatif sistem menggunakan bobot kriteria dikalikan skor masing-masing opsi", note: "Efektif saat ada banyak kriteria kualitatif & kuantitatif sekaligus." },
      { left: "Capital Budgeting (NPV / IRR / Payback)", right: "Mengukur kelayakan investasi proyek berdasarkan arus kas masuk dan arus kas keluar (tangible)", note: "Terbatas karena sulit menangkap manfaat intangible." },
      { left: "ROPM (Real Options Pricing Models)", right: "Menilai proyek TI yang tidak pasti dengan memberi fleksibilitas menunda, memperluas, atau menghentikan bertahap", note: "Diadaptasi dari konsep opsi saham di bidang keuangan." }
    ],
    reference: "Bab 14 (Laudon) · Selecting Projects & Business Value · Study Guide hal. 48–50 · Slide hal. 224–229"
  },
  {
    id: "MJ-15",
    type: "match",
    chapter: "Bab 14 & V3",
    chapterTitle: "Managing Projects (Laudon 14 & Valacich 3)",
    difficulty: "Intermediate",
    question: "Jodohkan artefak dan alat utama manajemen proyek menurut Valacich & George Bab 3:",
    pairs: [
      { left: "Project Charter", right: "Dokumen ringkas resmi yang mengesahkan dimulainya proyek, tujuan, ruang lingkup, dan manajer proyek", note: "Disusun pada fase awal perencanaan/inisiasi agar semua pihak sepakat." },
      { left: "Work Breakdown Structure (WBS)", right: "Dekomposisi proyek besar menjadi tugas-tugas kerja kecil yang dapat dikelola, diestimasi, dan dijadwalkan", note: "Dasar penyusunan Gantt Chart dan Network Diagram." },
      { left: "Gantt Chart", right: "Representasi grafis batang horizontal yang menonjolkan durasi waktu, jadwal, dan progres tiap tugas", note: "Mudah dibaca untuk memantau kemajuan aktual vs rencana." },
      { left: "Network Diagram (PERT/CPM)", right: "Diagram alur aktivitas yang menonjolkan ketergantungan (predecessor), slack time, dan jalur kritis (critical path)", note: "Paling kuat untuk melihat dampak keterlambatan satu tugas ke proyek total." }
    ],
    reference: "Valacich & George Bab 3 · Project Planning & Scheduling · Study Guide hal. 51–55 · Slide hal. 262–281"
  }
];
