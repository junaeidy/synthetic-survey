import { Question, Survey } from '@/types/survey';

export interface RealisticPersona {
  profile: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  age: number;
  gender: 'Laki-laki' | 'Perempuan';
  semester?: string;
  university?: string;
}

// Koleksi Universitas ternama Indonesia yang memiliki Program Studi PGSD terakreditasi
const UNIVERSITAS_PGSD = [
  'Universitas Negeri Yogyakarta (UNY)',
  'Universitas Pendidikan Indonesia (UPI)',
  'Universitas Sebelas Maret (UNS)',
  'Universitas Sanata Dharma (USD)',
  'Universitas Muhammadiyah Surakarta (UMS)',
  'Universitas Negeri Semarang (UNNES)',
  'Universitas Negeri Surabaya (UNESA)',
  'Universitas Negeri Malang (UM)',
  'Universitas Lambung Mangkurat (ULM)',
  'Universitas Sriwijaya (UNSRI)',
  'Universitas Riau (UNRI)',
  'Universitas Muhammadiyah Purwokerto (UMP)',
  'Universitas PGRI Yogyakarta (UPY)',
  'Universitas Kristen Satya Wacana (UKSW)',
  'Universitas Negeri Medan (UNIMED)',
  'Universitas Negeri Makassar (UNM)',
  'Universitas Syiah Kuala (USK)',
  'Universitas Negeri Padang (UNP)',
  'Universitas Ahmad Dahlan (UAD)',
];

const APLIKASI_AI_LAINNYA = [
  'Perplexity AI',
  'Quillbot',
  'NotebookLM',
  'Grammarly',
  'DeepSeek',
  'Poe AI',
  'Gamma App',
  'Turnitin AI',
  'Scribe',
];

const TUJUAN_AI_LAINNYA = [
  'Mencari referensi jurnal ilmiah PGSD',
  'Menerjemahkan artikel pembelajaran asing',
  'Menyusun rubrik asesmen berbasis rubrik analitik',
  'Mencari ide ice breaking dan lagu pembelajaran anak SD',
  'Merancang lembar kerja peserta didik (LKPD) kontekstual',
  'Mencari analogi konkret konsep sains untuk anak SD',
];

