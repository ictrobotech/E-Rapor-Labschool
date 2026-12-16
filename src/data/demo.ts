import { getSummativeFields } from '../lib/assessments';
import { makeExtraDescription } from '../lib/narratives';
import type {
  CoActivity,
  CoGradeBook,
  CoLevel,
  ExtraActivity,
  ExtraGradeBook,
  ExtraLevel,
  ExtraNotes,
  GradeBook,
  ReportInfoBook,
  SchoolSettings,
  Student,
  Subject,
  SubjectScore,
} from '../types';

const studentSeeds: Array<[string, 'L' | 'P', string, string]> = [
  ['Ahmad Fauzan', 'L', '2012-02-14', 'Islam'],
  ['Aisyah Nuraini', 'P', '2012-05-08', 'Islam'],
  ['Bagas Pratama', 'L', '2012-01-23', 'Islam'],
  ['Cinta Maharani', 'P', '2012-07-19', 'Kristen'],
  ['Dimas Saputra', 'L', '2012-03-11', 'Islam'],
  ['Farah Nabila', 'P', '2012-09-02', 'Islam'],
  ['Gilang Ramadhan', 'L', '2012-06-27', 'Islam'],
  ['Hana Salsabila', 'P', '2012-04-16', 'Hindu'],
  ['Ibrahim Khalil', 'L', '2012-08-21', 'Islam'],
  ['Jasmine Aulia', 'P', '2012-10-05', 'Islam'],
  ['Keenan Alfarizi', 'L', '2012-11-13', 'Islam'],
  ['Nabila Putri', 'P', '2012-12-01', 'Islam'],
];

export function createDemoStudents(): Student[] {
  return studentSeeds.map(([name, gender, birthDate, religion], index) => {
    const parts = name.split(' ');
    return {
      id: `student-${index + 1}`,
      nis: `2627${String(index + 1).padStart(3, '0')}`,
      nisn: `015432${String(index + 1).padStart(4, '0')}`,
      name,
      gender,
      birthPlace: index % 3 === 0 ? 'Palu' : index % 3 === 1 ? 'Donggala' : 'Sigi',
      birthDate,
      religion,
      previousSchool: ['SDN 1 Palu', 'SDN 2 Palu', 'SD Inpres Besusu'][index % 3],
      address: `Kelurahan Besusu Timur, Kecamatan Palu Timur, Kota Palu`,
      fatherName: `Bapak ${parts[parts.length - 1]}`,
      motherName: `Ibu ${parts[0]}`,
      fatherJob: index % 2 === 0 ? 'Wiraswasta' : 'Pegawai Swasta',
      motherJob: index % 3 === 0 ? 'Guru' : 'Ibu Rumah Tangga',
      parentPhone: `0812 4500 ${String(index + 1).padStart(4, '0')}`,
      attendance: { sick: index % 3, permission: index % 2, absent: index % 5 === 0 ? 1 : 0 },
    };
  });
}

function makeSubject(
  id: string,
  name: string,
  shortName: string,
  color: string,
  teacher: string,
  objectives: string[],
  scopes: string[],
): Subject {
  return {
    id,
    name,
    shortName,
    color,
    teacher,
    objectives: objectives.map((description, index) => ({ id: `${id}-tp${index + 1}`, description })),
    scopes,
  };
}

