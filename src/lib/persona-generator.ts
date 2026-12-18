import { Question, Survey } from '@/types/survey';

export interface RealisticPersona {
  profile: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  attitudeScore: number; // Continuous 1.5 - 4.8 latent tendency
  age: number;
  gender: 'Laki-laki' | 'Perempuan';
  semester?: string;
  university: string;
  prodi?: string;
  aiFrequency?: string;
}

// Direktori Perguruan Tinggi per Kota / Wilayah di Indonesia
const CITY_CAMPUS_MAP: Array<{ keywords: string[]; campuses: string[] }> = [
  {
    keywords: ['medan', 'sumatera utara', 'sumut'],
    campuses: [
      'Universitas Negeri Medan (UNIMED)',
      'Universitas Sumatera Utara (USU)',
      'Universitas Muhammadiyah Sumatera Utara (UMSU)',
      'Universitas Islam Negeri Sumatera Utara (UINSU)',
      'Universitas HKBP Nommensen',
      'Universitas Prima Indonesia (UNPRI)',
      'Universitas Muslim Nusantara Al-Washliyah',
      'Universitas Quality Medan',
      'Universitas Methodist Indonesia',
      'Universitas Potensi Utama',
    ],
  },
  {
    keywords: ['padang', 'sumatera barat', 'sumbar'],
    campuses: [
      'Universitas Negeri Padang (UNP)',
      'Universitas Andalas (UNAND)',
      'UIN Imam Bonjol Padang',
      'Universitas Bung Hatta',
      'Universitas Muhammadiyah Sumatera Barat',
      'Universitas Ekasakti',
      'Universitas Putra Indonesia YPTK Padang',
    ],
  },
  {
    keywords: ['yogyakarta', 'jogja', 'yogya', 'diy'],
    campuses: [
      'Universitas Negeri Yogyakarta (UNY)',
      'Universitas Gadjah Mada (UGM)',
      'Universitas Ahmad Dahlan (UAD)',
      'UIN Sunan Kalijaga Yogyakarta',
      'Universitas Sanata Dharma (USD)',
      'Universitas Muhammadiyah Yogyakarta (UMY)',
      'Universitas PGRI Yogyakarta (UPY)',
      'Universitas Islam Indonesia (UII)',
    ],
  },
  {
    keywords: ['jakarta', 'jabodetabek', 'dki', 'depok', 'tangerang', 'bekasi', 'bogor'],
    campuses: [
      'Universitas Negeri Jakarta (UNJ)',
      'Universitas Indonesia (UI)',
      'UIN Syarif Hidayatullah Jakarta',
      'Universitas Muhammadiyah Prof. Dr. HAMKA (UHAMKA)',
      'Universitas Terbuka (UT)',
      'Universitas Trisakti',
      'Universitas Tarumanagara (UNTAR)',
      'Universitas Bina Nusantara (BINUS)',
      'IPB University',
    ],
  },
  {
    keywords: ['bandung', 'jawa barat', 'jabar'],
    campuses: [
      'Universitas Pendidikan Indonesia (UPI)',
      'Universitas Padjadjaran (UNPAD)',
      'Institut Teknologi Bandung (ITB)',
      'UIN Sunan Gunung Djati Bandung',
      'Universitas Pasundan (UNPAS)',
      'Universitas Islam Bandung (UNISBA)',
      'Telkom University',
    ],
  },
  {
    keywords: ['surabaya', 'sidoarjo', 'gresik'],
    campuses: [
      'Universitas Negeri Surabaya (UNESA)',
      'Universitas Airlangga (UNAIR)',
      'Institut Teknologi Sepuluh Nopember (ITS)',
      'UIN Sunan Ampel Surabaya',
      'Universitas PGRI Adi Buana Surabaya',
      'Universitas Muhammadiyah Surabaya',
      'Universitas Kristen Petra',
    ],
  },
  {
    keywords: ['malang'],
    campuses: [
      'Universitas Negeri Malang (UM)',
      'Universitas Brawijaya (UB)',
      'Universitas Muhammadiyah Malang (UMM)',
      'UIN Maulana Malik Ibrahim Malang',
      'Universitas Islam Malang (UNISMA)',
    ],
  },
  {
    keywords: ['semarang', 'jawa tengah', 'jateng'],
    campuses: [
      'Universitas Negeri Semarang (UNNES)',
      'Universitas Diponegoro (UNDIP)',
      'UIN Walisongo Semarang',
      'Universitas PGRI Semarang (UPGRIS)',
      'Universitas Muhammadiyah Semarang (UNIMUS)',
      'Universitas Semarang (USM)',
    ],
  },
  {
    keywords: ['solo', 'surakarta'],
    campuses: [
      'Universitas Sebelas Maret (UNS)',
      'Universitas Muhammadiyah Surakarta (UMS)',
      'UIN Raden Mas Said Surakarta',
      'Universitas Slamet Riyadi (UNISRI)',
    ],
  },
  {
    keywords: ['makassar', 'sulawesi selatan', 'sulsel'],
    campuses: [
      'Universitas Negeri Makassar (UNM)',
      'Universitas Hasanuddin (UNHAS)',
      'UIN Alauddin Makassar',
      'Universitas Muhammadiyah Makassar',
      'Universitas Muslim Indonesia (UMI)',
    ],
  },
  {
    keywords: ['palembang', 'sumatera selatan', 'sumsel'],
    campuses: [
      'Universitas Sriwijaya (UNSRI)',
      'UIN Raden Fatah Palembang',
      'Universitas PGRI Palembang',
      'Universitas Muhammadiyah Palembang',
    ],
  },
  {
    keywords: ['aceh', 'banda aceh'],
    campuses: [
      'Universitas Syiah Kuala (USK)',
      'UIN Ar-Raniry Banda Aceh',
      'Universitas Serambi Mekkah',
      'Universitas Muhammadiyah Aceh',
    ],
  },
  {
    keywords: ['pekanbaru', 'riau'],
    campuses: [
      'Universitas Riau (UNRI)',
      'UIN Sultan Syarif Kasim Riau',
      'Universitas Islam Riau (UIR)',
      'Universitas Muhammadiyah Riau (UMRI)',
    ],
  },
  {
    keywords: ['banjarmasin', 'kalimantan'],
    campuses: [
      'Universitas Lambung Mangkurat (ULM)',
      'UIN Antasari Banjarmasin',
      'Universitas Muhammadiyah Banjarmasin',
      'Universitas Mulawarman (UNMUL)',
      'Universitas Tanjungpura (UNTAN)',
    ],
  },
  {
    keywords: ['bali', 'denpasar', 'singaraja'],
    campuses: [
      'Universitas Pendidikan Ganesha (UNDIKSHA)',
      'Universitas Udayana (UNUD)',
      'Universitas Mahasaraswati Denpasar',
      'Universitas Warmadewa',
    ],
  },
  {
    keywords: ['lampung', 'bandar lampung'],
    campuses: [
      'Universitas Lampung (UNILA)',
      'UIN Raden Intan Lampung',
      'Universitas Muhammadiyah Metro',
      'Institut Teknologi Sumatera (ITERA)',
    ],
  },
];

