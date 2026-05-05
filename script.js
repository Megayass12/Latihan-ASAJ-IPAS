const questions = [
  // ─── MAKHLUK HIDUP & LINGKUNGAN ───
  {
    topic: "Makhluk Hidup & Lingkungan",
    text: "Proses fotosintesis pada tumbuhan menghasilkan...",
    options: ["Karbon dioksida dan air", "Oksigen dan glukosa", "Nitrogen dan protein", "Hidrogen dan mineral"],
    answer: 1,
    explanation: "Fotosintesis adalah proses pembuatan makanan oleh tumbuhan menggunakan cahaya matahari, CO₂, dan air. Hasilnya adalah oksigen (O₂) dan glukosa (C₆H₁₂O₆)."
  },
  {
    topic: "Makhluk Hidup & Lingkungan",
    text: "Hubungan antara ikan badut (clownfish) dan anemon laut di mana keduanya saling menguntungkan disebut...",
    options: ["Parasitisme", "Komensalisme", "Mutualisme", "Predasi"],
    answer: 2,
    explanation: "Mutualisme adalah hubungan antara dua makhluk hidup yang saling menguntungkan. Ikan badut mendapat perlindungan dari anemon, sedangkan anemon mendapat sisa makanan dari ikan badut."
  },
  {
    topic: "Makhluk Hidup & Lingkungan",
    text: "Berikut ini yang BUKAN merupakan ciri-ciri makhluk hidup adalah...",
    options: ["Bernapas", "Bergerak", "Berkarat", "Tumbuh dan berkembang"],
    answer: 2,
    explanation: "Berkarat adalah sifat benda mati (logam). Ciri makhluk hidup antara lain: bernapas, bergerak, tumbuh, berkembang biak, peka terhadap rangsang, dan memerlukan makanan."
  },
  {
    topic: "Makhluk Hidup & Lingkungan",
    text: "Dalam rantai makanan: rumput → belalang → katak → ular → elang, organisme yang berperan sebagai produsen adalah...",
    options: ["Belalang", "Katak", "Rumput", "Elang"],
    answer: 2,
    explanation: "Produsen adalah organisme yang dapat membuat makanannya sendiri melalui fotosintesis, yaitu tumbuhan hijau. Dalam rantai makanan tersebut, rumput berperan sebagai produsen."
  },
  {
    topic: "Makhluk Hidup & Lingkungan",
    text: "Metamorfosis sempurna ditunjukkan oleh hewan...",
    options: ["Belalang dan jangkrik", "Kupu-kupu dan nyamuk", "Kecoa dan capung", "Udang dan kepiting"],
    answer: 1,
    explanation: "Metamorfosis sempurna (holometabola) memiliki 4 tahap: telur → larva → pupa → imago. Contohnya kupu-kupu dan nyamuk. Belalang mengalami metamorfosis tidak sempurna."
  },
  {
    topic: "Makhluk Hidup & Lingkungan",
    text: "Daun yang berwarna kekuningan dan rontok pada musim kemarau merupakan bentuk adaptasi tumbuhan yang disebut...",
    options: ["Hibernasi", "Estivasi", "Kuncup daun", "Meranggas"],
    answer: 3,
    explanation: "Meranggas adalah adaptasi tumbuhan dengan cara menggugurkan daunnya di musim kemarau untuk mengurangi penguapan air, contohnya pohon jati dan pohon mahoni."
  },

  // ─── SISTEM TUBUH MANUSIA ───
  {
    topic: "Sistem Tubuh Manusia",
    text: "Organ yang berfungsi menyaring darah dan menghasilkan urine adalah...",
    options: ["Hati", "Ginjal", "Limpa", "Pankreas"],
    answer: 1,
    explanation: "Ginjal berfungsi sebagai organ ekskresi yang menyaring darah untuk membuang zat sisa metabolisme (urea) dan menghasilkan urine."
  },
  {
    topic: "Sistem Tubuh Manusia",
    text: "Urutan peredaran darah besar yang benar adalah...",
    options: [
      "Jantung → paru-paru → jantung → seluruh tubuh",
      "Jantung → seluruh tubuh → jantung → paru-paru",
      "Jantung (bilik kiri) → seluruh tubuh → jantung (serambi kanan)",
      "Jantung (bilik kanan) → paru-paru → jantung (serambi kiri)"
    ],
    answer: 2,
    explanation: "Peredaran darah besar: bilik kiri → aorta → seluruh tubuh → vena cava → serambi kanan. Peredaran darah kecil: bilik kanan → paru-paru → serambi kiri."
  },
  {
    topic: "Sistem Tubuh Manusia",
    text: "Vitamin yang larut dalam lemak dan berperan menjaga kesehatan mata adalah...",
    options: ["Vitamin B12", "Vitamin C", "Vitamin A", "Vitamin K"],
    answer: 2,
    explanation: "Vitamin A (retinol) berperan penting untuk kesehatan mata, terutama untuk penglihatan di tempat gelap. Kekurangan vitamin A dapat menyebabkan rabun senja."
  },
  {
    topic: "Sistem Tubuh Manusia",
    text: "Bagian gigi yang berfungsi untuk merobek makanan adalah...",
    options: ["Gigi seri", "Gigi taring", "Gigi geraham kecil", "Gigi geraham besar"],
    answer: 1,
    explanation: "Gigi taring (caninus) berbentuk runcing dan berfungsi untuk merobek atau mengoyak makanan."
  },
  {
    topic: "Sistem Tubuh Manusia",
    text: "Hormon yang mengatur kadar gula darah dalam tubuh dihasilkan oleh...",
    options: ["Hati", "Ginjal", "Pankreas", "Kelenjar tiroid"],
    answer: 2,
    explanation: "Pankreas menghasilkan hormon insulin yang berfungsi menurunkan kadar gula darah dan glukagon yang meningkatkan kadar gula darah."
  },
  {
    topic: "Sistem Tubuh Manusia",
    text: "Sistem pernapasan manusia dimulai dari...",
    options: ["Tenggorokan", "Paru-paru", "Rongga hidung", "Bronkus"],
    answer: 2,
    explanation: "Udara masuk melalui rongga hidung terlebih dahulu, kemudian ke faring, laring, trakea, bronkus, bronkiolus, dan akhirnya ke alveolus di paru-paru."
  },

  // ─── BUMI & ALAM SEMESTA ───
  {
    topic: "Bumi & Alam Semesta",
    text: "Lapisan atmosfer yang berfungsi menyerap radiasi ultraviolet dari matahari adalah...",
    options: ["Troposfer", "Stratosfer", "Mesosfer", "Termosfer"],
    answer: 1,
    explanation: "Stratosfer mengandung lapisan ozon (O₃) yang berperan menyerap sebagian besar radiasi ultraviolet berbahaya dari matahari."
  },
  {
    topic: "Bumi & Alam Semesta",
    text: "Peristiwa gerhana matahari terjadi ketika...",
    options: [
      "Bumi berada di antara Matahari dan Bulan",
      "Bulan berada di antara Matahari dan Bumi",
      "Matahari berada di antara Bumi dan Bulan",
      "Bumi dan Bulan sejajar dengan bintang lain"
    ],
    answer: 1,
    explanation: "Gerhana matahari terjadi saat Bulan berada di antara Matahari dan Bumi, sehingga bayangan Bulan jatuh ke permukaan Bumi dan sebagian wilayah tidak mendapat cahaya matahari."
  },
  {
    topic: "Bumi & Alam Semesta",
    text: "Rotasi bumi mengakibatkan terjadinya...",
    options: [
      "Pergantian musim",
      "Perbedaan lamanya siang dan malam",
      "Gerak semu harian matahari",
      "Pasang surut air laut"
    ],
    answer: 2,
    explanation: "Rotasi bumi (perputaran bumi pada sumbunya) mengakibatkan gerak semu harian matahari (seolah matahari bergerak dari timur ke barat), pergantian siang dan malam."
  },
  {
    topic: "Bumi & Alam Semesta",
    text: "Batuan yang terbentuk dari magma yang mendingin disebut batuan...",
    options: ["Sedimen", "Metamorf", "Beku", "Kapur"],
    answer: 2,
    explanation: "Batuan beku (igneous rock) terbentuk dari magma atau lava yang mendingin dan mengeras. Contoh: granit (beku dalam) dan basalt (beku luar)."
  },
  {
    topic: "Bumi & Alam Semesta",
    text: "Angin muson barat di Indonesia membawa musim...",
    options: ["Kemarau", "Hujan", "Pancaroba", "Salju"],
    answer: 1,
    explanation: "Angin muson barat bertiup dari Asia ke Australia (Oktober–April) melewati Samudra Hindia sehingga membawa banyak uap air dan menyebabkan musim hujan di Indonesia."
  },
  {
    topic: "Bumi & Alam Semesta",
    text: "Planet yang dikenal sebagai planet merah adalah...",
    options: ["Venus", "Jupiter", "Mars", "Saturnus"],
    answer: 2,
    explanation: "Mars disebut planet merah karena permukaannya banyak mengandung oksida besi (karat) yang memberikan warna kemerahan."
  },

  // ─── ENERGI & PERUBAHAN ───
  {
    topic: "Energi & Perubahan",
    text: "Perubahan energi yang terjadi pada panel surya adalah...",
    options: [
      "Energi listrik → energi cahaya",
      "Energi kimia → energi listrik",
      "Energi cahaya → energi listrik",
      "Energi panas → energi cahaya"
    ],
    answer: 2,
    explanation: "Panel surya (sel fotovoltaik) mengubah energi cahaya matahari menjadi energi listrik melalui efek fotoelektrik."
  },
  {
    topic: "Energi & Perubahan",
    text: "Sumber energi terbarukan yang berasal dari panas bumi disebut...",
    options: ["Energi angin", "Energi geotermal", "Energi biogas", "Energi nuklir"],
    answer: 1,
    explanation: "Energi geotermal (panas bumi) adalah energi yang berasal dari panas di dalam bumi. Indonesia memiliki banyak sumber energi geotermal karena banyaknya gunung berapi."
  },
  {
    topic: "Energi & Perubahan",
    text: "Bunyi tidak dapat merambat melalui...",
    options: ["Air", "Besi", "Udara", "Ruang hampa"],
    answer: 3,
    explanation: "Bunyi memerlukan medium (perantara) untuk merambat. Bunyi tidak dapat merambat di ruang hampa karena tidak ada partikel materi yang dapat dijadikan medium perambatan."
  },
  {
    topic: "Energi & Perubahan",
    text: "Cermin yang digunakan pada kaca spion kendaraan bermotor adalah cermin...",
    options: ["Datar", "Cekung", "Cembung", "Silinder"],
    answer: 2,
    explanation: "Cermin cembung digunakan pada kaca spion karena menghasilkan bayangan yang lebih kecil namun mencakup sudut pandang yang lebih luas, sehingga membantu pengemudi melihat area lebih besar."
  },
  {
    topic: "Energi & Perubahan",
    text: "Rangkaian listrik yang memiliki lebih dari satu jalur untuk aliran arus listrik disebut...",
    options: ["Rangkaian seri", "Rangkaian paralel", "Rangkaian campuran", "Rangkaian terbuka"],
    answer: 1,
    explanation: "Rangkaian paralel memiliki lebih dari satu cabang jalur arus. Jika satu komponen rusak, komponen lain tetap menyala. Rangkaian ini digunakan di instalasi listrik rumah."
  },
  {
    topic: "Energi & Perubahan",
    text: "Magnet yang dibuat dengan cara mengalirkan arus listrik disebut...",
    options: ["Magnet alam", "Magnet buatan", "Elektromagnet", "Magnet permanen"],
    answer: 2,
    explanation: "Elektromagnet adalah magnet yang dibuat dengan mengalirkan arus listrik melalui kumparan kawat yang dililitkan pada inti besi. Sifat magnetnya dapat dihidupkan dan dimatikan."
  },

  // ─── MATERI & PERUBAHANNYA ───
  {
    topic: "Materi & Perubahannya",
    text: "Perubahan wujud dari cair menjadi gas disebut...",
    options: ["Kondensasi", "Membeku", "Menguap", "Menyublim"],
    answer: 2,
    explanation: "Menguap (evaporasi) adalah perubahan wujud zat dari cair menjadi gas/uap karena mendapat energi panas. Contoh: air yang dipanaskan menjadi uap."
  },
  {
    topic: "Materi & Perubahannya",
    text: "Perubahan kimia ditandai dengan...",
    options: [
      "Perubahan bentuk tanpa mengubah sifat zat",
      "Terbentuknya zat baru yang berbeda sifatnya",
      "Perubahan warna tanpa menghasilkan zat baru",
      "Perubahan ukuran tanpa reaksi kimia"
    ],
    answer: 1,
    explanation: "Perubahan kimia menghasilkan zat baru yang sifatnya berbeda dari zat asal. Ciri-cirinya: perubahan warna, terbentuk gas, endapan, atau energi (sulit kembali ke wujud semula)."
  },
  {
    topic: "Materi & Perubahannya",
    text: "Logam yang paling ringan dan banyak digunakan untuk membuat badan pesawat terbang adalah...",
    options: ["Besi", "Tembaga", "Aluminium", "Timah"],
    answer: 2,
    explanation: "Aluminium banyak digunakan dalam industri penerbangan karena sifatnya yang ringan (massa jenisnya kecil), kuat, dan tahan korosi."
  },
  {
    topic: "Materi & Perubahannya",
    text: "Proses pemisahan campuran berdasarkan perbedaan titik didihnya disebut...",
    options: ["Filtrasi", "Distilasi", "Kristalisasi", "Sublimasi"],
    answer: 1,
    explanation: "Distilasi (penyulingan) adalah cara memisahkan campuran berdasarkan perbedaan titik didih zat-zatnya. Contoh: pemurnian air laut menjadi air tawar."
  },
  {
    topic: "Materi & Perubahannya",
    text: "Bahan yang bersifat isolator listrik yang baik adalah...",
    options: ["Tembaga", "Besi", "Plastik", "Aluminium"],
    answer: 2,
    explanation: "Isolator adalah bahan yang tidak dapat menghantarkan listrik. Plastik, kayu, karet, dan kaca adalah contoh isolator. Tembaga, besi, dan aluminium adalah konduktor."
  },

  // ─── TEKNOLOGI & MASYARAKAT ───
  {
    topic: "Teknologi & Masyarakat",
    text: "Penyakit yang disebabkan oleh kekurangan vitamin C adalah...",
    options: ["Rakitis", "Skorbut", "Beri-beri", "Anemia"],
    answer: 1,
    explanation: "Skorbut (scurvy) disebabkan oleh kekurangan vitamin C. Gejalanya antara lain gusi berdarah, luka sulit sembuh, dan tubuh mudah memar."
  },
  {
    topic: "Teknologi & Masyarakat",
    text: "Pencemaran udara yang disebabkan oleh asap kendaraan bermotor menghasilkan gas berbahaya, yaitu...",
    options: ["Oksigen (O₂)", "Nitrogen (N₂)", "Karbon monoksida (CO)", "Argon (Ar)"],
    answer: 2,
    explanation: "Pembakaran bahan bakar kendaraan bermotor yang tidak sempurna menghasilkan gas karbon monoksida (CO) yang berbahaya karena dapat mengikat hemoglobin dalam darah."
  },
  {
    topic: "Teknologi & Masyarakat",
    text: "Kegiatan pertanian yang menggunakan teknologi pengairan untuk lahan kering disebut...",
    options: ["Irigasi", "Hidroponik", "Terasering", "Drainase"],
    answer: 0,
    explanation: "Irigasi adalah sistem pengairan buatan untuk menyalurkan air dari sumbernya ke lahan pertanian. Teknologi ini sangat membantu pertanian di lahan kering."
  },
  {
    topic: "Teknologi & Masyarakat",
    text: "Kegiatan berikut yang dapat menyebabkan terjadinya banjir adalah...",
    options: [
      "Membuat sengkedan di lereng bukit",
      "Membuang sampah di sungai",
      "Menanam pohon di tepi sungai",
      "Membuat biopori di halaman"
    ],
    answer: 1,
    explanation: "Membuang sampah di sungai menyebabkan aliran sungai tersumbat sehingga air meluap ke daratan (banjir). Sengkedan, menanam pohon, dan biopori justru mencegah banjir."
  },
  {
    topic: "Teknologi & Masyarakat",
    text: "Teknologi yang digunakan untuk mengetahui kondisi dalam tubuh tanpa pembedahan menggunakan gelombang suara frekuensi tinggi disebut...",
    options: ["Rontgen (X-ray)", "USG (Ultrasonografi)", "MRI", "CT Scan"],
    answer: 1,
    explanation: "USG (Ultrasonografi) menggunakan gelombang suara berfrekuensi tinggi (ultrasonik) yang dipantulkan oleh jaringan tubuh untuk membentuk gambaran organ dalam tanpa radiasi."
  },

  // ─── EKOSISTEM & LINGKUNGAN ───
  {
    topic: "Ekosistem & Lingkungan",
    text: "Hutan hujan tropis di Indonesia memiliki fungsi sebagai 'paru-paru dunia' karena...",
    options: [
      "Hutan menghasilkan gas karbon dioksida",
      "Hutan menyerap gas karbon dioksida dan menghasilkan oksigen",
      "Hutan menyimpan cadangan air tanah saja",
      "Hutan adalah tempat tinggal hewan langka"
    ],
    answer: 1,
    explanation: "Hutan disebut paru-paru dunia karena tumbuhan di hutan menyerap CO₂ melalui fotosintesis dan menghasilkan O₂ yang diperlukan makhluk hidup untuk bernapas."
  },
  {
    topic: "Ekosistem & Lingkungan",
    text: "Kompos yang dihasilkan dari sampah organik merupakan contoh penerapan prinsip...",
    options: ["Reduce", "Reuse", "Recycle", "Replace"],
    answer: 2,
    explanation: "Membuat kompos dari sampah organik (daun, sisa makanan) merupakan contoh Recycle (mendaur ulang), yaitu mengolah kembali sampah menjadi produk yang bermanfaat."
  },
  {
    topic: "Ekosistem & Lingkungan",
    text: "Peristiwa naiknya permukaan air laut yang mengancam pulau-pulau kecil disebabkan oleh...",
    options: [
      "Terjadinya gempa bumi di dasar laut",
      "Pemanasan global yang mencairkan es di kutub",
      "Angin badai yang kuat",
      "Aktivitas gunung berapi bawah laut"
    ],
    answer: 1,
    explanation: "Pemanasan global menyebabkan suhu bumi meningkat sehingga es di kutub dan gletser mencair. Ini menyebabkan kenaikan permukaan air laut yang mengancam pulau-pulau rendah."
  },
  {
    topic: "Ekosistem & Lingkungan",
    text: "Tumbuhan kantong semar memperoleh nutrisi tambahan dengan cara...",
    options: [
      "Menyerap mineral dari air hujan",
      "Menangkap dan mencerna serangga",
      "Bersimbiosis dengan jamur tanah",
      "Menyerap zat organik dari tanah gambut"
    ],
    answer: 1,
    explanation: "Kantong semar adalah tumbuhan karnivora yang hidup di tanah miskin nitrogen. Ia mendapat nitrogen tambahan dengan cara menangkap dan mencerna serangga yang terperangkap di kantongnya."
  },
  {
    topic: "Ekosistem & Lingkungan",
    text: "Salah satu cara menjaga kelestarian ekosistem laut adalah...",
    options: [
      "Menggunakan bom untuk menangkap ikan",
      "Menggunakan jaring trawl di semua area laut",
      "Tidak membuang limbah pabrik ke laut",
      "Melarang nelayan untuk melaut"
    ],
    answer: 2,
    explanation: "Tidak membuang limbah ke laut adalah cara menjaga kelestarian ekosistem laut. Limbah pabrik mengandung zat beracun yang dapat merusak terumbu karang dan membunuh biota laut."
  },

  // ─── FISIKA DASAR ───
  {
    topic: "Fisika Dasar",
    text: "Alat yang digunakan untuk mengukur suhu benda adalah...",
    options: ["Barometer", "Termometer", "Anemometer", "Higrometer"],
    answer: 1,
    explanation: "Termometer adalah alat ukur suhu. Barometer mengukur tekanan udara, anemometer mengukur kecepatan angin, dan higrometer mengukur kelembapan udara."
  },
  {
    topic: "Fisika Dasar",
    text: "Benda yang tenggelam dalam air memiliki massa jenis yang...",
    options: [
      "Lebih kecil dari air",
      "Sama dengan air",
      "Lebih besar dari air",
      "Tidak ada hubungannya dengan massa jenis"
    ],
    answer: 2,
    explanation: "Benda tenggelam karena massa jenisnya lebih besar dari massa jenis cairan. Benda melayang jika massa jenisnya sama dengan cairan, dan terapung jika lebih kecil."
  },
  {
    topic: "Fisika Dasar",
    text: "Gaya yang bekerja pada benda yang diam di atas meja dan mencegahnya meluncur adalah...",
    options: ["Gaya gravitasi", "Gaya gesek", "Gaya magnet", "Gaya pegas"],
    answer: 1,
    explanation: "Gaya gesek adalah gaya yang timbul akibat dua permukaan bersentuhan. Gaya gesek statis mencegah benda bergerak saat ada gaya yang bekerja padanya."
  },
  {
    topic: "Fisika Dasar",
    text: "Prisma kaca dapat menguraikan cahaya putih menjadi warna-warna pelangi karena cahaya putih bersifat...",
    options: ["Monokromatik", "Polikromatik", "Terpolarisasi", "Koheren"],
    answer: 1,
    explanation: "Cahaya putih bersifat polikromatik (terdiri dari banyak warna). Prisma menguraikan cahaya putih menjadi spektrum warna: merah, jingga, kuning, hijau, biru, nila, ungu."
  }
];
// ─── STATE ───────────────────────────────────────────
let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill(null);
let timerInterval = null;
let timeLeft = 60 * 60; // 60 minutes in seconds
let studentName = "";

