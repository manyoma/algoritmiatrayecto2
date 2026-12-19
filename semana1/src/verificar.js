// node src/verificar.js
const ventas = require("./datos");
const {
  totalVentas,
  totalVentasM,
  totalUnidades,
  totalUnidadesM,
  ventasPorCiudad,
  ventasPorCiudadM,
  clientesRecurrentes,
  clientesRecurrentesSet,
  clientesRecurrentesMap,
  combinacionFuerzaBruta,
  combinacionOptimizada,
  productoEstrellaPorCiudad,
  primerClienteCompraUnica,
  mejorSemanaFuerzaBruta,
  mejorSemanaOptimizada,
  parMasCercanoAlPresupuesto,
} = require("./analitica");

const { generarVentas } = require("./generador");

const catalogo = require("./catalogo");

// Ayudante para ejecutar y dar formato a cada comparación
function compararParidad(etiqueta, resultadoCiclo, resultadoMetodo) {
  const coinciden = resultadoCiclo === resultadoMetodo;
  const estado = coinciden ? "OK" : "DIFERENTE";

  console.log(
    `[${estado.padEnd(9)}] ${etiqueta.padEnd(28)} | Ciclo: ${String(resultadoCiclo).padEnd(8)} | Método: ${String(resultadoMetodo)}`
  );

  return { etiqueta, resultadoCiclo, resultadoMetodo, estado };
}

console.log("========================================================================");
console.log("                   PRUEBAS DE PARIDAD (CICLO VS MÉTODO)                 ");
console.log("========================================================================");

const resultados = [];

// 1. Paridad del ingreso total
resultados.push(
  compararParidad("Ingreso total", totalVentas(ventas), totalVentasM(ventas))
);

// 2. Paridad de unidades totales
resultados.push(
  compararParidad("Unidades vendidas", totalUnidades(ventas), totalUnidadesM(ventas))
);

// 3. Paridad de ventas por ciudad (varios casos)
const ciudadesPrueba = ["Medellín", "medellín", "Bogotá", "Cali", "Pereira", "Cartagena"];

for (const ciudad of ciudadesPrueba) {
  resultados.push(
    compararParidad(
      `Ventas en "${ciudad}"`,
      ventasPorCiudad(ventas, ciudad),
      ventasPorCiudadM(ventas, ciudad)
    )
  );
}

// 4. Caso borde: arreglo vacío
console.log("\n--- Caso borde: arreglo vacío ([]) ---");
resultados.push(
  compararParidad("Ingreso total (vacío)", totalVentas([]), totalVentasM([]))
);
resultados.push(
  compararParidad("Unidades (vacío)", totalUnidades([]), totalUnidadesM([]))
);
resultados.push(
  compararParidad("Ventas ciudad (vacío)", ventasPorCiudad([], "Medellín"), ventasPorCiudadM([], "Medellín"))
);

// Tabla resumen
console.log("\n======================== Tabla resumen ========================");
console.table(resultados);


// ------------------------------------------------------------
// Clientes recurrentes: original vs Set vs Map
// ------------------------------------------------------------

const resultado = clientesRecurrentes(ventas);
console.log(resultado);

// 1. Llamar las tres funciones con los mismos datos
const resultadoOriginal = clientesRecurrentes(ventas);
const resultadoSet = clientesRecurrentesSet(ventas);
const resultadoMap = clientesRecurrentesMap(ventas);

// 2 y 3. Copiar cada resultado con [...] y ordenar las copias
const originalOrdenado = [...resultadoOriginal].sort();
const setOrdenado = [...resultadoSet].sort();
const mapOrdenado = [...resultadoMap].sort();

// 4. Comparar los arreglos ordenados con JSON.stringify
const textoOriginal = JSON.stringify(originalOrdenado);
const setCoincide = JSON.stringify(setOrdenado) === textoOriginal;
const mapCoincide = JSON.stringify(mapOrdenado) === textoOriginal;

// 5. Mostrar si Set y Map coinciden con la original
console.log("Original:", originalOrdenado);
console.log("¿Set coincide con la original?", setCoincide);
console.log("¿Map coincide con la original?", mapCoincide);

// --- Verificación con 5.000 ventas generadas ---

// 1. Crear un conjunto de 5.000 ventas
const ventasGeneradas = generarVentas(5000);

