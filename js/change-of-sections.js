// aca se aplica las funciones para cambiar de secciones
const sectionSelected = document.getElementById("section_selected");
const navItems = document.querySelectorAll(".nav-menu .nav-item");
const sections = document.querySelectorAll(".content");

// actualiza el titulo del panel superior segun la seccion seleccionada
function changeSectionPanelsup(A) {
  sectionSelected.innerText = A
}



// cambia la ventana segun la seccion seleccionada desde el panel izquierdo
function sectionChange(target) {

    // Ocultar todas las secciones
    sections.forEach(section => {
        section.classList.add("section-hidden");
    });

    // Mostrar la sección seleccionada
    document.getElementById(target).classList.remove("section-hidden");

    // Actualizar botón activo
    navItems.forEach(item => {
        item.classList.remove("active");
    });

    // Activar el botón correspondiente
    document.querySelector(`[data-target="${target}"]`).classList.add("active");
}

// Escuchar los clics
navItems.forEach(item => {
    item.addEventListener("click", function(e) {
        e.preventDefault();

        const target = this.dataset.target;

        if (target) {
            sectionChange(target);
        }
    });
});