// ─── NAVIGATION ──────────────────────────────────────
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// ─── START EXAM ──────────────────────────────────────
function startExam() {
  const nameInput = document.getElementById('student-name').value.trim();
  if (!nameInput) {
    alert('Harap tulis nama kamu terlebih dahulu! 😊');
    return;
  }
  studentName = nameInput;
  document.getElementById('student-label').textContent = studentName;

  userAnswers = new Array(questions.length).fill(null);
  currentQuestion = 0;
  timeLeft = 60 * 60;

  buildNavGrid();
  renderQuestion(0);
  startTimer();
  showPage('page-exam');
}

// ─── TIMER ───────────────────────────────────────────
function startTimer() {
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      finishExam();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const m = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  const s = (timeLeft % 60).toString().padStart(2, '0');
  const el = document.getElementById('timer');
  el.textContent = `${m}:${s}`;
  if (timeLeft <= 300) el.classList.add('danger');
  else el.classList.remove('danger');
}

// ─── BUILD NAV GRID ───────────────────────────────────
function buildNavGrid() {
  const grid = document.getElementById('nav-grid');
  grid.innerHTML = '';
  questions.forEach((_, i) => {
    const btn = document.createElement('button');
    btn.textContent = i + 1;
    btn.className = 'nav-btn';
    btn.onclick = () => goToQuestion(i);
    btn.id = `nav-btn-${i}`;
    grid.appendChild(btn);
  });
  updateNavGrid();
}

