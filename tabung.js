const prompt = require("prompt-sync")({ sigint: true });

let r = Number(prompt("Masukkan jari-jari: "));
let t = Number(prompt("Masukkan tinggi tabung: "));

let V = Math.PI * Math.pow(r, 2) * t;
let L = 2 * Math.PI * r * (r + t);

console.log("================================");
console.log("            H A S I L           ");
console.log("--------------------------------");
console.log(`Volume Tabung\t\t: (${V.toFixed(2)}) cm3`);
console.log(`Luas Permukaan Tabung\t: (${L.toFixed(2)}) cm2`);