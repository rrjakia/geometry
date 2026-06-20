const prompt = require("prompt-sync")({ sigint: true });

let d1 = Number(prompt("Masukkan diagonal 1: "));
let d2 = Number(prompt("Masukkan diagonal 2: "));
let p = Number(prompt("Masukkan sisi miring 1: "));
let q = Number(prompt("Masukkan sisi miring 2: "));
let L = 0.5 * d1 * d2;
let K = 2 * (p + q);

console.log("================================");
console.log("            H A S I L           ");
console.log("--------------------------------");
console.log(`Luas Layang-layang\t: ${L.toFixed(2)}`);
console.log(`Keliling Layang-layang\t: ${K.toFixed(2)}`);