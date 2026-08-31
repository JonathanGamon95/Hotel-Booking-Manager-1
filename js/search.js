// search.js
// Funcionalidad de búsqueda e integración con storage.js

document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.querySelector(".search-input");
    const searchBox = document.querySelector(".search-box");

    if (!searchInput || !searchBox) return;

    // Crear dinámicamente el contenedor de resultados si no existe
    let searchResults = document.getElementById("searchResults");
    if (!searchResults) {
        searchResults = document.createElement("div");
        searchResults.id = "searchResults";
        searchResults.style.cssText = `
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            z-index: 1000;
            margin-top: 4px;
            overflow: hidden;
        `;
        searchBox.style.position = "relative";
        searchBox.appendChild(searchResults);
    }

    // Escuchar la entrada de texto
    searchInput.addEventListener("input", (e) => {
        const query = e.target.value.trim().toLowerCase();

        if (query === "") {
            searchResults.innerHTML = "";
            searchResults.style.display = "none";
            return;
        }

        // Evaluar y asignar prioridad a las coincidencias
        const coincidencias = [];

        ALMACEN.forEach(habitacion => {
            const numStr = String(habitacion.numero).toLowerCase();
            const huespedStr = (habitacion.huesped || "").toLowerCase();
            const idStr = String(habitacion.id).toLowerCase();

            let score = 0;

            // 1. Coincidencia exacta con el número de habitación (Máxima prioridad)
            if (numStr === query) {
                score = 100;
            } 
            // 2. El número de habitación comienza con el texto buscado
            else if (numStr.startsWith(query)) {
                score = 80;
            } 
            // 3. El número contiene el texto buscado
            else if (numStr.includes(query)) {
                score = 60;
            } 
            // 4. Coincidencia exacta con el nombre del huésped
            else if (huespedStr === query) {
                score = 90;
            } 
            // 5. El nombre del huésped empieza o contiene el texto buscado
            else if (huespedStr.startsWith(query)) {
                score = 70;
            } else if (huespedStr.includes(query)) {
                score = 50;
            } 
            // 6. El ID contiene el texto buscado
            else if (idStr.includes(query)) {
                score = 30;
            }

            if (score > 0) {
                coincidencias.push({ habitacion, score });
            }
        });

        // Ordenar descendentemente según la prioridad de coincidencia
        coincidencias.sort((a, b) => b.score - a.score);

        // Limitar estricta y únicamente a máximo 2 resultados
        const resultadosLimitados = coincidencias.slice(0, 2).map(item => item.habitacion);

        renderizarResultados(resultadosLimitados);
    });

    // Renderizar los resultados de búsqueda
    function renderizarResultados(lista) {
        searchResults.innerHTML = "";

        if (lista.length === 0) {
            searchResults.innerHTML = `
                <div style="padding: 12px; font-size: 14px; color: #64748b; text-align: center;">
                    No se encontraron resultados
                </div>
            `;
            searchResults.style.display = "block";
            return;
        }

        lista.forEach(habitacion => {
            const item = document.createElement("div");
            item.className = "search-result-item";
            item.style.cssText = `
                padding: 10px 14px;
                cursor: pointer;
                border-bottom: 1px solid #f1f5f9;
                display: flex;
                justify-content: space-between;
                align-items: center;
                transition: background 0.2s;
            `;

            item.innerHTML = `
                <div>
                    <strong style="display: block; font-size: 14px; color: #1e293b;">Habitación N° ${habitacion.numero}</strong>
                    <span style="font-size: 12px; color: #64748b;">
                        ${habitacion.huesped ? `Huésped: ${habitacion.huesped}` : 'Sin huésped'} | ID: ${habitacion.id.slice(0, 8)}...
                    </span>
                </div>
                <span class="${habitacion.claseEstado}" style="font-size: 11px;">${habitacion.estado}</span>
            `;

            item.addEventListener("mouseenter", () => item.style.backgroundColor = "#f8fafc");
            item.addEventListener("mouseleave", () => item.style.backgroundColor = "transparent");

            // Selección de habitación -> invocar editarHabitacion de storage.js
            item.addEventListener("click", () => {
                if (typeof editarHabitacion === "function") {
                    editarHabitacion(habitacion.id);
                }

                searchResults.innerHTML = "";
                searchResults.style.display = "none";
                searchInput.value = "";
            });

            searchResults.appendChild(item);
        });

        searchResults.style.display = "block";
    }

    // Ocultar la lista si se hace clic fuera del buscador
    document.addEventListener("click", (e) => {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.style.display = "none";
        }
    });
});