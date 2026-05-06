const DATA = {
  campeonatos: [
    {
      id: 'copa-verano-2026',
      nombre: 'Copa Verano Pachacámac 2026',
      deporte: 'Fútbol 7',
      categoria: 'Libre masculino',
      fechaInicio: '2026-06-15',
      costo: 120,
      cupos: 24,
      estado: 'Inscripciones abiertas',
      descripcion: 'Torneo municipal de fútbol 7 con fase de grupos, semifinales y gran final en el campo principal.',
      premios: 'Trofeo, medallas y reconocimiento municipal para campeón y subcampeón.'
    },
    {
      id: 'liga-voley-femenino',
      nombre: 'Liga Municipal de Vóley Femenino',
      deporte: 'Vóley',
      categoria: 'Juvenil y libre',
      fechaInicio: '2026-07-04',
      costo: 80,
      cupos: 16,
      estado: 'Preinscripción',
      descripcion: 'Campeonato por fechas para promover el vóley femenino en clubes, barrios y colegios del distrito.',
      premios: 'Implementos deportivos y reconocimiento para mejores jugadoras.'
    },
    {
      id: 'basket-interbarrios',
      nombre: 'Basket Interbarrios Pachacámac',
      deporte: 'Básquet',
      categoria: 'Mixto sub 18',
      fechaInicio: '2026-08-10',
      costo: 60,
      cupos: 12,
      estado: 'Próximamente',
      descripcion: 'Competencia formativa para jóvenes con énfasis en disciplina, integración y juego limpio.',
      premios: 'Medallas, diplomas y visibilidad en canales municipales.'
    }
  ],
  posiciones: [
    { equipo: 'Los Huertos FC', pj: 6, pg: 5, pe: 1, pp: 0, gf: 18, gc: 5, pts: 16 },
    { equipo: 'Valle Unido', pj: 6, pg: 4, pe: 1, pp: 1, gf: 14, gc: 7, pts: 13 },
    { equipo: 'Pachacámac Norte', pj: 6, pg: 3, pe: 2, pp: 1, gf: 12, gc: 9, pts: 11 },
    { equipo: 'Manchay Sport', pj: 6, pg: 3, pe: 0, pp: 3, gf: 10, gc: 11, pts: 9 },
    { equipo: 'Quebrada Verde', pj: 6, pg: 1, pe: 2, pp: 3, gf: 8, gc: 14, pts: 5 },
    { equipo: 'Villa Libertad', pj: 6, pg: 0, pe: 0, pp: 6, gf: 4, gc: 20, pts: 0 }
  ],
  fixture: [
    { fecha: 'Fecha 1 · 15 junio 2026 · 8:00 p.m.', local: 'Los Huertos FC', visita: 'Villa Libertad', campo: 'Campo Deportivo 1' },
    { fecha: 'Fecha 1 · 15 junio 2026 · 9:00 p.m.', local: 'Valle Unido', visita: 'Quebrada Verde', campo: 'Campo Deportivo 1' },
    { fecha: 'Fecha 1 · 16 junio 2026 · 8:00 p.m.', local: 'Pachacámac Norte', visita: 'Manchay Sport', campo: 'Campo Deportivo 2' },
    { fecha: 'Fecha 2 · 22 junio 2026 · 8:00 p.m.', local: 'Villa Libertad', visita: 'Quebrada Verde', campo: 'Campo Deportivo 3' }
  ],
  campos: [
    { id: 'campo-1', nombre: 'Campo Deportivo 1', tipo: 'Fútbol 7', precioHora: 70 },
    { id: 'campo-2', nombre: 'Campo Deportivo 2', tipo: 'Fútbol 7', precioHora: 70 },
    { id: 'campo-3', nombre: 'Campo Deportivo 3', tipo: 'Fútbol 6', precioHora: 60 },
    { id: 'campo-4', nombre: 'Campo Deportivo 4', tipo: 'Fútbol 6', precioHora: 60 },
    { id: 'campo-5', nombre: 'Campo Deportivo 5', tipo: 'Losa deportiva', precioHora: 45 },
    { id: 'campo-6', nombre: 'Campo Deportivo 6', tipo: 'Losa multiuso', precioHora: 45 }
  ]
};

