// MINIRETO 7 - Secuencia de prueba del Editor
// Ejecutar: node pruebas/editor.js
//
// Secuencia: agregar A, agregar B, eliminar A, deshacer, deshacer,
//            rehacer, agregar C, rehacer

const RegistroClinico = require("../src/RegistroClinico.js");
const Editor = require("../src/Editor.js");

const registro = new RegistroClinico();
const editor = new Editor(registro);
const mascota = "Toby";

// Imprime el historial y las dos pilas después de cada paso
function mostrar(paso) {
  const historial = registro.obtenerHistorial(mascota).aArreglo();
  console.log(`${paso}`);
  console.log(`   historial: [${historial.join(", ")}]`);
  console.log(`   ${editor.estadoPilas()}\n`);
}

console.log("=== Prueba extra: deshacer y rehacer con pilas vacías ===");
editor.deshacer();
editor.rehacer();
console.log("(no falló ✅)\n");

console.log("=== Secuencia de 8 pasos ===\n");

editor.agregar(mascota, "A");
mostrar("1. agregar A");

editor.agregar(mascota, "B");
mostrar("2. agregar B");

editor.eliminar(mascota, (atencion) => atencion === "A");
mostrar("3. eliminar A");

editor.deshacer();
mostrar("4. deshacer");

editor.deshacer();
mostrar("5. deshacer");

editor.rehacer();
mostrar("6. rehacer");

editor.agregar(mascota, "C");
mostrar("7. agregar C");

editor.rehacer();
mostrar("8. rehacer (no debe hacer nada)");

const final = registro.obtenerHistorial(mascota).aArreglo().join(",");
console.log("¿Historial final es A,B,C?", final === "A,B,C" ? "SÍ ✅" : "NO ❌");
