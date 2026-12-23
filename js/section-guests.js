// seccion huespedes
// aca se da todo las funciones de la seccion


// ==========================================
// DATOS INICIALES
// ==========================================

let guests = [
  // {id:1, name:"Aldana Castillo", email:"maria.castillo@hotel.com", companions:1, type:"Individual"},
  // {id:2, name:"Andrés Gómez", email:"andres.gomez@hotel.com", companions:2, type:"Familiar"},
  // {id:3, name:"Laura Pérez", email:"laura.perez@hotel.com", companions:0, type:"Individual"},
  // {id:4, name:"Javier Sánchez", email:"javier.sanchez@hotel.com", companions:3, type:"Grupo"},
  // {id:5, name:"Daniel Morales", email:"daniel.morales@hotel.com", companions:1, type:"Individual"},
  // {id:6, name:"Ana Torres", email:"ana.torres@hotel.com", companions:2, type:"Familiar"},
  // {id:7, name:"Carlos Ramírez", email:"carlos.ramirez@hotel.com", companions:4, type:"Grupo"},
  // {id:8, name:"Lucía Fernández", email:"lucia.fernandez@hotel.com", companions:1, type:"Familiar"}
];

let currentPage = 1;
const pageSize = 6;
let editingId = null;


// ==========================================
// INTEGRACIÓN CON STORAGE (ALMACEN)
// ==========================================

function normalizarTipoReserva(tipo) {
  if (typeof tipo === "string" && tipo.trim()) {
    return tipo.trim();
  }
  return "Individual";
}

function adaptarHabitacionAGuest(item) {
  const rawHuesped = item.huesped ?? item["huésped"] ?? "";
  const nombreHuesped = String(rawHuesped).trim() || `Habitación ${item.numero ?? ""}`.trim();
  const capacidadNum = Number(item.capacidad);
  const companions = Number.isFinite(capacidadNum) && capacidadNum >= 0
    ? capacidadNum
    : 0;
  const numeroEmail = item.numero !== undefined && item.numero !== null
    ? String(item.numero).trim()
    : "";

  // Orden solicitado: id, name, companions, type, email
  return {
    id: item.id,
    name: nombreHuesped,
    companions,
    type: normalizarTipoReserva(item.tipo),
    email: numeroEmail,

    // Campos originales conservados de ALMACEN
    capacidad: item.capacidad,
    estado: item.estado,
    huesped: rawHuesped,
    noches: item.noches,
    numero: item.numero,
    precio: item.precio,
    tipo: item.tipo,
    source: "almacen"
  };
}

function cargarHuespedesDesdeAlmacen() {
  const fuente = typeof window.obtenerAlmacenHabitaciones === "function"
    ? window.obtenerAlmacenHabitaciones()
    : (Array.isArray(window.ALMACEN) ? window.ALMACEN : []);

  if (!fuente.length) return;

  const mapaActual = new Map(guests.map(g => [String(g.id), g]));

  for (const item of fuente) {
    if (!item || item.id === undefined) continue;

    const clave = String(item.id);
    const adaptado = adaptarHabitacionAGuest(item);

    if (mapaActual.has(clave)) {
      const existente = mapaActual.get(clave);
      if (existente.source === "almacen") {
        mapaActual.set(clave, adaptado);
      }
    } else {
      mapaActual.set(clave, adaptado);
    }
  }

  guests = Array.from(mapaActual.values());
}


// ==========================================
// AVATARES
// ==========================================

const avatarColors = [
  ["#dce9ff","#1745a0"],
  ["#e9e0ff","#4b2c9c"],
  ["#d9f3f0","#08756c"],
  ["#fce6eb","#a52c50"]
];

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .map(word => word[0])
    .slice(0,2)
    .join("")
    .toUpperCase();
}

function getColor(name) {
  return avatarColors[name.length % avatarColors.length];
}


// ==========================================
// PROTECCIÓN HTML
// ==========================================

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#39;"
  })[char]);
}


