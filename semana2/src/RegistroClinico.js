const ListaEnlazada = require("./ListasEnlazada");

class RegistroClinico {
    constructor() {
        this.historiales = new Map();
    }

    obtenerHistorial(mascota) {
        if (!this.historiales.has(mascota)) {
            this.historiales.set(mascota, new ListaEnlazada());
        }
        return this.historiales.get(mascota);
    }

    registrarAtencion(mascota, atencion) {
        this.obtenerHistorial(mascota).agregarAlFinal(atencion);
    }

    reporte() {
        for (const [mascota, historial] of this.historiales) {
            console.log(`${mascota}:`);
            historial.recorrer(atencion => console.log(atencion));
        }
    }
}
module.exports = RegistroClinico;
