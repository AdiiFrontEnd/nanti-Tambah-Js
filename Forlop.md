# Loop `for` di JavaScript

Loop `for` dipakai untuk mengulang blok kode sebanyak jumlah tertentu. Ini bentuk dasarnya:

```javascript
for (inisialisasi; kondisi; perubahan) {
  // kode yang diulang
}
```

Contoh:

```javascript
for (let i = 0; i < 5; i++) {
  console.log("Iterasi ke-" + i);
}
// Iterasi ke-0 sampai ke-4
```

Prosesnya berjalan begini:
1. **Inisialisasi** (`let i = 0`) dijalankan sekali di awal.
2. **Kondisi** (`i < 5`) dicek sebelum setiap putaran. Jika `false`, loop berhenti.
3. **Blok kode** dijalankan jika kondisi `true`.
4. **Perubahan** (`i++`) dijalankan setelah blok selesai, lalu kembali ke langkah 2.

## Mengulang array

```javascript
const buah = ["apel", "mangga", "jeruk"];

for (let i = 0; i < buah.length; i++) {
  console.log(i, buah[i]);
}
```

## Variasi `for`

**Hitung mundur:**
```javascript
for (let i = 5; i > 0; i--) {
  console.log(i);
}
```

**Lompat dengan langkah tertentu:**
```javascript
for (let i = 0; i <= 10; i += 2) {
  console.log(i); // 0, 2, 4, 6, 8, 10
}
```

**`break` dan `continue`:**
```javascript
for (let i = 1; i <= 10; i++) {
  if (i === 3) continue; // lewati 3
  if (i === 7) break;    // berhenti di 7
  console.log(i);        // 1, 2, 4, 5, 6
}
```

**Nested loop (loop bersarang):**
```javascript
for (let baris = 1; baris <= 3; baris++) {
  let teks = "";
  for (let kolom = 1; kolom <= baris; kolom++) {
    teks += "*";
  }
  console.log(teks);
}
// *
// **
// ***
```

## Saudara-saudara `for`

| Loop | Kegunaan | Contoh |
|---|---|---|
| `for` | Jumlah putaran diketahui / butuh kontrol indeks | `for (let i=0; i<n; i++)` |
| `for...of` | Mengambil **nilai** dari array, string, Set, Map | `for (const x of arr)` |
| `for...in` | Mengambil **key/properti** dari objek | `for (const k in obj)` |
| `forEach` | Method array, tanpa `break` | `arr.forEach(x => ...)` |

```javascript
const angka = [10, 20, 30];

for (const n of angka) {
  console.log(n); // 10, 20, 30
}

const orang = { nama: "Budi", umur: 25 };
for (const key in orang) {
  console.log(key, orang[key]);
}
```

## Kesalahan yang sering terjadi

- **Infinite loop:** lupa mengubah variabel, misalnya `for (let i = 0; i < 5; )`.
- **Off-by-one:** memakai `<=` padahal seharusnya `<`, sehingga mengakses `arr[arr.length]` yang hasilnya `undefined`.
- **Memakai `var`:** `var` bersifat function-scoped, jadi bisa membingungkan, terutama dengan callback async di dalam loop. Gunakan `let`.
- **`for...in` pada array:** ini mengiterasi indeks sebagai string dan bisa ikut membawa properti tak terduga. Untuk array, pilih `for...of` atau `for` biasa.

## Latihan

Coba kerjakan salah satu:
1. Cetak semua bilangan genap dari 1 sampai 20.
2. Hitung jumlah semua elemen di `[3, 8, 1, 9, 4]`.
3. Buat pola segitiga angka (1, 12, 123, ...).

Kalau mau, kirim jawabanmu dan saya periksa. Atau kita bisa lanjut ke `while`, `do...while`, atau method array seperti `map` dan `filter`.