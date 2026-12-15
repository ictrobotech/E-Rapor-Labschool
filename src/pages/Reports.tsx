import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Download, FileCheck2, FileText, Printer, Trophy } from 'lucide-react';
import { coActivities, extraActivities, useApp } from '../context/AppContext';
import { Avatar, PageHeader } from '../components/UI';
import { average, formatScore, getClassRanking, getClassSubjectAverage, getFinalGrade, getStudentAverage, getSubjectNarrative } from '../lib/calculations';
import { downloadCsv } from '../lib/download';

export function Reports() {
  const { students, subjects, grades, settings, coGrades, extraGrades, extraNotes, reportInfo, setReportInfo, showToast } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') === 'rekap' ? 'rekap' : 'rapor';
  const selectedStudent = students.find((student) => student.id === searchParams.get('siswa')) ?? students[0];
  const ranking = useMemo(() => getClassRanking(students, subjects, grades), [students, subjects, grades]);
  const rankMap = useMemo(() => new Map(ranking.map((row) => [row.studentId, row])), [ranking]);

  if (!selectedStudent) return null;
  const selectedRank = rankMap.get(selectedStudent.id);
  const selectedAverage = getStudentAverage(selectedStudent.id, subjects, grades);
  const selectedReport = reportInfo[selectedStudent.id] ?? { bkNote: '', decision: 'Belum ditetapkan' as const };
  const assessedExtras = extraActivities.filter((activity) => extraGrades[selectedStudent.id]?.[activity.id]);

  const changeTab = (tab: 'rapor' | 'rekap') => {
    setSearchParams(tab === 'rekap' ? { tab } : { siswa: selectedStudent.id });
  };

  const exportRecap = () => {
    downloadCsv(`rekap-nilai-${settings.className.replaceAll(' ', '-')}.csv`, [
      ['No', 'Nama Siswa', ...subjects.map((subject) => subject.name), 'Jumlah', 'Capaian Kelas'],
      ...students.map((student, index) => {
        const row = rankMap.get(student.id);
        return [index + 1, student.name, ...subjects.map((subject) => getFinalGrade(grades[student.id]?.[subject.id])), row?.total, row?.rank];
      }),
      ['', 'RATA-RATA', ...subjects.map((subject) => getClassSubjectAverage(subject.id, students, grades)), average(ranking.map((row) => row.total).filter((total) => total > 0)), ''],
    ]);
    showToast('Rekap nilai kelas berhasil diekspor.');
  };

  return (
    <div className="reports-page">
      <PageHeader eyebrow="Dokumen hasil belajar" title="Rapor & Rekap Nilai" description="Tinjau dokumen rapor per siswa atau rekap capaian seluruh kelas sebelum dicetak." actions={<>{activeTab === 'rekap' && <button className="button button--secondary" onClick={exportRecap}><Download size={17} /> Ekspor CSV</button>}<button className="button button--primary" onClick={() => window.print()}><Printer size={17} /> Cetak / Simpan PDF</button></>} />

      <section className="report-toolbar card">
        <div className="segmented-tabs report-tabs"><button className={activeTab === 'rapor' ? 'active' : ''} onClick={() => changeTab('rapor')}><FileText size={17} /> Rapor Siswa</button><button className={activeTab === 'rekap' ? 'active' : ''} onClick={() => changeTab('rekap')}><FileCheck2 size={17} /> Rekap Kelas</button></div>
        {activeTab === 'rapor' ? <label className="report-student-select"><span>Pilih peserta didik</span><select value={selectedStudent.id} onChange={(event) => setSearchParams({ siswa: event.target.value })}>{students.map((student) => <option key={student.id} value={student.id}>{student.name} — {student.nisn}</option>)}</select></label> : <div className="report-toolbar__meta"><span>Kelas<strong>{settings.className}</strong></span><span>Semester<strong>{settings.semester}</strong></span><span>Tahun<strong>{settings.academicYear}</strong></span></div>}
      </section>

      {activeTab === 'rapor' ? (
        <div className="report-layout">
          <div className="paper-wrap">
            <article className="report-paper print-area">
              <header className="report-paper__title"><h1>LAPORAN HASIL BELAJAR PESERTA DIDIK</h1><h2>(RAPOR)</h2></header>
              <section className="report-identity"><div><p><span>Nama Peserta Didik</span><strong>: {selectedStudent.name}</strong></p><p><span>NISN</span><strong>: {selectedStudent.nisn}</strong></p><p><span>Sekolah</span><strong>: {settings.schoolName}</strong></p><p><span>Alamat</span><strong>: {settings.address}</strong></p></div><div><p><span>Kelas</span><strong>: {settings.className}</strong></p><p><span>Fase</span><strong>: {settings.phase}</strong></p><p><span>Semester</span><strong>: {settings.semester}</strong></p><p><span>Tahun Pelajaran</span><strong>: {settings.academicYear}</strong></p></div></section>

              <section className="report-section"><h3>I. INTRAKURIKULER</h3><table className="report-table report-subjects"><thead><tr><th>No</th><th>Muatan Pelajaran</th><th>Nilai Akhir</th><th>Capaian Kompetensi</th></tr></thead><tbody>{subjects.map((subject, index) => {
                const score = grades[selectedStudent.id]?.[subject.id];
                const narrative = getSubjectNarrative(subject, score);
                return <tr key={subject.id}><td>{index + 1}</td><td><strong>{subject.name}</strong></td><td className="report-score">{formatScore(getFinalGrade(score))}</td><td>{narrative ? <><p>{narrative.strength}.</p><p>{narrative.improvement}.</p></> : <p>Belum ada capaian yang dapat dideskripsikan.</p>}</td></tr>;
              })}</tbody></table></section>

              <section className="report-section"><h3>II. EKSTRAKURIKULER</h3><table className="report-table"><thead><tr><th>No</th><th>Ekstrakurikuler</th><th>Predikat</th><th>Keterangan</th></tr></thead><tbody>{assessedExtras.length ? assessedExtras.map((activity, index) => <tr key={activity.id}><td>{index + 1}</td><td><strong>{activity.name}</strong></td><td>{extraGrades[selectedStudent.id]?.[activity.id]}</td><td>{extraNotes[selectedStudent.id]?.[activity.id] || '—'}</td></tr>) : <tr><td colSpan={4}>Belum ada penilaian ekstrakurikuler.</td></tr>}</tbody></table></section>

              <section className="report-section"><h3>III. KOKURIKULER</h3><div className="report-co-list">{coActivities.map((activity) => {
                const level = coGrades[selectedStudent.id]?.[activity.id];
                return <div key={activity.id}><h4>{activity.title}</h4><span>{level ?? 'Belum dinilai'}</span><p>{level ? activity.descriptions[level] : 'Belum ada deskripsi capaian.'}</p></div>;
              })}</div></section>

              <section className="report-section report-attendance"><h3>IV. KEHADIRAN</h3><table className="report-table"><tbody><tr><td>1</td><td>Sakit</td><td>{selectedStudent.attendance.sick} hari</td></tr><tr><td>2</td><td>Izin</td><td>{selectedStudent.attendance.permission} hari</td></tr><tr><td>3</td><td>Tanpa Keterangan</td><td>{selectedStudent.attendance.absent} hari</td></tr></tbody></table></section>

              <section className="report-section"><h3>V. CATATAN GURU BIMBINGAN KONSELING (BK)</h3><div className="report-note">{selectedReport.bkNote || 'Tidak ada catatan.'}</div></section>
              <section className="report-section report-decision"><h3>VI. KEPUTUSAN</h3><p>Berdasarkan pencapaian kompetensi pada semester ke-1 dan ke-2, peserta didik ditetapkan:</p><div><span className={selectedReport.decision === 'Naik ke Kelas' ? 'selected' : ''}>NAIK KE KELAS {selectedReport.decision === 'Naik ke Kelas' && <Check size={14} />}</span><span className={selectedReport.decision === 'Tinggal Kelas' ? 'selected' : ''}>TINGGAL KELAS {selectedReport.decision === 'Tinggal Kelas' && <Check size={14} />}</span></div></section>

              <footer className="report-signatures"><p className="report-date">{settings.reportPlaceDate}</p><div className="report-signatures__row"><div><p>Orang Tua,</p><span>……………………………………</span></div><div><p>Wali Kelas {settings.className},</p><strong>{settings.homeroomTeacher}</strong><span>NIP. {settings.homeroomNip}</span></div></div><div className="report-headmaster"><p>Mengetahui,<br />Kepala Sekolah</p><strong>{settings.headmaster}</strong><span>NIP. {settings.headmasterNip}</span></div></footer>
            </article>
          </div>

          <aside className="report-sidebar">
            <section className="card report-student-card"><Avatar name={selectedStudent.name} size="large" /><h2>{selectedStudent.name}</h2><p>NISN {selectedStudent.nisn}</p><div><span><small>Rata-rata</small><strong>{formatScore(selectedAverage)}</strong></span><span><small>Capaian kelas</small><strong>#{selectedRank?.rank ?? '—'}</strong></span></div></section>
            <section className="card report-editor"><header><h2>Data pendukung</h2><span>Tersimpan otomatis</span></header><label className="form-field"><span>Catatan wali kelas / BK</span><textarea rows={6} value={selectedReport.bkNote} onChange={(event) => setReportInfo((current) => ({ ...current, [selectedStudent.id]: { ...selectedReport, bkNote: event.target.value } }))} placeholder="Tuliskan catatan perkembangan siswa..." /></label><label className="form-field"><span>Keputusan akhir tahun</span><select value={selectedReport.decision} onChange={(event) => setReportInfo((current) => ({ ...current, [selectedStudent.id]: { ...selectedReport, decision: event.target.value as typeof selectedReport.decision } }))}><option>Belum ditetapkan</option><option>Naik ke Kelas</option><option>Tinggal Kelas</option></select><small>Biasanya ditetapkan pada akhir Semester Genap.</small></label></section>
            <section className="card report-summary"><div><FileCheck2 size={20} /><p><strong>Siap untuk ditinjau</strong><span>Periksa kembali nilai dan narasi sebelum mencetak.</span></p></div><ul><li><Check size={14} /> {subjects.length} mata pelajaran</li><li><Check size={14} /> {assessedExtras.length} ekstrakurikuler</li><li><Check size={14} /> {coActivities.filter((activity) => coGrades[selectedStudent.id]?.[activity.id]).length} kegiatan kokurikuler</li></ul></section>
          </aside>
        </div>
      ) : (
        <section className="card table-card recap-card print-area">
          <header className="recap-header"><div><span>REKAP NILAI AKHIR SISWA</span><h2>{settings.schoolName}</h2><p>Fase {settings.phase} • Kelas {settings.className} • Semester {settings.semester} • Tahun Pelajaran {settings.academicYear}</p></div><span className="status-pill status-pill--active"><Trophy size={14} /> Peringkat otomatis</span></header>
          <div className="table-scroll"><table className="data-table recap-table"><thead><tr><th>No</th><th>Nama Siswa</th>{subjects.map((subject) => <th key={subject.id} title={subject.name}>{subject.shortName}</th>)}<th>Jumlah</th><th>Capaian Kelas</th></tr></thead><tbody>{students.map((student, index) => {
            const row = rankMap.get(student.id);
            return <tr key={student.id}><td>{index + 1}</td><td><button onClick={() => setSearchParams({ siswa: student.id })}>{student.name}</button></td>{subjects.map((subject) => <td key={subject.id}>{formatScore(getFinalGrade(grades[student.id]?.[subject.id]))}</td>)}<td><strong>{formatScore(row?.total)}</strong></td><td><span className={`rank-badge ${(row?.rank ?? 99) <= 3 ? 'rank-badge--top' : ''}`}>{row?.rank ?? '—'}</span></td></tr>;
          })}</tbody><tfoot><tr><td colSpan={2}>RATA-RATA</td>{subjects.map((subject) => <td key={subject.id}>{formatScore(getClassSubjectAverage(subject.id, students, grades))}</td>)}<td>{formatScore(average(ranking.map((row) => row.total).filter((total) => total > 0)))}</td><td>—</td></tr></tfoot></table></div>
          <footer className="table-footer"><span>Nilai akhir adalah rata-rata asesmen formatif dan sumatif. Peringkat dihitung dari jumlah nilai.</span><strong>{students.length} peserta didik</strong></footer>
          <div className="recap-signatures"><div><p>Mengetahui,<br />Kepala Sekolah<br />{settings.schoolName}</p><strong>{settings.headmaster}</strong><span>NIP. {settings.headmasterNip}</span></div><div><p>Wali Kelas {settings.className}</p><strong>{settings.homeroomTeacher}</strong><span>NIP. {settings.homeroomNip}</span></div></div>
        </section>
      )}
    </div>
  );
}
