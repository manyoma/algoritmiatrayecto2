const RegistroClinico = require("./RegistroClinico");

const registro = new RegistroClinico();

// Historial de Lola
registro.registrarAtencion("Lola", {
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
});

registro.registrarAtencion("Lola", {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
});

registro.registrarAtencion("Lola", {
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
});

// Historial de Toby
registro.registrarAtencion("Toby", {
    fecha: "10/01",
    motivo: "Consulta por cojera",
    veterinario: "Dr. Gómez",
    costo: 60000
});

registro.registrarAtencion("Toby", {
    fecha: "12/01",
    motivo: "Radiografía de pata",
    veterinario: "Dr. Gómez",
    costo: 120000
});

registro.registrarAtencion("Toby", {
    fecha: "05/04",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
});

// Historial de Mía
registro.registrarAtencion("Mía", {
    fecha: "18/02",
    motivo: "Esterilización",
    veterinario: "Dra. Ríos",
    costo: 280000
});

registro.registrarAtencion("Mía", {
    fecha: "25/02",
    motivo: "Control posquirúrgico",
    veterinario: "Dra. Ríos",
    costo: 0
});

for (const [mascota, historial] of registro.historiales) {
    console.log(`\nMascota: ${mascota}`);

    let total = 0;

    historial.recorrer(atencion => {
        console.log(`Fecha: ${atencion.fecha}`);
        console.log(`Motivo: ${atencion.motivo}`);
        console.log(`Veterinario: ${atencion.veterinario}`);
        console.log(`Costo: $${atencion.costo}`);
        console.log("--------------------");

        total += atencion.costo;

    });
    
    console.log(`Número de atenciones: ${historial.obtenertamanio()}`);
    console.log(`Costo total: $${total}`);

    const vacunacion =  historial.buscar(atencion=>{
        return atencion.motivo === "Vacunación anual";
    });

    if (vacunacion !== null){
        console.log(`Última vacunación: ${vacunacion.fecha}`);
    }
    else{
        console.log("Ultima Vacunacion sin Registro");
    }
}