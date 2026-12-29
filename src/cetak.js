const rupiah = (angka) => 'Rp' + angka.toLocaleString('id-ID');

export function cetakNota(nota) {
  console.log(`Nota ${nota.nomor}`);
  for (const item of nota.items) {
    console.log(`  ${item.nama} x${item.jumlah} = ${rupiah(item.subtotal)}`);
  }
  console.log(`  Total: ${rupiah(nota.total)}\n`);
}
