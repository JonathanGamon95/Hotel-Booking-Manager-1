// login.js

(function () {
    'use strict';

    // ============================================================
    //  CONFIGURACIÓN DE FÁCIL MODIFICACIÓN
    // ============================================================
    const DESTINO_URL = 'interfaz.html';
    const CARGA_DURACION_MS = 2000;

    const form = document.getElementById('loginForm');
    const nombreInput = document.getElementById('nombre');
    const apellidoInput = document.getElementById('apellido');
    const errorMsg = document.getElementById('errorMsg');
    const loaderWrapper = document.getElementById('loaderWrapper');
    const loaderBar = document.getElementById('loaderBar');
    const loginBtn = document.getElementById('loginBtn');

    let isSubmitting = false;

    // Resetear errores al escribir
    const clearError = () => {
        errorMsg.classList.remove('show');
    };

    if (nombreInput && apellidoInput) {
        nombreInput.addEventListener('input', clearError);
        apellidoInput.addEventListener('input', clearError);
    }

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            if (isSubmitting) return;

            // 1. Validar campos
            const nombre = nombreInput.value.trim();
            const apellido = apellidoInput.value.trim();

            if (!nombre || !apellido) {
                errorMsg.textContent = '✧ Ambos campos son necesarios';
                errorMsg.classList.add('show');
                if (!nombre) nombreInput.focus();
                else apellidoInput.focus();
                return;
            }

            // Ocultar error
            errorMsg.classList.remove('show');

            // ★ GUARDAR DATOS EN LOCALSTORAGE ★
            const usuarioSesion = {
                nombre: nombre,
                apellido: apellido,
                nombreCompleto: `${nombre} ${apellido}`
            };
            localStorage.setItem('usuarioSesion', JSON.stringify(usuarioSesion));

            // 2. Desactivar formulario y botón
            isSubmitting = true;
            loginBtn.disabled = true;
            loginBtn.innerHTML = `<span>Iniciando</span>`;

            // 3. Mostrar barra de carga y animar
            loaderWrapper.classList.add('active');
            loaderBar.style.width = '0%';

            let progress = 0;
            const stepTime = 80;
            const increment = 3;
            const maxProgress = 92;

            const interval = setInterval(() => {
                progress += increment;
                if (progress >= maxProgress) {
                    progress = maxProgress;
                    clearInterval(interval);
                }
                loaderBar.style.width = progress + '%';
            }, stepTime);

            // 4. Redirigir al finalizar
            setTimeout(() => {
                loaderBar.style.width = '100%';

                setTimeout(() => {
                    window.location.href = DESTINO_URL;
                }, 320);
            }, CARGA_DURACION_MS);

            // Fallback de seguridad
            setTimeout(() => {
                if (isSubmitting) {
                    isSubmitting = false;
                    loginBtn.disabled = false;
                    loginBtn.innerHTML = `<span>Iniciar sesión</span>`;
                    loaderWrapper.classList.remove('active');
                    loaderBar.style.width = '0%';
                }
            }, CARGA_DURACION_MS + 3000);
        });
    }
})();
