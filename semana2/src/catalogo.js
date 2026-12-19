const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consultas",
      servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 },
      ],
      subcategorias: [
        {
          nombre: "Especializada",
          servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 },
          ],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 },
          ],
          subcategorias: [],
        },
        {
          nombre: "Limpieza dental",
          servicios: [
            { nombre: "Con anestesia", precio: 150000 },
          ],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 },
      ],
      subcategorias: [],
    },
  ],
};

function contarServicios(categoria) {
    let total = categoria.servicios.length;
    for (const subcategorias of categoria.subcategorias) {
        total += contarServicios(subcategorias)
    }
    return total
}   

console.log(contarServicios(catalogo));


function listarCatalogo(categoria, nivel) {
    let sangria = " ".repeat(nivel * 4);
    console.log(sangria + categoria.nombre);
    for (const servicio of categoria.servicios) {        
        console.log(sangria + servicio.nombre + "- $"+ servicio.precio);
    }
     for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1);
    }
}

listarCatalogo(catalogo, 0);

function profundidad(categoria) {
    let mayorProfundidad = 0;
    for (const subcategoria of categoria.subcategorias) {
        let profundidadActual = profundidad(subcategoria);

        if (profundidadActual > mayorProfundidad) {
            mayorProfundidad = profundidadActual;
        }
    }
    return mayorProfundidad + 1;
}

console.log(profundidad(catalogo));

function buscarServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) return servicio;
    }
    for (const subcategoria of categoria.subcategorias) {
        const resultado = buscarServicio(subcategoria, nombre);
        if (resultado !== null) return resultado;
    }
    return null;
}

console.log(buscarServicio(catalogo, "Gata"));
console.log(buscarServicio(catalogo, "Peluquería"));

function rutaDeServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return [categoria.nombre, servicio.nombre];
        }
    }
    for (const subcategoria of categoria.subcategorias) {
        let resultado = rutaDeServicio(subcategoria, nombre);
        if (resultado !== null) {
            resultado.unshift(categoria.nombre);
            return resultado;
        }
    }
    return null; 
}

console.log(rutaDeServicio(catalogo, "Gata"));
console.log(rutaDeServicio(catalogo, "Peluquería"));

function sumarPrecios(categoria) {
    let total = 0;
    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }
    for (const subcategoria of categoria.subcategorias) {
        total += sumarPrecios(subcategoria);
    }
    return total;
}

function precioPaquete(categoria) {
    return sumarPrecios(categoria);
}
const cirugias = catalogo.subcategorias.find(
    categoria => categoria.nombre === "Cirugías"
);
console.log(precioPaquete(cirugias));

function serviciosEnRango(categoria, min, max) {
    let encontrados = [];

    for (const servicio of categoria.servicios) {
        if (servicio.precio >= min && servicio.precio <= max) {
            encontrados.push(servicio);
        }
    }
    for (const subcategoria of categoria.subcategorias) {
        let resultado = serviciosEnRango(subcategoria, min, max);

        for (const servicio of resultado) {
            encontrados.push(servicio);
        }
    }

    return encontrados;
}

console.log(serviciosEnRango(catalogo, 80000, 150000));
