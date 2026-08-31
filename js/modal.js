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

const openMenuMobile = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");


// =============================
// Variables auxiliares
// =============================

let habitacionSeleccionada = null;


closecreateModal.addEventListener("click", () => {
    createModal.classList.remove("active");
    formulario.reset();
    habitacionEditandoId = null;
});

cancelEditModal.addEventListener("click", () => {
    createModal.classList.remove("active");
    formulario.reset();
    habitacionEditandoId = null;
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

confirmDeleteModal.addEventListener("click", () => {

    if (!habitacionSeleccionada) return;

    eliminarHabitacion(habitacionSeleccionada);

    deleteModal.classList.remove("active");

    habitacionSeleccionada = null;
});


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

    }

    if (e.target === deleteModal) {

        deleteModal.classList.remove("active");

        habitacionSeleccionada = null;

    }

});