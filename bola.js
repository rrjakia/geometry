const prompt = require("prompt-sync")({ sigint: true });

let r = Number(prompt("Masukkan jari-jari: "));

let V = (4/3) * Math.PI * Math.pow(r, 3);
let L = 4 * Math.PI * Math.pow(r, 2);

console.log("================================");
console.log("            H A S I L           ");
console.log("--------------------------------");
console.log(`Volume Bola\t\t: (${V.toFixed(2)}) cm3`);
console.log(`Luas Permukaan Bola\t: (${L.toFixed(2)}) cm2`);