function updateNavGrid() {
  questions.forEach((_, i) => {
    const btn = document.getElementById(`nav-btn-${i}`);
    if (!btn) return;
    btn.className = 'nav-btn';
    if (userAnswers[i] !== null) btn.classList.add('answered');
    if (i === currentQuestion) btn.classList.add('current');
  });
}

// ─── RENDER QUESTION ──────────────────────────────────
function renderQuestion(index) {
  currentQuestion = index;
  const q = questions[index];

  document.getElementById('q-number').textContent = `Soal ${index + 1} / ${questions.length}`;
  document.getElementById('q-topic').textContent = q.topic;
  document.getElementById('q-text').textContent = q.text;

  const optContainer = document.getElementById('q-options');
  optContainer.innerHTML = '';

  const labels = ['A', 'B', 'C', 'D'];
  q.options.forEach((opt, i) => {
    const div = document.createElement('div');
    div.className = 'option' + (userAnswers[index] === i ? ' selected' : '');
    div.onclick = () => selectAnswer(i);
    div.innerHTML = `<span class="opt-label">${labels[i]}</span><span class="opt-text">${opt}</span>`;
    optContainer.appendChild(div);
  });

  document.getElementById('btn-prev').disabled = index === 0;
  document.getElementById('btn-next').textContent =
    index === questions.length - 1 ? 'Selesai ✓' : 'Selanjutnya ▶';

  updateNavGrid();
  // animate card
  const card = document.getElementById('question-card');
  card.classList.remove('slide-in');
  void card.offsetWidth;
  card.classList.add('slide-in');
}

