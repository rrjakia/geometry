const prompt = require("prompt-sync")({ sigint: true });

let d1 = Number(prompt("Masukkan diagonal 1: "));
let d2 = Number(prompt("Masukkan diagonal 2: "));
let s = Number(prompt("Masukkan sisi: "));
let L = 0.5 * d1 * d2;
let K = 4 * s;

console.log("================================");
console.log("            H A S I L           ");
console.log("--------------------------------");
console.log(`Luas Belah Ketupat\t: ${L.toFixed(2)}`);
console.log(`Keliling Belah Ketupat\t: ${K.toFixed(2)}`);