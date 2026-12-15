# RaporLabs

Frontend aplikasi rapor digital untuk **SMP Labschool UNTAD Palu**, disusun mengikuti struktur dan formula workbook REKAPNA yang diberikan. Antarmuka menggunakan Bahasa Indonesia dan alur kerja guru/wali kelas.

## Fitur tahap awal

- Dashboard capaian kelas, grafik rata-rata mapel, progres rapor, dan peringkat siswa.
- Data siswa lengkap dengan pencarian, filter, tambah/edit/hapus, detail orang tua, kehadiran, dan ekspor CSV.
- Input asesmen formatif per TP serta sumatif tes/non tes per lingkup materi dan SAS.
- Kalkulasi otomatis nilai akhir, rekap kelas, rata-rata mapel, dan capaian kelas.
- Narasi otomatis dari TP tertinggi dan terendah.
- Pengelolaan TP dan lingkup materi yang sinkron dengan struktur nilai.
- Penilaian lima kegiatan kokurikuler dan tujuh ekstrakurikuler.
- Pratinjau rapor A4, rekap kelas, cetak, dan simpan sebagai PDF melalui dialog browser.
- Pengaturan identitas sekolah, periode akademik, penanggung jawab, dan catatan BK.
- Penyimpanan lokal agar perubahan demo tetap tersedia setelah reload.

Seluruh nama siswa dan nilai adalah **data demo fiktif**. Pada tahap ini belum ada autentikasi, API, atau sinkronisasi database.

## Teknologi

- React 19, TypeScript, Vite
- React Router, Recharts, Lucide
- Vitest untuk pengujian aturan kalkulasi
- Docker + Nginx untuk produksi
- GitHub Actions untuk CI
- Google Cloud Build dan Cloud Run untuk deployment
- Neon PostgreSQL untuk skema database tahap backend; tidak menggunakan Supabase

## Menjalankan lokal

Prasyarat: Node.js 22 dan npm.

```bash
npm install
npm run dev
```

Buka URL yang ditampilkan Vite. Perintah lain:

```bash
npm test
npm run build
npm run preview
```

Smoke test browser (memerlukan Chromium):

```bash
npx playwright install chromium
npm run test:e2e
```

## Struktur

```text
src/
  components/       Layout, navigasi, modal, toast, dan komponen bersama
  context/          State aplikasi dan persistensi localStorage
  data/             Data demo serta referensi kegiatan
  lib/              Kalkulasi, narasi, ekspor, dan pengujian
  pages/            Dashboard dan modul rapor
  types.ts          Tipe domain aplikasi
db/
  schema.sql        Skema awal Neon PostgreSQL
docs/
  architecture.md   Arsitektur target dan batas keamanan
  workbook-rules.md Pemetaan formula dan format workbook
.github/workflows/  Continuous integration
Dockerfile          Build produksi multi-stage
nginx.conf          SPA fallback dan static caching
cloudbuild.yaml     Build image dan deploy Cloud Run
```

## GitHub

Panduan lengkap tersedia di [PANDUAN_GITHUB.md](PANDUAN_GITHUB.md).

Setelah membuat repositori kosong di GitHub, hubungkan folder ini dari terminal:

```bash
git init
git add .
git commit -m "feat: frontend awal RaporLabs"
git branch -M main
git remote add origin https://github.com/USERNAME/rapor-labschool.git
git push -u origin main
```

Ganti `USERNAME` dengan akun atau organisasi Anda. Workflow `.github/workflows/ci.yml` akan menjalankan test, build, dan validasi Docker pada push ke `main` serta pull request.

## Deploy ke Google Cloud Run

Prasyarat: project Google Cloud aktif, billing, dan `gcloud` CLI yang sudah diautentikasi.

```bash
export PROJECT_ID="PROJECT_ID_ANDA"
export REGION="asia-southeast2"
export REPOSITORY="rapor-labschool"
export SERVICE_NAME="rapor-labschool"

gcloud config set project "$PROJECT_ID"
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com

gcloud artifacts repositories create "$REPOSITORY" \
  --repository-format=docker \
  --location="$REGION" \
  --description="Container RaporLabs"

gcloud builds submit \
  --config=cloudbuild.yaml \
  --substitutions=_REGION="$REGION",_REPOSITORY="$REPOSITORY",_SERVICE_NAME="$SERVICE_NAME"
```

Setelah selesai, ambil URL layanan:

```bash
gcloud run services describe "$SERVICE_NAME" \
  --region="$REGION" \
  --format="value(status.url)"
```

Untuk deployment otomatis dari GitHub, hubungkan repositori ke Cloud Build dan buat trigger yang menjalankan `cloudbuild.yaml` pada branch `main`. Berikan izin Cloud Build untuk menulis Artifact Registry dan melakukan deploy ke Cloud Run.

## Neon PostgreSQL

Skema awal tersedia di `db/schema.sql`. Skema tersebut **belum dihubungkan ke frontend** karena koneksi database harus melalui backend agar kredensial tidak terekspos. Petunjuk penerapan tersedia di `db/README.md` dan arsitektur target di `docs/architecture.md`.

## Acuan format

- [Workbook REKAPNA](https://drive.google.com/file/d/1zU_s7MIclywgeyN1I-vnphVP_Za3Lze3/view?usp=sharing)
- [Pemetaan aturan workbook](docs/workbook-rules.md)
