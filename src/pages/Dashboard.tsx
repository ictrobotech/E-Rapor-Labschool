import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  Check,
  ChevronRight,
  ClipboardCheck,
  ClipboardPenLine,
  FileText,
  GraduationCap,
  Shapes,
  Sparkles,
  Trophy,
  UsersRound,
} from 'lucide-react';
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useApp, coActivities, extraActivities } from '../context/AppContext';
import { average, formatScore, getClassRanking, getClassSubjectAverage, getGradeCompletion, getStudentAverage } from '../lib/calculations';
import { Avatar } from '../components/UI';

export function Dashboard() {
  const { students, subjects, grades, settings, coGrades, extraGrades } = useApp();
  const navigate = useNavigate();

  const metrics = useMemo(() => {
    const subjectAverages = subjects.map((subject) => ({
      name: subject.shortName,
      average: getClassSubjectAverage(subject.id, students, grades) ?? 0,
      color: subject.color,
    }));
    const classAverage = average(students.map((student) => getStudentAverage(student.id, subjects, grades))) ?? 0;
    const completion = getGradeCompletion(students, subjects, grades);
    const coTotal = students.length * coActivities.length;
    const coFilled = students.reduce((sum, student) => sum + coActivities.filter((activity) => coGrades[student.id]?.[activity.id]).length, 0);
    const extraTotal = students.length;
    const extraFilled = students.filter((student) => extraActivities.some((activity) => extraGrades[student.id]?.[activity.id])).length;
    return {
      subjectAverages,
      classAverage,
      completion,
      coCompletion: coTotal ? Math.round((coFilled / coTotal) * 100) : 0,
      extraCompletion: extraTotal ? Math.round((extraFilled / extraTotal) * 100) : 0,
      ranking: getClassRanking(students, subjects, grades),
    };
  }, [students, subjects, grades, coGrades, extraGrades]);

  const today = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
  const teacherName = settings.homeroomTeacher.split(',')[0];
  const topStudents = metrics.ranking.slice(0, 5).map((row) => ({ ...row, student: students.find((student) => student.id === row.studentId)! }));

  const statCards = [
    { label: 'Peserta didik', value: students.length, suffix: 'siswa', note: `Kelas ${settings.className} • Fase ${settings.phase}`, icon: UsersRound, tone: 'teal' },
    { label: 'Rata-rata kelas', value: formatScore(metrics.classAverage), suffix: '', note: 'Gabungan seluruh mapel', icon: GraduationCap, tone: 'blue' },
    { label: 'Kelengkapan nilai', value: metrics.completion, suffix: '%', note: 'Formatif dan sumatif', icon: ClipboardCheck, tone: 'amber' },
    { label: 'Kokurikuler', value: metrics.coCompletion, suffix: '%', note: `${coActivities.length} kegiatan terdata`, icon: Shapes, tone: 'purple' },
  ];

  return (
    <div className="dashboard-page">
      <section className="welcome-banner">
        <div className="welcome-banner__pattern" />
        <div className="welcome-banner__content">
          <span className="welcome-banner__date"><Sparkles size={15} /> {today}</span>
          <h1>Selamat datang, {teacherName}!</h1>
          <p>Satu ruang untuk memantau capaian, melengkapi asesmen, dan menyiapkan rapor kelas {settings.className}.</p>
          <div className="welcome-banner__actions">
            <button className="button button--light" onClick={() => navigate('/nilai')}><ClipboardPenLine size={18} /> Lanjutkan input nilai <ArrowRight size={17} /></button>
            <button className="button button--ghost-light" onClick={() => navigate('/rapor?tab=rekap')}>Lihat rekap kelas</button>
          </div>
        </div>
        <div className="welcome-banner__period">
          <div className="period-ring" style={{ '--progress': `${metrics.completion * 3.6}deg` } as React.CSSProperties}>
            <div><strong>{metrics.completion}%</strong><span>terisi</span></div>
          </div>
          <div><span>Periode aktif</span><strong>Semester {settings.semester}</strong><small>Tahun Pelajaran {settings.academicYear}</small></div>
        </div>
      </section>

      <section className="stats-grid">
        {statCards.map((stat) => (
          <article className="stat-card" key={stat.label}>
            <div className={`stat-card__icon stat-card__icon--${stat.tone}`}><stat.icon size={22} /></div>
            <div className="stat-card__body"><span>{stat.label}</span><div><strong>{stat.value}</strong><small>{stat.suffix}</small></div><p>{stat.note}</p></div>
          </article>
        ))}
      </section>

      <section className="dashboard-grid">
        <article className="card chart-card">
          <header className="card__header">
            <div><h2>Rata-rata mata pelajaran</h2><p>Gambaran nilai akhir kelas {settings.className}</p></div>
            <button className="text-button" onClick={() => navigate('/rapor?tab=rekap')}>Detail rekap <ArrowUpRight size={16} /></button>
          </header>
          <div className="chart-container" aria-label="Grafik rata-rata nilai per mata pelajaran">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics.subjectAverages} margin={{ top: 12, right: 4, left: -24, bottom: 2 }}>
                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e8eeec" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#71807b', fontSize: 10, fontFamily: 'Plus Jakarta Sans' }} interval={0} angle={-28} textAnchor="end" height={58} />
                <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: '#8a9692', fontSize: 11 }} ticks={[0, 25, 50, 75, 100]} />
                <Tooltip cursor={{ fill: '#f3f7f5' }} contentStyle={{ borderRadius: 12, border: '1px solid #e2e9e6', boxShadow: '0 8px 24px rgba(20,50,42,.08)', fontFamily: 'Plus Jakarta Sans', fontSize: 12 }} />
                <Bar dataKey="average" name="Rata-rata" radius={[6, 6, 2, 2]} maxBarSize={34}>
                  {metrics.subjectAverages.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <footer className="chart-card__footer"><span><i className="legend-dot" /> Nilai akhir = rata-rata formatif dan sumatif</span><strong>Skala 0–100</strong></footer>
        </article>

        <article className="card progress-card">
          <header className="card__header"><div><h2>Kesiapan rapor</h2><p>Progres pengisian semester ini</p></div><span className="status-pill status-pill--active">Berjalan</span></header>
          <div className="progress-list">
            {[
              { label: 'Data peserta didik', value: 100, icon: UsersRound, path: '/siswa' },
              { label: 'Nilai intrakurikuler', value: metrics.completion, icon: ClipboardPenLine, path: '/nilai' },
              { label: 'Nilai kokurikuler', value: metrics.coCompletion, icon: Shapes, path: '/kokurikuler' },
              { label: 'Ekstrakurikuler', value: metrics.extraCompletion, icon: Trophy, path: '/ekstrakurikuler' },
            ].map((item) => (
              <button key={item.label} onClick={() => navigate(item.path)} className="progress-item">
                <span className="progress-item__icon"><item.icon size={18} /></span>
                <div><div><strong>{item.label}</strong><span>{item.value}%</span></div><div className="progress-track"><i style={{ width: `${item.value}%` }} /></div></div>
                <ChevronRight size={16} />
              </button>
            ))}
          </div>
          <button className="button button--primary button--full" onClick={() => navigate('/rapor')}><FileText size={17} /> Pratinjau rapor</button>
        </article>
      </section>

      <section className="dashboard-bottom-grid">
        <article className="card top-students-card">
          <header className="card__header"><div><h2>Capaian siswa terbaik</h2><p>Berdasarkan jumlah nilai akhir seluruh mapel</p></div><button className="text-button" onClick={() => navigate('/rapor?tab=rekap')}>Lihat semua <ArrowUpRight size={16} /></button></header>
          <div className="top-students-list">
            {topStudents.map((row) => (
              <button key={row.studentId} onClick={() => navigate(`/rapor?siswa=${row.studentId}`)}>
                <span className={`rank-number ${row.rank !== null && row.rank <= 3 ? `rank-number--${row.rank}` : ''}`}>{row.rank ?? '—'}</span>
                <Avatar name={row.student.name} />
                <div><strong>{row.student.name}</strong><span>NISN {row.student.nisn}</span></div>
                <span className="student-average">{formatScore(row.average)}<small>rata-rata</small></span>
                <ChevronRight size={17} />
              </button>
            ))}
          </div>
        </article>

        <article className="card quick-card">
          <header className="card__header"><div><h2>Aksi cepat</h2><p>Mulai pekerjaan Anda</p></div></header>
          <div className="quick-actions">
            <button onClick={() => navigate('/siswa?baru=true')}><span className="quick-actions__icon quick-actions__icon--teal"><UsersRound size={20} /></span><div><strong>Tambah siswa</strong><small>Lengkapi data peserta didik</small></div><ArrowUpRight size={17} /></button>
            <button onClick={() => navigate('/tujuan-pembelajaran')}><span className="quick-actions__icon quick-actions__icon--blue"><BookOpenCheck size={20} /></span><div><strong>Atur tujuan pembelajaran</strong><small>Kelola TP dan lingkup materi</small></div><ArrowUpRight size={17} /></button>
            <button onClick={() => navigate('/rapor')}><span className="quick-actions__icon quick-actions__icon--amber"><FileText size={20} /></span><div><strong>Cetak rapor</strong><small>Tinjau dan cetak hasil belajar</small></div><ArrowUpRight size={17} /></button>
          </div>
          <div className="quick-card__note"><Check size={16} /><span>Perubahan tersimpan otomatis di perangkat ini.</span></div>
        </article>
      </section>
    </div>
  );
}