// Pool Nasional Seimbang (jika target kampus dikosongkan)
const NATIONAL_CAMPUS_POOL = [
  'Universitas Negeri Yogyakarta (UNY)',
  'Universitas Pendidikan Indonesia (UPI)',
  'Universitas Negeri Padang (UNP)',
  'Universitas Negeri Medan (UNIMED)',
  'Universitas Sumatera Utara (USU)',
  'Universitas Sebelas Maret (UNS)',
  'Universitas Negeri Semarang (UNNES)',
  'Universitas Negeri Surabaya (UNESA)',
  'Universitas Negeri Malang (UM)',
  'Universitas Negeri Jakarta (UNJ)',
  'Universitas Negeri Makassar (UNM)',
  'Universitas Brawijaya (UB)',
  'Universitas Diponegoro (UNDIP)',
  'Universitas Airlangga (UNAIR)',
  'Universitas Sriwijaya (UNSRI)',
  'Universitas Riau (UNRI)',
  'Universitas Syiah Kuala (USK)',
  'Universitas Lambung Mangkurat (ULM)',
  'Universitas Ahmad Dahlan (UAD)',
  'Universitas Muhammadiyah Surakarta (UMS)',
  'Universitas Muhammadiyah Sumatera Utara (UMSU)',
  'Universitas Muhammadiyah Malang (UMM)',
  'Universitas Sanata Dharma (USD)',
  'Universitas Pendidikan Ganesha (UNDIKSHA)',
  'Universitas Lampung (UNILA)',
];