export const demoSubjects: Subject[] = [
  makeSubject('pai', 'Pendidikan Agama Islam (PAI)', 'PAI', '#8b5cf6', 'Ust. Hasan Basri, S.Ag.', [
    'Memahami makna iman kepada Allah SWT.',
    'Meneladani akhlak terpuji dalam kehidupan sehari-hari.',
    'Menerapkan tata cara ibadah dengan benar.',
    'Menunjukkan sikap toleransi antarumat beragama.',
  ], ['Keimanan dan akhlak', 'Ibadah', 'Toleransi']),
  makeSubject('pak', 'Pendidikan Agama Kristen (PAK)', 'PAK', '#7c3aed', 'Guru Pendidikan Agama Kristen', [
    'Memahami ajaran kasih dalam kehidupan sehari-hari.',
    'Meneladani sikap hidup yang jujur dan bertanggung jawab.',
    'Menerapkan kebiasaan berdoa dan membaca Alkitab.',
    'Menunjukkan sikap toleransi antarumat beragama.',
  ], ['Iman dan kasih', 'Doa dan Alkitab', 'Toleransi']),
  makeSubject('pah', 'Pendidikan Agama Hindu (PAH)', 'PAH', '#a855f7', 'Guru Pendidikan Agama Hindu', [
    'Memahami ajaran Tri Hita Karana dalam kehidupan sehari-hari.',
    'Meneladani sikap disiplin dan bertanggung jawab.',
    'Menerapkan tata cara sembahyang dengan benar.',
    'Menunjukkan sikap toleransi antarumat beragama.',
  ], ['Tri Hita Karana', 'Sembahyang', 'Toleransi']),
  makeSubject('pancasila', 'Pendidikan Pancasila', 'Pancasila', '#ef4444', 'Dra. Maria Ulfa', [
    'Menganalisis makna sila-sila Pancasila.',
    'Menerapkan nilai gotong royong di lingkungan sekolah.',
    'Menjelaskan fungsi konstitusi dalam kehidupan bernegara.',
    'Menunjukkan perilaku demokratis dan bertanggung jawab.',
  ], ['Pancasila', 'Konstitusi', 'Demokrasi']),
  makeSubject('indonesia', 'Bahasa Indonesia', 'B. Indonesia', '#f97316', 'Ratna Dewi, S.Pd.', [
    'Mengidentifikasi informasi tersurat dan tersirat dari teks deskripsi.',
    'Menyusun teks prosedur dengan struktur yang tepat.',
    'Menganalisis unsur kebahasaan teks berita.',
    'Menyampaikan tanggapan secara lisan dengan santun.',
  ], ['Teks deskripsi', 'Teks prosedur', 'Teks berita']),
  makeSubject('matematika', 'Matematika', 'Matematika', '#2563eb', 'Andi Wijaya, S.Pd.', [
    'Menyelesaikan operasi bentuk aljabar.',
    'Menentukan nilai suku ke-n pada barisan bilangan.',
    'Menyelesaikan persamaan linear satu variabel.',
    'Menganalisis hubungan antarhimpunan menggunakan diagram Venn.',
  ], ['Bentuk aljabar', 'Barisan bilangan', 'Persamaan linear']),
  makeSubject('ipa', 'Ilmu Pengetahuan Alam', 'IPA', '#16a34a', 'Nurhayati, S.Si.', [
    'Mengklasifikasikan makhluk hidup berdasarkan ciri-cirinya.',
    'Menganalisis hubungan antarkomponen ekosistem.',
    'Menyelidiki perubahan wujud zat dan kalor.',
    'Mengomunikasikan hasil percobaan secara ilmiah.',
  ], ['Klasifikasi makhluk hidup', 'Ekosistem', 'Zat dan kalor']),
  makeSubject('ips', 'Ilmu Pengetahuan Sosial', 'IPS', '#ca8a04', 'Muhammad Ridwan, S.Pd.', [
    'Menganalisis keragaman kondisi geografis Indonesia.',
    'Menjelaskan interaksi sosial dalam masyarakat majemuk.',
    'Mengidentifikasi kegiatan ekonomi dan pasar.',
    'Menghubungkan peristiwa sejarah dengan kehidupan masa kini.',
  ], ['Geografi Indonesia', 'Interaksi sosial', 'Kegiatan ekonomi']),
  makeSubject('inggris', 'Bahasa Inggris', 'B. Inggris', '#0891b2', 'Siti Aminah, S.Pd.', [
    'Memahami informasi dari descriptive text sederhana.',
    'Menyusun kalimat menggunakan simple present tense.',
    'Merespons ungkapan asking for and giving opinion.',
    'Menulis recount text singkat dengan struktur yang tepat.',
  ], ['Descriptive text', 'Simple present', 'Recount text']),
  makeSubject('pjok', 'Pendidikan Jasmani Olahraga dan Kesehatan (PJOK)', 'PJOK', '#dc2626', 'Fajar Ramadhan, S.Or.', [
    'Menerapkan teknik dasar permainan bola besar.',
    'Melakukan aktivitas kebugaran jasmani dengan benar.',
    'Menerapkan pola hidup bersih dan sehat.',
    'Menunjukkan sportivitas dalam permainan.',
  ], ['Permainan bola besar', 'Kebugaran jasmani', 'Pola hidup sehat']),
  makeSubject('prakarya', 'Prakarya', 'Prakarya', '#db2777', 'Dewi Lestari, S.Pd.', [
    'Mengidentifikasi potensi sumber daya di lingkungan sekitar.',
    'Merancang produk kreatif sesuai kebutuhan.',
    'Menerapkan teknik produksi dengan aman.',
    'Mengevaluasi dan mempresentasikan hasil karya.',
  ], ['Sumber daya lokal', 'Perancangan produk', 'Produksi dan presentasi']),
  makeSubject('seni-budaya', 'Seni Budaya', 'SB', '#c026d3', 'Guru Seni Budaya', [
    'Mengidentifikasi unsur seni dalam karya budaya daerah.',
    'Menerapkan teknik berkarya seni dengan alat dan bahan yang sesuai.',
    'Menampilkan apresiasi terhadap karya seni budaya.',
    'Mempresentasikan hasil karya dengan percaya diri.',
  ], ['Seni rupa', 'Seni musik', 'Apresiasi seni budaya']),
  makeSubject('informatika', 'Informatika', 'Informatika', '#4f46e5', 'Rizky Maulana, S.Kom.', [
    'Menganalisis persoalan dengan berpikir komputasional.',
    'Menggunakan aplikasi perkantoran untuk mengolah data.',
    'Menjelaskan dampak positif dan negatif TIK.',
    'Menyusun program sederhana menggunakan blok visual.',
  ], ['Berpikir komputasional', 'Aplikasi perkantoran', 'Pemrograman visual']),
  makeSubject('kka', 'Koding dan Kecerdasan Artifisial (KKA)', 'KKA', '#0f766e', 'Nurhaliza, S.Pd.', [
    'Menganalisis masalah sederhana menggunakan berpikir komputasional.',
    'Menyusun algoritma dan program menggunakan blok visual.',
    'Menjelaskan konsep dasar kecerdasan artifisial.',
    'Menerapkan etika dan keamanan dalam menggunakan teknologi.',
  ], ['Berpikir komputasional', 'Koding visual', 'Kecerdasan artifisial']),
];

