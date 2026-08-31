// =================================================================
// REEMPLAZAR EL ARCHIVO COMPLETO storage.js CON EL SIGUIENTE CÓDIGO
// =================================================================

// storage.js
// Base de datos local

const ALMACEN = [];
const CONTENDOR_TABLA = document.querySelector("tbody");

const formulario = document.getElementById("formHabitacion");
const saveModal = document.getElementById("saveAddModal");

// Variable auxiliar para saber si estamos editando
let habitacionEditandoId = null;

// Configuración de costos base y adicionales según el tipo de reserva
const PRECIO_BASE_NOCHE = 100;

const COSTO_ADICIONAL_TIPO = {
    "Reserva estándar": 0,
    "Reserva con desayuno": 50,
    "Reserva no reembolsable": 0,
    "Reserva con pensión completa": 100
};

// =============================
// Función de cálculo de precio
// =============================

function calcularPrecioTotal() {
    if (!formulario) return;

    const nochesVal = parseInt(formulario.noches ? formulario.noches.value : 1) || 1;
    const tipoVal = formulario.tipo ? formulario.tipo.value : "Reserva estándar";

    const precioAlojamiento = PRECIO_BASE_NOCHE * nochesVal;
    const adicional = COSTO_ADICIONAL_TIPO[tipoVal] || 0;

    const total = precioAlojamiento + adicional;
    if (formulario.precio) {
        formulario.precio.value = total;
    }
    return total;
}


// =============================
// Comprobar habitación
// =============================

function comprobacionHabitacion(habitacion, idActual = null) {
    const limite = ALMACEN.length;
    const numBuscado = String(habitacion).trim();

    for (let i = 0; i < limite; i++) {
        // Convertimos a String para evitar incompatibilidades numéricas/string
        // Si estamos editando la misma habitación (coincide el idActual), no debe dar conflicto
        if (String(ALMACEN[i].numero).trim() === numBuscado && ALMACEN[i].id !== idActual) {
            return false;
        }
    }

    return habitacion;
}


// =============================
// Obtener datos del formulario (Función Independiente)
// =============================

function obtenerDatosFormulario(form) {
    return {
        numero: form.numero.value,
        tipo: form.tipo.value,
        noches: form.noches ? form.noches.value : 1,
        capacidad: form.capacidad.value,
        precio: form.precio.value,
        estado: form.estado.value,
        huesped: form.huesped.value
    };
}


// =============================
// Cargar datos en el formulario para editar
// =============================

function cargarFormularioParaEditar(habitacion) {
    formulario.numero.value = habitacion.numero;
    formulario.tipo.value = habitacion.tipo;
    if (formulario.noches) {
        formulario.noches.value = habitacion.noches || 1;
    }
    formulario.capacidad.value = habitacion.capacidad;
    formulario.estado.value = habitacion.estado;
    formulario.huesped.value = habitacion.huesped || "";

    // Recalcular el precio total según los datos cargados
    calcularPrecioTotal();

    const roomIdValue = document.getElementById("roomIdValue");
    if (roomIdValue) {
        roomIdValue.textContent = habitacion.id;
    }
}


// =============================
// Generar HTML de la Fila
// =============================

function crearFilaHTML(habitacion) {
    return `
    <tr data-id="${habitacion.id}">
        <td>${habitacion.numero}</td>
        <td>${habitacion.tipo}</td>
        <td>${habitacion.capacidad}</td>
        <td>$${habitacion.precio}</td>
        <td>
            <span class="${habitacion.claseEstado}">
                <span class="badge-dot"></span>
                ${habitacion.estado}
            </span>
        </td>
        <td>${habitacion.huesped || "Sin huésped"}</td>
        <td class="table-actions" style="justify-content:flex-end;">
            <button
                class="action-btn edit-row-btn"
                data-id="${habitacion.id}"
                data-tooltip="Editar">
                <i class="bi bi-pencil-fill"></i>
            </button>

            <button
                class="action-btn delete delete-row-btn"
                data-id="${habitacion.id}"
                data-estado="${habitacion.estado}">
                <i class="bi bi-trash3"></i>
            </button>
        </td>
    </tr>
    `;
}


// =============================
// Crear objeto
// =============================

function datos(numero, tipo, noches, capacidad, precio, estado, huesped) {
    return {
        id: crypto.randomUUID(),
        numero,
        tipo,
        noches,
        capacidad,
        precio,
        estado,
        claseEstado: `badge badge-${estado.toLowerCase()}`,
        huesped
    };
}


// =============================
// Eliminar datos de reserva
// =============================

