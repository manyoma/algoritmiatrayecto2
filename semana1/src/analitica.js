// Calcula el valor monetario de una sola venta
function valorVenta(venta) {
  if (
    !venta ||
    typeof venta.cantidad !== "number" ||
    typeof venta.precio !== "number" ||
    isNaN(venta.cantidad) ||
    isNaN(venta.precio)
  ) {
    return 0;
  }
  return venta.cantidad * venta.precio;
}

// Calcula el ingreso total de todas las ventas
function totalVentas(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) {
    return 0;
  }

  let total = 0;
  for (const cadaVenta of ventas) {
    total += valorVenta(cadaVenta);
  }
  return total;
}

// Calcula el total de unidades vendidas
function totalUnidades(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) {
    return 0;
  }

  let unidadesTotales = 0;
  for (const cadaVenta of ventas) {
    if (typeof cadaVenta?.cantidad === "number" && !isNaN(cadaVenta.cantidad)) {
      unidadesTotales += cadaVenta.cantidad;
    }
  }
  return unidadesTotales;
}

// Encuentra el registro de la venta más alta
function ventaMayor(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) {
    return null;
  }

  let registroMayor = ventas[0];
  let montoMayor = valorVenta(registroMayor);

  for (let i = 1; i < ventas.length; i++) {
    const ventaActual = ventas[i];
    const montoActual = valorVenta(ventaActual);

    if (montoActual > montoMayor) {
      montoMayor = montoActual;
      registroMayor = ventaActual;
    }
  }

  return registroMayor;
}

// Calcula el ticket promedio de las transacciones válidas
function ticketPromedio(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) {
    return 0;
  }

  let montoValido = 0;
  let cantidadValidas = 0;

  for (const cadaVenta of ventas) {
    if (typeof cadaVenta?.cantidad === "number" && cadaVenta.cantidad > 0) {
      montoValido += valorVenta(cadaVenta);
      cantidadValidas += 1;
    }
  }

  if (cantidadValidas === 0) {
    return 0;
  }

  return montoValido / cantidadValidas;
}

// Calcula el ingreso total de una ciudad (sin distinguir mayúsculas y quitando espacios externos)
function ventasPorCiudad(ventas, ciudadObjetivo) {
  if (!Array.isArray(ventas) || typeof ciudadObjetivo !== "string") {
    return 0;
  }

  const ciudadNormalizada = ciudadObjetivo.trim().toLowerCase();
  let totalCiudad = 0;

  for (const cadaVenta of ventas) {
    const ciudadVenta = (cadaVenta?.ciudad || "").trim().toLowerCase();
    if (ciudadVenta === ciudadNormalizada) {
      totalCiudad += valorVenta(cadaVenta);
    }
  }

  return totalCiudad;
}

// Total de ventas con métodos de arreglo (reemplaza a totalVentas)
function totalVentasM(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0;
  return ventas.reduce((total, venta) => total + valorVenta(venta), 0);
}

// Total de unidades con métodos de arreglo (reemplaza a totalUnidades)
function totalUnidadesM(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0;
  return ventas.reduce(
    (total, venta) =>
      total +
      (typeof venta?.cantidad === "number" && !isNaN(venta.cantidad)
        ? venta.cantidad
        : 0),
    0
  );
}

// Ventas por ciudad con métodos de arreglo (reemplaza a ventasPorCiudad)
function ventasPorCiudadM(ventas, ciudadObjetivo) {
  if (!Array.isArray(ventas) || typeof ciudadObjetivo !== "string") return 0;

  const objetivoNormalizado = ciudadObjetivo.trim().toLowerCase();

  return ventas
    .filter((venta) => (venta?.ciudad || "").trim().toLowerCase() === objetivoNormalizado)
    .reduce((total, venta) => total + valorVenta(venta), 0);
}

