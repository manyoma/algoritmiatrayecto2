const ListaEnlazada = require("./ListasEnlazada.js");

const historialLola = new ListaEnlazada();
const historialToby = new ListaEnlazada();
const historialMia = new ListaEnlazada();

historialLola.agregarAlFinal({
    mascota: "Lola",
    servicio: "Consulta general",
    costo: 60000
});

historialLola.agregarAlFinal({
    mascota: "Lola",
    servicio: "Vacuna",
    costo: 85000
});

historialLola.agregarAlFinal({
    mascota: "Lola",
    servicio: "Control",
    costo: 30000
});

historialToby.agregarAlFinal({
    mascota: "Toby",
    servicio: "Baño",
    costo: 40000
});

historialToby.agregarAlFinal({
    mascota: "Toby",
    servicio: "Vacuna",
    costo: 85000
});

historialToby.agregarAlFinal({
    mascota: "Toby",
    servicio: "Consulta general",
    costo: 60000
});

historialMia.agregarAlFinal({
    mascota: "Mía",
    servicio: "Consulta general",
    costo: 60000
});

historialMia.agregarAlFinal({
    mascota: "Mía",
    servicio: "Cirugía",
    costo: 280000
});

historialMia.agregarAlFinal({
    mascota: "Mía",
    servicio: "Control",
    costo: 30000
});

function probarTamanio(nombre, historial) {
    console.log("\nTAMAÑO DE " + nombre);

    console.log("Iterativo:", historial.contar());

    console.log("Recursivo:", historial.tamanioRecursivo());
}

probarTamanio("LOLA", historialLola);
probarTamanio("TOBY", historialToby);
probarTamanio("MÍA", historialMia);

function probarCostos(nombre, historial) {
    console.log("\nCOSTO TOTAL DE " + nombre);
    console.log("Iterativo:", historial.costoTotal());
    console.log("Recursivo:", historial.costoTotalRecursivo());
}

probarCostos("LOLA", historialLola);
probarCostos("TOBY", historialToby);
probarCostos("MÍA", historialMia);


function probarBusqueda(nombre, historial) {
    console.log("\nBÚSQUEDA EN " + nombre);

    const condicion = atencion => atencion.servicio === "Vacuna";

    console.log(
        "Iterativo:",
        historial.buscarIterativo(condicion)
    );

    console.log(
        "Recursivo:",
        historial.buscarRecursivo(condicion)
    );
}

probarBusqueda("LOLA", historialLola);
probarBusqueda("TOBY", historialToby);
probarBusqueda("MÍA", historialMia);

console.log("\nHISTORIAL DE LOLA AL REVÉS");

console.log("Versión recursiva:");
historialLola.imprimirAlReves();

console.log("Versión iterativa:");
historialLola.imprimirAlRevesIterativo();


console.log("\nHISTORIAL DE TOBY AL REVÉS");

console.log("Versión recursiva:");
historialToby.imprimirAlReves();

console.log("Versión iterativa:");
historialToby.imprimirAlRevesIterativo();


console.log("\nHISTORIAL DE MÍA AL REVÉS");

console.log("Versión recursiva:");
historialMia.imprimirAlReves();

console.log("Versión iterativa:");
historialMia.imprimirAlRevesIterativo();


console.log("\nPRUEBA DE 100.000 ATENCIONES");

const historialGrande = new ListaEnlazada();

for (let i = 0; i < 100000; i++) {
    historialGrande.agregarAlFinal({
        mascota: "Mascota " + i,
        servicio: "Consulta",
        costo: 50000
    });
}

console.log("Lista creada con 100.000 atenciones");
console.log("Tamaño iterativo:", historialGrande.contar());

try {
    console.log(
        "Tamaño recursivo:",
        historialGrande.tamanioRecursivo()
    );
} catch (error) {
    console.log("Error en la versión recursiva:");
    console.log(error.name + ": " + error.message);
}
