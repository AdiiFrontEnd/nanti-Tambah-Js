const namaorang = "iril";
const ucapan = "Haloo " + namaorang;

console.log("====")
console.log(ucapan)
console.log("====")

if (ucapan == "Haloo iril") {
    console.log("Kamu Berhasil!!!")
} else {
    console.log("Kamu Gagal!!!")
}


const umur = 19;

if ( umur <= 18 ) {
    console.log("iril Kamu Masih kecil Gaboleh Bawa Motor")
} else {
    console.log("iril Kamu Sudah Boleh Bawa Motor")
}


const uang_Yang_Dimilik_Iril = 1000000;
const tabungan_Yang_Ada = 10000000 ;

if ( uang_Yang_Dimilik_Iril >= 1000000  && tabungan_Yang_Ada >= 1000000) {
    console.log("iril Uang Kamu Sudah Cukup")
} else {
    console.log("Kamu Belum Bisa Membeli Nya")
}


// ELSE IF 

let orang = [0,1,2,3,4,5,6,7,8,9,10];
const hasil1 = orang[1] + orang[4];

if ( hasil1 <= 5 ) {
    console.log("Kamu Berhasil Memecah Soal")
} else if ( hasil >= 100) {
    console.log("Sepertinya Kamu Sudah Berlebihan")
} else {
    console.log("Kamu Belum Berhasil Memecah Soal")
}