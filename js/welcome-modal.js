// welcome-modal.js
document.addEventListener('DOMContentLoaded', () => {
    // 1. Configuración del mensaje (Fácilmente modificable)
    const modalConfig = {
        titulo: "¡Bienvenido!",
        mensaje: "Proyecto Demostrativo | Desarrollado por Jonathan Gamon - Para comenzar, seleccioná el botón «Cargar habitaciones» para inicializar los datos del sistema. Una vez cargadas, podrás explorar y gestionar las reservas, así como consultar y actualizar la información de cada habitación. Podrás realizar estas operaciones manualmente o seleccionar una habitación específica mediante el buscador integrado.",
        botonTexto: "Entendido"
    };

    // 2. Función para construir e inyectar el modal dinámicamente
    function createWelcomeModal() {
        const overlay = document.createElement('div');
        overlay.className = 'welcome-modal-overlay';
        overlay.id = 'welcomeModal';

        overlay.innerHTML = `
            <div class="welcome-modal-card">
                <div class="welcome-modal-body">
                    <h3>${modalConfig.titulo}</h3>
                    <p>${modalConfig.mensaje}</p>
                </div>
                <div class="welcome-modal-footer">
                    <button type="button" class="welcome-btn-close" id="closeWelcomeModal">
                        ${modalConfig.botonTexto}
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(overlay);

        // Eventos para cerrar el modal
        const closeBtn = overlay.querySelector('#closeWelcomeModal');

        const closeModal = () => {
            overlay.classList.remove('active');
            // Remover del DOM tras finalizar la animación CSS
            setTimeout(() => overlay.remove(), 300);
        };

        closeBtn.addEventListener('click', closeModal);

        // Cierre opcional haciendo clic fuera de la tarjeta
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal();
        });
    }

    // 3. Ejecución automática con retraso exacto de 500 ms
    setTimeout(() => {
        createWelcomeModal();
        // Disparar animación en el frame siguiente
        requestAnimationFrame(() => {
            const modal = document.getElementById('welcomeModal');
            if (modal) modal.classList.add('active');
        });
    }, 500);
});