const revisedSubjectIds = new Set(['pai', 'pak', 'pah', 'pjok', 'kka', 'seni-budaya']);

function getDemoSubject(id: string): Subject {
  const subject = demoSubjects.find((item) => item.id === id);
  if (!subject) throw new Error(`Mata pelajaran ${id} tidak ditemukan.`);
  return subject;
}

export function migrateSubjects(savedSubjects: Subject[]): Subject[] {
  const savedIds = new Set(savedSubjects.map((subject) => subject.id));
  return savedSubjects.flatMap((subject) => {
    if (subject.id === 'agama') {
      const replacements = ['pai', 'pak', 'pah']
        .filter((id) => !savedIds.has(id))
        .map((id) => getDemoSubject(id));
      const paiIndex = replacements.findIndex((item) => item.id === 'pai');
      if (paiIndex >= 0) {
        const pai = replacements[paiIndex];
        replacements[paiIndex] = {
          ...pai,
          teacher: subject.teacher || pai.teacher,
          objectives: subject.objectives.length
            ? subject.objectives.map((objective, index) => ({ ...objective, id: `pai-tp${index + 1}` }))
            : pai.objectives,
          scopes: subject.scopes.length ? subject.scopes : pai.scopes,
        };
      }
      return replacements;
    }
    if (subject.id === 'mulok') {
      if (savedIds.has('kka')) return [];
      return [{ ...getDemoSubject('kka'), teacher: subject.teacher || getDemoSubject('kka').teacher }];
    }
    if (subject.id === 'prakarya' && !savedIds.has('seni-budaya')) {
      return [subject, getDemoSubject('seni-budaya')];
    }
    if (revisedSubjectIds.has(subject.id)) {
      const revised = getDemoSubject(subject.id);
      return [{ ...subject, name: revised.name, shortName: revised.shortName }];
    }
    return [subject];
  });
}

