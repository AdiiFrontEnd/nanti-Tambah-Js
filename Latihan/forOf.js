
let user = ["Adii", "Citra", "Dian", "Eva", "Felix"];

for (let nama of user) {
    console.log("USER : " + nama);
    if (nama == "Eva") {
        console.log("Berhenti Pada : " + nama);
        break;
    }
}

let barangGweh = ["Sepatu", "Baju", "Celana", "Jas", "Topi", "bomb"];

console.log("Gw Bakal Mengecek Barang Berikut Adalah Hal Yang Udah Selesai");

for (let barang of barangGweh) {
    console.log(" - " + barang);
    if (barang == "Topi") {
        console.log("Berhenti Mengecek Barang Di : " + barang);
        break;
    }
}