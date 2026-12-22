# `continue` di JavaScript

`continue` dipakai di dalam perulangan untuk **melewati sisa kode pada iterasi saat ini**, lalu langsung lanjut ke iterasi berikutnya. Perulangannya tidak berhenti.

## Contoh dasar

```javascript
for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    continue; // lewati angka 3
  }
  console.log(i);
}
// Output: 1, 2, 4, 5
```

## `continue` vs `break`

| Perintah | Efek |
|---|---|
| `continue` | Lewati iterasi ini, lanjut ke berikutnya |
| `break` | Hentikan perulangan sepenuhnya |

Jika `continue` pada contoh di atas diganti `break`, outputnya hanya `1, 2`.

## Hati-hati di `while`

Di `for`, bagian `i++` tetap dijalankan setelah `continue`. Di `while`, kamu harus menaikkan nilainya **sebelum** `continue`, atau terjadi perulangan tak berujung.

```javascript
let i = 0;
while (i < 5) {
  i++; // taruh di atas continue
  if (i === 3) continue;
  console.log(i);
}
```

## Label pada perulangan bersarang

Secara default, `continue` hanya berlaku untuk loop terdalam. Dengan label, kamu bisa melanjutkan loop luar:

```javascript
luar: for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    if (j === 2) continue luar;
    console.log(i, j);
  }
}
// Output: 1 1, 2 1, 3 1
```

## Tidak bisa dipakai di `forEach`

`continue` di dalam callback `forEach` akan menghasilkan `SyntaxError`. Gunakan `return` sebagai gantinya:

```javascript
[1, 2, 3].forEach(n => {
  if (n === 2) return; // mirip continue
  console.log(n);
});
```

## Kapan berguna?

`continue` cocok untuk menyaring data di awal loop agar kode tidak terlalu bersarang:

```javascript
for (const user of users) {
  if (!user.aktif) continue;
  if (!user.email) continue;

  kirimEmail(user);
}
```