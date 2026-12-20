# Fokus ke `for...in`

## Apa itu?

`for...in` adalah perulangan yang mengambil **nama properti (kunci)** dari sebuah **objek**, satu per satu.

Kalau `for...of` itu "ambil isinya", `for...in` itu "ambil labelnya".

## Sintaks dasar

```js
for (const kunci in objek) {
  // kode yang dijalankan untuk tiap kunci
}
```

- `kunci`: variabel penampung **nama properti** pada putaran saat ini. Selalu berupa **string**.
- `objek`: objek yang mau ditelusuri.

## Contoh sederhana

```js
const siswa = { nama: "Budi", umur: 17, kelas: "XII" };

for (const kunci in siswa) {
  console.log(kunci);
}
// nama
// umur
// kelas
```

Yang keluar hanya **labelnya**. Untuk mengambil nilainya, pakai kunci itu untuk mengakses objek:

```js
for (const kunci in siswa) {
  console.log(kunci + ": " + siswa[kunci]);
}
// nama: Budi
// umur: 17
// kelas: XII
```

Perhatikan `siswa[kunci]` memakai **kurung siku**. Kalau ditulis `siswa.kunci`, JavaScript akan mencari properti yang namanya harfiah "kunci", dan hasilnya `undefined`.

## Isi `kunci` di tiap putaran

| Putaran | Isi `kunci` | Isi `siswa[kunci]` |
|---|---|---|
| 1 | "nama" | "Budi" |
| 2 | "umur" | 17 |
| 3 | "kelas" | "XII" |

## Analogi untuk menjelaskan ke orang lain

> Bayangkan objek itu lemari dengan laci berlabel: "nama", "umur", "kelas". `for...in` itu seperti membaca **tulisan label di tiap laci** satu per satu. Kalau mau tahu isi lacinya, kamu buka laci itu pakai labelnya (`siswa[kunci]`).

## Cara membacanya

```js
for (const kunci in siswa) { ... }
```

Dibaca: **"Untuk setiap kunci di dalam siswa, lakukan ini."**

## Contoh penggunaan

**Menghitung jumlah properti**

```js
let jumlah = 0;
for (const kunci in siswa) {
  jumlah++;
}
console.log(jumlah); // 3
```

**Mencari properti tertentu**

```js
const harga = { apel: 5000, jeruk: 7000, mangga: 10000 };

for (const buah in harga) {
  if (harga[buah] > 6000) {
    console.log(buah + " mahal");
  }
}
// jeruk mahal
// mangga mahal
```

## Hal yang harus diwaspadai

1. **Hasilnya selalu string.** Pada array, indeksnya berupa `"0"`, `"1"`, bukan angka `0`, `1`.
2. **Jangan dipakai untuk array.** Ia bisa ikut mengambil properti tambahan dan urutannya tidak dijamin sesuai harapan. Pakai `for...of` untuk array.
3. **Ikut mengambil properti warisan (prototype).** Kalau objekmu mewarisi dari objek lain, properti warisan yang enumerable ikut terbaca. Pengamannya:

```js
for (const kunci in siswa) {
  if (Object.hasOwn(siswa, kunci)) {
    console.log(kunci);
  }
}
```

`Object.hasOwn` memastikan hanya properti milik objek itu sendiri yang diproses.

## Perbandingan dengan `for...of`

```js
const data = ["a", "b"];

for (const x in data) console.log(x); // "0", "1"  (kunci/indeks)
for (const x of data) console.log(x); // "a", "b"  (nilai)
```

Cara mengingatnya: **in = kunci**, **of = nilai**.

## Kalimat singkat untuk dihafal

> **`for...in` = ambil nama properti objek satu per satu, lalu pakai nama itu untuk mengakses nilainya.**

Latihan: ada objek `{ matematika: 80, bahasa: 90, ipa: 70 }`. Pakai `for...in` untuk menampilkan tiap mapel beserta nilainya, lalu hitung totalnya. Kirim jawabanmu kalau mau saya cek.

```
Jadi Intinya Adalah :

For In Adalah Sebuah Statement Untum Mengambil Key Properti Pada Sebuah Objek. kalo Udah Belajar Ini Pasti Paham kok
```
