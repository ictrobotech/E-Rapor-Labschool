# Arsitektur Target

## Tahap saat ini

React + TypeScript berjalan sebagai single-page application. Data demo dan perubahan pengguna disimpan di `localStorage` browser. Tidak ada koneksi langsung ke database.

## Tahap integrasi

```text
GitHub → Cloud Build → Artifact Registry → Cloud Run (frontend/API)
                                             │
                                             └→ Neon PostgreSQL melalui TLS
```

- **GitHub** menyimpan source code dan menjalankan CI untuk test, build, dan validasi Docker.
- **Cloud Build** membangun image dan melakukan deployment ke **Cloud Run**.
- **Cloud Run** menyajikan frontend melalui Nginx. API backend dapat ditambahkan sebagai layanan Cloud Run terpisah.
- **Neon PostgreSQL** menjadi satu-satunya database relasional target. Skema awal tersedia di `db/schema.sql`.
- **Google Secret Manager** menyimpan `DATABASE_URL` dan kredensial API. Secret tidak boleh menggunakan prefix `VITE_*` atau dikirim ke browser.

## Batas keamanan

Browser tidak boleh terhubung langsung menggunakan connection string Neon. Seluruh operasi database harus melewati API backend dengan autentikasi, otorisasi per sekolah/kelas, validasi server, dan audit perubahan.

## Tahap berikutnya yang disarankan

1. API backend dan autentikasi pengguna berbasis peran.
2. Migrasi data workbook ke Neon melalui proses import tervalidasi.
3. Sinkronisasi frontend ke API dan penghapusan bertahap penyimpanan lokal.
4. Ekspor PDF/Excel sisi server dan riwayat revisi rapor.
