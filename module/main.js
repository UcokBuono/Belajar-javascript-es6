const { Kalkulator } = require('./class');

const kalkulator = new Kalkulator();
console.log(kalkulator.hitung('tambah', 10,3));
console.log(kalkulator.hitung('kurang', 10,3));
console.log(kalkulator.hitung('kali', 10,3));
console.log(kalkulator.hitung('bagi', 10,3));
console.log(kalkulator.modulo(10,3));