// MINIRETO 5 - Pruebas de la Cola
// Ejecutar: node pruebas/cola.js

const Cola = require("../src/Cola.js");

const cola = new Cola();

// Cinco turnos: { mascota, tutor, horaLlegada, motivo }
const turnos = [
  { mascota: "Lola", tutor: "Ana", horaLlegada: "8:00", motivo: "Control de vacunas" },
  { mascota: "Toby", tutor: "Carlos", horaLlegada: "8:05", motivo: "Revisión de piel" },
  { mascota: "Mía", tutor: "Laura", horaLlegada: "8:10", motivo: "Corte de uñas" },
  { mascota: "Rocky", tutor: "Pedro", horaLlegada: "8:15", motivo: "Desparasitación" },
  { mascota: "Kira", tutor: "Sofía", horaLlegada: "8:20", motivo: "Herida en pata" },
];

console.log("=== Prueba 1: encolar 5 turnos ===");
for (let i = 0; i < turnos.length; i++) {
  cola.encolar(turnos[i]);
  console.log(`Llega ${turnos[i].mascota} -> esperan ${cola.tamanio()}`);
}

console.log("\n=== Prueba 2: verFrente no saca a nadie ===");
console.log("Sigue:", cola.verFrente().mascota, "| esperan:", cola.tamanio());

console.log("\n=== Prueba 3: salen en el mismo orden en que llegaron ===");
const ordenSalida = [];
while (!cola.estaVacia()) {
  const turno = cola.desencolar();
  ordenSalida.push(turno.mascota);
  console.log(`Atendido: ${turno.mascota} (${turno.motivo})`);
}
const esperado = "Lola,Toby,Mía,Rocky,Kira";
console.log("¿Orden correcto?", ordenSalida.join(",") === esperado ? "SÍ ✅" : "NO ❌");

console.log("\n=== Prueba 4: desencolar una cola vacía ===");
console.log("desencolar():", cola.desencolar());
console.log("frente:", cola.frente, "| final:", cola.final, "| tamaño:", cola.tamanio());
console.log("¿Estado válido?", cola.frente === null && cola.final === null && cola.tamanio() === 0 ? "SÍ ✅" : "NO ❌");

console.log("\n=== Prueba 5: la cola sigue funcionando después de vaciarse ===");
cola.encolar({ mascota: "Nala" });
console.log("Frente y final son Nala:", cola.verFrente().mascota, cola.final.dato.mascota);