// ==========================================
// RENDERIZAR TABLA
// ==========================================

function renderTable() {

  const searchInput = document.getElementById("searchInput_2");
  const typeFilterEl = document.getElementById("typeFilter");
  const table = document.getElementById("guestTable");
  const resultsInfo = document.getElementById("resultsInfo");

  if (!table) return;

  const search = searchInput ? searchInput.value.toLowerCase() : "";
  const filter = typeFilterEl ? typeFilterEl.value : "";

  const filtered = guests.filter(g =>

    (String(g.name || "").toLowerCase().includes(search) ||
     String(g.email || "").toLowerCase().includes(search)) &&

    (!filter || g.type === filter)

  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));

  currentPage = Math.min(Math.max(1, currentPage), totalPages);

  const start = (currentPage - 1) * pageSize;

  const visible = filtered.slice(start, start + pageSize);

  if (!visible.length) {

    table.innerHTML = `
      <tr>
        <td colspan="4">
          <div class="empty">No se encontraron huéspedes.</div>
        </td>
      </tr>
    `;

  } else {

    table.innerHTML = visible.map(g => {

      const colors = getColor(g.name);

      return `
        <tr>

          <td>
            <div class="guest">

              <div class="guest-avatar"
                style="background:${colors[0]};color:${colors[1]}">
                ${escapeHTML(getInitials(g.name))}
              </div>

              <div>
                <div class="guest-name">
                  ${escapeHTML(g.name)}
                </div>

                <div class="guest-email">
                  ${escapeHTML(g.email)}
                </div>
              </div>

            </div>
          </td>

          <td>
            <div class="companions">
              <span>♧</span>
              ${escapeHTML(g.companions)}
            </div>
          </td>

          <td>
            <span class="guest-badge ${escapeHTML(String(g.type || "").toLowerCase())}">
              ${escapeHTML(g.type)}
            </span>
          </td>

          <td>
            <div class="actions">

              <button class="guest-action-btn"
                title="Ver huésped"
                onclick="viewGuest('${escapeHTML(String(g.id))}')">
                ◎
              </button>



            </div>
          </td>

        </tr>
      `;

    }).join("");

  }

  if (resultsInfo) {
    resultsInfo.textContent =
      `Mostrando ${filtered.length ? start + 1 : 0}–${Math.min(start + pageSize, filtered.length)} de ${filtered.length} huéspedes`;
  }

  renderPagination(totalPages);

}


// ==========================================
// PAGINACIÓN
// ==========================================

function renderPagination(totalPages) {

  const container = document.getElementById("pagination");
  if (!container) return;

  container.innerHTML = `

    <button
      onclick="changePage(${currentPage - 1})"
      ${currentPage === 1 ? "disabled" : ""}>
      ‹
    </button>

    ${Array.from({length: totalPages}, (_,i) => `

      <button
        class="${currentPage === i+1 ? 'active' : ''}"
        onclick="changePage(${i+1})">

        ${i+1}

      </button>

    `).join("")}

    <button
      onclick="changePage(${currentPage + 1})"
      ${currentPage === totalPages ? "disabled" : ""}>
      ›

    </button>

  `;

}

function changePage(page) {

  const searchInput = document.getElementById("searchInput_2") || document.getElementById("searchInput");
  const typeFilterEl = document.getElementById("typeFilter");

  const search = searchInput ? searchInput.value.toLowerCase() : "";
  const filter = typeFilterEl ? typeFilterEl.value : "";

  const totalPages = Math.max(1, Math.ceil(
    guests.filter(g =>
      (String(g.name || "").toLowerCase().includes(search) ||
       String(g.email || "").toLowerCase().includes(search)) &&
      (!filter || g.type === filter)
    ).length / pageSize
  ));

  if (page < 1 || page > totalPages) return;

  currentPage = page;

  renderTable();

}


// ==========================================
// ABRIR MODAL
// ==========================================

