const prompt = require("prompt-sync")({ sigint: true });

let s = Number(prompt("Masukkan sisi: "));
let L = s * s;
let K = 4 * s;

console.log("================================");
console.log("            H A S I L           ");
console.log("--------------------------------");
console.log(`Luas Persegi\t\t: ${L.toFixed(2)}`);
console.log(`Keliling Persegi\t: ${K.toFixed(2)}`);