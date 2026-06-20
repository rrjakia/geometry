const prompt = require("prompt-sync")({ sigint: true });

let a = Number(prompt("Masukkan sisi sejajar atas: "));
let b = Number(prompt("Masukkan sisi sejajar bawah: "));
let t = Number(prompt("Masukkan tinggi: "));
let c = Number(prompt("Masukkan sisi miring 1: "));
let d = Number(prompt("Masukkan sisi miring 2: "));
let L = 0.5 * (a + b) * t;
let K = a + b + c + d;

console.log("================================");
console.log("            H A S I L           ");
console.log("--------------------------------");
console.log(`Luas Trapesium\t\t: ${L.toFixed(2)}`);
console.log(`Keliling Trapesium\t: ${K.toFixed(2)}`);