const STORAGE_KEYS = {
  reservas: 'pachacamac_deportes_reservas',
  inscripciones: 'pachacamac_deportes_inscripciones'
};

async function loadComponent(id, file) {
  const response = await fetch(file);
  const html = await response.text();
  document.getElementById(id).innerHTML = html;
}

function initHeaderMenu() {
  const navToggle = document.getElementById('navToggle');
  const mainMenu = document.getElementById('mainMenu');
  if (!navToggle || !mainMenu) return;
  navToggle.addEventListener('click', () => {
    const isOpen = mainMenu.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  mainMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainMenu.classList.remove('is-open');
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function getStored(key) {
  try { return JSON.parse(localStorage.getItem(key)) || []; }
  catch (error) { return []; }
}

function setStored(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function money(value) {
  return 'S/ ' + Number(value).toFixed(2);
}

function formatDate(dateValue) {
  if (!dateValue) return '';
  const [year, month, day] = dateValue.split('-');
  return `${day}/${month}/${year}`;
}

function initHomeSearch() {
  const form = document.getElementById('sportsSearchForm');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const fecha = document.getElementById('fecha').value;
    const deporte = document.getElementById('deporte').value;
    const categoria = document.getElementById('categoria').value;
    const accion = document.getElementById('accion').value;
    alert(`Búsqueda deportiva:\n\nFecha: ${fecha || 'No definida'}\nDeporte: ${deporte || 'Todos'}\nCategoría: ${categoria}\nAcción: ${accion}`);
  });
}

function renderCampeonatos() {
  const wrapper = document.getElementById('campeonatosGrid');
  if (!wrapper) return;
  wrapper.innerHTML = DATA.campeonatos.map((item, index) => `
    <article class="tour-card">
      <div class="card-image">${index === 0 ? '⚽' : index === 1 ? '🏐' : '🏀'}</div>
      <div class="card-body">
        <span class="badge">${item.estado}</span>
        <h3 class="card-title sm">${item.nombre}</h3>
        <p class="card-text">${item.descripcion}</p>
        <div class="mini-meta">
          <span>🏅 ${item.deporte}</span>
          <span>👥 ${item.categoria}</span>
          <span>📅 ${formatDate(item.fechaInicio)}</span>
        </div>
        <div class="meta-row" style="margin-top: 18px;">
          <div class="price"><strong>${money(item.costo)}</strong> inscripción</div>
          <button class="btn btn-primary" type="button" onclick="openChampionshipModal('${item.id}')">Ver campeonato</button>
        </div>
      </div>
    </article>
  `).join('');
}

function openChampionshipModal(id) {
  const item = DATA.campeonatos.find(c => c.id === id);
  if (!item) return;
  const modal = document.getElementById('championshipModal');
  document.getElementById('modalChampionshipBadge').textContent = item.estado;
  document.getElementById('modalChampionshipTitle').textContent = item.nombre;
  document.getElementById('modalChampionshipDescription').textContent = item.descripcion;
  document.getElementById('modalChampionshipSport').textContent = item.deporte;
  document.getElementById('modalChampionshipCategory').textContent = item.categoria;
  document.getElementById('modalChampionshipDate').textContent = formatDate(item.fechaInicio);
  document.getElementById('modalChampionshipCost').textContent = money(item.costo);
  document.getElementById('modalChampionshipSlots').textContent = item.cupos + ' equipos';
  document.getElementById('modalChampionshipPrize').textContent = item.premios;
  const link = document.getElementById('modalChampionshipRegister');
  link.href = `campeonatos.html#inscripcion`;
  link.onclick = () => {
    closeModal('championshipModal');
    setTimeout(() => {
      const select = document.getElementById('championshipSelect');
      if (select) select.value = item.id;
    }, 200);
  };
  modal.classList.add('is-active');
  document.body.classList.add('modal-open');
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove('is-active');
  document.body.classList.remove('modal-open');
}

function initModals() {
  document.addEventListener('click', event => {
    if (event.target.classList && event.target.classList.contains('modal-overlay')) {
      closeModal(event.target.id);
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.is-active').forEach(modal => closeModal(modal.id));
    }
  });
}

function renderTables() {
  const tableBody = document.getElementById('positionsTableBody');
  if (tableBody) {
    tableBody.innerHTML = DATA.posiciones.map((row, index) => `
      <tr>
        <td>${index + 1}</td>
        <td>${row.equipo}</td>
        <td>${row.pj}</td>
        <td>${row.pg}</td>
        <td>${row.pe}</td>
        <td>${row.pp}</td>
        <td>${row.gf}</td>
        <td>${row.gc}</td>
        <td>${row.pts}</td>
      </tr>
    `).join('');
  }
  const fixture = document.getElementById('fixtureList');
  if (fixture) {
    fixture.innerHTML = DATA.fixture.map(item => `
      <article class="fixture-card">
        <div>
          <div class="fixture-team">${item.local}</div>
          <div class="mini-meta">${item.fecha}</div>
        </div>
        <div class="fixture-vs">VS</div>
        <div>
          <div class="fixture-team">${item.visita}</div>
          <div class="mini-meta">📍 ${item.campo}</div>
        </div>
      </article>
    `).join('');
  }
}

function initChampionshipForm() {
  const form = document.getElementById('championshipForm');
  const select = document.getElementById('championshipSelect');
  if (select) {
    select.innerHTML = '<option value="">Selecciona campeonato</option>' + DATA.campeonatos.map(c => `<option value="${c.id}">${c.nombre}</option>`).join('');
  }
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const formData = new FormData(form);
    const campeonato = DATA.campeonatos.find(c => c.id === formData.get('campeonato'));
    if (!campeonato) return alert('Selecciona un campeonato válido.');
    const registro = {
      id: 'INS-' + Date.now(),
      campeonato: campeonato.nombre,
      equipo: formData.get('equipo'),
      delegado: formData.get('delegado'),
      telefono: formData.get('telefono'),
      email: formData.get('email'),
      jugadores: formData.get('jugadores'),
      estado: 'Recibido por validar'
    };
    const inscripciones = getStored(STORAGE_KEYS.inscripciones);
    inscripciones.push(registro);
    setStored(STORAGE_KEYS.inscripciones, inscripciones);
    alert(`Inscripción registrada.\n\nCódigo: ${registro.id}\nEquipo: ${registro.equipo}\nCampeonato: ${registro.campeonato}\n\nEl administrador validará la información y confirmará la participación.`);
    form.reset();
  });
}

