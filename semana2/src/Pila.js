const Nodo = require("./Nodo");

// Pila LIFO con nodos: operaciones principales O(1).
class Pila {
    constructor() {
        this.tope = null;
        this.cantidad = 0;
    }
    apilar(dato) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = this.tope;
        this.tope = nuevo;
        this.cantidad++;
    }
    desapilar() {
        if (this.estaVacia()) return null;
        const dato = this.tope.dato;
        this.tope = this.tope.siguiente;
        this.cantidad--;
        return dato;
    }
    verTope() { return this.tope === null ? null : this.tope.dato; }
    estaVacia() { return this.tope === null; }
    tamanio() { return this.cantidad; }
    vaciar() { this.tope = null; this.cantidad = 0; }
    // Solo para mostrar la traza, O(n), de base a tope.
    aArreglo() {
        const datos = [];
        for (let actual = this.tope; actual !== null; actual = actual.siguiente) datos.push(actual.dato);
        return datos.reverse();
    }
}
module.exports = Pila;
