// rooms.js
// aca se enumeran las habitaciones y su estado

const total_rooms = document.getElementById("total_rooms");
const available_rooms = document.getElementById("available_rooms");
const occupied_rooms = document.getElementById("occupied_rooms");
const Maintenance_room = document.getElementById("Maintenance_room");


// habitaciones
let habitacionesTotales = 50;
let habitacionesLibres = habitacionesTotales;
let habitacionesOcupadas = 0;
let habitacionesMantenidas = 0;


// =============================
// Recalcular contadores
// =============================

function recalcularContadoresHabitaciones() {
    habitacionesOcupadas = 0;
    habitacionesMantenidas = 0;

    for (const habitacion of ALMACEN) {

        if (habitacion.estado === "Ocupada") {
            habitacionesOcupadas++;
        }

        if (
            habitacion.estado === "Mantenimiento" ||
            habitacion.estado === "Limpieza"
        ) {
            habitacionesMantenidas++;
            habitacionesOcupadas++;
        }
    }

    // Las habitaciones no ocupadas ni en mantenimiento/limpieza
    // quedan disponibles.
    habitacionesLibres = habitacionesTotales - habitacionesOcupadas;

    if (habitacionesLibres < 0) {
        habitacionesLibres = 0;
    }

    available_rooms.textContent = habitacionesLibres;
    occupied_rooms.textContent = habitacionesOcupadas;
    Maintenance_room.textContent = habitacionesMantenidas;
}


// =============================
// Compatibilidad con el flujo actual
// =============================

function actualizarContadoresAlCrear() {
    recalcularContadoresHabitaciones();
}


// =============================
// Contador al eliminar habitación
// =============================

function eliminarConteoHabitacion() {
    recalcularContadoresHabitaciones();
}


// =============================
// Inicializar contadores
// =============================

total_rooms.textContent = habitacionesTotales;
available_rooms.textContent = habitacionesLibres;
occupied_rooms.textContent = habitacionesOcupadas;