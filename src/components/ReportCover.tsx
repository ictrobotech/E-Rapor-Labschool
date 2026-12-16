import type { SchoolSettings, Student } from '../types';

function CoverRow({ label, value }: { label: string; value?: string }) {
  return <div className="cover-data-row"><span>{label}</span><span>:</span><strong>{value || '—'}</strong></div>;
}

function formatBirthDate(value: string) {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }).format(date);
}

export function ReportCover({ student, settings }: { student: Student; settings: SchoolSettings }) {
  const birthInfo = `${student.birthPlace || '—'}, ${formatBirthDate(student.birthDate)}`;
  const gender = student.gender === 'L' ? 'Laki-Laki' : 'Perempuan';

  return (
    <div className="paper-wrap cover-wrap">
      <article className="cover-paper cover-paper--front print-area">
        <img className="cover-logo" src="/cover-logo.png" alt="" />
        <header className="cover-title"><h1>R A P O R</h1><h2>PESERTA DIDIK</h2><h3>SEKOLAH MENENGAH PERTAMA</h3><p>(SMP)</p></header>
        <div className="cover-front__fields">
          <div className="cover-student-field"><span>Nama Peserta Didik :</span><strong>{student.name}</strong></div>
          <div className="cover-student-field"><span>NISN / NIS</span><strong>{student.nisn} / {student.nis}</strong></div>
        </div>
        <footer className="cover-ministry">KEMENTERIAN PENDIDIKAN DAN KEBUDAYAAN<br />REPUBLIK INDONESIA</footer>
      </article>

      <article className="cover-paper print-area">
        <header className="cover-title"><h1>R A P O R</h1><h2>PESERTA DIDIK</h2><h3>SEKOLAH MENENGAH PERTAMA ( SMP )</h3></header>
        <div className="cover-data cover-data--school">
          <CoverRow label="Nama Sekolah" value={settings.schoolName} />
          <CoverRow label="NPSN" value={settings.npsn} />
          <CoverRow label="Alamat Sekolah" value={settings.address} />
          <CoverRow label="Kode Pos" value={settings.postalCode} />
          <CoverRow label="Desa / Kelurahan" value={settings.village} />
          <CoverRow label="Kecamatan" value={settings.district} />
          <CoverRow label="Kabupaten / Kota" value={settings.city} />
          <CoverRow label="Provinsi" value={settings.province} />
          <CoverRow label="Website" value={settings.website} />
          <CoverRow label="E-mail" value={settings.email} />
        </div>
      </article>

      <article className="cover-paper cover-paper--identity print-area">
        <h1 className="cover-section-title">IDENTITAS PESERTA DIDIK</h1>
        <div className="cover-data">
          <CoverRow label="Nama Peserta Didik" value={student.name} />
          <CoverRow label="NISN / NIS" value={`${student.nisn} / ${student.nis}`} />
          <CoverRow label="Tempat, Tanggal Lahir" value={birthInfo} />
          <CoverRow label="Jenis Kelamin" value={gender} />
          <CoverRow label="Agama" value={student.religion} />
          <CoverRow label="Pendidikan sebelumnya" value={student.previousSchool} />
          <CoverRow label="Alamat Peserta Didik" value={student.address} />
        </div>
        <section className="cover-identity-group"><h2>Nama Orang Tua</h2><CoverRow label="Ayah" value={student.fatherName} /><CoverRow label="Ibu" value={student.motherName} /></section>
        <section className="cover-identity-group"><h2>Pekerjaan Orang Tua</h2><CoverRow label="Ayah" value={student.fatherJob} /><CoverRow label="Ibu" value={student.motherJob} /></section>
        <section className="cover-identity-group"><h2>Alamat Orang Tua</h2><CoverRow label="Jalan" value={student.address} /><CoverRow label="Kelurahan/Desa" value={settings.village} /><CoverRow label="Kecamatan" value={settings.district} /><CoverRow label="Kabupaten / Kota" value={settings.city} /><CoverRow label="Provinsi" value={settings.province} /></section>
        <section className="cover-identity-group"><h2>Wali Peserta Didik</h2><CoverRow label="Nama" value="—" /><CoverRow label="Pekerjaan" value="—" /><CoverRow label="Alamat" value="—" /></section>
        <div className="cover-completion"><div className="cover-photo" role="img" aria-label="Kotak pas foto 3 x 4" /><footer className="cover-headmaster"><p><span className="cover-report-date">{settings.reportPlaceDate}</span><br />Kepala Sekolah,</p><strong>{settings.headmaster}</strong><span>NIP. {settings.headmasterNip}</span></footer></div>
      </article>
    </div>
  );
}
