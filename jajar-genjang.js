const prompt = require("prompt-sync")({ sigint: true });

let a = Number(prompt("Masukkan alas: "));
let t = Number(prompt("Masukkan tinggi: "));
let b = Number(prompt("Masukkan sisi miring (b): "));
let L = a * t;
let K = 2 * (a + b);

console.log("================================");
console.log("            H A S I L           ");
console.log("--------------------------------");
console.log(`Luas Jajar Genjang\t: ${L.toFixed(2)}`);
console.log(`Keliling Jajar Genjang\t: ${K.toFixed(2)}`);