function initFieldOptions() {
  const fieldSelects = document.querySelectorAll('[data-field-select]');
  fieldSelects.forEach(select => {
    select.innerHTML = DATA.campos.map(c => `<option value="${c.id}">${c.nombre} · ${c.tipo} · ${money(c.precioHora)}/hora</option>`).join('');
  });
  const startSelects = document.querySelectorAll('[data-hour-start]');
  const endSelects = document.querySelectorAll('[data-hour-end]');
  startSelects.forEach(select => { select.innerHTML = hourOptions(8, 22); });
  endSelects.forEach(select => { select.innerHTML = hourOptions(9, 23); });
  const today = new Date().toISOString().split('T')[0];
  document.querySelectorAll('input[type="date"][data-today]').forEach(input => {
    input.min = today;
    if (!input.value) input.value = today;
  });
}

function hourOptions(from, to) {
  let options = '';
  for (let hour = from; hour <= to; hour++) {
    const value = String(hour).padStart(2, '0') + ':00';
    options += `<option value="${value}">${value}</option>`;
  }
  return options;
}

function toHourNumber(value) {
  return Number(value.split(':')[0]);
}

function overlaps(aStart, aEnd, bStart, bEnd) {
  return toHourNumber(aStart) < toHourNumber(bEnd) && toHourNumber(aEnd) > toHourNumber(bStart);
}