const mapaCiudades = {
  medellin: "Medellín",
  medellín: "Medellín",
  bogota: "Bogotá",
  bogotá: "Bogotá",
  cali: "Cali",
  pereira: "Pereira"
};

// Agrupa el ingreso total por ciudad
function ingresosPorCiudad(ventas) {
  const acumulador = {};
  if (!Array.isArray(ventas) || ventas.length === 0) {
    return {};
  }
  for (const venta of ventas) {
    const normalizada = (venta?.ciudad || "").trim().toLowerCase();
    const ciudadLimpia =
      mapaCiudades[normalizada] ||
      (normalizada
        ? normalizada.charAt(0).toUpperCase() + normalizada.slice(1)
        : "DESCONOCIDA");
    const totalLinea = valorVenta(venta);
    acumulador[ciudadLimpia] = (acumulador[ciudadLimpia] || 0) + totalLinea;
  }
  return acumulador;
}

// Agrupa las unidades vendidas por producto
function unidadesVendidasPorProducto(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) {
    return {};
  }
  const unidadesProducto = {};

  for (const venta of ventas) {
    const clave = (venta?.producto || "DESCONOCIDO").trim();
    const cant =
      typeof venta?.cantidad === "number" && !isNaN(venta.cantidad)
        ? venta.cantidad
        : 0;
    unidadesProducto[clave] = (unidadesProducto[clave] || 0) + cant;
  }
  return unidadesProducto;
}

function topProductosPorIngresos(ventas, k) {
  // Paso 1: Cláusulas de guarda y casos borde
  if (!Array.isArray(ventas)) return [];
  if (typeof k !== "number" || k < 1) return [];

  // Paso 2: Agrupar y acumular el ingreso por producto
  const ingresosProducto = ventas.reduce((acc, valorActual) => {
    const producto = (valorActual?.producto || "DESCONOCIDO").trim();
    const ingreso = valorVenta(valorActual);

    // Busca el total existente (o 0), suma el nuevo ingreso y lo guarda
    acc[producto] = (acc[producto] || 0) + ingreso;

    // Siempre se devuelve el acumulador para la siguiente vuelta
    return acc;
  }, {});

  // Paso 3: Convertir a arreglo, ordenar de mayor a menor, tomar los k primeros y dar formato
  return Object.entries(ingresosProducto)
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([producto, ingresos]) => ({ producto, ingresos }));
}

// Filtra las ventas por una fecha exacta (AAAA-MM-DD)
function ventasPorFecha(ventas, fechaObjetivo) {
  if (!Array.isArray(ventas) || typeof fechaObjetivo !== "string") {
    return [];
  }

  const fechaNormalizada = fechaObjetivo.trim();
  return ventas.filter((venta) => (venta?.fecha || "").trim() === fechaNormalizada);
}

// Consulta de la primera venta (referencia de tiempo constante)
function primeraVenta(ventas, contador) {
  if (contador && typeof contador.operaciones === "number") {
    contador.operaciones += 1;
  }
  if (!Array.isArray(ventas) || ventas.length === 0) {
    return null;
  }
  return ventas[0];
}

function primeraVentaInstrumentada(ventas, contador) {
  return primeraVenta(ventas, contador);
}

function totalVentasInstrumentada(ventas, contador) {
  if (!Array.isArray(ventas) || ventas.length === 0) {
    return 0;
  }

  let total = 0;
  for (const cadaVenta of ventas) {
    if (contador && typeof contador.operaciones === "number") {
      contador.operaciones += 1;
    }
    total += valorVenta(cadaVenta);
  }
  return total;
}

function ventaMayorInstrumentada(ventas, contador) {
  if (!Array.isArray(ventas) || ventas.length === 0) {
    return null;
  }

  let registroMayor = ventas[0];
  let montoMayor = valorVenta(registroMayor);

  for (let i = 1; i < ventas.length; i++) {
    if (contador && typeof contador.operaciones === "number") {
      contador.operaciones += 1;
    }
    const ventaActual = ventas[i];
    const montoActual = valorVenta(ventaActual);

    if (montoActual > montoMayor) {
      montoMayor = montoActual;
      registroMayor = ventaActual;
    }
  }

  return registroMayor;
}