function eliminarHabitacion(id) {
    const habitacion = ALMACEN.find(h => h.id === id);

    if (!habitacion) return;

    // Restablecer únicamente los datos relacionados con la reserva
    habitacion.tipo = "Reserva estándar";
    habitacion.noches = 1;
    habitacion.estado = "Libre";
    habitacion.huesped = "";
    habitacion.capacidad = "";
    habitacion.precio = "100";

    // Actualizar la clase visual del estado
    habitacion.claseEstado = `badge badge-${habitacion.estado.toLowerCase()}`;

    // Actualizar únicamente la fila correspondiente
    const filaExistente = CONTENDOR_TABLA.querySelector(
        `tr[data-id="${habitacion.id}"]`
    );

    if (filaExistente) {
        filaExistente.outerHTML = crearFilaHTML(habitacion);
    }

    // Recalcular contadores
    if (typeof recalcularContadoresHabitaciones === "function") {
        recalcularContadoresHabitaciones();
    }
}


// =============================
// Editar habitación
// =============================

function editarHabitacion(id) {
    const habitacion = ALMACEN.find(h => h.id === id);

    if (!habitacion) return;

    habitacionEditandoId = habitacion.id;
    cargarFormularioParaEditar(habitacion);

    if (typeof createModal !== "undefined") {
        createModal.classList.add("active");
    }
}


// =============================
// Helper: Agregar Habitación a Almacén y DOM
// =============================

function agregarNuevaHabitacion(datosHabitacion) {
    const numeroValido = comprobacionHabitacion(datosHabitacion.numero);

    if (!numeroValido) return false;

    const habitacion = datos(
        numeroValido,
        datosHabitacion.tipo,
        datosHabitacion.noches || 1,
        datosHabitacion.capacidad,
        datosHabitacion.precio,
        datosHabitacion.estado,
        datosHabitacion.huesped
    );

    ALMACEN.push(habitacion);

    if (typeof recalcularContadoresHabitaciones === "function") {
        recalcularContadoresHabitaciones();
    }

    CONTENDOR_TABLA.insertAdjacentHTML(
        "beforeend",
        crearFilaHTML(habitacion)
    );

    return true;
}


// =============================
// Crear / Actualizar tabla (Manual)
// =============================

function creacionTabla(e) {
    e.preventDefault();

    // Asegurar que el precio esté actualizado antes de guardar
    calcularPrecioTotal();

    // Obtención reutilizable de valores
    const datosForm = obtenerDatosFormulario(formulario);

    const numero = comprobacionHabitacion(
        datosForm.numero,
        habitacionEditandoId
    );

    if (!numero) {
        alert("Número de habitación ya existente");
        return;
    }

    if (habitacionEditandoId) {

        // MODO EDICIÓN
        const habitacion = ALMACEN.find(
            h => h.id === habitacionEditandoId
        );

        if (habitacion) {
            habitacion.numero = numero;
            habitacion.tipo = datosForm.tipo;
            habitacion.noches = datosForm.noches;
            habitacion.capacidad = datosForm.capacidad;
            habitacion.precio = datosForm.precio;
            habitacion.estado = datosForm.estado;
            habitacion.claseEstado =
                `badge badge-${datosForm.estado.toLowerCase()}`;
            habitacion.huesped = datosForm.huesped;

            // Reemplazar la fila existente en el DOM
            const filaExistente = CONTENDOR_TABLA.querySelector(
                `tr[data-id="${habitacion.id}"]`
            );

            if (filaExistente) {
                filaExistente.outerHTML = crearFilaHTML(habitacion);
            }

            if (typeof recalcularContadoresHabitaciones === "function") {
                recalcularContadoresHabitaciones();
            }
        }

        habitacionEditandoId = null;

    } else {

        // MODO CREACIÓN MANUAL
        agregarNuevaHabitacion(datosForm);
    }

    formulario.reset();
    calcularPrecioTotal();

    if (typeof createModal !== "undefined") {
        createModal.classList.remove("active");
    }
}


// =============================
// Creación Automática mediante Intervalo
// =============================

const addRoomsAutomatic = document.getElementById("addRoomsAutomatic");
let intervaloAutomatico = null;
let contadorNumeroHabitacion = 1;

function automaticRooms() {

    if (intervaloAutomatico) return;

    intervaloAutomatico = setInterval(() => {

        if (ALMACEN.length >= 50) {
            clearInterval(intervaloAutomatico);
            intervaloAutomatico = null;
            return;
        }

        while (
            ALMACEN.some(
                h => String(h.numero) === contadorNumeroHabitacion.toString()
            )
        ) {
            contadorNumeroHabitacion++;
        }

        const datosPredeterminados = {
            numero: contadorNumeroHabitacion.toString(),
            tipo: "Reserva estándar",
            noches: 1,
            capacidad: "",
            precio: "100",
            estado: "Libre",
            huesped: ""
        };

        agregarNuevaHabitacion(datosPredeterminados);

        contadorNumeroHabitacion++;

    }, 10);
}


// =============================
// Eventos
// =============================

if (formulario) {
    formulario.addEventListener("submit", creacionTabla);

    // Eventos para el cálculo automático en tiempo real
    if (formulario.noches) {
        formulario.noches.addEventListener("input", calcularPrecioTotal);
    }
    if (formulario.tipo) {
        formulario.tipo.addEventListener("change", calcularPrecioTotal);
    }
}

if (addRoomsAutomatic) {
    addRoomsAutomatic.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        automaticRooms();
    });
}