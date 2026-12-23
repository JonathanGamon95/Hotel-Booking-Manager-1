// =============================
// Referencias
// =============================

const createModal = document.getElementById("createModal");
const deleteModal = document.getElementById("deleteModal");

const openAddBtn = document.getElementById("openAddBtn");

const cancelEditModal = document.getElementById("cancelAddModal");
const closecreateModal = document.getElementById("closecreateModal");

const cancelDeleteModal = document.getElementById("cancelDeleteModal");
const confirmDeleteModal = document.getElementById("confirmDeleteModal");

const deleteModalButton = document.getElementById("deleteModalButton");

const openMenuMobile = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");


// =============================
// Variables auxiliares
// =============================

let habitacionSeleccionada = null;

// Permite sincronizar la habitación seleccionada desde storage.js (por ejemplo, al abrir el modal de edición)
window.establecerHabitacionSeleccionada = function (id) {
    habitacionSeleccionada = id || null;
};


closecreateModal.addEventListener("click", () => {
    createModal.classList.remove("active");
    formulario.reset();
    habitacionEditandoId = null;
    habitacionSeleccionada = null;
});

cancelEditModal.addEventListener("click", () => {
    createModal.classList.remove("active");
    formulario.reset();
    habitacionEditandoId = null;
    habitacionSeleccionada = null;
});


// =============================
// Eventos de la tabla
// =============================

CONTENDOR_TABLA.addEventListener("click", function (e) {

    const btnEditar = e.target.closest(".edit-row-btn");

    if (btnEditar) {
        const id = btnEditar.dataset.id;
        editarHabitacion(id); // Llama directamente a la lógica centralizada de edición
        return;
    }

    const btnEliminar = e.target.closest(".delete-row-btn");

    if (btnEliminar) {
        habitacionSeleccionada = btnEliminar.dataset.id;

        deleteModal.classList.add("active");
        return;
    }

});


// =============================
// Confirmar eliminación
// =============================

function confirmarEliminacion() {

    console.log("ID al confirmar:", habitacionSeleccionada);

    if (!habitacionSeleccionada) {
        console.warn("No hay ninguna habitación seleccionada");
        return;
    }

    eliminarHabitacion(habitacionSeleccionada);

    deleteModal.classList.remove("active");

    if (typeof createModal !== "undefined") {
        createModal.classList.remove("active");
    }

    if (typeof formulario !== "undefined" && formulario) {
        formulario.reset();
    }

    if (typeof habitacionEditandoId !== "undefined") {
        habitacionEditandoId = null;
    }

    habitacionSeleccionada = null;
}


// Botón original
confirmDeleteModal.addEventListener("click", confirmarEliminacion);


// Nuevo botón
deleteModalButton.addEventListener("click", confirmarEliminacion);


// =============================
// Cancelar eliminación
// =============================

cancelDeleteModal.addEventListener("click", () => {

    deleteModal.classList.remove("active");

    habitacionSeleccionada = null;

});


// =============================
// se abre y cierra el menu mobile
// =============================
openMenuMobile.addEventListener("click", () => {
    sidebar.classList.toggle("open");
});


// =============================
// Click fuera del modal
// =============================

window.addEventListener("click", (e) => {

    if (e.target === createModal) {

        createModal.classList.remove("active");
        formulario.reset();
        habitacionEditandoId = null;
        habitacionSeleccionada = null;

    }

    if (e.target === deleteModal) {

        deleteModal.classList.remove("active");

        habitacionSeleccionada = null;

    }

});