// Jawaban teks terbuka alami dari perspektif Mahasiswa Calon Guru SD
const OPEN_RESPONSES = {
  literasi: [
    'Sudah terbiasa menggunakan ChatGPT untuk mencari ide materi ajar, tapi masih perlu belajar cara membuat prompt yang lebih spesifik untuk anak SD.',
    'Cukup paham dasar-dasar AI generatif, namun terkadang hasil keluarannya masih harus disederhanakan agar mudah dipahami siswa kelas rendah.',
    'Memahami bahwa AI memproses pola data sehingga tidak boleh dipercaya 100%, verifikasi manual tetap wajib dilakukan calon guru.',
    'Sering menggunakan AI untuk mencari bahan ajar, tetapi masih ragu bagaimana mengenalkan konsep AI secara sederhana kepada anak SD.',
    'Perlu pemahaman lebih mendalam tentang batasan AI agar tidak salah memberikan materi konsep sains atau matematika dasar.',
    'Cukup mengetahui perbedaan chatbot dengan pencarian Google biasa, prompt yang baik sangat menentukan kualitas jawaban yang didapat.',
    'Masih dalam tahap adaptasi, terkadang butuh beberapa kali mencoba prompt baru agar keluarannya sesuai dengan capaian pembelajaran.',
  ],
  manfaat: [
    'Sangat membantu dalam merancang LKPD dan modul ajar kurikulum merdeka dengan alokasi waktu yang jauh lebih efisien.',
    'Membantu menemukan analogi dan cerita sederhana untuk menjelaskan konsep abstrak seperti peredaran darah atau pecahan matematika.',
    'Mempermudah penyusunan variasi soal latihan bertingkat (LOTS hingga HOTS) yang disesuaikan dengan tingkat pemahaman anak.',
    'Membantu pembuatan media pembelajaran visual dan lembar kerja bergambar yang menarik minat siswa SD.',
    'Menghemat waktu pengerjaan tugas administrasi sehingga calon guru bisa lebih fokus pada perencanaan interaksi emosional di kelas.',
    'Memberikan banyak ide variasi permainan edukatif dan metode belajar aktif di kelas agar anak-anak tidak cepat bosan.',
    'Sangat praktis untuk mencari inspirasi proyek pembelajaran berbasis kearifan lokal.',
  ],
  deep_learning: [
    'Pembelajaran mendalam sangat esensial agar siswa SD tidak sekadar menghafal fakta, melainkan memahami konsep secara bermakna.',
    'AI dapat dimanfaatkan guru untuk merancang studi kasus dan pemantik diskusi yang melatih daya nalar kritis siswa sejak usia dini.',
    'Penerapan deep learning pada anak SD memerlukan scaffolding yang kuat dari guru agar mereka dapat mengaitkan materi dengan kehidupan sehari-hari.',
    'Menurut saya AI dapat membantu memetakan materi pembelajaran bertahap sehingga pemahaman konsep siswa terbangun secara runtut.',
    'Pendekatan mendalam melatih anak menemukan solusi masalah secara kolaboratif, AI bisa menjadi salah satu sumber eksplorasi informasi.',
    'Fokus utama tetap pada pengalaman langsung siswa melalui benda konkret, AI melengkapi pada tahap pengayaan dan refleksi.',
  ],
  kesiapan: [
    'Saya merasa cukup percaya diri menggunakan perangkat AI, namun masih memerlukan panduan integrasi kurikulum dari dosen pembimbing.',
    'Kesiapan teknis sudah cukup baik, tetapi kesiapan pedagogis untuk memilih kapan waktu yang tepat menggunakan AI masih perlu diasah.',
    'Merasa siap dan antusias, asalkan infrastruktur dan koneksi internet di sekolah tempat praktik mengajar nantinya memadai.',
    'Perlu lebih banyak simulasi peer-teaching di kampus yang langsung mengintegrasikan AI sebelum terjun ke sekolah dasar.',
    'Cukup optimis karena generasi mahasiswa saat ini cepat beradaptasi dengan inovasi digital dalam pendidikan.',
    'Masih ada sedikit keraguan mengenai kesesuaian konten AI dengan psikologi perkembangan kognitif anak usia SD.',
  ],
  praktik: [
    'Rencananya saya ingin memanfaatkan Canva AI untuk mendesain komik pembelajaran dan flashcard interaktif saat PLP nanti.',
    'Akan menggunakan AI sebagai asisten persiapan menyusun rencana pembelajaran, namun tetap disesuaikan dengan karakteristik siswa.',
    'Ingin mencoba membuat lembar cerita bergambar kontekstual untuk materi Bahasa Indonesia dan IPAS fase B dan C.',
    'Akan mengarahkan penggunaan AI hanya untuk guru pendidik, sementara siswa SD diarahkan pada eksperimen dan interaksi fisik.',
    'Berniat berbagi tips dan etika pemanfaatan AI yang bertanggung jawab kepada rekan sesama calon guru di kampus.',
    'Ingin menyusun asesmen diagnostik awal dengan bantuan AI agar perlakuan belajar pada siswa yang tertinggal bisa lebih tepat.',
  ],
  etika: [
    'Tantangan terbesarnya adalah risiko ketergantungan instan yang bisa mematikan daya kritis dan kemandirian berpikir siswa.',
    'Penting menanamkan nilai kejujuran akademik sejak dini agar teknologi tidak menjadi jalan pintas untuk menjiplak tugas.',
    'Guru manusia tidak akan pernah tergantikan oleh AI karena anak-anak SD sangat membutuhkan keteladanan moral, empati, dan kasih sayang.',
    'Privasi dan kerahasiaan data siswa harus dijaga ketat dengan tidak mengunggah data identitas anak ke sistem AI publik.',
    'Ketimpangan sarana prasarana antar sekolah di perkotaan dan pelosok menjadi tantangan nyata yang harus dicari solusinya.',
    'Diperlukan pedoman etis yang jelas dari Kemendikbud dan kampus mengenai koridor pemanfaatan AI dalam tugas perkuliahan calon guru.',
  ],
};

export function isTeacherSurvey(survey: Survey): boolean {
  const text = `${survey.title || ''} ${survey.description || ''}`.toLowerCase();
  return (
    text.includes('guru') ||
    text.includes('sd') ||
    text.includes('pgsd') ||
    text.includes('sekolah dasar') ||
    text.includes('pembelajaran') ||
    text.includes('pendidikan')
  );
}

