let obj = { matematika: 80, bahasa: 90, ipa: 70 , Nuclear : 100};

console.log("Orang Tua Saya Sedikit Bangga Nilai Saya. Adalah Sebagai Berikut : ");

for (let matapelajaran in obj) {
    console.log(" - " +matapelajaran + " : " + obj[matapelajaran]);
    if (matapelajaran == "ipa") {
        console.log("Nilai Raport Saya Berhenti Disini : " + matapelajaran);
        break;
    }
}

let obj2 = { Senapan : 'Mp5', Medicine : 'Paracetamol', Food : 'Sardine', tool : 'Knife' };

console.log("Saya Berada Di Zaman Zombie Apocalypse . Beriku Adalah Barang Barang Yang Saya Siapkan : ")
for (let barangBertahan in obj2) {
    console.log(" - " +barangBertahan + " : " + obj2[barangBertahan]);
}