# Bitácora · Semana 2 · Patitas

Diario de trabajo de la semana. En cada día anoto **qué construí**, **cómo lo
probé**, **qué salió** y **qué aprendí**. Las mediciones son mías, tomadas con
Node.js 22; los tiempos cambian según el equipo, pero las proporciones se
mantienen.

---

## Día 1 · Nodos y listas enlazadas

### Qué construí

- `Nodo`: guarda un `dato` y una referencia `siguiente`.
- `ListaEnlazada`: guarda `cabeza`, `cola` y `tamanio`.
- `RegistroClinico`: un `Map` donde cada mascota tiene su propia lista.

### Cómo se ve la lista de Lola

```
cabeza                                          cola
  ↓                                              ↓
[Vacunación 02/02] → [Control 15/03] → [Limpieza 20/05] → null
```

Agregar al final no recorre nada: como la lista conoce su `cola`, solo hace
`cola.siguiente = nuevo` y mueve `cola`. Por eso es O(1).

### Resultado del reporte (`node src/reporte.js`)

| Mascota | Atenciones | Costo total | Última vacunación |
|---------|-----------:|------------:|-------------------|
| Lola    | 3          | $275.000    | 02/02             |
| Toby    | 3          | $265.000    | 05/04             |
| Mía     | 2          | $280.000    | Sin registro      |

### Qué aprendí

- Un arreglo guarda los datos uno al lado del otro; una lista enlazada los
  tiene sueltos y unidos por referencias.
- Insertar al inicio de una lista es O(1), mientras que en un arreglo
  (`unshift`) hay que mover todo.
- La desventaja: para llegar a la posición 50 hay que pasar por las 49
  anteriores. Buscar o eliminar por posición es O(n).

---

## Día 2 · Colas y pilas

### 1. Cola de turnos (FIFO)

La cola guarda dos referencias: `frente` (quien sale) y `final` (donde entra
el nuevo).

```
encolar(Lola), encolar(Toby), encolar(Mía)

frente                       final
  ↓                            ↓
[Lola] → [Toby] → [Mía] → null

desencolar()  → devuelve Lola

         frente              final
           ↓                   ↓
         [Toby] → [Mía] → null
```

Al desencolar solo cambia `frente = frente.siguiente`. Nadie se mueve de
lugar.

**Pruebas (`node pruebas/cola.js`)**

| Prueba | Qué revisa | Resultado |
|--------|------------|-----------|
| 1 | Encolar 5 turnos aumenta el tamaño de 1 a 5 | ✅ |
| 2 | `verFrente` muestra a Lola sin sacarla | ✅ |
| 3 | Salen en el orden Lola, Toby, Mía, Rocky, Kira | ✅ |
| 4 | Desencolar vacía devuelve `null` y deja frente/final en `null` | ✅ |
| 5 | La cola vuelve a funcionar después de vaciarse | ✅ |

**Medición con 100.000 turnos (`node pruebas/comparacion.js`)**

| Ejecución | Cola con nodos | Arreglo `push`/`shift` |
|-----------|---------------:|-----------------------:|
| 1         | 31,99 ms       | 818,77 ms              |
| 2         | 26,59 ms       | 806,44 ms              |
| 3         | 26,20 ms       | 793,88 ms              |
| **Promedio** | **28,26 ms** | **806,36 ms**        |

La cola fue unas **28 veces más rápida**.

**¿Por qué?** `shift()` saca el primer elemento del arreglo y luego tiene que
correr una posición a todos los que quedan. Con n elementos son n
movimientos, y eso se repite en cada turno. En la cola con nodos desencolar
es siempre un solo paso, haya 5 o 100.000 turnos.

| Operación  | Cola con nodos | Arreglo |
|------------|:--------------:|:-------:|
| encolar    | O(1)           | O(1) (`push`) |
| desencolar | O(1)           | O(n) (`shift`) |
| verFrente  | O(1)           | O(1) |
| tamaño     | O(1)           | O(1) |

### 2. Recepción con urgencias

`Recepcion` tiene dos colas. `llamarSiguiente()` revisa primero la de
urgencias; solo si está vacía saca de la de generales. Dentro de cada cola se
respeta el orden de llegada.

**Antes de programar** hice la mañana del sábado a mano (1 consultorio,
20 minutos por consulta):

| Hora  | Quiénes esperan | Pasa  | Motivo |
|-------|-----------------|-------|--------|
| 8:00  | Toby            | Toby  | Es el único que ha llegado |
| 8:20  | Max, Luna (U), Simón | Luna | Urgencia |
| 8:40  | Max, Simón, Kira (U), Nala | Kira | Urgencia |
| 9:00  | Max, Simón, Nala, Rocky (U) | Rocky | Urgencia que llega justo a las 9:00 |
| 9:20  | Max, Simón, Nala | Max  | Llegó primero entre los generales |
| 9:40  | Simón, Nala     | Simón | Llegó antes que Nala |
| 10:00 | Nala            | Nala  | Es la última |

**Lo que dio el programa (`node src/simulacion.js`)**