// 2. Llamar las tres funciones con ventasGeneradas
const resultadoOriginal5000 = clientesRecurrentes(ventasGeneradas);
const resultadoSet5000 = clientesRecurrentesSet(ventasGeneradas);
const resultadoMap5000 = clientesRecurrentesMap(ventasGeneradas);

// 3. Copiar y ordenar cada resultado
const originalOrdenado5000 = [...resultadoOriginal5000].sort();
const setOrdenado5000 = [...resultadoSet5000].sort();
const mapOrdenado5000 = [...resultadoMap5000].sort();

// 4. Comparar los arreglos ordenados
const textoOriginal5000 = JSON.stringify(originalOrdenado5000);
const setCoincide5000 = JSON.stringify(setOrdenado5000) === textoOriginal5000;
const mapCoincide5000 = JSON.stringify(mapOrdenado5000) === textoOriginal5000;

// 5. Mostrar si Set y Map coinciden con la original
console.log("5.000 ventas - ¿Set coincide con la original?", setCoincide5000);
console.log("5.000 ventas - ¿Map coincide con la original?", mapCoincide5000);


// ------------------------------------------------------------
// Combinación de regalo: fuerza bruta vs optimizada
// ------------------------------------------------------------

function formatearCombinacion(resultado) {
  if (resultado === null) {
    return "null";
  }

  return resultado
    .map((articulo) => `${articulo.producto} ($${articulo.precio.toLocaleString("es-CO")})`)
    .join(" + ");
}

function esCombinacionValida(resultado, valor) {
  if (resultado === null || resultado.length !== 2) {
    return false;
  }

  const primerProducto = resultado[0];
  const segundoProducto = resultado[1];

  return (
    primerProducto !== segundoProducto &&
    primerProducto.precio + segundoProducto.precio === valor
  );
}

function verificarCombinacionRegalo(valor) {
  const resultadoFuerzaBruta = combinacionFuerzaBruta(catalogo, valor);
  const resultadoOptimizado = combinacionOptimizada(catalogo, valor);

  const fuerzaBrutaValida =
    resultadoFuerzaBruta === null
      ? true
      : esCombinacionValida(resultadoFuerzaBruta, valor);

  const optimizadaValida =
    resultadoOptimizado === null
      ? true
      : esCombinacionValida(resultadoOptimizado, valor);

  console.log(`\nCOMBINACIÓN DE REGALO — $${valor.toLocaleString("es-CO")}`);
  console.log("Resultado fuerza bruta:", formatearCombinacion(resultadoFuerzaBruta));
  console.log("Resultado optimizado:  ", formatearCombinacion(resultadoOptimizado));
  console.log("¿Fuerza bruta válida?", fuerzaBrutaValida);
  console.log("¿Optimizada válida?  ", optimizadaValida);

  if (resultadoFuerzaBruta === null && resultadoOptimizado === null) {
    console.log("Ambas funciones devolvieron null correctamente.");
  }
}

verificarCombinacionRegalo(87000);
verificarCombinacionRegalo(61000);
verificarCombinacionRegalo(50000);


// ------------------------------------------------------------
// Producto estrella por ciudad
// ------------------------------------------------------------

console.log("\nPRODUCTO ESTRELLA POR CIUDAD — DATOS DEL DÍA 1");

const productosEstrellaEsperados = {
  medellín: "Origen Huila 500 g",
  bogotá: "Origen Nariño 250 g",
  cali: "Prensa francesa",
  pereira: "Origen Huila 500 g"
};

const resultadoProductosEstrella = productoEstrellaPorCiudad(ventas);

const productosEstrellaCoinciden =
  JSON.stringify(resultadoProductosEstrella) ===
  JSON.stringify(productosEstrellaEsperados);

console.log("Resultado:", resultadoProductosEstrella);
console.log("¿Coincide con lo esperado?", productosEstrellaCoinciden);

const resultadoEstrellaVacio = productoEstrellaPorCiudad([]);
const estrellaVacioCorrecto =
  JSON.stringify(resultadoEstrellaVacio) === JSON.stringify({});

console.log("Resultado con arreglo vacío:", resultadoEstrellaVacio);
console.log("¿Arreglo vacío correcto?", estrellaVacioCorrecto);


// ------------------------------------------------------------
// Primer cliente de compra única
// ------------------------------------------------------------

console.log("\nPRIMER CLIENTE DE COMPRA ÚNICA — DATOS DEL DÍA 1");