function migrateSubjectScore(score: SubjectScore, previousId: string, nextId: string): SubjectScore {
  return {
    formative: Object.fromEntries(Object.entries(score.formative).map(([key, value]) => [
      key.startsWith(`${previousId}-tp`) ? key.replace(`${previousId}-tp`, `${nextId}-tp`) : key,
      value,
    ])),
    summative: { ...score.summative },
  };
}

export function migrateGrades(savedGrades: GradeBook): GradeBook {
  return Object.fromEntries(Object.entries(savedGrades).map(([studentId, subjectGrades]) => {
    const migratedGrades = { ...subjectGrades };
    for (const [previousId, nextId] of [['agama', 'pai'], ['mulok', 'kka']]) {
      const legacyScore = subjectGrades[previousId];
      if (!legacyScore) continue;
      if (!migratedGrades[nextId]) migratedGrades[nextId] = migrateSubjectScore(legacyScore, previousId, nextId);
      delete migratedGrades[previousId];
    }
    return [studentId, migratedGrades];
  }));
}

export const defaultSettings: SchoolSettings = {
  schoolName: 'SMP Labschool UNTAD Palu',
  npsn: '69770322',
  address: 'Jl. Setia Budi No. 14 Palu',
  village: 'Besusu Timur',
  district: 'Palu Timur',
  city: 'Palu',
  province: 'Sulawesi Tengah',
  postalCode: '94117',
  website: '',
  email: 'smplabschooluntadpalu@gmail.com',
  headmaster: 'Amir, S.Ag. M.Pd.I',
  headmasterNip: '19680317 200501 1 003',
  homeroomTeacher: 'Ratna Dewi, S.Pd.',
  homeroomNip: '19870512 201001 2 015',
  className: 'VII A',
  phase: 'D',
  semester: 'Ganjil',
  academicYear: '2026/2027',
  reportPlaceDate: 'Palu, 18 Desember 2026',
};

export function migrateSettings(savedSettings: SchoolSettings): SchoolSettings {
  return { ...defaultSettings, ...savedSettings };
}

export function createDemoGrades(students = createDemoStudents(), subjects = demoSubjects): GradeBook {
  const grades: GradeBook = {};
  students.forEach((student, studentIndex) => {
    grades[student.id] = {};
    subjects.forEach((subject, subjectIndex) => {
      const score: SubjectScore = { formative: {}, summative: {} };
      subject.objectives.forEach((objective, objectiveIndex) => {
        const omitted = (studentIndex * 5 + subjectIndex * 3 + objectiveIndex) % 37 === 0;
        score.formative[objective.id] = omitted ? null : 74 + ((studentIndex * 7 + subjectIndex * 5 + objectiveIndex * 3) % 24);
      });
      getSummativeFields(subject).forEach((field, fieldIndex) => {
        const omitted = (studentIndex * 7 + subjectIndex * 2 + fieldIndex) % 43 === 0;
        score.summative[field.key] = omitted ? null : 72 + ((studentIndex * 5 + subjectIndex * 7 + fieldIndex * 3) % 27);
      });
      grades[student.id][subject.id] = score;
    });
  });
  return grades;
}

