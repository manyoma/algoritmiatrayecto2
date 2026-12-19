// MINIRETO 6 - Recepción con dos colas
// Regla: las urgencias van primero. Dentro de cada tipo, orden de llegada.

const Cola = require("./Cola.js");

class Recepcion {
  constructor() {
    this.urgencias = new Cola();
    this.generales = new Cola();
  }

  // turno = { mascota, tipo: "Urgencia" | "General", horaLlegada, motivo }
  registrarLlegada(turno) {
    if (turno.tipo === "Urgencia") {
      this.urgencias.encolar(turno);
    } else {
      this.generales.encolar(turno);
    }
  }

  // Llama al siguiente: primero urgencias, luego generales
  llamarSiguiente() {
    // MINIRETO 8 - Validación de seguridad: sala vacía
    if (this.estaVacia()) {
      console.log("⚠️  No hay mascotas en la sala de espera.");
      return null;
    }

    if (this.urgencias.tamanio() > 0) {
      return this.urgencias.desencolar();
    }
    return this.generales.desencolar();
  }

  // ¿Cuántos esperan en total?
  cuantosEsperan() {
    return this.urgencias.tamanio() + this.generales.tamanio();
  }

  estaVacia() {
    return this.cuantosEsperan() === 0;
  }
}

module.exports = Recepcion;
