

### Do 
Gampang Nya Adalah Sebuah Statement Untuk Mencoba Sebuah Blok Kode sebelum memulai Perulangan Dengan While Jadi Cuma `Tak` Doang gitu



## Sintaks

```javascript
do {
  // kode yang diulang
} while (kondisi);
```

## Contoh dasar

```javascript
let i = 1;

do {
  console.log("Angka ke-" + i);
  i++;
} while (i <= 3);

// Angka ke-1
// Angka ke-2
// Angka ke-3
```

Alurnya: jalankan isi blok, cek `i <= 3`, kalau `true` ulangi, kalau `false` berhenti.

## Bedanya dengan `while`

```javascript
let x = 10;

while (x < 5) {
  console.log("while");      // tidak pernah tampil
}

do {
  console.log("do while");   // tampil 1 kali
} while (x < 5);
```

`while` mengecek kondisi **sebelum** menjalankan kode, sedangkan `do...while` mengecek **sesudahnya**.

## Kapan dipakai?

Saat sesuatu harus dilakukan dulu sebelum bisa dinilai, misalnya meminta input sampai valid (jalankan di browser):

```javascript
let umur;

do {
  umur = Number(prompt("Masukkan umur kamu:"));
} while (!(umur > 0));

console.log("Umur kamu: " + umur);
```

Kita harus bertanya dulu, baru bisa tahu jawabannya valid atau tidak. Perlu diingat, di contoh ini menekan "Cancel" akan memunculkan pertanyaannya lagi.

## Hal yang sering bikin salah

- **Infinite loop:** lupa mengubah variabel kondisi (misalnya lupa `i++`), sehingga perulangan tidak pernah berhenti.
- **Scope variabel:** variabel `let` atau `const` yang dibuat di dalam `do { }` tidak bisa dipakai di `while (...)`. Deklarasikan di luar.
- **`break` dan `continue`:** `break` menghentikan perulangan, sedangkan `continue` langsung lompat ke pengecekan kondisi.

## Latihan

Coba buat program dengan `do...while` yang menjumlahkan angka 1 sampai 10 (hasilnya harus **55**). Kirim kodemu ke sini, nanti kita bahas bareng.