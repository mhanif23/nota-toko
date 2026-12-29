# Nota toko

Program kecil yang membaca catatan penjualan, lalu mencetak nota per transaksi.

Butuh Node.js 18 atau lebih baru. Tidak ada yang perlu di-install.

```bash
npm start
```

## Format data

Setiap baris di `data/penjualan.txt` berisi `nomor nota;kode barang;jumlah`. Barang yang sama boleh muncul lebih dari sekali dalam satu nota, karena kasir kadang men-scan barang susulan.

## Laporan dari kasir

> Nota N-02 salah. Pembeli mengambil 2 kopi, 1 teh, lalu menambah 1 kopi lagi. Harusnya Rp44.000, tetapi yang tercetak jauh lebih besar. Nota lain kelihatannya benar.

## Tugasmu

1. Jalankan programnya dan pastikan masalahnya terlihat.
2. Jelaskan perjalanan data dari file sampai tercetak.
3. Sebutkan dugaanmu **sebelum** mengubah kode, dan cara membuktikannya.
4. Perbaiki, lalu tunjukkan bahwa nota lain tetap benar.

Ucapkan apa yang kamu pikirkan selama mengerjakan. Boleh membuka dokumentasi dan bertanya soal sintaks. Jangan memakai AI dulu.
