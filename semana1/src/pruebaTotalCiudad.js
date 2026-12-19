// node src/pruebaTotalCiudad.js
const {
  totalCiudadEncadenado,
  totalCiudadUnaPasada
} = require("./analitica");

const { generarVentas } = require("./generador");

// Generar el conjunto de datos UNA sola vez
const ventas = generarVentas(10000);

// Usar la misma ciudad objetivo en ambas funciones
const ciudadObjetivo = "Medellín";

// Ejecutar ambas versiones
const resultadoEncadenado = totalCiudadEncadenado(ventas, ciudadObjetivo);
const resultadoUnaPasada = totalCiudadUnaPasada(ventas, ciudadObjetivo);

// Mostrar resultados
console.log("Resultado encadenado:", resultadoEncadenado);
console.log("Resultado de una pasada:", resultadoUnaPasada);

// Verificar que ambas den lo mismo
console.log("¿Ambos resultados son iguales?", resultadoEncadenado === resultadoUnaPasada);

// La prueba falla si son diferentes
if (resultadoEncadenado !== resultadoUnaPasada) {
  throw new Error("¡Las dos funciones devolvieron resultados diferentes!");
}

console.log("¡Prueba superada!");
