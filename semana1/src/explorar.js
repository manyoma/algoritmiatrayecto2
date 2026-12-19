// node src/explorar.js
const ventas = require("./datos");
const {
  totalVentas,
  totalUnidades,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
} = require("./analitica");

// -------------------------------------------------------------
// Parte 1: Tareas de exploración (lista del enunciado)
// -------------------------------------------------------------
console.log("========================================");
console.log("     REVISIÓN EXPLORATORIA DE DATOS     ");
console.log("========================================");

console.log(`Cantidad total de registros: ${ventas.length}`);
console.log("\nPrimer registro:", ventas[0]);
console.log("\nÚltimo registro:", ventas[ventas.length - 1]);

// La posición 4 corresponde al índice 4 (los índices empiezan en 0)
console.log(`\nProducto en el índice 4: "${ventas[4]?.producto}"`);

console.log("\nTabla completa de ventas:");
console.table(ventas);

// -------------------------------------------------------------
// Parte 2: Verificación con varios escenarios
// -------------------------------------------------------------
const ventaUnica = [
  {
    id: 101,
    fecha: "2026-09-10",
    cliente: "C99",
    producto: "Origen Geisha 250 g",
    ciudad: "Medellín ",
    cantidad: 2,
    precio: 60000
  }
];

const ventasVacias = [];

function ejecutarAnalisis(nombreEscenario, conjuntoDatos) {
  console.log("\n========================================");
  console.log(` ESCENARIO: ${nombreEscenario} (Tamaño: ${conjuntoDatos.length})`);
  console.log("========================================");

  console.log(`Ingreso total        : $${totalVentas(conjuntoDatos).toLocaleString("es-CO")}`);
  console.log(`Unidades vendidas    : ${totalUnidades(conjuntoDatos)}`);
  console.log(`Venta más alta       :`, ventaMayor(conjuntoDatos));
  console.log(`Ticket promedio      : $${ticketPromedio(conjuntoDatos).toFixed(2)}`);
  console.log(
    `Ventas en Medellín   : $${ventasPorCiudad(conjuntoDatos, "Medellín").toLocaleString("es-CO")}`
  );
  console.log(
    `Ventas en Bogotá     : $${ventasPorCiudad(conjuntoDatos, "bogotá").toLocaleString("es-CO")}`
  );
}

// 1. Conjunto de datos completo
ejecutarAnalisis("Datos completos (12 registros)", ventas);

// 2. Conjunto con un solo registro
ejecutarAnalisis("Un solo registro (1 registro)", ventaUnica);

// 3. Conjunto vacío (comprueba que no falle ni dé NaN)
ejecutarAnalisis("Datos vacíos (0 registros)", ventasVacias);
