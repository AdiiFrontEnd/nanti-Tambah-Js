# Fokus ke `for...of`

(Penulisan yang benar adalah `for...of`, bukan "for off".)

## Apa itu?

`for...of` adalah perulangan yang mengambil **nilai satu per satu** dari sesuatu yang bisa diulang (*iterable*). Anggap saja seperti membaca isi keranjang: kamu ambil item pertama, lalu kedua, dan seterusnya sampai habis.

## Sintaks dasar

```js
for (const item of koleksi) {
  // kode yang dijalankan untuk tiap item
}
```

- `item`: variabel penampung nilai pada putaran saat ini. Namanya bebas.
- `koleksi`: sesuatu yang iterable, misalnya array atau string.
- `const` aman dipakai karena variabel dibuat ulang di setiap putaran. Pakai `let` kalau nilainya mau diubah di dalam blok.

## Contoh paling sederhana

```js
const nama = ["Budi", "Sari", "Andi"];

for (const n of nama) {
  console.log("Halo, " + n);
}
// Halo, Budi
// Halo, Sari
// Halo, Andi
```

## Contoh penggunaan umum

**1. Menjumlahkan angka**

```js
const nilai = [80, 90, 70];
let total = 0;

for (const n of nilai) {
  total += n;
}
console.log(total); // 240
```

**2. Menelusuri huruf dalam string**

```js
for (const huruf of "JS") {
  console.log(huruf);
}
// J
// S
```

**3. Berhenti di tengah dengan `break`**

```js
const angka = [1, 2, 3, 4, 5];

for (const a of angka) {
  if (a === 3) break;
  console.log(a);
}
// 1
// 2
```

**4. Melewati item tertentu dengan `continue`**

```js
for (const a of [1, 2, 3, 4]) {
  if (a % 2 === 0) continue; // lewati genap
  console.log(a);
}
// 1
// 3
```

**5. Butuh indeks juga? Pakai `.entries()`**

```js
const buah = ["apel", "jeruk", "mangga"];

for (const [i, b] of buah.entries()) {
  console.log(i, b);
}
// 0 apel
// 1 jeruk
// 2 mangga
```

**6. Menelusuri objek lewat `Object.entries()`**

```js
const siswa = { nama: "Budi", umur: 17 };

for (const [kunci, nilai] of Object.entries(siswa)) {
  console.log(kunci + ": " + nilai);
}
// nama: Budi
// umur: 17
```

## Apa saja yang bisa dipakai?

Array, string, `Set`, `Map`, `arguments`, NodeList (hasil `querySelectorAll`), dan objek lain yang iterable.

Yang **tidak bisa**: objek biasa seperti `{a: 1}`. Ubah dulu pakai `Object.keys()`, `Object.values()`, atau `Object.entries()`.

## Tips cepat

- Bahasa sederhananya: *"untuk setiap item di dalam koleksi, lakukan ini"*.
- Gunakan `for...of` kalau kamu hanya butuh nilainya.
- Kalau butuh kontrol penuh atas indeks, perulangan `for (let i = 0; ...)` klasik masih cocok.


## Kayak ForEach Lah.
> Menurut Gw Dulu
> For Of Adalah Sebuah Statement Untuk Mengambil Nilai Dari Sesuatu (Iterable) Yang Bisa Diulang.
> Misal Kaya Ambil Nilai Dari Array.
> Misal Kaya Ambil Nilai Dari String.

