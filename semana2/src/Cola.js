// MINIRETO 5 - Cola (FIFO: el primero en llegar es el primero en salir)
// Usamos nodos y dos referencias: frente (quien sale) y final (donde entra el nuevo).
// Así encolar y desencolar no necesitan ciclos: son O(1).

const Nodo = require("./Nodo.js");

class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this.contador = 0;
  }

  // Agrega un dato al final de la fila
  encolar(dato) {
    const nuevo = new Nodo(dato);

    if (this.estaVacia()) {
      // Si la cola está vacía, el nuevo es frente y final a la vez
      this.frente = nuevo;
      this.final = nuevo;
    } else {
      // El último actual apunta al nuevo, y el nuevo pasa a ser el final
      this.final.siguiente = nuevo;
      this.final = nuevo;
    }

    this.contador++;
  }

  // Saca y devuelve el dato del frente
  desencolar() {
    // Caso borde: cola vacía -> devolvemos null sin errores
    if (this.estaVacia()) return null;

    const dato = this.frente.dato;
    this.frente = this.frente.siguiente; // el frente avanza al siguiente
    this.contador--;

    // Si la cola quedó vacía, final también debe quedar en null
    if (this.frente === null) {
      this.final = null;
    }

    return dato;
  }

  // Mira quién sigue SIN sacarlo de la fila
  verFrente() {
    if (this.estaVacia()) return null;
    return this.frente.dato;
  }

  estaVacia() {
    return this.contador === 0;
  }

  tamanio() {
    return this.contador;
  }
}

module.exports = Cola;
