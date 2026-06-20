const prompt = require("prompt-sync")({ sigint: true });

let p = Number(prompt("Masukkan panjang: "));
let l = Number(prompt("Masukkan lebar: "));
let t = Number(prompt("Masukkan tinggi: "));

let V = p * l * t;
let L = 2 * (p * l + p * t + l * t);

console.log("================================");
console.log("            H A S I L           ");
console.log("--------------------------------");
console.log(`Volume Balok\t\t: (${V.toFixed(2)}) cm3`);
console.log(`Luas Permukaan Balok\t: (${L.toFixed(2)}) cm2`);