// ─── SELECT ANSWER ────────────────────────────────────
function selectAnswer(optionIndex) {
  userAnswers[currentQuestion] = optionIndex;
  renderQuestion(currentQuestion);
}

// ─── PREV / NEXT ──────────────────────────────────────
function prevQuestion() {
  if (currentQuestion > 0) renderQuestion(currentQuestion - 1);
}

function nextQuestion() {
  if (currentQuestion < questions.length - 1) {
    renderQuestion(currentQuestion + 1);
  } else {
    finishExam();
  }
}

function goToQuestion(i) {
  renderQuestion(i);
}

// ─── FINISH EXAM ──────────────────────────────────────
function finishExam() {
  const unanswered = userAnswers.filter(a => a === null).length;
  if (unanswered > 0) {
    const go = confirm(`Masih ada ${unanswered} soal yang belum dijawab. Yakin ingin mengumpulkan?`);
    if (!go) return;
  }
  clearInterval(timerInterval);
  showResults();
}

// ─── SHOW RESULTS ─────────────────────────────────────
function showResults() {
  let correct = 0, wrong = 0, empty = 0;

  questions.forEach((q, i) => {
    if (userAnswers[i] === null) empty++;
    else if (userAnswers[i] === q.answer) correct++;
    else wrong++;
  });

  const score = Math.round((correct / questions.length) * 100);

  document.getElementById('result-name').textContent = `Nama: ${studentName}`;
  document.getElementById('score-val').textContent = score;
  document.getElementById('stat-correct').textContent = correct;
  document.getElementById('stat-wrong').textContent = wrong;
  document.getElementById('stat-empty').textContent = empty;

  // Ring animation
  const circumference = 2 * Math.PI * 50; // r=50
  const ring = document.getElementById('ring-fill');
  ring.style.strokeDasharray = circumference;
  ring.style.strokeDashoffset = circumference;
  setTimeout(() => {
    ring.style.strokeDashoffset = circumference - (score / 100) * circumference;
  }, 300);

  // Score color
  if (score >= 80) ring.style.stroke = '#22c55e';
  else if (score >= 60) ring.style.stroke = '#f59e0b';
  else ring.style.stroke = '#ef4444';

  // Emoji & message
  let emoji, msg;
  if (score >= 90) { emoji = '🏆'; msg = 'Luar biasa! Kamu siap menghadapi ASAJ dengan nilai sempurna!'; }
  else if (score >= 80) { emoji = '🎉'; msg = 'Bagus sekali! Terus pertahankan dan pelajari yang masih salah ya!'; }
  else if (score >= 60) { emoji = '👍'; msg = 'Cukup baik! Masih ada yang perlu dipelajari lagi. Semangat!'; }
  else if (score >= 40) { emoji = '📚'; msg = 'Perlu belajar lebih giat lagi ya. Kamu pasti bisa!'; }
  else { emoji = '💪'; msg = 'Jangan menyerah! Pelajari lagi materinya dan coba sekali lagi!'; }

  document.getElementById('result-emoji').textContent = emoji;
  document.getElementById('result-msg').textContent = msg;

  showPage('page-result');
}