function ingresosPorCiudadInstrumentada(ventas, contador) {
  const acumulador = {};
  if (!Array.isArray(ventas) || ventas.length === 0) {
    return {};
  }
  for (const venta of ventas) {
    if (contador && typeof contador.operaciones === "number") {
      contador.operaciones += 1;
    }
    const normalizada = (venta?.ciudad || "").trim().toLowerCase();
    const ciudadLimpia =
      mapaCiudades[normalizada] ||
      (normalizada
        ? normalizada.charAt(0).toUpperCase() + normalizada.slice(1)
        : "DESCONOCIDA");
    const totalLinea = valorVenta(venta);
    acumulador[ciudadLimpia] = (acumulador[ciudadLimpia] || 0) + totalLinea;
  }
  return acumulador;
}

// Clientes que compran más de una vez (versión original con ciclos anidados, O(n²))
function clientesRecurrentes(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) {
    return [];
  }
  const repetidos = [];

  for (let i = 0; i < ventas.length; i++) {
    const clienteI = ventas[i]?.cliente;
    if (!clienteI) continue;

    for (let j = i + 1; j < ventas.length; j++) {
      const clienteJ = ventas[j]?.cliente;
      if (clienteI === clienteJ && !repetidos.includes(clienteI)) {
        repetidos.push(clienteI);
      }
    }
  }
  return repetidos;
}

// Clientes recurrentes usando Set (O(n))
function clientesRecurrentesSet(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) {
    return [];
  }
  const clientesVistos = new Set();
  const clientesRepetidos = new Set();
  for (const venta of ventas) {
    const cliente = venta?.cliente || "";
    if (!cliente) continue;
    if (clientesVistos.has(cliente)) {
      clientesRepetidos.add(cliente);
    } else {
      clientesVistos.add(cliente);
    }
  }
  return Array.from(clientesRepetidos);
}

// Clientes recurrentes usando Map para contar compras (O(n))
function clientesRecurrentesMap(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) {
    return [];
  }
  const conteoCompras = new Map();
  for (const venta of ventas) {
    const cliente = venta?.cliente || "";
    if (!cliente) continue;
    if (conteoCompras.has(cliente)) {
      const conteoActual = conteoCompras.get(cliente);
      conteoCompras.set(cliente, conteoActual + 1);
    } else {
      conteoCompras.set(cliente, 1);
    }
  }
  const clientesRepetidos = [];
  conteoCompras.forEach((valor, clave) => {
    if (valor > 1) {
      clientesRepetidos.push(clave);
    }
  });
  return clientesRepetidos;
}

// Total de una ciudad encadenando map → filter → map → reduce
function totalCiudadEncadenado(ventas, ciudadObjetivo) {
  if (
    !Array.isArray(ventas) ||
    ventas.length === 0 ||
    typeof ciudadObjetivo !== "string"
  ) {
    return 0;
  }
  const objetivoNormalizado = ciudadObjetivo.trim().toLowerCase();

  return ventas
    .map((venta) => ({
      ciudad: (venta?.ciudad || "").trim().toLowerCase(),
      valor: valorVenta(venta)
    }))
    .filter((venta) => venta.ciudad === objetivoNormalizado)
    .map((venta) => venta.valor)
    .reduce((acc, valorActual) => acc + valorActual, 0);
}

// Total de una ciudad recorriendo el arreglo una sola vez
function totalCiudadUnaPasada(ventas, ciudadObjetivo) {
  if (
    !Array.isArray(ventas) ||
    ventas.length === 0 ||
    typeof ciudadObjetivo !== "string"
  ) {
    return 0;
  }
  const objetivoNormalizado = ciudadObjetivo.trim().toLowerCase();
  let total = 0;
  for (const venta of ventas) {
    if ((venta?.ciudad || "").trim().toLowerCase() === objetivoNormalizado) {
      total += valorVenta(venta);
    }
  }
  return total;
}

