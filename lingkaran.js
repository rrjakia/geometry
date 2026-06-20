const prompt = require("prompt-sync")({ sigint: true });

let r = Number(prompt("Masukkan jari-jari: "));
let L = Math.PI * Math.pow(r, 2);
let K = 2 * Math.PI * r;

console.log("================================");
console.log("            H A S I L           ");
console.log("--------------------------------");
console.log(`Luas Lingkaran\t\t: ${L.toFixed(2)}`);
console.log(`Keliling Lingkaran\t: ${K.toFixed(2)}`);