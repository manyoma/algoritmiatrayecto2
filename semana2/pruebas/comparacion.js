// MINIRETO 5 - Comparación: nuestra Cola vs un arreglo con push y shift
// Ejecutar: node pruebas/comparacion.js

const Cola = require("../src/Cola.js");

const CANTIDAD = 100000;

// --- Con nuestra Cola de nodos ---
const cola = new Cola();
console.time("Cola con nodos");
for (let i = 0; i < CANTIDAD; i++) {
  cola.encolar({ mascota: "Mascota " + i });
}
for (let i = 0; i < CANTIDAD; i++) {
  cola.desencolar();
}
console.timeEnd("Cola con nodos");

// --- Con un arreglo usando push y shift ---
// Nota: llenamos el arreglo de golpe y luego sacamos con shift,
// igual que hicimos con la Cola.
const arreglo = [];
console.time("Arreglo push/shift");
for (let i = 0; i < CANTIDAD; i++) {
  arreglo.push({ mascota: "Mascota " + i });
}
for (let i = 0; i < CANTIDAD; i++) {
  arreglo.shift();
}
console.timeEnd("Arreglo push/shift");
