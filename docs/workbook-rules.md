# Pemetaan Workbook Acuan

Sumber: [REKAPNA — SMP Labschool UNTAD Palu](https://drive.google.com/file/d/1zU_s7MIclywgeyN1I-vnphVP_Za3Lze3/view?usp=sharing).

Workbook memiliki 103 sheet. Frontend awal mengambil alur dan aturan utama berikut.

| Workbook | Implementasi frontend |
| --- | --- |
| `IDENTITAS` | Pengaturan sekolah, wali kelas, fase, semester, tahun pelajaran, dan tanggal rapor |
| `Data Siswa` | Identitas siswa, orang tua, alamat, telepon, dan kehadiran S/I/A |
| `TP ...` | Pengelolaan tujuan pembelajaran dan lingkup materi per mata pelajaran |
| `MAT`, `BI`, dan sheet formatif lain | Nilai per TP, rata-rata formatif, TP tertinggi dan terendah |
| `SUM...` | Tes/non tes per lingkup materi dan Sumatif Akhir Semester |
| `REKAPNA` | Nilai akhir, jumlah nilai, rata-rata kelas, dan capaian kelas |
| `NILAI KOKURIKULER` | Lima kegiatan, tiga tingkat capaian, dan narasi otomatis |
| `EKSTRA` | Tujuh kegiatan, empat predikat, dan keterangan per siswa |
| `BK` | Catatan wali kelas/BK per siswa |
| `RAPOR (2)` | Pratinjau rapor A4 dengan bagian intrakurikuler hingga tanda tangan |

## Aturan kalkulasi

- Skala input nilai adalah 0–100; sel kosong tidak ikut dalam rata-rata.
- Rata-rata formatif adalah rata-rata seluruh nilai TP yang terisi.
- Rata-rata sumatif adalah rata-rata asesmen tes/non tes yang terisi, termasuk SAS.
- Nilai akhir adalah `AVERAGE(rata-rata formatif, rata-rata sumatif)`, setara dengan rata-rata keduanya jika lengkap.
- Deskripsi kekuatan menggunakan TP formatif dengan nilai tertinggi; deskripsi bimbingan menggunakan TP terendah.
- Jumlah nilai adalah penjumlahan nilai akhir seluruh mata pelajaran.
- Capaian kelas menggunakan peringkat menurun berdasarkan jumlah nilai; nilai yang sama memperoleh peringkat yang sama.
- Rata-rata rekap per mapel hanya menggunakan nilai yang tersedia.

## Catatan sumber

- Daftar mapel acuan: Pendidikan Agama, Pendidikan Pancasila, Bahasa Indonesia, Matematika, IPA, IPS, Bahasa Inggris, PJOK, Prakarya, Informatika, dan Muatan Lokal.
- Daftar ekstrakurikuler: Pramuka, PMR, Basket, Futsal, Tari, Badminton, dan Paskibra.
- Sel deskripsi ekstrakurikuler pada workbook sumber masih kosong. Frontend menyediakan narasi awal yang dapat disunting.
- Data siswa, guru, dan nilai pada frontend adalah data demo fiktif; identitas sekolah dan kepala sekolah mengikuti workbook.
