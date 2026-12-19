const ciudades = ["Medellín", "Bogotá", "Cali", "Pereira"];
const CATALOGO_PRODUCTOS = [
    { producto: "Origen Huila 500 g", precio: 42000 },
    { producto: "Origen Nariño 250 g", precio: 26000 },
    { producto: "Origen Sierra 500 g", precio: 45000 },
    { producto: "Prensa francesa", precio: 95000 },
    { producto: "Molino manual", precio: 120000 }
];

// Genera n ventas aleatorias con la misma forma que los datos del Día 1
function generarVentas(n) {
    if (typeof n !== "number" || n <= 0) return [];

    const ventasGeneradas = [];
    const maxClientes = Math.max(1, Math.floor(n / 3));

    for (let i = 0; i < n; i++) {
        const articuloElegido =
            CATALOGO_PRODUCTOS[Math.floor(Math.random() * CATALOGO_PRODUCTOS.length)];
        const numeroCliente = Math.floor(Math.random() * maxClientes) + 1;
        const cliente = `C${String(numeroCliente).padStart(2, "0")}`;
        const ciudad = ciudades[Math.floor(Math.random() * ciudades.length)];
        const cantidad = Math.floor(Math.random() * 5) + 1; // de 1 a 5 unidades

        const diaDelMes = (i % 30) + 1;
        const fecha = `2026-09-${String(diaDelMes).padStart(2, "0")}`;

        ventasGeneradas.push({
            id: i + 1,
            fecha,
            cliente,
            producto: articuloElegido.producto,
            ciudad,
            cantidad,
            precio: articuloElegido.precio
        });
    }
    return ventasGeneradas;
}


module.exports = {
    generarVentas,
}