function initReservationForm() {
  const form = document.getElementById('reservationForm');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const formData = new FormData(form);
    const campo = DATA.campos.find(c => c.id === formData.get('campo'));
    const fecha = formData.get('fecha');
    const inicio = formData.get('inicio');
    const fin = formData.get('fin');
    if (toHourNumber(fin) <= toHourNumber(inicio)) return alert('La hora de fin debe ser posterior a la hora de inicio.');

    const reservas = getStored(STORAGE_KEYS.reservas);
    const conflicto = reservas.find(r => r.estado === 'confirmado' && r.campoId === campo.id && r.fecha === fecha && overlaps(inicio, fin, r.inicio, r.fin));
    if (conflicto) return alert('Ese horario ya está confirmado como ocupado. Elige otro horario o campo.');

    const horas = toHourNumber(fin) - toHourNumber(inicio);
    const total = horas * campo.precioHora;
    const reserva = {
      id: 'VCH-' + Date.now().toString().slice(-8),
      campoId: campo.id,
      campoNombre: campo.nombre,
      tipo: campo.tipo,
      precioHora: campo.precioHora,
      fecha,
      inicio,
      fin,
      horas,
      total,
      responsable: formData.get('responsable'),
      telefono: formData.get('telefono'),
      email: formData.get('email'),
      estado: 'pendiente'
    };
    reservas.push(reserva);
    setStored(STORAGE_KEYS.reservas, reservas);
    showVoucher(reserva);
    form.reset();
    initFieldOptions();
    renderAvailability();
    renderAdminBookings();
  });
}

function showVoucher(reserva) {
  document.getElementById('voucherTitle').textContent = 'Voucher generado';
  document.getElementById('voucherBody').innerHTML = `
    <p class="modal-description">Tu solicitud queda como <strong>pendiente de validación</strong>. Cuando el administrador valide el pago, el horario pasará a confirmado y se mostrará como no disponible.</p>
    <div class="voucher-box">
      <div><strong>Código:</strong> <span class="voucher-code">${reserva.id}</span></div>
      <div><strong>Campo:</strong> ${reserva.campoNombre}</div>
      <div><strong>Fecha:</strong> ${formatDate(reserva.fecha)}</div>
      <div><strong>Horario:</strong> ${reserva.inicio} a ${reserva.fin} (${reserva.horas} horas)</div>
      <div><strong>Total:</strong> ${money(reserva.total)}</div>
      <hr>
      <div><strong>Pago manual:</strong> realizar depósito/Yape al número municipal configurado y enviar captura con el código del voucher.</div>
    </div>
    <div class="form-actions">
      <button class="btn btn-secondary" type="button" onclick="navigator.clipboard && navigator.clipboard.writeText('${reserva.id}')">Copiar código</button>
      <button class="btn btn-primary" type="button" onclick="closeModal('voucherModal')">Entendido</button>
    </div>
  `;
  const modal = document.getElementById('voucherModal');
  modal.classList.add('is-active');
  document.body.classList.add('modal-open');
}

