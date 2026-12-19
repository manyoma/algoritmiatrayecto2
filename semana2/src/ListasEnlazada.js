const Nodo = require("./Nodo");

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    agregarAlFinal(dato) {
        const nuevo = new Nodo(dato);

        if (!this.cabeza) {
            this.cabeza = nuevo;
        } else {
            this.cola.siguiente = nuevo;
        }

        this.cola = nuevo;
        this.tamanio++;
    }

    agregarAlInicio(dato) {
        const nuevo = new Nodo(dato);

        nuevo.siguiente = this.cabeza;
        this.cabeza = nuevo;

        if (!this.cola) {
            this.cola = nuevo;
        }

        this.tamanio++;
    }

    recorrer(callback) {
        let actual = this.cabeza;

        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    aArreglo() {
        let arreglo = [];

        this.recorrer(dato => {
            arreglo.push(dato);
        });

        return arreglo;
    }
    
    estaVacia(){
        return this.cabeza === null
    }

    obtenertamanio(){
        return this.tamanio
    }
buscar(condicion) {
    let actual = this.cabeza;

    while (actual !== null) {
        if (condicion(actual.dato)) {
            return actual.dato;
        }

        actual = actual.siguiente;
    }

    return null;
}


    insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;

    while (actual !== null) {
        if (condicion(actual.dato)) {
            const nuevo = new Nodo(dato);

            nuevo.siguiente = actual.siguiente;
            actual.siguiente = nuevo;

            if (actual === this.cola) {
                this.cola = nuevo;
            }

            this.tamanio++;
            return true;
        }

        actual = actual.siguiente;
    }

    return false;
}
eliminar(condicion) {
    let actual = this.cabeza;
    let anterior = null;

    while (actual !== null) {
        if (condicion(actual.dato)) {

            if (anterior === null) {
                this.cabeza = actual.siguiente;
            } else {
                anterior.siguiente = actual.siguiente;
            }

            if (actual === this.cola) {
                this.cola = anterior;
            }

            this.tamanio--;
            return actual.dato;
        }

        anterior = actual;
        actual = actual.siguiente;
    }

    return null;
}
    
    // Operaciones por posición para deshacer y rehacer.
    buscarPosicion(condicion) {
        let actual = this.cabeza;
        let posicion = 0;
        while (actual !== null) {
            if (condicion(actual.dato)) return posicion;
            actual = actual.siguiente;
            posicion++;
        }
        return -1;
    }

    insertarEn(posicion, dato) {
        if (!Number.isInteger(posicion) || posicion < 0 || posicion > this.tamanio) return false;
        if (posicion === 0) this.agregarAlInicio(dato);
        else if (posicion === this.tamanio) this.agregarAlFinal(dato);
        else {
            let anterior = this.cabeza;
            for (let i = 1; i < posicion; i++) anterior = anterior.siguiente;
            const nuevo = new Nodo(dato);
            nuevo.siguiente = anterior.siguiente;
            anterior.siguiente = nuevo;
            this.tamanio++;
        }
        return true;
    }

    eliminarEn(posicion) {
        if (!Number.isInteger(posicion) || posicion < 0 || posicion >= this.tamanio) return null;
        let actual = this.cabeza;
        let anterior = null;
        for (let i = 0; i < posicion; i++) {
            anterior = actual;
            actual = actual.siguiente;
        }
        if (anterior === null) this.cabeza = actual.siguiente;
        else anterior.siguiente = actual.siguiente;
        if (actual === this.cola) this.cola = anterior;
        this.tamanio--;
        return actual.dato;
    }
    contar() {
        let total = 0;
        let actual = this.cabeza;
        while (actual !== null) {
            total++;
            actual = actual.siguiente;
        }
        return total;
    }

    tamanioRecursivo() {
        function contar(nodo) {
            if (nodo === null) {
                return 0;
            }
            return 1 + contar(nodo.siguiente);
        }
        return contar(this.cabeza);
    }

    costoTotal() {
        let total = 0;
        let actual = this.cabeza;
        while (actual !== null) {
            total += actual.dato.costo;
            actual = actual.siguiente;
        }
        return total;
    }

    costoTotalRecursivo() {
        function sumar(nodo) {
            if (nodo === null) {
                return 0;
            }
            return nodo.dato.costo + sumar(nodo.siguiente);
        }
        return sumar(this.cabeza);
    }

    buscarIterativo(condicion) {
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                return actual.dato;
            }
            actual = actual.siguiente;
        }
        return null;
    }

    buscarRecursivo(condicion) {
        function buscar(nodo) {
            if (nodo === null) {
                return null;
            }
            if (condicion(nodo.dato)) {
                return nodo.dato;
            }
            return buscar(nodo.siguiente);
        }
        return buscar(this.cabeza);
    }

    imprimirAlReves() {
        function imprimir(nodo) {
            if (nodo === null) {
                return;
            }

            imprimir(nodo.siguiente);

            console.log(nodo.dato);
        }

        imprimir(this.cabeza);
    }

    imprimirAlRevesIterativo() {
        let pila = [];
        let actual = this.cabeza;

        while (actual !== null) {
            pila.push(actual.dato);
            actual = actual.siguiente;
        }

        while (pila.length > 0) {
            console.log(pila.pop());
        }
    }
}
module.exports = ListaEnlazada;