const PRODI_UMUM = [
  'Pendidikan Guru Sekolah Dasar (PGSD)',
  'Pendidikan Bahasa Inggris',
  'Teknik Informatika',
  'Sistem Informasi',
  'Manajemen',
  'Akuntansi',
  'Psikologi',
  'Ilmu Komunikasi',
  'Pendidikan Matematika',
  'Hukum',
  'Pendidikan Agama Islam',
  'Desain Komunikasi Visual',
];

const APLIKASI_AI_LAINNYA = [
  'Perplexity',
  'Quillbot',
  'NotebookLM',
  'Grammarly',
  'DeepSeek',
  'Poe',
  'Gamma',
  'Blackbox AI',
];

const TUJUAN_AI_LAINNYA = [
  'Cari referensi jurnal',
  'Terjemahin artikel bahasa Inggris',
  'Rapihin tata bahasa tugas',
  'Cari ide bahan presentasi',
  'Bikin ringkasan materi kuliah',
  'Latihan soal sebelum ujian',
];

// Utilitas Matematika Acak Alami (Box-Muller Gaussian & Fisher-Yates Shuffle)
function gaussianRandom(mean = 0, stdev = 1): number {
  const u = 1 - Math.random();
  const v = Math.random();
  const z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  return z * stdev + mean;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickWeighted<T>(items: Array<{ value: T; weight: number }>): T {
  const total = items.reduce((sum, it) => sum + it.weight, 0);
  let r = Math.random() * total;
  for (const it of items) {
    r -= it.weight;
    if (r <= 0) return it.value;
  }
  return items[items.length - 1].value;
}

/**
 * Menentukan daftar kampus tujuan dari input Target Kampus / Kota / Wilayah.
 * - Kosong -> sebaran merata nasional
 * - Nama kota/wilayah (misal: "Medan") -> seluruh kampus di Medan secara merata (tidak dominan satu kampus)
 * - Nama kampus spesifik (misal: "Universitas Negeri Padang") -> 100% dari kampus tersebut
 */
export function resolveCampusPool(targetCampus?: string): {
  mode: 'national' | 'city' | 'specific';
  campuses: string[];
} {
  const raw = (targetCampus || '').trim();
  if (!raw) {
    return { mode: 'national', campuses: NATIONAL_CAMPUS_POOL };
  }

  const lower = raw.toLowerCase();

  // Indikator nama kampus spesifik (bukan kota/provinsi)
  const specificIndicators = [
    'universitas ',
    'institut ',
    'sekolah tinggi',
    'stkip',
    'ikip',
    'politeknik',
    'poltek',
    'akademi',
    'uin ',
    'iain ',
    'stain ',
    'univ ',
    'univ.',
  ];
  const looksSpecific = specificIndicators.some((prefix) => lower.includes(prefix));

  if (!looksSpecific) {
    for (const region of CITY_CAMPUS_MAP) {
      if (region.keywords.some((kw) => lower === kw || lower.includes(kw))) {
        return { mode: 'city', campuses: region.campuses };
      }
    }
  }

  return { mode: 'specific', campuses: [raw] };
}

/**
 * Membagi N responden ke pool kampus secara seimbang dengan sedikit variasi alami
 * agar tidak ada satu kampus yang mendominasi secara tidak wajar, lalu diacak urutannya.
 */
function buildBalancedUniversityAssignments(campuses: string[], count: number): string[] {
  if (campuses.length === 1) {
    return Array.from({ length: count }, () => campuses[0]);
  }

  // Beri bobot sedikit bervariasi (0.85 - 1.15) agar terlihat alami seperti data lapangan, tapi tetap seimbang
  const weights = campuses.map(() => 0.85 + Math.random() * 0.3);
  const totalWeight = weights.reduce((a, b) => a + b, 0);

  const assignments: string[] = [];
  campuses.forEach((campus, idx) => {
    const share = Math.floor((weights[idx] / totalWeight) * count);
    for (let k = 0; k < share; k++) {
      assignments.push(campus);
    }
  });

  while (assignments.length < count) {
    assignments.push(pickRandom(campuses));
  }

  return shuffleArray(assignments.slice(0, count));
}

export function isTeacherSurvey(survey: Survey): boolean {
  const text = `${survey.title || ''} ${survey.description || ''}`.toLowerCase();
  return (
    text.includes('guru') ||
    text.includes('pgsd') ||
    text.includes('sekolah dasar') ||
    text.includes('paud') ||
    text.includes('calon pendidik')
  );
}

export function isStudentSurvey(survey: Survey): boolean {
  const text = `${survey.title || ''} ${survey.description || ''}`.toLowerCase();
  return (
    isTeacherSurvey(survey) ||
    text.includes('mahasiswa') ||
    text.includes('kuliah') ||
    text.includes('perkuliahan') ||
    text.includes('kampus') ||
    text.includes('prodi') ||
    text.includes('semester') ||
    text.includes('skripsi') ||
    text.includes('perguruan tinggi')
  );
}

export function generateContextAwarePersonas(survey: Survey, count: number): RealisticPersona[] {
  const isPGSD = isTeacherSurvey(survey);
  const isMahasiswa = isStudentSurvey(survey);

  const { campuses } = resolveCampusPool(survey.target_campus);
  const universityAssignments = buildBalancedUniversityAssignments(campuses, count);

  const personas: RealisticPersona[] = [];

  for (let i = 0; i < count; i++) {
    // Skor sikap dasar (continuous normal-like, rata-rata 3.45, SD 0.72)
    const attitudeScore = clamp(gaussianRandom(3.45, 0.72), 1.3, 4.85);
    const sentiment: 'positive' | 'neutral' | 'negative' =
      attitudeScore >= 3.65 ? 'positive' : attitudeScore >= 2.75 ? 'neutral' : 'negative';

    const gender: 'Laki-laki' | 'Perempuan' = isPGSD
      ? Math.random() > 0.28
        ? 'Perempuan'
        : 'Laki-laki'
      : Math.random() > 0.45
      ? 'Perempuan'
      : 'Laki-laki';

    const university = universityAssignments[i] || pickRandom(campuses);

    if (isMahasiswa) {
      // Distribusi semester realistis (mayoritas semester menengah)
      const semester = pickWeighted([
        { value: '1–2', weight: 18 },
        { value: '3–4', weight: 30 },
        { value: '5–6', weight: 36 },
        { value: '7 atau lebih', weight: 16 },
      ]);

      // Usia berkorelasi alami dengan semester (tidak seragam flat)
      let age = 20;
      if (semester === '1–2') {
        age = pickWeighted([
          { value: 18, weight: 38 },
          { value: 19, weight: 50 },
          { value: 20, weight: 12 },
        ]);
      } else if (semester === '3–4') {
        age = pickWeighted([
          { value: 19, weight: 32 },
          { value: 20, weight: 52 },
          { value: 21, weight: 16 },
        ]);
      } else if (semester === '5–6') {
        age = pickWeighted([
          { value: 20, weight: 28 },
          { value: 21, weight: 54 },
          { value: 22, weight: 18 },
        ]);
      } else {
        age = pickWeighted([
          { value: 21, weight: 18 },
          { value: 22, weight: 52 },
          { value: 23, weight: 22 },
          { value: 24, weight: 8 },
        ]);
      }

      const prodi = isPGSD ? 'PGSD' : pickRandom(PRODI_UMUM);
      const aiFrequency =
        attitudeScore >= 3.8
          ? pickWeighted([
              { value: 'Sering', weight: 52 },
              { value: 'Setiap hari', weight: 30 },
              { value: 'Kadang-kadang', weight: 18 },
            ])
          : attitudeScore >= 2.8
          ? pickWeighted([
              { value: 'Kadang-kadang', weight: 46 },
              { value: 'Sering', weight: 28 },
              { value: 'Jarang', weight: 22 },
              { value: 'Tidak pernah', weight: 4 },
            ])
          : pickWeighted([
              { value: 'Jarang', weight: 45 },
              { value: 'Kadang-kadang', weight: 32 },
              { value: 'Tidak pernah', weight: 23 },
            ]);

      // Format profil bervariasi secara acak (tidak modulo yang terbaca pola)
      const shortUni = university.match(/\(([^)]+)\)/)?.[1] || university;
      const profileVariants = isPGSD
        ? [
            `Mahasiswa PGSD ${shortUni} (${age} th)`,
            `Mahasiswa S1 PGSD, Sem ${semester} (${shortUni})`,
            `Calon Guru SD - ${shortUni} (${gender}, ${age} th)`,
            `Mahasiswa PGSD (${gender}, ${age} th)`,
            `Mahasiswa S1 PGSD ${university}`,
            `${shortUni} - PGSD Sem ${semester}`,
          ]
        : [
            `Mahasiswa ${prodi} (${shortUni}, ${age} th)`,
            `Mahasiswa S1 ${prodi} - Sem ${semester}`,
            `${shortUni} (${prodi}, ${gender}, ${age} th)`,
            `Mahasiswa ${shortUni}, ${age} th`,
            `S1 ${prodi} ${shortUni} (Sem ${semester})`,
          ];

      personas.push({
        profile: pickRandom(profileVariants),
        sentiment,
        attitudeScore,
        age,
        gender,
        semester,
        university,
        prodi,
        aiFrequency,
      });
    } else {
      // Responden umum (kurva normal usia 21-45, bukan flat modulo)
      const age = Math.round(clamp(gaussianRandom(29, 5.5), 19, 52));
      const shortUni = university.match(/\(([^)]+)\)/)?.[1] || university;
      const occupations = [
        'Karyawan Swasta',
        'Wiraswasta',
        'Mahasiswa',
        'Pegawai Negeri',
        'Guru / Tenaga Pendidik',
        'Freelancer',
        'Staf Administrasi',
      ];
      const job = survey.target_campus ? `Mahasiswa / Akademisi ${shortUni}` : pickRandom(occupations);
      personas.push({
        profile: `${job} (${gender}, ${age} th)`,
        sentiment,
        attitudeScore,
        age,
        gender,
        university,
      });
    }
  }

  return personas;
}

