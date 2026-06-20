const prompt = require("prompt-sync")({ sigint: true });

let a = Number(prompt("Masukkan alas: "));
let t = Number(prompt("Masukkan tinggi: "));
let b = Number(prompt("Masukkan sisi b: "));
let c = Number(prompt("Masukkan sisi c: "));
let L = 0.5 * a * t;
let K = a + b + c;

console.log("================================");
console.log("            H A S I L           ");
console.log("--------------------------------");
console.log(`Luas Segitiga\t\t: (${L.toFixed(2)}) cm2`);
console.log(`Keliling Segitiga\t: (${K.toFixed(2)}) cm`);