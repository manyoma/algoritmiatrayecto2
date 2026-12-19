const Nodo = require("../src/Nodo");

const lola = [
{ fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
{ fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 },
{ fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 },
];

const nodo1 = new Nodo(lola[0])
const nodo2 = new Nodo(lola[1])
const nodo3 = new Nodo(lola[2])


const cabeza = nodo1;

nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;

let actual = cabeza;

while (actual !== null) {
console.log(actual.dato);
actual = actual.siguiente;
};


let totalTotal = cabeza;
let total = 0;

while (totalTotal !== null) {
total += totalTotal.dato.costo;
totalTotal = totalTotal.siguiente;

};
console.log(`valor total del costo de Lola: ${total}`);