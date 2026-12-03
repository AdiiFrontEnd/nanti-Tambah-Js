# Operator Ternary di JavaScript


> Menurut Gw 
Operator ternary Adalah Sebuah Operato Yang Memlih Sebuah Nilai Berdasarkan Sebuah Kondisi yang Disebut Ternary Operator

> Dari Ai
Operator ternary adalah operator di JavaScript yang memilih satu dari dua nilai berdasarkan sebuah kondisi. Disebut "ternary" karena punya tiga bagian: kondisi, hasil jika benar, dan hasil jika salah.
---
Operator ternary adalah satu-satunya operator JavaScript yang punya **tiga operand**. Fungsinya seperti `if...else` versi singkat yang menghasilkan nilai.

## Sintaks Dasar

```javascript
kondisi ? nilaiJikaTrue : nilaiJikaFalse
```

## Contoh Sederhana

```javascript
const umur = 20;
const status = umur >= 18 ? "Dewasa" : "Anak-anak";
console.log(status); // "Dewasa"
```

Setara dengan:

```javascript
let status;
if (umur >= 18) {
  status = "Dewasa";
} else {
  status = "Anak-anak";
}
```

## Ternary Bersarang (Nested)

Bisa dirangkai untuk lebih dari dua kondisi:

```javascript
const nilai = 75;
const grade = nilai >= 90 ? "A"
            : nilai >= 80 ? "B"
            : nilai >= 70 ? "C"
            : "D";
console.log(grade); // "C"
```

Hati-hati: kalau terlalu dalam, kode jadi sulit dibaca. Dua tingkat biasanya masih wajar; lebih dari itu pertimbangkan `if/else` atau `switch`.

## Penggunaan Umum

**1. Di dalam template string**
```javascript
const online = true;
console.log(`Status: ${online ? "Online" : "Offline"}`);
```

**2. Sebagai argumen fungsi atau return**
```javascript
function sapa(jam) {
  return jam < 12 ? "Selamat pagi" : "Selamat siang";
}
```

**3. Di JSX / render kondisional (React)**
```jsx
{isLoggedIn ? <Dashboard /> : <Login />}
```

**4. Menentukan nilai default**
```javascript
const nama = user.nama ? user.nama : "Tamu";
```

## Ternary vs Operator Lain

Untuk nilai default, kadang ada opsi yang lebih ringkas:

```javascript
// Ternary
const nama = user.nama ? user.nama : "Tamu";

// Logical OR (menangkap semua nilai falsy, termasuk 0 dan "")
const nama2 = user.nama || "Tamu";

// Nullish coalescing (hanya null/undefined)
const nama3 = user.nama ?? "Tamu";
```

## Kesalahan Umum

**1. Menjadikannya pengganti if untuk side effect**
```javascript
// Kurang bagus
isValid ? console.log("OK") : console.log("Gagal");

// Lebih jelas
if (isValid) console.log("OK");
else console.log("Gagal");
```
Ternary paling pas dipakai ketika kamu **menghasilkan nilai**.

**2. Lupa bahwa nilai falsy ikut dihitung**
```javascript
const jumlah = 0;
console.log(jumlah ? "Ada" : "Kosong"); // "Kosong", karena 0 itu falsy
```

**3. Nested terlalu dalam** tanpa format yang rapi, sehingga membingungkan.

## Rangkuman

| Situasi | Pilihan |
|---|---|
| Dua kemungkinan, hasilnya berupa nilai | Ternary |
| Banyak kondisi kompleks | `if/else` atau `switch` |
| Sekadar nilai default | `??` atau `\|\|` |

Mau lanjut ke latihan kecil, atau kita bahas yang lebih spesifik, misalnya ternary di React atau perbandingannya dengan `switch`?