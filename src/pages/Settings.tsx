import { useState } from 'react';
import { Cloud, Database, Github, HardDrive, RotateCcw, Save, School, ShieldCheck, UserRound } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Logo, Modal, PageHeader } from '../components/UI';
import { defaultSettings } from '../data/demo';
import type { SchoolSettings } from '../types';

function SettingField({ label, value, onChange, required = false, type = 'text' }: { label: string; value: string; onChange: (value: string) => void; required?: boolean; type?: string }) {
  return <label className="form-field"><span>{label}{required && <i>*</i>}</span><input type={type} value={value} onChange={(event) => onChange(event.target.value)} required={required} /></label>;
}

export function Settings() {
  const { settings, setSettings, students, subjects, showToast, resetDemo } = useApp();
  const [draft, setDraft] = useState<SchoolSettings>(settings);
  const [resetOpen, setResetOpen] = useState(false);
  const dirty = JSON.stringify(draft) !== JSON.stringify(settings);
  const update = (key: keyof SchoolSettings, value: string) => setDraft((current) => ({ ...current, [key]: value }));

  const saveSettings = (event: React.FormEvent) => {
    event.preventDefault();
    setSettings(draft);
    showToast('Pengaturan sekolah dan periode berhasil disimpan.');
  };

  const confirmReset = () => {
    resetDemo();
    setDraft(defaultSettings);
    setResetOpen(false);
  };

  return (
    <div>
      <PageHeader eyebrow="Konfigurasi aplikasi" title="Pengaturan" description="Sesuaikan identitas sekolah, periode akademik, dan penanggung jawab rapor." actions={<button className="button button--primary" type="submit" form="settings-form" disabled={!dirty}><Save size={17} /> {dirty ? 'Simpan Perubahan' : 'Tersimpan'}</button>} />

      <form id="settings-form" onSubmit={saveSettings} className="settings-layout">
        <div className="settings-main">
          <section className="card settings-section"><header><span><School size={21} /></span><div><h2>Identitas Sekolah</h2><p>Informasi ini ditampilkan pada rapor dan rekap nilai.</p></div></header><div className="form-grid form-grid--2"><SettingField label="Nama Sekolah" value={draft.schoolName} onChange={(value) => update('schoolName', value)} required /><SettingField label="NPSN" value={draft.npsn} onChange={(value) => update('npsn', value)} required /><SettingField label="Alamat Sekolah" value={draft.address} onChange={(value) => update('address', value)} /><SettingField label="E-mail" type="email" value={draft.email} onChange={(value) => update('email', value)} /><SettingField label="Desa / Kelurahan" value={draft.village} onChange={(value) => update('village', value)} /><SettingField label="Kecamatan" value={draft.district} onChange={(value) => update('district', value)} /><SettingField label="Kabupaten / Kota" value={draft.city} onChange={(value) => update('city', value)} /><SettingField label="Provinsi" value={draft.province} onChange={(value) => update('province', value)} /><SettingField label="Kode Pos" value={draft.postalCode} onChange={(value) => update('postalCode', value)} /><SettingField label="Website" value={draft.website} onChange={(value) => update('website', value)} /></div></section>

          <section className="card settings-section"><header><span><UserRound size={21} /></span><div><h2>Penanggung Jawab</h2><p>Nama dan NIP dicantumkan pada bagian tanda tangan.</p></div></header><div className="form-grid form-grid--2"><SettingField label="Nama Kepala Sekolah" value={draft.headmaster} onChange={(value) => update('headmaster', value)} required /><SettingField label="NIP Kepala Sekolah" value={draft.headmasterNip} onChange={(value) => update('headmasterNip', value)} /><SettingField label="Nama Wali Kelas" value={draft.homeroomTeacher} onChange={(value) => update('homeroomTeacher', value)} required /><SettingField label="NIP / NUPTK Wali Kelas" value={draft.homeroomNip} onChange={(value) => update('homeroomNip', value)} /></div></section>

          <section className="card settings-section"><header><span><Cloud size={21} /></span><div><h2>Periode Akademik</h2><p>Atur konteks kelas dan semester yang sedang aktif.</p></div></header><div className="form-grid form-grid--3"><SettingField label="Kelas" value={draft.className} onChange={(value) => update('className', value)} required /><label className="form-field"><span>Fase</span><select value={draft.phase} onChange={(event) => update('phase', event.target.value)}><option>D</option><option>C</option><option>B</option><option>A</option></select></label><label className="form-field"><span>Semester</span><select value={draft.semester} onChange={(event) => update('semester', event.target.value)}><option>Ganjil</option><option>Genap</option></select></label><label className="form-field"><span>Tahun pelajaran</span><select value={draft.academicYear} onChange={(event) => update('academicYear', event.target.value)}><option>2026/2027</option><option>2025/2026</option><option>2024/2025</option></select></label><SettingField label="Tempat / Tanggal Rapor" value={draft.reportPlaceDate} onChange={(value) => update('reportPlaceDate', value)} /></div></section>
        </div>

        <aside className="settings-sidebar">
          <section className="card settings-brand"><Logo /><div><span className="status-pill status-pill--active">Frontend aktif</span><p>Versi 1.0 • Tahap awal</p></div><dl><div><dt>Peserta didik</dt><dd>{students.length}</dd></div><div><dt>Mata pelajaran</dt><dd>{subjects.length}</dd></div><div><dt>Kelas aktif</dt><dd>{settings.className}</dd></div></dl></section>
          <section className="card architecture-card"><header><h2>Fondasi teknologi</h2><p>Disiapkan untuk tahap berikutnya.</p></header><div><span className="architecture-icon"><Github size={20} /></span><p><strong>GitHub</strong><small>Repositori & alur CI</small></p><i>Siap</i></div><div><span className="architecture-icon"><Cloud size={20} /></span><p><strong>Google Cloud Run</strong><small>Deployment container</small></p><i>Siap</i></div><div><span className="architecture-icon"><Database size={20} /></span><p><strong>Neon PostgreSQL</strong><small>Skema database awal</small></p><i>Backend</i></div><div className="architecture-note"><ShieldCheck size={16} /><span>Kredensial database tidak disimpan di frontend.</span></div></section>
          <section className="card local-data-card"><span><HardDrive size={22} /></span><h2>Penyimpanan lokal</h2><p>Pada tahap frontend, seluruh perubahan disimpan di browser perangkat ini. Belum tersinkronisasi ke Neon.</p><button className="button button--secondary button--full" onClick={() => setResetOpen(true)} type="button"><RotateCcw size={16} /> Muat ulang data demo</button></section>
        </aside>
      </form>

      <Modal open={resetOpen} onClose={() => setResetOpen(false)} title="Muat ulang data demo?" description="Seluruh perubahan lokal akan diganti dengan data awal." footer={<><button className="button button--secondary" onClick={() => setResetOpen(false)}>Batal</button><button className="button button--danger" onClick={confirmReset}><RotateCcw size={16} /> Ya, muat ulang</button></>}><p className="confirm-text">Data siswa, nilai, penilaian kokurikuler, ekstrakurikuler, dan pengaturan akan kembali ke kondisi awal. Tindakan ini tidak dapat dibatalkan.</p></Modal>
    </div>
  );
}