/**
 * Menghasilkan jawaban teks terbuka yang alami seperti ketikan manusia Indonesia asli
 * (bervariasi panjangnya, campuran gaya santai & semi-formal, tidak repetitif seperti template AI).
 */
function buildNaturalOpenText(qText: string, persona: RealisticPersona): string {
  const lower = qText.toLowerCase();
  const isPositive = persona.attitudeScore >= 3.5;
  const isNegative = persona.attitudeScore < 2.7;

  // 1. Literasi AI
  if (lower.includes('literasi') || lower.includes('la1') || lower.includes('la8')) {
    const pos = [
      'sudah cukup paham cara pakai chatgpt sama gemini buat cari bahan tugas',
      'Lumayan ngerti cara bikin prompt biar jawabannya nyambung',
      'sering pakai tapi tetap saya cek ulang sumbernya',
      'Cukup membantu sih, tapi memang harus hati-hati sama info yang ngarang',
      'Sudah biasa membedakan mana jawaban AI yang valid dan mana yang perlu dicek lagi',
      'paham dasarnya, biasanya saya pakai untuk cari ide awal aja',
      'Biasanya kalau promptnya jelas hasilnya lumayan bagus',
      'Lumayan paham, tapi kadang masih perlu nyoba beberapa kali prompt baru pas',
    ];
    const neu = [
      'masih belajar cara pakai prompt yang pas',
      'tahu dasar-dasarnya aja, belum terlalu mahir',
      'kadang jawabannya kurang tepat jadi harus diedit lagi',
      'cukup tahu tapi belum sering eksplor fitur lain',
      'Biasa aja, paling cuma pakai buat tanya istilah yang nggak ngerti',
      'masih agak bingung bedain hasil yang akurat sama yang ngarang',
    ];
    const neg = [
      'belum terlalu paham cara kerjanya',
      'Jarang pakai, masih lebih nyaman cari dari buku atau jurnal langsung',
      'kadang jawabannya melenceng dari materi kuliah',
      'masih kurang paham cara bikin perintah yang bagus',
    ];
    return isPositive ? pickRandom(pos) : isNegative ? pickRandom(neg) : pickRandom(neu);
  }

  // 2. Manfaat & Kemudahan
  if (lower.includes('manfaat') || lower.includes('kemudahan') || lower.includes('pm1') || lower.includes('pm8')) {
    const pos = [
      'sangat membantu hemat waktu pas nyusun bahan ajar',
      'Enak buat cari ide contoh soal sama media belajar biar nggak monoton',
      'membantu banget pas lagi mentok cari referensi kegiatan kelas',
      'Bikin kerjaan lebih cepat selesai, tinggal kita sesuaikan lagi bahasanya',
      'Sangat praktis buat nyari ide ice breaking atau simulasi materi',
      'mempermudah bikin rancangan tugas dan rangkuman materi',
      'lumayan ngebantu cari analogi yang gampang dipahami anak-anak',
      'Cukup mudah dipakai, apalagi kalau lagi kepepet deadline tugas',
    ];
    const neu = [
      'cukup membantu sih, walaupun tetap harus banyak diedit manual',
      'lumayan buat referensi awal, tapi nggak bisa dipakai mentah-mentah',
      'kadang membantu kadang malah bikin tambah kerjaan buat benerin kalimatnya',
      'cukup oke untuk tugas ringan',
      'membantu di bagian ide aja, kalau isi tetap bikin sendiri',
    ];
    const neg = [
      'kurang sesuai sama kondisi nyata di kelas',
      'hasilnya sering terlalu umum dan kaku bahasanya',
      'nggak terlalu kerasa manfaatnya karena tetap harus ngerjain ulang',
      'masih lebih enak nyusun sendiri dari awal',
    ];
    return isPositive ? pickRandom(pos) : isNegative ? pickRandom(neg) : pickRandom(neu);
  }

  // 3. Pembelajaran Mendalam / Deep Learning
  if (lower.includes('pembelajaran mendalam') || lower.includes('deep learning') || lower.includes('dl1')) {
    const pos = [
      'penting biar siswa nggak cuma hafalan tapi beneran paham konsepnya',
      'AI bisa bantu guru nyiapin pertanyaan pemantik buat diskusi di kelas',
      'bagus diterapkan asal tetap dibimbing guru pelan-pelan',
      'membantu nyusun alur belajar yang lebih nyambung sama kehidupan sehari-hari',
      'setuju, anak-anak perlu dilatih mikir kritis sejak dini bukan cuma nyatet',
      'sangat relevan, tinggal bagaimana kita menyesuaikan sama kemampuan siswa',
    ];
    const neu = [
      'konsepnya bagus tapi penerapannya di kelas butuh waktu lebih banyak',
      'masih perlu belajar lagi gimana cara ngaitin materi secara mendalam',
      'tergantung kondisi siswanya juga sih, nggak semua langsung cepat nangkap',
      'cukup baik kalau sarana di sekolahnya mendukung',
    ];
    const neg = [
      'agak susah diterapkan kalau jumlah siswa di kelas terlalu banyak',
      'masih bingung bedanya sama metode belajar biasa',
      'belum terlalu paham penerapan nyatanya seperti apa',
    ];
    return isPositive ? pickRandom(pos) : isNegative ? pickRandom(neg) : pickRandom(neu);
  }

  // 4. Kesiapan & Efikasi Diri
  if (lower.includes('kesiapan') || lower.includes('efikasi') || lower.includes('ks1')) {
    const pos = [
      'cukup siap, karena sehari-hari sudah lumayan terbiasa pakai teknologi',
      'siap mencoba, apalagi kalau nanti ada pelatihan lanjutan dari kampus',
      'percaya diri aja selama jaringan internetnya lancar',
      'sudah cukup yakin bisa memadukan AI buat persiapan ngajar nanti',
      'optimis bisa ngikutin perkembangan teknologi pendidikan',
    ];
    const neu = [
      'setengah siap, masih butuh bimbingan dosen biar nggak salah kaprah',
      'secara teknis bisa, tapi masih ragu cara nerapin ke kurikulumnya',
      'masih perlu banyak latihan praktek langsung sebelum terjun ke sekolah',
      'tergantung fasilitas di sekolah tempat magang nanti sih',
    ];
    const neg = [
      'jujur masih belum siap karena jarang dapet pelatihan khusus',
      'masih ragu-ragu pakai AI untuk kebutuhan mengajar',
      'kurang percaya diri takut salah kasih materi',
    ];
    return isPositive ? pickRandom(pos) : isNegative ? pickRandom(neg) : pickRandom(neu);
  }

  // 5. Praktik & Intensi Integrasi
  if (lower.includes('praktik') || lower.includes('intensi') || lower.includes('pr1')) {
    const pos = [
      'rencananya mau pakai canva ai buat bikin media gambar dan kuis interaktif',
      'ingin pakai buat bantu nyusun variasi soal latihan di kelas',
      'bakal saya pakai sebatas alat bantu persiapan guru sebelum ngajar',
      'mau nyoba bikin bahan ajar yang lebih visual biar anak nggak bosan',
      'niatnya sih tetap dikombinasikan sama alat peraga nyata di kelas',
    ];
    const neu = [
      'paling dipakai sesekali aja pas butuh ide baru',
      'lihat situasi kelas nanti, kalau cocok baru dipakai',
      'belum kepikiran jauh, mungkin baru sebatas buat tugas kuliah dulu',
      'pakai secukupnya aja biar nggak ketergantungan',
    ];
    const neg = [
      'mungkin nggak terlalu sering pakai saat ngajar langsung',
      'lebih pilih metode konvensional dulu buat anak SD',
      'belum ada rencana khusus pakai AI di kelas',
    ];
    return isPositive ? pickRandom(pos) : isNegative ? pickRandom(neg) : pickRandom(neu);
  }

  // 6. Etika, Risiko, Kendala, Saran (termasuk pertanyaan terbuka umum perkuliahan)
  if (
    lower.includes('etika') ||
    lower.includes('risiko') ||
    lower.includes('tantangan') ||
    lower.includes('kendala') ||
    lower.includes('saran') ||
    lower.includes('kritik') ||
    lower.includes('et1')
  ) {
    const umum = [
      'takutnya mahasiswa atau siswa jadi males mikir sendiri dan maunya serba instan',
      'kendala utamanya jaringan internet di beberapa daerah masih kurang stabil',
      'penting banget buat tetap jaga kejujuran akademik, jangan asal copas',
      'peran guru tetap nggak bisa digantikan karena butuh pendekatan emosional',
      'kadang jawabannya nggak nyambung atau referensinya fiktif, jadi harus teliti',
      'perlu aturan yang jelas dari kampus soal batas pemakaian AI di tugas',
      'khawatir daya kritis berkurang kalau apa-apa langsung tanya AI',
      'masih banyak teman yang langsung copy-paste tanpa dibaca ulang dulu',
      'semoga ada workshop resmi dari kampus biar pemakaiannya lebih terarah',
      'privasi data pribadi juga harus dijaga, jangan sembarangan upload dokumen',
    ];
    return pickRandom(umum);
  }

  // 7. Fallback Pertanyaan Terbuka Umum (Perkuliahan / Umum)
  const genericHuman = [
    'cukup membantu dalam memahami materi perkuliahan yang agak sulit',
    'lumayan menghemat waktu kalau lagi cari ide awal buat tugas',
    'bagus dipakai asal tetap dicek kebenaran materinya di buku atau jurnal',
    'kadang membantu tapi bahasanya masih perlu dirapikan sendiri',
    'sering saya pakai buat merangkum bacaan yang panjang biar cepat paham',
    'cukup praktis, tinggal disesuaikan lagi sama instruksi dosen',
    'masih perlu dibatasi supaya nggak ketergantungan terus',
    'sejauh ini oke, tapi kadang jawabannya kurang mendalam',
  ];
  return pickRandom(genericHuman);
}

