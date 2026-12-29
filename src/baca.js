import { readFileSync } from 'node:fs';

export function bacaPenjualan(lokasi) {
  const isi = readFileSync(lokasi, 'utf8');

  return isi
    .trim()
    .split('\n')
    .map((baris) => {
      const [nomor, kode, jumlah] = baris.trim().split(';');
      return { nomor, kode, jumlah };
    });
}