export const coActivities: CoActivity[] = [
  {
    id: 'siaga-bencana',
    title: 'Siaga Bencana, Selamatkan Diri dan Sesama',
    shortTitle: 'Siaga Bencana',
    descriptions: {
      Berkembang: 'Siswa mulai menunjukkan kepedulian terhadap korban bencana, mengikuti simulasi dan membuat media edukasi dengan bimbingan. Siswa mampu menyebutkan penyebab serta dampak bencana secara sederhana, namun pelaksanaan peran belum konsisten.',
      'Berkembang Sesuai Harapan': 'Siswa menunjukkan empati dan kepedulian terhadap korban bencana. Siswa bekerja sama dengan baik dalam simulasi serta aktif membuat media edukatif, menjelaskan penyebab dan dampak bencana, dan melaksanakan peran sesuai kesepakatan.',
      'Sangat Berkembang': 'Siswa sangat peduli dan berempati terhadap korban bencana. Siswa sangat aktif bekerja sama dan berperan penting dalam simulasi serta pembuatan media edukasi, mampu menganalisis penyebab dan dampak bencana, serta mandiri dalam menjalankan perannya.',
    },
  },
  {
    id: 'makanan-bergizi',
    title: 'Makanan Bergizi',
    shortTitle: 'Makanan Bergizi',
    descriptions: {
      Berkembang: 'Peserta didik mulai mengenal konsep makanan bergizi seimbang, namun pemahaman dan keterlibatan dalam kegiatan masih terbatas serta memerlukan bimbingan guru.',
      'Berkembang Sesuai Harapan': 'Peserta didik mampu memahami konsep makanan bergizi seimbang dan berpartisipasi aktif dalam kegiatan sesuai peran dan arahan yang diberikan.',
      'Sangat Berkembang': 'Peserta didik menunjukkan pemahaman yang sangat baik tentang makanan bergizi seimbang serta berinisiatif, kreatif, dan mandiri dalam melaksanakan kegiatan.',
    },
  },
  {
    id: 'suara-demokrasi',
    title: 'Suara Demokrasi',
    shortTitle: 'Suara Demokrasi',
    descriptions: {
      Berkembang: 'Peserta didik mulai berani menyampaikan pendapat, meskipun masih terbatas dan belum konsisten.',
      'Berkembang Sesuai Harapan': 'Peserta didik aktif menyampaikan gagasan secara terbuka dan bertanggung jawab, serta mulai mampu mendengarkan, menanggapi, dan memberikan alasan logis atas pandangannya.',
      'Sangat Berkembang': 'Peserta didik terlibat aktif, kritis, dan reflektif dalam setiap proses diskusi. Peserta didik menunjukkan kemampuan berargumentasi yang kuat, empati terhadap perbedaan, serta komitmen terhadap hasil musyawarah.',
    },
  },
  {
    id: 'senam-sehat',
    title: 'Senam Sehat dan Hebat',
    shortTitle: 'Senam Sehat',
    descriptions: {
      Berkembang: 'Peserta didik baru mulai menunjukkan kemampuan dasar dalam mengikuti gerakan senam dan memahami manfaatnya. Masih membutuhkan bimbingan intensif dan belum mampu melakukan gerakan secara mandiri atau konsisten.',
      'Berkembang Sesuai Harapan': 'Peserta didik dapat mengikuti sebagian besar gerakan senam dengan bimbingan minimal dan mulai menunjukkan peningkatan kebugaran jasmani, koordinasi, serta sikap positif terhadap aktivitas fisik.',
      'Sangat Berkembang': 'Peserta didik menunjukkan kemampuan konsisten dan unggul dalam semua aspek senam, melakukan gerakan dengan koordinasi dan irama yang tepat, serta menunjukkan tingkat kebugaran jasmani yang tinggi.',
    },
  },
  {
    id: 'pembiasaan-ibadah',
    title: 'Pembiasaan Ibadah untuk Membentuk Karakter Religius dan Berakhlak Mulia',
    shortTitle: 'Pembiasaan Ibadah',
    descriptions: {
      Berkembang: 'Siswa mulai mengikuti kegiatan pembiasaan ibadah dengan arahan guru. Siswa menunjukkan sikap sopan dan menghormati aturan, namun masih perlu diingatkan untuk melaksanakannya secara rutin dan tertib.',
      'Berkembang Sesuai Harapan': 'Siswa melaksanakan kegiatan pembiasaan ibadah dengan cukup konsisten. Siswa menunjukkan sikap religius, disiplin, dan perilaku santun dalam keseharian di sekolah serta mematuhi aturan yang berlaku.',
      'Sangat Berkembang': 'Siswa melaksanakan pembiasaan ibadah secara mandiri dan konsisten. Siswa menunjukkan karakter religius yang kuat, berakhlak mulia, disiplin, serta menjadi teladan bagi teman-temannya di lingkungan sekolah.',
    },
  },
];