export function generateContextAwarePersonas(survey: Survey, count: number): RealisticPersona[] {
  const isPendidikan = isTeacherSurvey(survey);

  const personas: RealisticPersona[] = [];

  for (let i = 0; i < count; i++) {
    // Sentimen realistis: 50% Positif, 35% Netral, 15% Kritis/Negatif
    const randSent = Math.random();
    const sentiment: 'positive' | 'neutral' | 'negative' =
      randSent < 0.5 ? 'positive' : randSent < 0.85 ? 'neutral' : 'negative';

    const gender: 'Laki-laki' | 'Perempuan' = Math.random() > 0.4 ? 'Perempuan' : 'Laki-laki'; // PGSD umumnya dominan perempuan

    if (isPendidikan) {
      // Semester: 1-2 (20%), 3-4 (30%), 5-6 (35%), 7+ (15%)
      const randSem = Math.random();
      let semester = '5–6';
      let age = 21;

      if (randSem < 0.2) {
        semester = '1–2';
        age = Math.random() > 0.5 ? 19 : 18;
      } else if (randSem < 0.5) {
        semester = '3–4';
        age = Math.random() > 0.5 ? 20 : 19;
      } else if (randSem < 0.85) {
        semester = '5–6';
        age = Math.random() > 0.5 ? 21 : 20;
      } else {
        semester = '7 atau lebih';
        age = Math.random() > 0.5 ? 22 : 23;
      }

      // Kampus
      const randKampus = Math.random();
      let university = 'UAD';
      if (randKampus < 0.55) {
        university = 'UAD';
      } else if (randKampus < 0.70) {
        university = 'UNP';
      } else {
        university = UNIVERSITAS_PGSD[Math.floor(Math.random() * UNIVERSITAS_PGSD.length)];
      }

      const templates = [
        `Mahasiswa S1 PGSD (${university}, ${age} th)`,
        `Mahasiswa Pendidikan Guru Sekolah Dasar (Semester ${semester}, ${age} th)`,
        `Calon Guru SD (${university}, ${gender})`,
        `Mahasiswa PGSD (${gender}, ${age} th, Semester ${semester})`,
        `Calon Pendidik Sekolah Dasar (${age} th, ${university})`,
        `Mahasiswa S1 PGSD Angkatan 20${25 - Math.floor((age - 18))} (${age} th)`,
        `Calon Guru Kelas SD (${university}, Semester ${semester})`,
        `Mahasiswa PGSD (${age} th), Calon Pendidik SD`,
      ];

      const profile = templates[i % templates.length];

      personas.push({
        profile,
        sentiment,
        age,
        gender,
        semester,
        university,
      });
    } else {
      // General Persona Generator
      const age = 20 + (i % 25);
      personas.push({
        profile: `Responden (${gender}, ${age} th)`,
        sentiment,
        age,
        gender,
      });
    }
  }

  return personas;
}

