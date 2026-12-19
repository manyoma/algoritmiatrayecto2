// MINIRETOS 6 y 8 - Simulación de la mañana del sábado
// Ejecutar: node src/simulacion.js
//
// Un solo consultorio, 20 minutos por atención.
// Urgencias primero; dentro de cada tipo, orden de llegada.
// Solo se atiende a quien ya llegó.

const Recepcion = require("./Recepcion.js");
const RegistroClinico = require("./RegistroClinico.js"); // MiniReto 8
const Editor = require("./Editor.js"); // MiniReto 8

const DURACION = 20; // minutos por atención

const llegadas = [
  { horaLlegada: "8:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas" },
  { horaLlegada: "8:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel" },
  { horaLlegada: "8:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" },
  { horaLlegada: "8:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas" },
  { horaLlegada: "8:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata" },
  { horaLlegada: "8:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación" },
  { horaLlegada: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" },
];

// ---------- Ayudantes para las horas ----------

// "8:05" -> 485 minutos
function aMinutos(hora) {
  const partes = hora.split(":");
  return Number(partes[0]) * 60 + Number(partes[1]);
}

// 485 -> "8:05"
function aHora(minutos) {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return `${h}:${m < 10 ? "0" + m : m}`;
}

// ---------- Preparación ----------

const recepcion = new Recepcion();
const registro = new RegistroClinico(); // MiniReto 8
const editor = new Editor(registro); // MiniReto 8

const atendidos = []; // reporte: una fila por mascota atendida
let siguiente = 0; // índice de la próxima llegada
let reloj = aMinutos(llegadas[0].horaLlegada); // empezamos a las 8:00
let libreDesde = reloj; // minuto en que el consultorio queda libre
let enConsulta = null; // mascota que está siendo atendida
let registradas = 0; // atenciones guardadas en historiales

console.log("===== MAÑANA DEL SÁBADO =====\n");

// La simulación salta al próximo evento: llegada o fin de consulta.
while (registradas < llegadas.length) {
  // 1) MiniReto 8: si terminó una atención, la guardamos en el historial
  if (enConsulta !== null && reloj === libreDesde) {
    const atencion = { motivo: enConsulta.motivo, horaInicio: enConsulta.horaAtencion, horaFin: aHora(reloj), tipo: enConsulta.tipo };

    // Simulamos un error de la recepcionista con Luna
    if (enConsulta.mascota === "Luna") {
      editor.agregar("Toby", atencion);
      console.log(`   ❌ ERROR: la atención de Luna se registró en el historial de Toby`);
      editor.deshacer();
      console.log(`   ↩️  Se corrigió con deshacer()`);
    }

    editor.agregar(enConsulta.mascota, atencion);
    console.log(`   📋 ${aHora(reloj)} se registra en el historial de ${enConsulta.mascota}`);
    registradas++;
    enConsulta = null;
  }

  // 2) Registramos a las mascotas que llegan en este minuto
  while (siguiente < llegadas.length && aMinutos(llegadas[siguiente].horaLlegada) === reloj) {
    recepcion.registrarLlegada(llegadas[siguiente]);
    console.log(`${aHora(reloj)} llega ${llegadas[siguiente].mascota} (${llegadas[siguiente].tipo})`);
    siguiente++;
  }

  // 3) Si el consultorio está libre y hay alguien esperando, lo llamamos
  if (reloj >= libreDesde && !recepcion.estaVacia()) {
    const turno = recepcion.llamarSiguiente();
    const espera = reloj - aMinutos(turno.horaLlegada);

    console.log(`${aHora(reloj)} >>> pasa ${turno.mascota} (esperó ${espera} min)`);

    atendidos.push({
      mascota: turno.mascota,
      tipo: turno.tipo,
      llegada: turno.horaLlegada,
      atencion: aHora(reloj),
      espera: espera,
    });

    enConsulta = { ...turno, horaAtencion: aHora(reloj) };
    libreDesde = reloj + DURACION;
  }

  if (registradas === llegadas.length) break;
  const proximaLlegada = siguiente < llegadas.length ? aMinutos(llegadas[siguiente].horaLlegada) : Infinity;
  const proximoFin = enConsulta !== null ? libreDesde : Infinity;
  reloj = Math.min(proximaLlegada, proximoFin);
}

// ---------- Reporte de atención ----------

console.log("\n===== REPORTE DE ATENCIÓN =====\n");
console.log("Orden | Mascota | Tipo     | Llegada | Atención | Espera");
for (let i = 0; i < atendidos.length; i++) {
  const a = atendidos[i];
  console.log(
    `${i + 1}     | ${a.mascota.padEnd(7)} | ${a.tipo.padEnd(8)} | ${a.llegada.padEnd(7)} | ${a.atencion.padEnd(8)} | ${a.espera} min`
  );
}

// Promedios con acumuladores
let sumaUrgencias = 0;
let cantidadUrgencias = 0;
let sumaGenerales = 0;
let cantidadGenerales = 0;

for (let i = 0; i < atendidos.length; i++) {
  if (atendidos[i].tipo === "Urgencia") {
    sumaUrgencias += atendidos[i].espera;
    cantidadUrgencias++;
  } else {
    sumaGenerales += atendidos[i].espera;
    cantidadGenerales++;
  }
}

console.log(`\nEspera promedio urgencias: ${(cantidadUrgencias ? (sumaUrgencias / cantidadUrgencias).toFixed(2) : "sin registros")} min`);
console.log(`Espera promedio generales: ${(cantidadGenerales ? (sumaGenerales / cantidadGenerales).toFixed(2) : "sin registros")} min`);

// ---------- MiniReto 8: historiales actualizados ----------

console.log("\n===== HISTORIALES ACTUALIZADOS =====\n");
registro.reporte();

// ---------- MiniReto 8: validación con la sala vacía ----------

console.log("\n===== PRUEBA: llamar al siguiente con la sala vacía =====\n");
const nadie = recepcion.llamarSiguiente();
console.log("Resultado:", nadie, "(el programa no falló ✅)");