export const extraActivities: ExtraActivity[] = [
  { id: 'pramuka', name: 'Pramuka' },
  { id: 'pmr', name: 'PMR' },
  { id: 'basket', name: 'Basket' },
  { id: 'futsal', name: 'Futsal' },
  { id: 'tari', name: 'Tari' },
  { id: 'badminton', name: 'Badminton' },
  { id: 'paskibra', name: 'Paskibra' },
];

export function createDemoCoGrades(students = createDemoStudents()): CoGradeBook {
  const levels: CoLevel[] = ['Berkembang', 'Berkembang Sesuai Harapan', 'Sangat Berkembang'];
  return Object.fromEntries(students.map((student, studentIndex) => [
    student.id,
    Object.fromEntries(coActivities.map((activity, activityIndex) => [activity.id, levels[(studentIndex + activityIndex) % levels.length]])),
  ]));
}

export function createDemoExtraGrades(students = createDemoStudents()): ExtraGradeBook {
  const levels: ExtraLevel[] = ['Mulai Berkembang', 'Berkembang', 'Sangat Berkembang'];
  return Object.fromEntries(students.map((student, studentIndex) => {
    const secondActivity = extraActivities[(studentIndex % 6) + 1].id;
    return [student.id, Object.fromEntries(extraActivities.map((activity) => {
      if (activity.id !== 'pramuka' && activity.id !== secondActivity) return [activity.id, null];
      return [activity.id, levels[(studentIndex + (activity.id === 'pramuka' ? 1 : 0)) % levels.length]];
    }))];
  }));
}

export function createDemoExtraNotes(students = createDemoStudents(), grades = createDemoExtraGrades(students)): ExtraNotes {
  return Object.fromEntries(students.map((student) => [student.id, Object.fromEntries(extraActivities.flatMap((activity) => {
    const level = grades[student.id]?.[activity.id];
    return level ? [[activity.id, makeExtraDescription(student.name, activity.name, level)]] : [];
  }))]));
}

export function createDemoReportInfo(students = createDemoStudents()): ReportInfoBook {
  return Object.fromEntries(students.map((student, index) => [student.id, {
    bkNote: `${student.name} menunjukkan sikap yang ${index % 3 === 0 ? 'sangat baik, disiplin, dan menjadi teladan bagi teman-temannya' : index % 3 === 1 ? 'baik, bertanggung jawab, dan mampu bekerja sama dalam kegiatan kelas' : 'positif serta terus berkembang; perlu mempertahankan kedisiplinan dan kepercayaan diri'}.`,
    decision: 'Belum ditetapkan',
  }]));
}
