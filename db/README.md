# Neon PostgreSQL

`schema.sql` adalah rancangan awal untuk fase backend. Frontend saat ini tidak membuka koneksi database dan tidak memerlukan `DATABASE_URL`.

## Menyiapkan database

1. Buat proyek baru di Neon dan pilih region yang dekat dengan region Cloud Run.
2. Simpan connection string Neon sebagai secret backend, bukan sebagai variabel `VITE_*`.
3. Terapkan skema dari komputer yang memiliki `psql`:

```bash
export DATABASE_URL="postgresql://..."
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f db/schema.sql
```

4. Pada fase backend, simpan `DATABASE_URL` di Google Secret Manager dan pasangkan ke layanan API Cloud Run.
5. Gunakan role database dengan hak minimum dan aktifkan SSL. Jangan memberikan connection string kepada kode browser.

Belum ada migrasi atau seed yang dijalankan oleh frontend ini. Tidak ada dependensi maupun konfigurasi Supabase.
