const prompt = require("prompt-sync")({ sigint: true });

let l_alas = Number(prompt("Masukkan Luas Alas: "));
let l_selubung = Number(prompt("Masukkan Luas Selubung/Sisi Tegak: "));
let t = Number(prompt("Masukkan tinggi limas (t): "));

let V = (1/3) * l_alas * t;
let L = l_alas + l_selubung;

console.log("================================");
console.log("            H A S I L           ");
console.log("--------------------------------");
console.log(`Volume Limas\t\t: (${V.toFixed(2)}) cm3`);
console.log(`Luas Permukaan Limas\t: (${L.toFixed(2)}) cm2`);