| Orden | Mascota | Tipo     | Llegada | Atención | Espera |
|------:|---------|----------|---------|----------|-------:|
| 1     | Toby    | General  | 8:00    | 8:00     | 0 min  |
| 2     | Luna    | Urgencia | 8:10    | 8:20     | 10 min |
| 3     | Kira    | Urgencia | 8:25    | 8:40     | 15 min |
| 4     | Rocky   | Urgencia | 9:00    | 9:00     | 0 min  |
| 5     | Max     | General  | 8:05    | 9:20     | 75 min |
| 6     | Simón   | General  | 8:20    | 9:40     | 80 min |
| 7     | Nala    | General  | 8:40    | 10:00    | 80 min |

- Espera promedio de urgencias: (10 + 15 + 0) / 3 = **8,33 min**
- Espera promedio de generales: (0 + 75 + 80 + 80) / 4 = **58,75 min**

El programa y el cálculo a mano **coinciden**.

**El caso de Rocky.** Rocky llega a las 9:00, el mismo minuto en que se
libera el consultorio. Si el programa llamara al siguiente *antes* de
registrar las llegadas de ese minuto, Rocky no estaría en la cola y pasaría
Max. Para evitarlo, en cada momento el orden es: (1) cerrar la consulta que
terminó, (2) registrar llegadas, (3) llamar al siguiente.

**Sala vacía.** Al final se llama a `llamarSiguiente()` sin nadie esperando:
muestra "No hay mascotas en la sala de espera" y devuelve `null`, sin romper
el programa.

### 3. Deshacer y rehacer con pilas

El `Editor` usa dos pilas. Cada acción se guarda con su tipo, la mascota, la
atención y **la posición** donde ocurrió.

- Hacer algo → se apila en *deshacer* y se vacía *rehacer*.
- Deshacer → se saca de *deshacer*, se hace lo contrario y se apila en *rehacer*.
- Rehacer → se saca de *rehacer*, se repite y se apila en *deshacer*.

**Traza (`node pruebas/editor.js`)** — el tope de cada pila es el de la derecha.

| Paso | Acción     | Historial | Deshacer | Rehacer |
|-----:|------------|-----------|----------|---------|
| 1 | agregar A  | A         | agregar A | — |
| 2 | agregar B  | A, B      | agregar A, agregar B | — |
| 3 | eliminar A | B         | agregar A, agregar B, eliminar A | — |
| 4 | deshacer   | A, B      | agregar A, agregar B | eliminar A |
| 5 | deshacer   | A         | agregar A | eliminar A, agregar B |
| 6 | rehacer    | A, B      | agregar A, agregar B | eliminar A |
| 7 | agregar C  | A, B, C   | agregar A, agregar B, agregar C | — (se vació) |
| 8 | rehacer    | A, B, C   | igual | — (aviso: nada para rehacer) |

Lo más importante está en el paso 7: una acción nueva borra lo que se podía
rehacer, porque ya no tendría sentido volver a "eliminar A" sobre un historial
distinto. El paso 4 también es clave: A vuelve a la **posición 0**, no al final,
gracias a que se guardó la posición.

### 4. Todo junto en la simulación

En la simulación, cuando termina la consulta de Luna, se simula un error: la
recepcionista la anota en el historial de Toby. El programa lo corrige con
`deshacer()` y luego la registra en el historial de Luna. Al final cada una de
las 7 mascotas tiene exactamente una atención en su propio historial.

### Tabla resumen de estructuras

| Estructura | Principio | Uso en Patitas | Operaciones y costo |
|------------|-----------|----------------|---------------------|
| `ListaEnlazada` | Secuencial | Historial de cada mascota | agregar al final O(1) · buscar O(n) · insertarEn / eliminarEn O(n) |
| `RegistroClinico` | Diccionario | Un historial por mascota | obtenerHistorial O(1) |
| `Cola` | FIFO | Sala de espera | encolar, desencolar, verFrente O(1) |
| `Recepcion` | FIFO con prioridad | Urgencias antes que generales | registrarLlegada, llamarSiguiente O(1) |
| `Pila` | LIFO | Deshacer y rehacer | apilar, desapilar, verTope O(1) |
| `Editor` | Dos pilas | Corregir historiales | agregar O(1) · eliminar, deshacer, rehacer O(n) |

> Las pilas son O(1), pero `eliminar`, `deshacer` y `rehacer` terminan siendo
> O(n) porque tienen que llegar a una posición dentro de la lista enlazada.

### Qué aprendí

- Elegir bien la estructura cambia el tiempo de forma enorme sin cambiar el
  resultado: misma salida, 28 veces menos tiempo.
- Cola y pila son casi iguales por dentro; la diferencia es **por dónde se
  saca**: la cola por el lado contrario a donde entra, la pila por el mismo.
- Antes de programar una simulación conviene hacerla a mano: así sé qué
  resultado esperar y detecto casos raros como el de Rocky.

---

## Día 3 · Recursividad

Una función recursiva se llama a sí misma con un problema más pequeño. Siempre
necesita:

1. **Caso base:** cuándo parar (por ejemplo, `nodo === null`).
2. **Caso recursivo:** resolver una parte y llamar con el resto.

