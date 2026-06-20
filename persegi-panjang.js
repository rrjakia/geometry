const prompt = require("prompt-sync")({ sigint: true });

let p = Number(prompt("Masukkan panjang: "));
let l = Number(prompt("Masukkan lebar: "));
let L = p * l;
let K = 2 * (p + l);

console.log("================================");
console.log("            H A S I L           ");
console.log("--------------------------------");
console.log(`Luas Persegi Panjang\t: (${L.toFixed(2)}) cm2`);
console.log(`Keliling Persegi Panjang: (${K.toFixed(2)}) cm`);