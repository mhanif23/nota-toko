import { bacaPenjualan } from './baca.js';
import { buatNota } from './nota.js';
import { cetakNota } from './cetak.js';

const baris = bacaPenjualan(new URL('../data/penjualan.txt', import.meta.url));
const semuaNota = buatNota(baris);

for (const nota of semuaNota) {
  cetakNota(nota);
}
