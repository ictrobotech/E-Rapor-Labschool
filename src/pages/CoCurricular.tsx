import { useMemo, useState } from 'react';
import { CheckCircle2, ChevronRight, Copy, Download, Info, Shapes, Sparkles } from 'lucide-react';
import { coActivities, useApp } from '../context/AppContext';
import { PageHeader } from '../components/UI';
import { downloadCsv } from '../lib/download';
import type { CoLevel } from '../types';

const levels: CoLevel[] = ['Berkembang', 'Berkembang Sesuai Harapan', 'Sangat Berkembang'];

export function CoCurricular() {
  const { students, coGrades, setCoGrades, settings, showToast } = useApp();
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id ?? '');
  const selectedStudent = students.find((student) => student.id === selectedStudentId) ?? students[0];

  const metrics = useMemo(() => {
    const counts = Object.fromEntries(levels.map((level) => [level, 0])) as Record<CoLevel, number>;
    let filled = 0;
    students.forEach((student) => coActivities.forEach((activity) => {
      const level = coGrades[student.id]?.[activity.id];
      if (level) { counts[level] += 1; filled += 1; }
    }));
    return { counts, completion: students.length ? Math.round((filled / (students.length * coActivities.length)) * 100) : 0 };
  }, [students, coGrades]);

  const updateLevel = (studentId: string, activityId: string, level: CoLevel | null) => {
    setCoGrades((current) => ({ ...current, [studentId]: { ...current[studentId], [activityId]: level } }));
  };

  const copyNarrative = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast('Narasi berhasil disalin.');
    } catch {
      showToast('Browser tidak mengizinkan penyalinan otomatis.', 'error');
    }
  };

  const exportCoGrades = () => {
    downloadCsv('penilaian-kokurikuler.csv', [
      ['No', 'NIS', 'NISN', 'Nama Murid', ...coActivities.flatMap((activity) => [`${activity.shortTitle} - Capaian`, `${activity.shortTitle} - Narasi`])],
      ...students.map((student, index) => [index + 1, student.nis, student.nisn, student.name, ...coActivities.flatMap((activity) => {
        const level = coGrades[student.id]?.[activity.id];
        return [level ?? '', level ? activity.descriptions[level] : ''];
      })]),
    ]);
    showToast('Penilaian kokurikuler berhasil diekspor.');
  };

  return (
    <div>
      <PageHeader eyebrow="Penguatan profil lulusan" title="Penilaian Kokurikuler" description="Nilai lima kegiatan kokurikuler dan hasilkan narasi capaian secara otomatis." actions={<button className="button button--secondary" onClick={exportCoGrades}><Download size={17} /> Ekspor CSV</button>} />

      <section className="co-summary-grid">
        <article className="co-summary-main"><span><Shapes size={24} /></span><div><small>Kelengkapan Penilaian</small><strong>{metrics.completion}%</strong><p>Kelas {settings.className} • Semester {settings.semester}</p></div><div className="co-progress-ring" style={{ '--progress': `${metrics.completion * 3.6}deg` } as React.CSSProperties}><CheckCircle2 size={25} /></div></article>
        {levels.map((level, index) => <article className={`co-level-stat co-level-stat--${index + 1}`} key={level}><span>0{index + 1}</span><div><strong>{metrics.counts[level]}</strong><p>{level}</p></div></article>)}
      </section>

      <section className="card table-card">
        <div className="assessment-tabs-row"><div><h2 className="section-title">Penilaian Murid</h2><p className="section-subtitle">Pilih capaian pada setiap kegiatan. Perubahan tersimpan otomatis.</p></div><span className="autosave-note"><i />Tersimpan Otomatis</span></div>
        <div className="table-scroll"><table className="data-table co-table"><thead><tr><th>No</th><th>Nama Murid</th>{coActivities.map((activity, index) => <th key={activity.id} title={activity.title}><span>Kegiatan {index + 1}</span><small>{activity.shortTitle}</small></th>)}</tr></thead><tbody>
          {students.map((student, index) => <tr key={student.id} className={selectedStudent?.id === student.id ? 'row-selected' : ''}><td className="muted">{index + 1}</td><td><button className="assessment-student" onClick={() => setSelectedStudentId(student.id)}><span className="avatar avatar--small avatar-spacer" aria-hidden="true" /><div><strong>{student.name}</strong><span>{student.nisn}</span></div><ChevronRight size={14} /></button></td>{coActivities.map((activity) => {
            const value = coGrades[student.id]?.[activity.id] ?? '';
            return <td key={activity.id}><select className={`level-select ${value ? `level-select--${levels.indexOf(value) + 1}` : ''}`} value={value} onChange={(event) => updateLevel(student.id, activity.id, event.target.value ? event.target.value as CoLevel : null)} aria-label={`${student.name} — ${activity.title}`}><option value="">Belum Dinilai</option>{levels.map((level) => <option key={level}>{level}</option>)}</select></td>;
          })}</tr>)}
        </tbody></table></div>
        <footer className="table-footer"><span>Tiga tingkat capaian: Berkembang, Berkembang Sesuai Harapan, Sangat Berkembang.</span><strong>{students.length} Murid × {coActivities.length} Kegiatan</strong></footer>
      </section>

      {selectedStudent && <section className="card co-narrative-section">
        <header className="card__header"><div><h2><Sparkles size={19} /> Pratinjau Narasi Rapor</h2><p>Narasi dipilih otomatis berdasarkan capaian setiap kegiatan.</p></div><select value={selectedStudent.id} onChange={(event) => setSelectedStudentId(event.target.value)}>{students.map((student) => <option key={student.id} value={student.id}>{student.name}</option>)}</select></header>
        <div className="selected-student-banner"><span className="avatar avatar-spacer" aria-hidden="true" /><div><strong>{selectedStudent.name}</strong><span>NIS {selectedStudent.nis} • NISN {selectedStudent.nisn}</span></div><span>{coActivities.filter((activity) => coGrades[selectedStudent.id]?.[activity.id]).length}/{coActivities.length} Kegiatan Dinilai</span></div>
        <div className="co-narrative-list">{coActivities.map((activity, index) => {
          const level = coGrades[selectedStudent.id]?.[activity.id];
          return <article key={activity.id}><div className="co-narrative-list__top"><span>Kegiatan {index + 1}</span>{level && <span className={`level-pill level-pill--${levels.indexOf(level) + 1}`}>{level}</span>}</div><h3>{activity.title}</h3><p>{level ? activity.descriptions[level] : 'Pilih capaian untuk menampilkan narasi.'}</p>{level && <button className="text-button" onClick={() => copyNarrative(activity.descriptions[level])}><Copy size={15} /> Salin Narasi</button>}</article>;
        })}</div>
        <div className="objective-info"><Info size={18} /><p>Narasi mengikuti pilihan capaian pada workbook acuan. Penyesuaian redaksi dapat dilakukan pada tahap integrasi backend.</p></div>
      </section>}
    </div>
  );
}
