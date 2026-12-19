# Patitas · Motor de la clínica veterinaria

Proyecto de la **semana 2 de Algoritmia**. Es el "motor" de una clínica
veterinaria ficticia llamada Patitas, construido en JavaScript (Node.js) **sin
usar las estructuras ya hechas del lenguaje** para lo importante: los nodos,
la lista enlazada, la cola y la pila están programados a mano.

La idea de la semana fue ver cómo cambia el costo de un programa según la
estructura de datos que se elige, y practicar la recursividad.

---

## ¿Qué hace el motor?

| Parte del programa | Qué resuelve en la clínica | Estructura que usa |
|--------------------|----------------------------|--------------------|
| Historiales clínicos | Guardar las atenciones de cada mascota en orden | Lista enlazada (una por mascota) |
| Sala de espera | Atender por orden de llegada | Cola (FIFO) |
| Recepción | Las urgencias pasan antes que las consultas generales | Dos colas |
| Corrección de errores | Deshacer y rehacer cambios en un historial | Dos pilas (LIFO) |
| Catálogo de servicios | Categorías dentro de categorías | Árbol recorrido con recursividad |

---

## Contenido de la carpeta

```
semana2/
├── src/
│   ├── Nodo.js                 Pieza básica: un dato y un enlace al siguiente
│   ├── ListasEnlazada.js       Lista enlazada (iterativa y recursiva)
│   ├── RegistroClinico.js      Un historial (lista) por cada mascota
│   ├── reporte.js              Reporte de historiales de Lola, Toby y Mía
│   ├── Cola.js                 Cola con nodos: frente y final
│   ├── Recepcion.js            Cola de urgencias + cola de generales
│   ├── Pila.js                 Pila con nodos: tope
│   ├── Editor.js               Deshacer / rehacer con dos pilas
│   ├── simulacion.js           Simulación completa de la mañana del sábado
│   ├── catalogo.js             Catálogo jerárquico y funciones recursivas
│   └── pruebasRecursividad.js  Iterativo vs recursivo sobre listas
├── pruebas/
│   ├── nodos.js                Encadenar nodos a mano
│   ├── listas.js               Operaciones básicas de la lista
│   ├── cola.js                 Cinco pruebas de la cola
│   ├── comparacion.js          Cola con nodos vs arreglo con 100.000 turnos
│   └── editor.js               Secuencia de 8 pasos de deshacer / rehacer
├── bitacora.md                 Diario de trabajo, trazas y mediciones
└── README.md                   Este archivo
```

---

## Cómo ejecutarlo

Solo se necesita **Node.js** (probado con la versión 22). No hay dependencias
que instalar. Todos los comandos se corren desde la carpeta `semana2`.

### Día 1 · Nodos y listas enlazadas

```bash
node pruebas/nodos.js
```

```bash
node pruebas/listas.js
```

```bash
node src/reporte.js
```

### Día 2 · Colas y pilas

```bash
node pruebas/cola.js
```

```bash
node pruebas/comparacion.js
```

```bash
node pruebas/editor.js
```

```bash
node src/simulacion.js
```

### Día 3 · Recursividad

```bash
node src/catalogo.js
```

```bash
node src/pruebasRecursividad.js
```

---

## Resultados principales

- **La cola con nodos es unas 30 veces más rápida** que un arreglo con
  `push`/`shift` al atender 100.000 turnos (≈ 27 ms contra ≈ 800 ms).
- **La simulación del sábado** atiende a las 7 mascotas en el orden correcto.
  Las urgencias esperan en promedio **8,33 min** y las consultas generales
  **58,75 min**. Coincide con el cálculo hecho a mano.
- **Deshacer y rehacer** funcionan en la secuencia de prueba: el historial
  final de Toby es `A, B, C`.
- **La recursividad tiene un límite:** contar una lista de 100.000 nodos de
  forma recursiva lanza `RangeError: Maximum call stack size exceeded`; la
  versión iterativa la cuenta sin problema.

El detalle de cada prueba, los dibujos y las tablas están en
[`bitacora.md`](bitacora.md).

---

## Decisiones de diseño

1. **Todo se construye sobre `Nodo`.** La lista, la cola y la pila reutilizan
   la misma clase, así cada estructura solo cambia en qué referencias guarda
   (`cabeza`/`cola`, `frente`/`final` o `tope`).
2. **Las estructuras guardan su tamaño** en un contador, para no tener que
   recorrerlas cada vez que se pregunta cuántos elementos hay.
3. **Los casos borde no rompen el programa.** Desencolar una cola vacía,
   desapilar una pila vacía o llamar al siguiente con la sala vacía devuelven
   `null` y, cuando aplica, muestran un aviso.
4. **El editor guarda la posición** de cada cambio. Así deshacer pone la
   atención exactamente donde estaba, no al final.
5. **La simulación avanza por eventos** (llegadas y fin de consultas) y en
   cada momento primero registra las llegadas y después llama al siguiente.

---

## Pendientes

- El nombre del archivo `ListasEnlazada.js` tiene una "s" de más; se dejó así
  para no romper los `require` existentes.
- `pruebas/nodos.js` y `pruebas/listas.js` solo imprimen resultados; se
  podrían convertir en pruebas que digan "SÍ / NO" como las del Día 2.
