// MINIRETO 7 - Editor con deshacer y rehacer (usa dos pilas)
//
// Cada acción se guarda como un objeto que dice:
//   - qué se hizo (tipo: "agregar" o "eliminar")
//   - en qué mascota
//   - qué atención
//   - en qué posición del historial (para poder revertirla exacto)

const Pila = require("./Pila.js");

class Editor {
  constructor(registroClinico) {
    this.registro = registroClinico;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  // Agrega una atención al final del historial de la mascota
  agregar(mascota, atencion) {
    const historial = this.registro.obtenerHistorial(mascota);
    const posicion = historial.tamanio; // va a quedar de última
    this.registro.registrarAtencion(mascota, atencion);

    this.pilaDeshacer.apilar({ tipo: "agregar", mascota, atencion, posicion });
    this.pilaRehacer.vaciar(); // regla: una acción nueva borra lo que se podía rehacer
  }

  // Elimina la primera atención que cumpla la condición
  // condicion es una función, por ejemplo: (a) => a === "Vacuna"
  eliminar(mascota, condicion) {
    const historial = this.registro.obtenerHistorial(mascota);
    const posicion = historial.buscarPosicion(condicion);

    if (posicion === -1) {
      console.log(`⚠️  No se encontró esa atención en el historial de ${mascota}.`);
      return;
    }

    const atencion = historial.eliminarEn(posicion);

    this.pilaDeshacer.apilar({ tipo: "eliminar", mascota, atencion, posicion });
    this.pilaRehacer.vaciar();
  }

  deshacer() {
    if (this.pilaDeshacer.estaVacia()) {
      console.log("⚠️  No hay nada para deshacer.");
      return;
    }

    const accion = this.pilaDeshacer.desapilar();
    const historial = this.registro.obtenerHistorial(accion.mascota);

    // Hacemos lo contrario de lo que se hizo
    if (accion.tipo === "agregar") {
      historial.eliminarEn(accion.posicion);
    } else {
      historial.insertarEn(accion.posicion, accion.atencion);
    }

    this.pilaRehacer.apilar(accion);
  }

  rehacer() {
    if (this.pilaRehacer.estaVacia()) {
      console.log("⚠️  No hay nada para rehacer.");
      return;
    }

    const accion = this.pilaRehacer.desapilar();
    const historial = this.registro.obtenerHistorial(accion.mascota);

    // Volvemos a hacer la acción original
    if (accion.tipo === "agregar") {
      historial.insertarEn(accion.posicion, accion.atencion);
    } else {
      historial.eliminarEn(accion.posicion);
    }

    this.pilaDeshacer.apilar(accion);
  }

  // Texto corto de las pilas, para la traza de la bitácora
  estadoPilas() {
    const describir = (a) => `${a.tipo} ${a.atencion}`;
    const deshacer = this.pilaDeshacer.aArreglo().map(describir);
    const rehacer = this.pilaRehacer.aArreglo().map(describir);
    return `deshacer: [${deshacer.join(", ")}]  rehacer: [${rehacer.join(", ")}]`;
  }
}

module.exports = Editor;