export function generateContextualAnswer(
  q: Question,
  persona: RealisticPersona,
  survey: Survey,
  qIdx: number
): string {
  const text = q.question_text.toLowerCase();
  const options = q.options && q.options.length > 0 ? q.options : [];

  // ==========================================
  // 1. Tipe Pertanyaan TEXT / ISIAN BEBAS
  // ==========================================
  if (q.question_type === 'text') {
    // Usia / Umur
    if (text.includes('usia') || text.includes('umur')) {
      return String(persona.age);
    }

    // Nama
    if (text.includes('nama lengkap') || text.includes('nama responden')) {
      return 'Responden Anonim';
    }

    // Perguruan tinggi / Institusi
    if (text.includes('perguruan tinggi') || text.includes('universitas') || text.includes('kampus')) {
      return persona.university || 'Universitas Ahmad Dahlan (UAD)';
    }

    // Pertanyaan Terbuka Pedagogis (Bagian H)
    if (text.includes('literasi') || text.includes('la1') || text.includes('la8')) {
      const list = OPEN_RESPONSES.literasi;
      return list[(persona.age + qIdx) % list.length];
    }
    if (text.includes('manfaat') || text.includes('kemudahan') || text.includes('pm1') || text.includes('pm8')) {
      const list = OPEN_RESPONSES.manfaat;
      return list[(persona.age + qIdx) % list.length];
    }
    if (text.includes('pembelajaran mendalam') || text.includes('deep learning') || text.includes('dl1') || text.includes('dl8')) {
      const list = OPEN_RESPONSES.deep_learning;
      return list[(persona.age + qIdx) % list.length];
    }
    if (text.includes('kesiapan') || text.includes('efikasi') || text.includes('ks1') || text.includes('ks8')) {
      const list = OPEN_RESPONSES.kesiapan;
      return list[(persona.age + qIdx) % list.length];
    }
    if (text.includes('praktik') || text.includes('intensi') || text.includes('pr1') || text.includes('pr8')) {
      const list = OPEN_RESPONSES.praktik;
      return list[(persona.age + qIdx) % list.length];
    }
    if (text.includes('etika') || text.includes('risiko') || text.includes('tantangan') || text.includes('et1') || text.includes('et8')) {
      const list = OPEN_RESPONSES.etika;
      return list[(persona.age + qIdx) % list.length];
    }

    // Pertanyaan terbuka umum
    const allLists = [
      ...OPEN_RESPONSES.manfaat,
      ...OPEN_RESPONSES.literasi,
      ...OPEN_RESPONSES.kesiapan,
    ];
    return allLists[(persona.age + qIdx) % allLists.length];
  }

  // ==========================================
  // 2. Tipe Pertanyaan BOOLEAN (Ya / Tidak)
  // ==========================================
  if (q.question_type === 'boolean') {
    if (persona.sentiment === 'positive') return 'Ya';
    if (persona.sentiment === 'negative') return 'Tidak';
    return Math.random() > 0.4 ? 'Ya' : 'Tidak';
  }

  // ==========================================
  // 3. Tipe Pertanyaan LIKERT (Skala 1 - 5)
  // ==========================================
  if (q.question_type === 'likert') {
    if (options.length >= 5) {
      if (persona.sentiment === 'positive') {
        // Dominan Setuju (4) atau Sangat Setuju (5)
        return Math.random() > 0.35 ? options[3] : options[4];
      } else if (persona.sentiment === 'negative') {
        // Dominan Sangat Tidak Setuju (1) atau Tidak Setuju (2)
        return Math.random() > 0.4 ? options[1] : options[0];
      } else {
        // Netral / Ragu-ragu (3) atau Setuju (4)
        return Math.random() > 0.45 ? options[2] : options[3];
      }
    }
    return options[Math.floor(Math.random() * options.length)] || '4 - Setuju (S)';
  }

  // ==========================================
  // 4. Tipe Pertanyaan MULTIPLE CHOICE
  // ==========================================
  if (q.question_type === 'multiple_choice') {
    // Perguruan Tinggi (A1)
    if (text.includes('perguruan tinggi') || text.includes('universitas')) {
      if (persona.university === 'UAD') return 'UAD';
      if (persona.university === 'UNP') return 'UNP';
      return persona.university || 'Universitas Negeri Yogyakarta (UNY)';
    }

    // Semester saat ini (A2)
    if (text.includes('semester saat ini') || text.includes('semester')) {
      if (persona.semester && options.includes(persona.semester)) {
        return persona.semester;
      }
      return options[Math.floor(Math.random() * options.length)];
    }

    // Jenis kelamin (A3)
    if (text.includes('jenis kelamin')) {
      if (options.includes(persona.gender)) return persona.gender;
      return options[0];
    }

    // Pilih opsi
    let selected = options[Math.floor(Math.random() * options.length)];

    // Cek apakah opsi yang dipilih berupa placeholder "Lainnya: ........"
    if (selected && (selected.includes('Lainnya') || selected.includes('........'))) {
      if (text.includes('aplikasi ai')) {
        selected = APLIKASI_AI_LAINNYA[Math.floor(Math.random() * APLIKASI_AI_LAINNYA.length)];
      } else if (text.includes('tujuan')) {
        selected = TUJUAN_AI_LAINNYA[Math.floor(Math.random() * TUJUAN_AI_LAINNYA.length)];
      } else if (text.includes('perguruan tinggi') || text.includes('kampus')) {
        selected = UNIVERSITAS_PGSD[Math.floor(Math.random() * UNIVERSITAS_PGSD.length)];
      } else {
        selected = selected.replace(/:?\s*\.{3,}/g, '').trim();
      }
    }

    return selected || options[0] || '';
  }

  return options[0] || '';
}