// ─── REVIEW ───────────────────────────────────────────
function reviewAnswers() {
  const list = document.getElementById('review-list');
  list.innerHTML = '';
  const labels = ['A', 'B', 'C', 'D'];

  questions.forEach((q, i) => {
    const ua = userAnswers[i];
    const isCorrect = ua === q.answer;
    const isEmpty = ua === null;

    const div = document.createElement('div');
    div.className = `review-item ${isCorrect ? 'rev-correct' : isEmpty ? 'rev-empty' : 'rev-wrong'}`;

    let statusBadge = isCorrect ? '✅ Benar' : isEmpty ? '⬜ Tidak Dijawab' : '❌ Salah';

    div.innerHTML = `
      <div class="rev-header">
        <span class="rev-num">Soal ${i + 1}</span>
        <span class="rev-topic">${q.topic}</span>
        <span class="rev-status">${statusBadge}</span>
      </div>
      <p class="rev-question">${q.text}</p>
      <div class="rev-options">
        ${q.options.map((opt, oi) => {
          let cls = '';
          if (oi === q.answer) cls = 'rev-opt-correct';
          else if (oi === ua && !isCorrect) cls = 'rev-opt-wrong';
          return `<div class="rev-opt ${cls}"><span class="opt-label">${labels[oi]}</span><span>${opt}</span></div>`;
        }).join('')}
      </div>
      <div class="rev-explanation">
        <strong>📝 Penjelasan:</strong> ${q.explanation}
      </div>
    `;
    list.appendChild(div);
  });

  showPage('page-review');
}

function backToResult() {
  showPage('page-result');
}

// ─── RESTART ──────────────────────────────────────────
function restartExam() {
  clearInterval(timerInterval);
  showPage('page-cover');
}