// Busca dos productos cuyo precio sume exactamente el valor (fuerza bruta, O(n²))
function combinacionFuerzaBruta(catalogo, valor) {
  if (!Array.isArray(catalogo) || catalogo.length < 2 || typeof valor !== "number") {
    return null;
  }
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      const valorCombo = catalogo[i].precio + catalogo[j].precio;
      if (valorCombo === valor) {
        return [catalogo[i], catalogo[j]];
      }
    }
  }
  return null;
}

// Busca dos productos cuyo precio sume exactamente el valor (con Map, O(n))
function combinacionOptimizada(catalogo, valor) {
  if (!Array.isArray(catalogo) || catalogo.length < 2 || typeof valor !== "number") {
    return null;
  }
  const preciosVistos = new Map();
  for (const articulo of catalogo) {
    const faltante = valor - articulo.precio;
    if (preciosVistos.has(faltante)) {
      return [articulo, preciosVistos.get(faltante)];
    } else {
      preciosVistos.set(articulo.precio, articulo);
    }
  }
  return null;
}

// Para cada ciudad, devuelve el producto que más veces aparece en sus ventas.
function productoEstrellaPorCiudad(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) {
    return {};
  }
  const conteoProductos = new Map();
  for (const venta of ventas) {
    const ciudad = (venta?.ciudad || "").trim().toLowerCase();
    const producto = (venta?.producto || "").trim();

    if (!ciudad || !producto) {
      continue;
    }

    if (!conteoProductos.has(ciudad)) {
      conteoProductos.set(ciudad, new Map());
    }

    const productosCiudad = conteoProductos.get(ciudad);

    if (productosCiudad.has(producto)) {
      const conteoActual = productosCiudad.get(producto);
      productosCiudad.set(producto, conteoActual + 1);
    } else {
      productosCiudad.set(producto, 1);
    }
  }
  const resultadoFinal = {};
  for (const [ciudad, productosCiudad] of conteoProductos) {
    let ganador = null;
    let conteoMayor = 0;
    for (const [producto, conteo] of productosCiudad) {
      if (conteo > conteoMayor) {
        conteoMayor = conteo;
        ganador = producto;
      }
    }
    resultadoFinal[ciudad] = ganador;
  }
  return resultadoFinal;
}

// Devuelve el primer cliente, en el orden original, que aparece exactamente una vez en todo el historial.
function primerClienteCompraUnica(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) {
    return null;
  }
  const conteoClientes = new Map();
  for (const venta of ventas) {
    const cliente = venta?.cliente;
    if (!cliente) {
      continue;
    }
    if (conteoClientes.has(cliente)) {
      const conteoActual = conteoClientes.get(cliente);
      conteoClientes.set(cliente, conteoActual + 1);
    } else {
      conteoClientes.set(cliente, 1);
    }
  }
  for (const venta of ventas) {
    const cliente = venta?.cliente;
    if (conteoClientes.get(cliente) === 1) {
      return cliente;
    }
  }
  return null;
}

// Mejor bloque de k días seguidos (fuerza bruta, O(n·k))
function mejorSemanaFuerzaBruta(dias, k) {
  if (!Array.isArray(dias) || dias.length === 0 || typeof k !== "number" || k <= 0 || k > dias.length) {
    return null;
  }
  // Empezar en -Infinity garantiza que, aunque todos los días tengan pérdidas (números negativos),
  // el total de la primera ventana sea mayor que -Infinity y quede registrado.
  let ingresoMaximo = -Infinity;
  let diaInicioMaximo = 0;
  for (let i = 0; i <= dias.length - k; i++) {
    let ingresoActual = 0;
    for (let j = 0; j < k; j++) {
      const indiceDia = i + j;
      ingresoActual += dias[indiceDia];
    }
    if (ingresoActual > ingresoMaximo) {
      ingresoMaximo = ingresoActual;
      diaInicioMaximo = i + 1;
    }
  }
  return {
    totalMaximo: ingresoMaximo,
    diaInicio: diaInicioMaximo
  };
}