const resultadoClienteUnico = primerClienteCompraUnica(ventas);
const clienteUnicoCoincide = resultadoClienteUnico === "C04";

console.log("Resultado:", resultadoClienteUnico);
console.log("Esperado: C04");
console.log("¿Coincide con lo esperado?", clienteUnicoCoincide);

const resultadoClienteVacio = primerClienteCompraUnica([]);
const clienteVacioCorrecto = resultadoClienteVacio === null;

console.log("Resultado con arreglo vacío:", resultadoClienteVacio);
console.log("¿Arreglo vacío correcto?", clienteVacioCorrecto);


// ------------------------------------------------------------
// Mini reto: verificación de la mejor semana
// ------------------------------------------------------------

const ventasDiariasSeptiembre = [
  320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
  480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
  710, 380, 360, 440, 500, 590, 650, 720, 400, 370
];

function verificarMejorSemana(etiqueta, dias, k) {
  console.log(`\nPRUEBA MEJOR SEMANA — ${etiqueta}`);

  console.time(`${etiqueta} - Fuerza bruta`);
  const resultadoFuerzaBruta = mejorSemanaFuerzaBruta(dias, k);
  console.timeEnd(`${etiqueta} - Fuerza bruta`);

  console.time(`${etiqueta} - Ventana deslizante`);
  const resultadoOptimizado = mejorSemanaOptimizada(dias, k);
  console.timeEnd(`${etiqueta} - Ventana deslizante`);

  const resultadosCoinciden =
    resultadoFuerzaBruta?.totalMaximo === resultadoOptimizado?.totalMaximo &&
    resultadoFuerzaBruta?.diaInicio === resultadoOptimizado?.diaInicio;

  console.log("Resultado fuerza bruta:", resultadoFuerzaBruta);
  console.log("Resultado ventana deslizante:", resultadoOptimizado);
  console.log("¿Los resultados coinciden?", resultadosCoinciden);

  if (!resultadosCoinciden) {
    throw new Error(`Las funciones de mejor semana devolvieron resultados diferentes para ${etiqueta}.`);
  }
}

verificarMejorSemana("Datos de septiembre", ventasDiariasSeptiembre, 7);

const ventasDiariasAleatorias = Array.from(
  { length: 100000 },
  () => Math.floor(Math.random() * 1000) + 1
);

verificarMejorSemana("100.000 días aleatorios", ventasDiariasAleatorias, 7);


// ------------------------------------------------------------
// Mini reto: verificación del par más cercano al presupuesto
// ------------------------------------------------------------

function tieneProductosEsperados(resultado, productosEsperados) {
  if (resultado === null) {
    return productosEsperados === null;
  }

  const productosResultado = resultado
    .map((articulo) => articulo.producto)
    .sort();

  const productosEsperadosOrdenados = [...productosEsperados].sort();

  return (
    JSON.stringify(productosResultado) ===
    JSON.stringify(productosEsperadosOrdenados)
  );
}

function verificarParMasCercano(presupuesto, productosEsperados, totalEsperado) {
  const resultado = parMasCercanoAlPresupuesto(catalogo, presupuesto);

  const esNullCuandoSeEspera = resultado === null && productosEsperados === null;

  const esParValido =
    resultado !== null &&
    resultado.length === 2 &&
    resultado[0] !== resultado[1] &&
    resultado[0].precio + resultado[1].precio <= presupuesto &&
    resultado[0].precio + resultado[1].precio === totalEsperado;

  const productosCorrectos = tieneProductosEsperados(resultado, productosEsperados);

  console.log(`\nPAR MÁS CERCANO — Presupuesto: $${presupuesto.toLocaleString("es-CO")}`);
  console.log("Resultado:", resultado);
  console.log("¿No supera el presupuesto?", resultado === null || esParValido);
  console.log("¿Productos correctos?", productosCorrectos);

  if (!esNullCuandoSeEspera && (!esParValido || !productosCorrectos)) {
    throw new Error(`Falló la prueba del par más cercano para el presupuesto ${presupuesto}.`);
  }
}

verificarParMasCercano(
  100000,
  ["Filtros de papel x100", "Origen Huila 1 kg"],
  97000
);

verificarParMasCercano(
  140000,
  ["Origen Sierra 500 g", "Prensa francesa"],
  140000
);

verificarParMasCercano(40000, null, null);