### 1. Catálogo jerárquico (`node src/catalogo.js`)

El catálogo es un árbol: cada categoría tiene servicios y subcategorías.

```
Patitas
├── Consultas
│   ├── Consulta general ........ $60.000
│   ├── Consulta a domicilio .... $90.000
│   └── Especializada
│       ├── Dermatología ........ $110.000
│       └── Cardiología ......... $130.000
├── Cirugías
│   ├── Esterilización
│   │   ├── Gata ................ $280.000
│   │   └── Perra ............... $350.000
│   └── Limpieza dental
│       └── Con anestesia ....... $150.000
└── Vacunas
    ├── Rabia ................... $45.000
    └── Triple felina ........... $85.000
```

Aquí la recursividad es natural: no sé cuántos niveles hay, así que cada
función resuelve su categoría y le pide lo mismo a cada subcategoría.

| Función | Pregunta | Resultado |
|---------|----------|-----------|
| `contarServicios(catalogo)` | ¿Cuántos servicios hay? | 9 |
| `profundidad(catalogo)` | ¿Cuántos niveles tiene? | 3 |
| `buscarServicio(catalogo, "Gata")` | ¿Existe? | `{ nombre: 'Gata', precio: 280000 }` |
| `buscarServicio(catalogo, "Peluquería")` | ¿Existe? | `null` |
| `rutaDeServicio(catalogo, "Gata")` | ¿Dónde está? | Patitas → Cirugías → Esterilización → Gata |
| `precioPaquete(cirugias)` | ¿Cuánto suma todo Cirugías? | $780.000 |
| `serviciosEnRango(catalogo, 80000, 150000)` | ¿Qué cuesta entre $80.000 y $150.000? | 5 servicios |

**Traza de `contarServicios` en la rama Cirugías:**

```
contarServicios(Cirugías)            → 0 propios
  contarServicios(Esterilización)    → 2 propios, sin hijos → devuelve 2
  contarServicios(Limpieza dental)   → 1 propio,  sin hijos → devuelve 1
← devuelve 0 + 2 + 1 = 3
```

### 2. Listas: iterativo vs recursivo (`node src/pruebasRecursividad.js`)

Hice cada operación de las dos formas y comparé con los historiales de Lola,
Toby y Mía.

| Operación | Lola | Toby | Mía | ¿Coinciden? |
|-----------|-----:|-----:|----:|:-----------:|
| Tamaño | 3 | 3 | 3 | ✅ |
| Costo total | $175.000 | $185.000 | $370.000 | ✅ |
| Buscar "Vacuna" | la encuentra | la encuentra | `null` | ✅ |
| Imprimir al revés | igual orden | igual orden | igual orden | ✅ |

**Imprimir al revés** fue el ejercicio más interesante: la versión recursiva
llama primero al siguiente y *después* imprime, así que el último nodo se
imprime primero. La versión iterativa necesita una pila auxiliar para lograr
lo mismo. La recursión está usando, por debajo, la pila de llamadas.

### 3. El límite de la recursividad

Con una lista de **100.000 atenciones**:

- `contar()` (iterativo): **100000** ✅
- `tamanioRecursivo()`: **`RangeError: Maximum call stack size exceeded`** ❌

Cada llamada recursiva ocupa un espacio en la pila de llamadas y ese espacio
se acaba. Hice una prueba extra con varios tamaños:

| Nodos | Recursivo | Iterativo |
|------:|-----------|-----------|
| 1.000 | ✅ | ✅ |
| 5.000 | ✅ | ✅ |
| ≈ 10.000 a 12.000 | a veces sí, a veces no | ✅ |
| 15.000 o más | ❌ `RangeError` | ✅ |

El límite no es un número fijo: varía entre ejecuciones porque depende de cómo
Node optimiza el código en ese momento. Por eso el programa envuelve la prueba
grande en un `try/catch` y muestra el error en vez de romperse.

### Qué aprendí

- La recursividad es la mejor opción para estructuras **con forma de árbol**
  como el catálogo, donde no se sabe la profundidad.
- Para estructuras **lineales y largas** (una lista de 100.000 nodos) es mejor
  un ciclo: hace lo mismo y no gasta la pila de llamadas.
- Las dos versiones tienen la misma complejidad de tiempo, O(n); la diferencia
  está en la **memoria**: la recursiva usa O(n) de pila, la iterativa O(1).

---

## Cierre de la semana

| Día | Tema | Lo más importante |
|-----|------|-------------------|
| 1 | Listas enlazadas | Insertar es barato; llegar a una posición es caro |
| 2 | Colas y pilas | La estructura correcta hizo el programa 28 veces más rápido |
| 3 | Recursividad | Ideal para árboles, peligrosa para listas muy largas |

**Pendientes para la próxima semana**

- Renombrar `ListasEnlazada.js` a `ListaEnlazada.js` y actualizar los `require`.
- Convertir `pruebas/nodos.js` y `pruebas/listas.js` en pruebas con resultado
  SÍ / NO.
- Probar una versión de la cola de prioridad con más de dos niveles.