// Mejor bloque de k días seguidos (ventana deslizante, O(n))
function mejorSemanaOptimizada(dias, k) {
  if (!Array.isArray(dias) || dias.length === 0 || typeof k !== "number" || k <= 0 || k > dias.length) {
    return null;
  }
  let totalActual = 0;
  // 1. Construir la primera ventana (índices 0 a k - 1)
  for (let i = 0; i < k; i++) {
    totalActual += dias[i];
  }
  let ingresoMaximo = totalActual;
  let diaInicioMaximo = 1;
  // 2. Deslizar la ventana un día a la vez desde el índice k hasta el final
  for (let diaQueEntra = k; diaQueEntra < dias.length; diaQueEntra++) {
    const diaQueSale = diaQueEntra - k;
    totalActual = totalActual - dias[diaQueSale] + dias[diaQueEntra];
    if (totalActual > ingresoMaximo) {
      ingresoMaximo = totalActual;
      diaInicioMaximo = diaQueSale + 2; // La nueva ventana empieza justo después del día que salió
    }
  }
  return {
    totalMaximo: ingresoMaximo,
    diaInicio: diaInicioMaximo
  };
}

// Par de productos cuya suma quede lo más cerca posible del presupuesto sin pasarse (dos punteros)
function parMasCercanoAlPresupuesto(productos, presupuesto) {
  if (
    !Array.isArray(productos) ||
    productos.length < 2 ||
    typeof presupuesto !== "number" ||
    presupuesto <= 0
  ) {
    return null;
  }
  // Pone primero los productos más baratos.
  const productosOrdenados = [...productos].sort((a, b) => a.precio - b.precio);
  let izquierda = 0;
  let derecha = productosOrdenados.length - 1;
  let mejorPar = null;
  let mejorTotal = 0;

  // Ciclo de dos punteros
  while (izquierda < derecha) {
    const totalActual = productosOrdenados[izquierda].precio + productosOrdenados[derecha].precio;
    if (totalActual <= presupuesto && totalActual > mejorTotal) {
      mejorTotal = totalActual;
      mejorPar = [
        productosOrdenados[izquierda],
        productosOrdenados[derecha]
      ];
    }
    if (totalActual < presupuesto) {
      izquierda++;
    } else {
      derecha--;
    }
  }
  return mejorPar;
}

module.exports = {
  valorVenta,
  primeraVenta,
  primeraVentaInstrumentada,
  totalVentas,
  totalVentasM,
  totalUnidades,
  totalUnidadesM,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
  ventasPorCiudadM,
  // Agregaciones y agrupaciones (con alias)
  ingresosPorCiudad,
  totalPorCiudad: ingresosPorCiudad,
  unidadesVendidasPorProducto,
  unidadesPorProducto: unidadesVendidasPorProducto,
  topProductosPorIngresos,
  ventasPorFecha,
  // Versiones instrumentadas para las mediciones
  totalVentasInstrumentada,
  ventaMayorInstrumentada,
  ingresosPorCiudadInstrumentada,
  // Algoritmos y variantes de encadenamiento
  clientesRecurrentes,
  totalCiudadEncadenado,
  totalCiudadUnaPasada,
  clientesRecurrentesSet,
  clientesRecurrentesMap,
  combinacionFuerzaBruta,
  combinacionOptimizada,
  productoEstrellaPorCiudad,
  primerClienteCompraUnica,
  mejorSemanaFuerzaBruta,
  mejorSemanaOptimizada,
  parMasCercanoAlPresupuesto,
};
