const prompt = require("prompt-sync")({ sigint: true });

let s = Number(prompt("Masukkan sisi: "));

let V = Math.pow(s, 3);
let L = 6 * Math.pow(s, 2);

console.log("================================");
console.log("            H A S I L           ");
console.log("--------------------------------");
console.log(`Volume Kubus\t\t: (${V.toFixed(2)}) cm3`);
console.log(`Luas Permukaan Kubus\t: (${L.toFixed(2)}) cm2`);