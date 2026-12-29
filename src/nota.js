import { produk } from './produk.js';

export function buatNota(baris) {
  const daftar = new Map();

  for (const { nomor, kode, jumlah } of baris) {
    if (!daftar.has(nomor)) {
      daftar.set(nomor, { nomor, items: [] });
    }

    const nota = daftar.get(nomor);
    const item = nota.items.find((i) => i.kode === kode);

    if (item) {
      item.jumlah += jumlah;
    } else {
      nota.items.push({ kode, jumlah });
    }
  }

  return [...daftar.values()].map(hitungTotal);
}

function hitungTotal(nota) {
  let total = 0;

  const items = nota.items.map((item) => {
    const { nama, harga } = produk[item.kode];
    const subtotal = harga * item.jumlah;
    total += subtotal;
    return { ...item, nama, subtotal };
  });

  return { ...nota, items, total };
}
