// node src/reporte.js            -> usa los datos de muestra del Día 1
// node src/reporte.js 100000     -> genera 100.000 ventas aleatorias
const ventasDiaUno = require("./datos");
const catalogo = require("./catalogo");
const { generarVentas } = require("./generador");
const {
  valorVenta,
  totalVentas,
  totalUnidades,
  ventaMayor,
  ticketPromedio,
  ingresosPorCiudad,
  unidadesVendidasPorProducto,
  topProductosPorIngresos,
  ventasPorFecha,
  clientesRecurrentes,
  clientesRecurrentesMap,
  productoEstrellaPorCiudad,
  primerClienteCompraUnica,
  combinacionOptimizada,
  mejorSemanaOptimizada
} = require("./analitica");

const VENTAS_DIARIAS_SEPTIEMBRE = [
  320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
  480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
  710, 380, 360, 440, 500, 590, 650, 720, 400, 370
];

function formatearCOP(monto) {
  return `$ ${Math.round(monto || 0).toLocaleString("es-CO")}`;
}

function formatearProductos(par) {
  if (!par) return "No se encontró un par válido";
  return `${par[0].producto} + ${par[1].producto} (${formatearCOP(
    par[0].precio + par[1].precio
  )})`;
}

function totalesDiariosDesdeVentas(ventas) {
  const totalesPorFecha = new Map();

  for (const venta of ventas) {
    const fecha = venta?.fecha;
    if (!fecha) continue;
    totalesPorFecha.set(fecha, (totalesPorFecha.get(fecha) || 0) + valorVenta(venta));
  }

  return [...totalesPorFecha.entries()]
    .sort(([primeraFecha], [segundaFecha]) => primeraFecha.localeCompare(segundaFecha))
    .map(([, total]) => total);
}

function construirMetricasReporteAnterior(ventas) {
  return {
    ingresoTotal: totalVentas(ventas),
    unidadesTotales: totalUnidades(ventas),
    ventaMayor: ventaMayor(ventas),
    ticketPromedio: ticketPromedio(ventas),
    ingresosPorCiudad: ingresosPorCiudad(ventas),
    unidadesPorProducto: unidadesVendidasPorProducto(ventas),
    topProductos: topProductosPorIngresos(ventas, 3),
    clientesRecurrentes: clientesRecurrentes(ventas)
  };
}

function construirMetricasReporteV10(ventas, ventasDiarias = []) {
  const ventasDiariasUsadas = ventasDiarias.length >= 7
    ? ventasDiarias
    : VENTAS_DIARIAS_SEPTIEMBRE.map((totalEnMiles) => totalEnMiles * 1000);

  return {
    ingresoTotal: totalVentas(ventas),
    unidadesTotales: totalUnidades(ventas),
    ventaMayor: ventaMayor(ventas),
    ticketPromedio: ticketPromedio(ventas),
    ingresosPorCiudad: ingresosPorCiudad(ventas),
    unidadesPorProducto: unidadesVendidasPorProducto(ventas),
    topProductos: topProductosPorIngresos(ventas, 3),
    clientesRecurrentes: clientesRecurrentesMap(ventas),
    productosEstrellaPorCiudad: productoEstrellaPorCiudad(ventas),
    comboRegaloSugerido: combinacionOptimizada(catalogo, 87000),
    clienteCupon: primerClienteCompraUnica(ventas),
    mejorSemana: mejorSemanaOptimizada(ventasDiariasUsadas, 7),
    usoSerieDiariaReferencia: ventasDiarias.length < 7
  };
}

