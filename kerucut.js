const prompt = require("prompt-sync")({ sigint: true });

let r = Number(prompt("Masukkan jari-jari: "));
let t = Number(prompt("Masukkan tinggi kerucut: "));

let s = Math.sqrt(Math.pow(r, 2) + Math.pow(t, 2));
let V = (1/3) * Math.PI * Math.pow(r, 2) * t;
let L = Math.PI * r * (r + s);

console.log("================================");
console.log("            H A S I L           ");
console.log("--------------------------------");
console.log(`Sisi Pelukis (s)\t: (${s.toFixed(2)})`);
console.log(`Volume Kerucut\t\t: (${V.toFixed(2)}) cm3`);
console.log(`Luas Permukaan Kerucut\t: (${L.toFixed(2)}) cm2`);