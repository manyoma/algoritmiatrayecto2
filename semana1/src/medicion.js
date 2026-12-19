// node src/medicion.js
const { generarVentas } = require("./generador");
const {
    primeraVentaInstrumentada,
    totalVentasInstrumentada,
    ventaMayorInstrumentada,
    ingresosPorCiudadInstrumentada,
    clientesRecurrentes,
    clientesRecurrentesSet,
    clientesRecurrentesMap
} = require("./analitica");

function ejecutarMediciones() {
    const tamanios = [100, 1000, 10000, 100000];
    const tablaResultados = [];

    console.log("============================================================");
    console.log("   CAFÉ ORIGEN — MEDICIÓN DE COMPLEJIDAD ALGORÍTMICA        ");
    console.log("============================================================\n");

    for (const n of tamanios) {
        // 1. Generar un conjunto de datos sintético de tamaño n
        const conjuntoDatos = generarVentas(n);

        // 2. Función de tiempo constante: O(1)
        const contadorPrimera = { operaciones: 0 };
        primeraVentaInstrumentada(conjuntoDatos, contadorPrimera);

        // 3. Acumulador lineal: O(n)
        const contadorTotal = { operaciones: 0 };
        totalVentasInstrumentada(conjuntoDatos, contadorTotal);

        // 4. Búsqueda lineal del máximo: O(n)
        const contadorMayor = { operaciones: 0 };
        ventaMayorInstrumentada(conjuntoDatos, contadorMayor);

        // 5. Agrupación lineal con diccionario: O(n)
        const contadorCiudad = { operaciones: 0 };
        ingresosPorCiudadInstrumentada(conjuntoDatos, contadorCiudad);

        // 6. Guardar la fila con formato para console.table
        tablaResultados.push({
            "Tamaño (n)": n.toLocaleString("es-CO"),
            "primeraVenta O(1)": contadorPrimera.operaciones,
            "totalVentas O(n)": contadorTotal.operaciones,
            "ventaMayor O(n)": contadorMayor.operaciones,
            "totalPorCiudad O(n)": contadorCiudad.operaciones
        });
    }

    console.table(tablaResultados);
}

ejecutarMediciones();

const ventas = generarVentas(5000);
console.time("recurrentes-5000");
clientesRecurrentes(ventas);
console.timeEnd("recurrentes-5000");

function medirClientesRecurrentes() {
    const tamanios = [1000, 10000, 100000];

    for (const tamanio of tamanios) {
        const conjuntoDatos = generarVentas(tamanio);

        console.log(`\nCLIENTES RECURRENTES — ${tamanio.toLocaleString("es-CO")} ventas`);

        // La versión original tiene ciclos anidados, así que se omite con 100.000 ventas.
        if (tamanio <= 10000) {
            console.time(`Original - ${tamanio}`);
            clientesRecurrentes(conjuntoDatos);
            console.timeEnd(`Original - ${tamanio}`);
        } else {
            console.log(`Original - ${tamanio}: omitida (no es razonable para O(n²))`);
        }

        console.time(`Set - ${tamanio}`);
        clientesRecurrentesSet(conjuntoDatos);
        console.timeEnd(`Set - ${tamanio}`);

        console.time(`Map - ${tamanio}`);
        clientesRecurrentesMap(conjuntoDatos);
        console.timeEnd(`Map - ${tamanio}`);
    }
}

medirClientesRecurrentes();