function imprimirReporte(metricas, ventasOrigen, etiquetaOrigen) {
  console.log("============================================================");
  console.log("          CAFÉ ORIGEN — MOTOR DE ANALÍTICA v1.0            ");
  console.log("============================================================");
  console.log(`Datos: ${etiquetaOrigen} (${ventasOrigen.length.toLocaleString("es-CO")} ventas)\n`);

  console.log("1. RESUMEN GENERAL");
  console.log("------------------------------------------------------------");
  console.log(`Ingreso bruto total    : ${formatearCOP(metricas.ingresoTotal)}`);
  console.log(`Unidades vendidas      : ${metricas.unidadesTotales} unidades`);
  console.log(`Ticket promedio válido : ${formatearCOP(metricas.ticketPromedio)}`);
  if (metricas.ventaMayor) {
    console.log(
      `Venta individual mayor : ID #${metricas.ventaMayor.id} | ${metricas.ventaMayor.producto} (${formatearCOP(
        valorVenta(metricas.ventaMayor)
      )})`
    );
  }

  console.log("\n2. VENTAS POR CIUDAD");
  console.log("------------------------------------------------------------");
  console.table(Object.entries(metricas.ingresosPorCiudad).map(([ciudad, ingreso]) => ({
    Ciudad: ciudad,
    "Ingreso total": formatearCOP(ingreso)
  })));

  console.log("\n3. UNIDADES VENDIDAS POR PRODUCTO");
  console.log("------------------------------------------------------------");
  console.table(Object.entries(metricas.unidadesPorProducto).map(([producto, unidades]) => ({
    Producto: producto,
    "Unidades vendidas": unidades
  })));

  console.log("\n4. TOP 3 PRODUCTOS POR INGRESOS");
  console.log("------------------------------------------------------------");
  console.table(metricas.topProductos.map((articulo, indice) => ({
    Puesto: `#${indice + 1}`,
    Producto: articulo.producto,
    "Ingreso generado": formatearCOP(articulo.ingresos)
  })));

  console.log("\n5. CLIENTES RECURRENTES");
  console.log("------------------------------------------------------------");
  const vistaPrevia = metricas.clientesRecurrentes.slice(0, 20);
  const clientesRestantes = metricas.clientesRecurrentes.length - vistaPrevia.length;
  console.log(`Clientes recurrentes: ${metricas.clientesRecurrentes.length}`);
  console.log(`Vista previa: ${vistaPrevia.join(", ") || "Ninguno"}${clientesRestantes > 0 ? ` … y ${clientesRestantes} más` : ""}`);

  console.log("\n6. PRODUCTO ESTRELLA POR CIUDAD");
  console.log("------------------------------------------------------------");
  console.table(Object.entries(metricas.productosEstrellaPorCiudad).map(([ciudad, producto]) => ({
    Ciudad: ciudad,
    "Producto estrella": producto
  })));

  console.log("\n7. COMBO DE REGALO SUGERIDO DE $87.000");
  console.log("------------------------------------------------------------");
  console.log(formatearProductos(metricas.comboRegaloSugerido));

  console.log("\n8. CLIENTE PARA CUPÓN DE REGRESO");
  console.log("------------------------------------------------------------");
  console.log(metricas.clienteCupon || "No se encontró un cliente de compra única");

  console.log("\n9. MEJOR PERÍODO DE SIETE DÍAS");
  console.log("------------------------------------------------------------");
  if (metricas.mejorSemana) {
    console.log(`Empieza el día         : ${metricas.mejorSemana.diaInicio}`);
    console.log(`Total de siete días    : ${formatearCOP(metricas.mejorSemana.totalMaximo)}`);
  }
  if (metricas.usoSerieDiariaReferencia) {
    console.log("Fuente: serie de planeación de septiembre (la muestra del Día 1 tiene menos de siete fechas).");
  }

  console.log("\n10. REVISIÓN DEL DESEMPEÑO DIARIO");
  console.log("------------------------------------------------------------");
  const fechaActiva = "2026-09-01";
  const ventasDelDia = ventasPorFecha(ventasOrigen, fechaActiva);
  console.log(`Fecha: ${fechaActiva}`);
  console.log(`  - Transacciones      : ${ventasDelDia.length}`);
  console.log(`  - Ingreso del día    : ${formatearCOP(totalVentas(ventasDelDia))}`);
  console.log(`  - Ticket promedio    : ${formatearCOP(ticketPromedio(ventasDelDia))}`);

  console.log("\n============================================================");
  console.log("                  FIN DEL REPORTE — v1.0                    ");
  console.log("============================================================");
}

function interpretarArgumentoDatos(argumento) {
  if (argumento === undefined) return { ventas: ventasDiaUno, etiqueta: "Datos de muestra del Día 1" };

  const tamanioPedido = Number(argumento);
  if (!Number.isInteger(tamanioPedido) || tamanioPedido <= 0) {
    throw new Error("La cantidad de ventas debe ser un número entero positivo. Ejemplo: node src/reporte.js 100000");
  }

  return {
    ventas: generarVentas(tamanioPedido),
    etiqueta: "Datos generados aleatoriamente"
  };
}

function ejecutarReporte(argumento = process.argv[2]) {
  const { ventas, etiqueta } = interpretarArgumentoDatos(argumento);
  const metricas = construirMetricasReporteV10(ventas, totalesDiariosDesdeVentas(ventas));
  imprimirReporte(metricas, ventas, etiqueta);
  return metricas;
}

if (require.main === module) {
  try {
    ejecutarReporte();
  } catch (error) {
    console.error(`Error en el reporte: ${error.message}`);
    process.exitCode = 1;
  }
}

module.exports = {
  VENTAS_DIARIAS_SEPTIEMBRE,
  construirMetricasReporteAnterior,
  construirMetricasReporteV10,
  totalesDiariosDesdeVentas,
  interpretarArgumentoDatos,
  ejecutarReporte
};
