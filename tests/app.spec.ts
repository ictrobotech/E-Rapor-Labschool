import { expect, test } from '@playwright/test';

test('dashboard dan seluruh halaman termuat tanpa error runtime', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/dashboard');
  await expect(page.getByRole('heading', { name: /Selamat datang/ })).toBeVisible();
  await expect(page.getByText('Peserta didik', { exact: true })).toBeVisible();

  for (const [path, heading] of [
    ['/siswa', 'Data Siswa'],
    ['/nilai', 'Input Nilai'],
    ['/tujuan-pembelajaran', 'Tujuan & Lingkup Materi'],
    ['/kokurikuler', 'Penilaian Kokurikuler'],
    ['/ekstrakurikuler', 'Ekstrakurikuler'],
    ['/rapor', 'Rapor & Rekap Nilai'],
    ['/pengaturan', 'Pengaturan'],
  ] as const) {
    await page.goto(path);
    await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test('menambahkan siswa baru dan menyimpannya', async ({ page }) => {
  await page.goto('/siswa');
  await page.getByRole('button', { name: 'Tambah Siswa' }).click();
  await page.getByPlaceholder('Nama sesuai dokumen resmi').fill('Siswa Pengujian');
  await page.getByPlaceholder('Contoh: 2627013').fill('2627999');
  await page.getByPlaceholder('10 digit angka').fill('0199999999');
  await page.locator('.modal__footer button[type="submit"]').click();
  await expect(page.getByText('Siswa Pengujian', { exact: true }).first()).toBeVisible();
  await expect(page.getByText(/berhasil ditambahkan/)).toBeVisible();
});

test('mengedit dan menyimpan nilai formatif', async ({ page }) => {
  await page.goto('/nilai');
  const firstScore = page.locator('.score-input').first();
  await firstScore.fill('99');
  await page.getByRole('button', { name: 'Simpan Nilai' }).click();
  await expect(page.getByRole('button', { name: 'Tersimpan' })).toBeDisabled();
  await expect(page.getByText(/Nilai Matematika berhasil disimpan/)).toBeVisible();
});

test('mengubah capaian kokurikuler dan membuka rekap', async ({ page }) => {
  await page.goto('/kokurikuler');
  await page.locator('.level-select').first().selectOption({ label: 'Sangat Berkembang' });
  await expect(page.locator('.level-select').first()).toHaveValue('Sangat Berkembang');
  await page.goto('/rapor?siswa=student-1');
  await expect(page.locator('.report-paper')).toContainText('Ahmad Fauzan');
  await page.getByRole('button', { name: 'Rekap Kelas' }).click();
  await expect(page.locator('.recap-table')).toBeVisible();
  await expect(page.locator('.recap-table tbody tr')).toHaveCount(12);
});

test('navigasi mobile dapat dibuka dan digunakan', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/dashboard');
  await page.getByRole('button', { name: 'Buka navigasi' }).click();
  await expect(page.locator('.sidebar')).toHaveClass(/sidebar--open/);
  await page.locator('.sidebar').getByRole('link', { name: 'Data Siswa' }).click();
  await expect(page).toHaveURL(/\/siswa/);
  await expect(page.locator('.sidebar')).not.toHaveClass(/sidebar--open/);
});
