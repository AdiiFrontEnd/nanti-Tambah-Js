# `while` di JavaScript

`while` dipakai untuk **mengulang blok kode selama suatu kondisi bernilai  `true`**.

## Sintaks dasar

```javascript
while (kondisi) {
  // kode yang diulang
}
```

> Intinya Jika Kondisi True. Kode Yang ada Di Dalam Statement Akan Di Jalankan.

Kondisi dicek **sebelum** setiap putaran. Kalau sejak awal sudah `false`, isinya tidak pernah dijalankan.

## Contoh sederhana

```javascript
let i = 1;              // 1. inisialisasi

while (i <= 5) {        // 2. kondisi
  console.log(i);
  i++;                  // 3. perubahan
}
// Output: 1 2 3 4 5 (masing-masing di baris baru)
```

Kalau `i++` lupa ditulis, `i` akan selalu 1 dan terjadi **infinite loop** yang bisa membuat browser macet.

## Kapan pakai `while`, bukan `for`?

Biasanya `for` dipakai saat jumlah perulangan sudah diketahui, sedangkan `while` saat **belum diketahui**.

```javascript
let angka = 1000;
let langkah = 0;

while (angka > 1) {
  angka = Math.floor(angka / 2);
  langkah++;
}

console.log(langkah); // 9
```

## `break` dan `continue`

- `break` menghentikan loop.
- `continue` melompat ke putaran berikutnya.

```javascript
let n = 0;

while (true) {
  n++;
  if (n === 3) continue;  // lewati angka 3
  if (n > 5) break;       // berhenti
  console.log(n);         // 1 2 4 5
}
```

## Saudaranya: `do...while`

Kondisi dicek **setelah** blok dijalankan, jadi isinya minimal berjalan **satu kali**.

```javascript
let x = 10;

do {
  console.log(x);  // tetap tercetak: 10
  x++;
} while (x < 5);
```

## Coba tebak 🤔

Apa output kode ini?

```javascript
let a = 5;

while (a > 0) {
  a -= 2;
  console.log(a);
}
```

Coba jawab dulu, nanti kita bahas. Setelah itu bisa lanjut ke loop pada array atau membuat game tebak angka.