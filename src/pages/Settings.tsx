import { useState } from 'react';
import { Cloud, Database, Github, HardDrive, RotateCcw, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Logo, Modal, PageHeader } from '../components/UI';

export function Settings() {
  const { settings, students, subjects, resetDemo } = useApp();
  const [resetOpen, setResetOpen] = useState(false);

  const confirmReset = () => {
    resetDemo();
    setResetOpen(false);
  };

  return (
    <div>
      <PageHeader eyebrow="Konfigurasi aplikasi" title="Pengaturan" description="Kelola penyimpanan lokal dan fondasi teknologi aplikasi." />

      <aside className="settings-sidebar settings-sidebar--standalone">
        <section className="card settings-brand"><Logo /><div><span className="status-pill status-pill--active">Frontend aktif</span><p>Versi 1.0 • Tahap awal</p></div><dl><div><dt>Peserta didik</dt><dd>{students.length}</dd></div><div><dt>Mata pelajaran</dt><dd>{subjects.length}</dd></div><div><dt>Kelas aktif</dt><dd>{settings.className}</dd></div></dl></section>
        <section className="card architecture-card"><header><h2>Fondasi teknologi</h2><p>Disiapkan untuk tahap berikutnya.</p></header><div><span className="architecture-icon"><Github size={20} /></span><p><strong>GitHub</strong><small>Repositori & alur CI</small></p><i>Siap</i></div><div><span className="architecture-icon"><Cloud size={20} /></span><p><strong>Google Cloud Run</strong><small>Deployment container</small></p><i>Siap</i></div><div><span className="architecture-icon"><Database size={20} /></span><p><strong>Neon PostgreSQL</strong><small>Skema database awal</small></p><i>Backend</i></div><div className="architecture-note"><ShieldCheck size={16} /><span>Kredensial database tidak disimpan di frontend.</span></div></section>
        <section className="card local-data-card"><span><HardDrive size={22} /></span><h2>Penyimpanan lokal</h2><p>Pada tahap frontend, seluruh perubahan disimpan di browser perangkat ini. Belum tersinkronisasi ke Neon.</p><button className="button button--secondary button--full" onClick={() => setResetOpen(true)} type="button"><RotateCcw size={16} /> Muat ulang data demo</button></section>
      </aside>

      <Modal open={resetOpen} onClose={() => setResetOpen(false)} title="Muat ulang data demo?" description="Seluruh perubahan lokal akan diganti dengan data awal." footer={<><button className="button button--secondary" onClick={() => setResetOpen(false)}>Batal</button><button className="button button--danger" onClick={confirmReset}><RotateCcw size={16} /> Ya, muat ulang</button></>}><p className="confirm-text">Data siswa, nilai, penilaian kokurikuler, ekstrakurikuler, dan pengaturan akan kembali ke kondisi awal. Tindakan ini tidak dapat dibatalkan.</p></Modal>
    </div>
  );
}
