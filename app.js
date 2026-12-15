const API_URL = 'http://localhost:3002/api';
const GALERIA_KEY = 'huella_cafe_galeria_v1';
const TURNOS_KEY = 'huella_cafe_turnos_v1';

const SISTEMAS_7 = [
  { num: 'SISTEMA 01', nombre: 'Turnos de Peluquería Canina', desc: 'Servicios de baño, corte, deslanado, duración por tamaño y agenda.', repo: '01-grooming-services-agenda' },
  { num: 'SISTEMA 02', nombre: 'Cafetería y Menú Pet', desc: 'Bebidas, tortas y snacks naturales aptos para perros.', repo: '02-cafe-menu-pet-treats' },
  { num: 'SISTEMA 03', nombre: 'Ficha Canina y Cuidados', desc: 'Vacunas, alergias, sensibilidad al secador y temperamento.', repo: '03-dog-health-temperament' },
  { num: 'SISTEMA 04', nombre: 'Galería y Bitácora Canina', desc: 'Carga de fotos antes/después y notas del cuidado realizado.', repo: '04-grooming-gallery-care-log' },
  { num: 'SISTEMA 05', nombre: 'Sincronización Peluquería + Café', desc: 'Vincula el turno del perro con la mesa del tutor en la cafetería.', repo: '05-synced-grooming-cafe-orders' },
  { num: 'SISTEMA 06', nombre: 'Combos, Puntos y Facturación', desc: 'Combos baño + café, beneficios frecuentes y comprobantes.', repo: '06-combos-loyalty-billing' },
  { num: 'SISTEMA 07', nombre: 'Finanzas Conjuntas y Operación', desc: 'Ingresos, costos compartidos y control diario del espacio.', repo: '07-space-finance-ops' }
];

const SERVICIOS = [
  { id: 'srv-bano', categoria: 'BAÑO Y CEPILLADO', nombre: 'Baño Botánico & Secado Suave', duracion: '60 min', precio: '$18.000', imagen: 'img/bano-canino.jpg' },
  { id: 'srv-corte', categoria: 'ESTILISMO', nombre: 'Corte de Raza & Perfilado', duracion: '90 min', precio: '$24.000', imagen: 'img/corte-canino.jpg' },
  { id: 'srv-patitas', categoria: 'CUIDADOS', nombre: 'Deslanado, Uñas & Oídos', duracion: '45 min', precio: '$14.500', imagen: 'img/cuidado-patitas.jpg' },
  { id: 'srv-combo', categoria: 'COMBO COMPLETO', nombre: 'Spa Canino + Merienda en Café', duracion: '105 min', precio: '$31.000', imagen: 'img/combo-cafe.jpg' }
];

const GALERIA_INICIAL = [
  { id: 1, titulo: 'Merienda pet friendly con café y galleta canina', imagen: 'img/galeria-cafe-1.jpg' },
  { id: 2, titulo: 'Secado suave y cepillado sin estrés', imagen: 'img/galeria-perro-2.jpg' }
];

let servicioActual = SERVICIOS[0];

function renderSistemas() {
  const grid = document.getElementById('grid-sistemas');
  grid.innerHTML = SISTEMAS_7.map((s) => `
    <article class="sys-card">
      <span class="sys-num">${s.num}</span>
      <h3>${s.nombre}</h3>
      <p>${s.desc}</p>
      <div class="sys-repo">repo: ${s.repo}</div>
    </article>
  `).join('');
}

function renderServicios() {
  const grid = document.getElementById('grid-servicios');
  grid.innerHTML = '';

  SERVICIOS.forEach((srv) => {
    const isSel = srv.id === servicioActual.id;
    const card = document.createElement('article');
    card.className = `service-card ${isSel ? 'selected' : ''}`;
    card.innerHTML = `
      <div class="service-img-wrap">
        <img src="${srv.imagen}" alt="${srv.nombre}" onerror="this.style.display='none'" />
      </div>
      <div class="service-body">
        <span class="service-cat">${srv.categoria}</span>
        <h3>${srv.nombre}</h3>
        <div class="service-meta">
          <span>${srv.duracion}</span>
          <span>${srv.precio}</span>
        </div>
      </div>
    `;
    card.addEventListener('click', () => {
      servicioActual = srv;
      sincronizarInputServicio();
      renderServicios();
    });
    grid.appendChild(card);
  });
}

function sincronizarInputServicio() {
  document.getElementById('input-servicio').value = `${servicioActual.nombre} (${servicioActual.duracion}) - ${servicioActual.precio}`;
}

function obtenerGaleria() {
  const guardada = JSON.parse(localStorage.getItem(GALERIA_KEY) || 'null');
  return Array.isArray(guardada) ? guardada : GALERIA_INICIAL;
}

function renderGaleria() {
  const grid = document.getElementById('grid-galeria');
  const fotos = obtenerGaleria();
  grid.innerHTML = fotos.map((f) => `
    <article class="gallery-card">
      <img src="${f.imagen}" alt="${f.titulo}" onerror="this.style.display='none'" />
      <p>${f.titulo}</p>
    </article>
  `).join('');
}

function leerArchivoComoDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

document.getElementById('form-foto').addEventListener('submit', async (e) => {
  e.preventDefault();
  const titulo = document.getElementById('foto-titulo').value.trim();
  const urlInput = document.getElementById('foto-url').value.trim();
  const fileInput = document.getElementById('foto-archivo');

  let imagenFinal = urlInput;
  if (fileInput.files && fileInput.files[0]) {
    imagenFinal = await leerArchivoComoDataURL(fileInput.files[0]);
  }

  if (!imagenFinal) {
    alert('Elegí un archivo de imagen o escribí una ruta/URL.');
    return;
  }

  const nuevaFoto = { id: Date.now(), titulo, imagen: imagenFinal };
  const lista = obtenerGaleria();
  lista.unshift(nuevaFoto);
  localStorage.setItem(GALERIA_KEY, JSON.stringify(lista));

  try {
    await fetch(`${API_URL}/gallery`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevaFoto)
    });
  } catch (_) {}

  e.target.reset();
  renderGaleria();
});

document.getElementById('form-turno').addEventListener('submit', async (e) => {
  e.preventDefault();
  const tutor = document.getElementById('input-tutor').value.trim();
  const perro = document.getElementById('input-perro').value.trim();
  const mesaCafe = document.getElementById('input-mesa').value;
  const msg = document.getElementById('turno-msg');

  const turno = {
    id: Date.now(),
    tutor,
    perro,
    servicio: `${servicioActual.nombre} (${servicioActual.duracion})`,
    mesaCafe
  };

  const turnos = JSON.parse(localStorage.getItem(TURNOS_KEY) || '[]');
  turnos.unshift(turno);
  localStorage.setItem(TURNOS_KEY, JSON.stringify(turnos));

  try {
    await fetch(`${API_URL}/visits`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(turno)
    });
  } catch (_) {}

  msg.textContent = `Turno confirmado para ${perro} (${servicioActual.nombre}). ${tutor} queda registrado en "${mesaCafe}".`;
  msg.classList.remove('hidden');
  e.target.reset();
  sincronizarInputServicio();
});

renderSistemas();
renderServicios();
sincronizarInputServicio();
renderGaleria();