

for ( let index = 0; index < 10; index++) {
    if (index == 6) {
        break;
    }
    console.log("Sekarang Index : " +index)
}

let a = 10;
let b = 20;
let combos = a + b;

switch (true) {
    case combos > 30:
        console.log("Combinations Adalah : " + combos);
        break;
    case a === b:
        console.log("A dan B Adama");
        break;
        case a !== b:
            console.log("A dan B Tidak Sama");
            break;
}

const i = 0;

for (let urutan = i; urutan < 16; urutan++) {

    console.log(urutan);
    if ( urutan == 10 ) {
        console.log("Urutan Berhenti Disini : " + urutan);
        break;
    }
}

// Jadi Intinya Break Adalah Sebuah Statement Untuk Menghentika Perulangan Apapu Yang Terjadi.