function renderAvailability() {
  const list = document.getElementById('availabilityList');
  const dateInput = document.getElementById('availabilityDate');
  const fieldInput = document.getElementById('availabilityField');
  if (!list || !dateInput || !fieldInput) return;
  const reservas = getStored(STORAGE_KEYS.reservas);
  const fecha = dateInput.value;
  const campoId = fieldInput.value;
  const filtered = reservas.filter(r => r.fecha === fecha && r.campoId === campoId).sort((a, b) => a.inicio.localeCompare(b.inicio));
  if (!filtered.length) {
    list.innerHTML = '<div class="slot-item"><span>Todo el día disponible entre 08:00 y 23:00.</span><strong class="slot-status">Disponible</strong></div>';
    return;
  }
  list.innerHTML = filtered.map(r => `
    <div class="slot-item ${r.estado}">
      <span>${r.inicio} - ${r.fin} · ${r.responsable} · ${r.id}</span>
      <strong class="slot-status">${r.estado === 'confirmado' ? 'No disponible' : 'Pendiente'}</strong>
    </div>
  `).join('');
}

function initAvailabilityFilters() {
  const dateInput = document.getElementById('availabilityDate');
  const fieldInput = document.getElementById('availabilityField');
  if (!dateInput || !fieldInput) return;
  dateInput.addEventListener('change', renderAvailability);
  fieldInput.addEventListener('change', renderAvailability);
  renderAvailability();
}

function renderAdminBookings() {
  const wrapper = document.getElementById('adminBookings');
  if (!wrapper) return;
  const reservas = getStored(STORAGE_KEYS.reservas).sort((a, b) => b.id.localeCompare(a.id));
  if (!reservas.length) {
    wrapper.innerHTML = '<p class="card-text">Todavía no hay reservas generadas.</p>';
    return;
  }
  wrapper.innerHTML = reservas.map(r => `
    <div class="admin-booking">
      <h4>${r.campoNombre} · ${formatDate(r.fecha)} · ${r.inicio} a ${r.fin}</h4>
      <p>Voucher: ${r.id} · Responsable: ${r.responsable} · Teléfono: ${r.telefono}</p>
      <p>Total: ${money(r.total)} · Estado: <strong>${r.estado}</strong></p>
      <div class="form-actions" style="justify-content: flex-start; margin-top: 10px;">
        ${r.estado !== 'confirmado' ? `<button class="btn btn-primary btn-small" type="button" onclick="confirmBooking('${r.id}')">Validar pago y confirmar</button>` : ''}
        <button class="btn btn-danger btn-small" type="button" onclick="deleteBooking('${r.id}')">Eliminar</button>
      </div>
    </div>
  `).join('');
}

function confirmBooking(id) {
  const reservas = getStored(STORAGE_KEYS.reservas);
  const reserva = reservas.find(r => r.id === id);
  if (!reserva) return;
  const conflicto = reservas.find(r => r.id !== id && r.estado === 'confirmado' && r.campoId === reserva.campoId && r.fecha === reserva.fecha && overlaps(reserva.inicio, reserva.fin, r.inicio, r.fin));
  if (conflicto) return alert('No se puede confirmar porque ya existe otra reserva confirmada en ese horario.');
  reserva.estado = 'confirmado';
  setStored(STORAGE_KEYS.reservas, reservas);
  renderAvailability();
  renderAdminBookings();
}

function deleteBooking(id) {
  if (!confirm('¿Eliminar esta reserva?')) return;
  const reservas = getStored(STORAGE_KEYS.reservas).filter(r => r.id !== id);
  setStored(STORAGE_KEYS.reservas, reservas);
  renderAvailability();
  renderAdminBookings();
}

function bootstrap() {
  const headerPath = document.body.dataset.depth === 'root' ? 'components/header.html' : 'components/header.html';
  const footerPath = document.body.dataset.depth === 'root' ? 'components/footer.html' : 'components/footer.html';
  Promise.all([
    loadComponent('header-placeholder', headerPath),
    loadComponent('footer-placeholder', footerPath)
  ]).then(() => initHeaderMenu()).catch(error => console.error('Error cargando componentes:', error));

  initHomeSearch();
  initModals();
  renderCampeonatos();
  renderTables();
  initChampionshipForm();
  initFieldOptions();
  initReservationForm();
  initAvailabilityFilters();
  renderAdminBookings();
}

document.addEventListener('DOMContentLoaded', bootstrap);