export function generateContextualAnswer(
  q: Question,
  persona: RealisticPersona,
  survey: Survey
): string {
  const text = q.question_text.toLowerCase();
  const options = q.options && q.options.length > 0 ? q.options : [];

  // ==========================================
  // 1. Tipe Pertanyaan TEXT / ISIAN BEBAS
  // ==========================================
  if (q.question_type === 'text') {
    if (text.includes('usia') || text.includes('umur')) {
      return String(persona.age);
    }

    if (text.includes('nama lengkap') || text.includes('nama responden')) {
      return 'Responden Anonim';
    }

    if (
      text.includes('perguruan tinggi') ||
      text.includes('universitas') ||
      text.includes('kampus') ||
      text.includes('asal instansi') ||
      text.includes('asal sekolah')
    ) {
      return persona.university;
    }

    if (text.includes('program studi') || text.includes('prodi') || text.includes('jurusan')) {
      return persona.prodi || 'Pendidikan Guru Sekolah Dasar (PGSD)';
    }

    if (text.includes('semester')) {
      return persona.semester || '5';
    }

    return buildNaturalOpenText(q.question_text, persona);
  }

  // ==========================================
  // 2. Tipe Pertanyaan BOOLEAN (Ya / Tidak)
  // ==========================================
  if (q.question_type === 'boolean') {
    const probYes = clamp((persona.attitudeScore - 1.5) / 3.5, 0.15, 0.88);
    return Math.random() < probYes ? 'Ya' : 'Tidak';
  }

  // ==========================================
  // 3. Tipe Pertanyaan LIKERT (Skala 1 - 5)
  // ==========================================
  if (q.question_type === 'likert') {
    if (options.length >= 5) {
      // Deteksi item kekhawatiran/kendala (reverse-psychology item) agar tidak robotik searah
      const isConcernItem =
        text.includes('khawatir') ||
        text.includes('mengurangi') ||
        text.includes('menghambat') ||
        text.includes('ragu') ||
        text.includes('ketergantungan') ||
        text.includes('melanggar') ||
        text.includes('sulit') ||
        text.includes('kendala');

      // Tambahkan variasi acak per butir pertanyaan (Gaussian noise SD 0.85)
      const base = isConcernItem ? 3.55 : persona.attitudeScore;
      const itemScore = clamp(Math.round(gaussianRandom(base, 0.85)), 1, 5);
      return options[itemScore - 1] || options[3];
    }
    return pickRandom(options) || '4 - Setuju (S)';
  }

  // ==========================================
  // 4. Tipe Pertanyaan MULTIPLE CHOICE
  // ==========================================
  if (q.question_type === 'multiple_choice') {
    // Perguruan Tinggi / Kampus (A1) -> Gunakan kampus persona yang sudah seimbang / sesuai target
    if (
      text.includes('perguruan tinggi') ||
      text.includes('universitas') ||
      text.includes('asal kampus')
    ) {
      if (survey.target_campus && survey.target_campus.trim().length > 0) {
        return persona.university;
      }
      const matchedOpt = options.find(
        (opt) =>
          !opt.toLowerCase().includes('lainnya') &&
          (persona.university.toLowerCase().includes(opt.toLowerCase()) ||
            opt.toLowerCase().includes(persona.university.toLowerCase()))
      );
      if (matchedOpt) return matchedOpt;
      return persona.university;
    }

    // Semester saat ini (A2)
    if (text.includes('semester')) {
      if (persona.semester) {
        const matchSem = options.find(
          (o) =>
            o === persona.semester ||
            o.replace('–', '-') === persona.semester?.replace('–', '-')
        );
        if (matchSem) return matchSem;
      }
      return pickRandom(options);
    }

    // Jenis kelamin (A3)
    if (text.includes('jenis kelamin') || text.includes('gender')) {
      const matchGender = options.find((o) =>
        o.toLowerCase().includes(persona.gender.toLowerCase())
      );
      if (matchGender) return matchGender;
      return options[0] || persona.gender;
    }

    // Frekuensi menggunakan AI (A7)
    if (text.includes('frekuensi') && persona.aiFrequency) {
      const matchFreq = options.find((o) =>
        o.toLowerCase().includes(persona.aiFrequency!.toLowerCase())
      );
      if (matchFreq) return matchFreq;
    }

    // Opsi lainnya dengan distribusi berbobot alami (menghindari ujung "Lainnya: ...." muncul mentah)
    const nonPlaceholder = options.filter(
      (o) => !o.toLowerCase().includes('lainnya') && !o.includes('....')
    );

    if (
      options.some((o) => o.toLowerCase().includes('lainnya')) &&
      Math.random() < 0.1
    ) {
      if (text.includes('aplikasi ai')) return pickRandom(APLIKASI_AI_LAINNYA);
      if (text.includes('tujuan')) return pickRandom(TUJUAN_AI_LAINNYA);
      if (text.includes('perguruan tinggi') || text.includes('kampus')) {
        return persona.university;
      }
    }

    const pool = nonPlaceholder.length > 0 ? nonPlaceholder : options;
    if (pool.length === 0) return '';

    return pickRandom(pool);
  }

  return options[0] || '';
}
