`if` adalah **pernyataan percabangan**: cara memberi tahu program, "jalankan kode ini **hanya kalau** syaratnya terpenuhi."

## Analogi sehari-hari

> **Kalau** hujan, **maka** bawa payung.

Ada dua bagian:
- **Syarat (kondisi):** hujan
- **Aksi:** bawa payung

Kalau tidak hujan, aksinya dilewati.

## Di JavaScript

```javascript
let hujan = true;

if (hujan) {
  console.log("Bawa payung");
}
```

- `if` : kata kunci
- `(hujan)` : kondisi yang dicek, hasilnya `true` atau `false`
- `{ ... }` : kode yang dijalankan **hanya jika kondisi `true`**

Kalau `hujan = false`, tidak ada yang tercetak.

## Kalau ada pilihan lain: `else`

```javascript
if (hujan) {
  console.log("Bawa payung");
} else {
  console.log("Pakai topi saja");
}
```

Jadi komputer bisa **mengambil keputusan** sesuai kondisi, tidak cuma menjalankan perintah dari atas ke bawah.


# Alternative

# `if` di JavaScript

`if` dipakai untuk menjalankan kode hanya jika suatu kondisi bernilai **true**.

## 1. Bentuk dasar

```javascript
let umur = 18;

if (umur >= 17) {
  console.log("Boleh bikin KTP");
}
```

## 2. `if...else`

```javascript
let nilai = 60;

if (nilai >= 75) {
  console.log("Lulus");
} else {
  console.log("Remedial");
}
```

## 3. `if...else if...else`

Untuk banyak kondisi. Dicek dari atas, dan berhenti di kondisi pertama yang benar.

```javascript
let skor = 82;

if (skor >= 90) {
  console.log("A");
} else if (skor >= 80) {
  console.log("B");
} else if (skor >= 70) {
  console.log("C");
} else {
  console.log("D");
}
// Output: B
```

## 4. Operator pembanding

| Operator | Arti |
|---|---|
| `===` | sama (nilai dan tipe) |
| `!==` | tidak sama |
| `>` `<` `>=` `<=` | lebih besar/kecil |

> Pakai `===`, bukan `==`. Operator `==` melakukan konversi tipe otomatis, jadi `5 == "5"` bernilai `true`, padahal `5 === "5"` bernilai `false`.

## 5. Operator logika

```javascript
let umur = 20;
let punyaSIM = true;

if (umur >= 17 && punyaSIM) {      // AND: dua-duanya harus benar
  console.log("Boleh nyetir");
}

if (umur < 17 || !punyaSIM) {      // OR: salah satu benar; ! = kebalikan
  console.log("Belum boleh nyetir");
}
```

## 6. Truthy dan falsy

Kondisi `if` tidak harus berupa boolean. JavaScript menganggap nilai berikut sebagai **falsy**:

`false`, `0`, `""`, `null`, `undefined`, `NaN`

Selain itu dianggap **truthy** (termasuk `"0"`, `[]`, dan `{}`).

```javascript
let nama = "";

if (nama) {
  console.log("Halo " + nama);
} else {
  console.log("Nama kosong");
}
```

## 7. Ternary (if versi singkat)

```javascript
let status = umur >= 17 ? "Dewasa" : "Anak-anak";
```

## 8. Kesalahan umum

```javascript
// ❌ Salah: ini assignment (=), bukan perbandingan
if (x = 5) { }

// ✅ Benar
if (x === 5) { }
```

```javascript
// ❌ Titik koma setelah kurung membuat if jadi kosong
if (x > 5);
{
  console.log("selalu jalan");
}
```

Kalau mau lanjut, kita bisa bahas `switch`, *nested if*, atau latihan soal kecil. Mau yang mana?