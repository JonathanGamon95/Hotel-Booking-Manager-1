// validation.js

// Cargar datos del usuario logueado en interfaz.html
document.addEventListener('DOMContentLoaded', () => {
    const usuarioGuardado = localStorage.getItem('usuarioSesion');
    
    if (usuarioGuardado) {
        const usuario = JSON.parse(usuarioGuardado);
        
        // Elementos en interfaz.html
        const userNameElem = document.querySelector('.user-name');
        const avatarElem = document.querySelector('.user-profile .avatar');

        // Actualizar el nombre visible
        if (userNameElem) {
            userNameElem.textContent = usuario.nombreCompleto;
        }

        // Generar iniciales para el avatar (ejemplo: Jonathan Gamon -> JG)
        if (avatarElem && usuario.nombre && usuario.apellido) {
            const iniciales = `${usuario.nombre.charAt(0)}${usuario.apellido.charAt(0)}`.toUpperCase();
            avatarElem.textContent = iniciales;
        }
    }
});




// cerrar sesion

document.addEventListener('DOMContentLoaded', () => {
    const logoutBtn = document.getElementById('logoutBtn');

    if (logoutBtn) {
        logoutBtn.addEventListener('click', (event) => {
            event.preventDefault();
            
            // Confirmación antes de redirigir
            const confirmar = confirm('¿Está seguro de que desea cerrar sesión?');
            
            if (confirmar) {
                window.location.href = 'index.html';
            }
        });
    }
});