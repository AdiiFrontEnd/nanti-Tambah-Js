let index = 10;

do {
    // console.log("Percobaan Pertama | Nilai Sekarang  : " + index);
    let tumbal = 1;
    index++;
    console.log("Nilai Sekarang Ditambah " + tumbal + " Menjadi " + index);
} while (index < 10);


// CARA PAKE DO WHILE

// DO {

//     BLOK KODE NYA ADA DI SINI 

// } WHILE ( KONDISI);




console.log("========== SELAMAT DATANG DI RESTORAN SAYA ==========");
let menu = ["Nasi Goreng", "Bakso Goreng", "Ayam Goreng", "Mie Goreng", 'Ayam Goreng', "Sayur Goreng"];
console.log("Berikut Adalah Menu Menu Yang Ada Di Restoran Saya : ")

for (let makanan of menu) {
    console.log(" - " + makanan);
}

console.log("PELANGGAN YANG SEKARANG ADA DI RESTORAN SAYA : ")
let pelanggan = ["Adii", "Budi", "Caca", "Dian", "Eva"];

let i = 0;
do {
    console.log(" - " + pelanggan[i]);
    i++;
    if ( pelanggan[i] == "Eva") {
        break;
    }
} while ( i < pelanggan.length);