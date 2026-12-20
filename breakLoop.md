> Menurut Gw Dulu Ya

Break Adalah Sebuah Syntax Untuk Mengherntikan Perulangan Pada Waktu Itu Juga 

# `break` di JavaScript

`break` menghentikan eksekusi sebuah perulangan atau `switch` saat itu juga. Program lalu lanjut ke kode setelah blok tersebut.

## 1. Di dalam perulangan

```javascript
for (let i = 1; i <= 10; i++) {
  if (i === 5) break;
  console.log(i);
}
// Output: 1 2 3 4
```

Begitu `i` bernilai 5, perulangan berhenti total. Angka 5 sampai 10 tidak diproses. `break` bekerja sama di `for`, `while`, `do...while`, `for...in`, dan `for...of`.

Kasus yang umum adalah mencari data lalu berhenti begitu ketemu:

```javascript
const users = ["Ani", "Budi", "Citra", "Dewi"];
let ditemukan = null;

for (const nama of users) {
  if (nama === "Citra") {
    ditemukan = nama;
    break; // tidak perlu cek sisanya
  }
}
```

## 2. Di dalam `switch`

Di sini `break` mencegah eksekusi "tembus" (*fall-through*) ke case berikutnya.

```javascript
const hari = 2;

switch (hari) {
  case 1:
    console.log("Senin");
    break;
  case 2:
    console.log("Selasa");
    break;
  default:
    console.log("Hari lain");
}
// Output: Selasa
```

Tanpa `break`, setelah mencetak "Selasa" program akan terus mengeksekusi case di bawahnya, termasuk `default`. Terkadang fall-through memang disengaja, misalnya untuk menggabungkan beberapa case:

```javascript
case "Sabtu":
case "Minggu":
  console.log("Akhir pekan");
  break;
```

## 3. Labeled `break` (perulangan bersarang)

`break` biasa hanya keluar dari perulangan **terdalam**. Untuk keluar dari perulangan luar, beri label:

```javascript
luar: for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    if (i === 1 && j === 1) break luar;
    console.log(i, j);
  }
}
// Output: 0 0, 0 1, 0 2, 1 0
```

Tanpa label, hanya perulangan `j` yang berhenti, sedangkan perulangan `i` tetap berjalan. Labeled break berguna tetapi jangan sering dipakai, karena alur kode jadi lebih sulit dibaca.

## 4. Jebakan: `break` tidak bisa dipakai di `forEach`

```javascript
[1, 2, 3].forEach((n) => {
  if (n === 2) break; // SyntaxError: Illegal break statement
});
```

Penyebabnya, `forEach` memanggil sebuah *fungsi* untuk setiap elemen, dan `break` tidak bisa menembus batas fungsi. Alternatifnya:

- Pakai `for...of` biasa, yang mendukung `break`.
- Pakai `some()` atau `every()`, yang berhenti saat callback mengembalikan nilai tertentu.
- Pakai `find()` atau `findIndex()` kalau tujuannya mencari elemen.

```javascript
const ada = [1, 2, 3, 4].some((n) => n === 3); // berhenti di 3
```

## 5. `break` vs `continue` vs `return`

| Perintah | Efek |
|---|---|
| `break` | Keluar dari seluruh perulangan/`switch` |
| `continue` | Lewati iterasi saat ini, lanjut ke iterasi berikutnya |
| `return` | Keluar dari seluruh **fungsi** (otomatis menghentikan perulangan di dalamnya) |

```javascript
for (let i = 1; i <= 5; i++) {
  if (i === 3) continue; // lewati 3
  console.log(i);        // 1 2 4 5
}
```

## Ringkasnya

- `break` dipakai untuk berhenti lebih awal ketika tujuan perulangan sudah tercapai.
- Di `switch`, jangan lupa `break` kecuali fall-through memang disengaja.
- Perulangan bersarang bisa dihentikan dengan label, tetapi pertimbangkan dulu apakah memecahnya jadi fungsi dengan `return` lebih rapi.
- Di `forEach`, `break` tidak berlaku.

Mau lanjut ke contoh latihan, atau ke `continue` dan labeled statement secara lebih dalam?