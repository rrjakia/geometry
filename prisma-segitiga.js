const prompt = require("prompt-sync")({ sigint: true });

let l_alas = Number(prompt("Masukkan Luas Alas: "));
let k_alas = Number(prompt("Masukkan Keliling Alas: "));
let t = Number(prompt("Masukkan tinggi prisma: "));

let V = l_alas * t;
let L = 2 * l_alas + k_alas * t;

console.log("================================");
console.log("            H A S I L           ");
console.log("--------------------------------");
console.log(`Volume Prisma\t\t: (${V.toFixed(2)}) cm3`);
console.log(`Luas Permukaan Prisma\t: (${L.toFixed(2)}) cm2`);