function openModal() {

  editingId = null;

  const form = document.getElementById("guestForm");
  const title = document.getElementById("modalTitle");
  const modal = document.getElementById("guestModal");

  if (form) form.reset();
  if (title) title.textContent = "Agregar huésped";
  if (modal) modal.classList.add("show");

}


// ==========================================
// CERRAR MODAL
// ==========================================

function closeModal() {

  const modal = document.getElementById("guestModal");
  if (modal) modal.classList.remove("show");

  editingId = null;

}


// ==========================================
// GUARDAR / EDITAR HUÉSPED
// ==========================================

const guestForm = document.getElementById("guestForm");

if (guestForm) {
  guestForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const guest = {

      id: editingId || Date.now(),
      name: document.getElementById("guestName").value.trim(),
      email: document.getElementById("guestEmail").value.trim(),
      companions: Number(document.getElementById("guestCompanions").value),
      type: document.getElementById("guestType").value

    };

    if (!guest.name || !guest.email || !guest.type) return;

    if (!Number.isInteger(guest.companions) || guest.companions < 0) return;

    if (editingId) {

      guests = guests.map(g =>
        g.id === editingId ? guest : g
      );

    } else {

      guests.unshift(guest);

    }

    currentPage = 1;

    renderTable();

    closeModal();

  });
}


// ==========================================
// EDITAR HUÉSPED
// ==========================================

function editGuest(id) {

  const guest = guests.find(g => g.id === id);

  if (!guest) return;

  editingId = id;

  document.getElementById("modalTitle").textContent = "Editar huésped";
  document.getElementById("guestName").value = guest.name;
  document.getElementById("guestEmail").value = guest.email;
  document.getElementById("guestCompanions").value = guest.companions;
  document.getElementById("guestType").value = guest.type;
  document.getElementById("guestModal").classList.add("show");

}


// ==========================================
// VER HUÉSPED
// ==========================================

function viewGuest(id) {

  const guest = guests.find(g => String(g.id) === String(id));

  if (!guest) return;

  const lines = [
    "INFORMACIÓN DEL HUÉSPED",
    "",
    `ID: ${guest.id}`,
    `Nombre: ${guest.name}`,
    `Habitación N°: ${guest.email}`,
    `Habitantes: ${guest.companions}`,
    `Reserva: ${guest.type}`
  ];

  if (guest.source === "almacen") {
    lines.push(
      "",
      "DATOS COMPLETOS DE RESERVA",
      `Titular de Reserva: ${guest.huesped ?? ""}`,
      `N° habitación: ${guest.numero ?? ""}`,
      `Habitantes: ${guest.capacidad ?? ""}`,
      `Noches Reservados: ${guest.noches ?? ""}`,
      `Precio Total Reserva: ${guest.precio ?? ""}`,
      `Estado de Habitación: ${guest.estado ?? ""}`,
      `Reserva: ${guest.tipo ?? ""}`
    );
  }

  alert(lines.join("\n"));

}


// ==========================================
// ELIMINAR HUÉSPED
// ==========================================

function deleteGuest(id) {

  const guest = guests.find(g => g.id === id);

  if (!guest) return;

  if (confirm(`¿Deseas eliminar a ${guest.name}?`)) {

    guests = guests.filter(g => g.id !== id);

    renderTable();

  }

}


// ==========================================
// CERRAR MODAL AL HACER CLICK AFUERA
// ==========================================

const guestModal = document.getElementById("guestModal");

if (guestModal) {
  guestModal.addEventListener("click", function(e) {

    if (e.target === this) {

      closeModal();

    }

  });
}


// ==========================================
// ESCUCHAR CREACIÓN / CAMBIOS EN STORAGE
// ==========================================

window.addEventListener("almacen:actualizado", function () {
  cargarHuespedesDesdeAlmacen();
  renderTable();
});


// ==========================================
// INICIALIZAR
// ==========================================

cargarHuespedesDesdeAlmacen();
renderTable();
