let urutan = 0;

for (let i = urutan; i < 10; i++) {
    if (i == 5) {
        continue;
    } else {
        console.log(i);
    }
}

let urutan2 = 10
for (let i = urutan2; i <= 10; i--) {
    if (i == 7 ) {
        continue;
    } else if (i == 0) {
        break;
    }
    else {
        console.log(i);
    }
}