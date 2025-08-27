document.addEventListener('DOMContentLoaded', () => {
  // --- Elementos del Layout Principal ---
  const toggleMenuBtn = document.getElementById('toggleMenuBtn');
  const sidebar = document.querySelector('.sidebar');
  const body = document.body;
  const userMenuBtn = document.getElementById('userMenuBtn');
  const userDropdown = document.getElementById('userDropdown');
  const logoutBtn = document.getElementById('logoutBtn');

  // --- Elementos del Perfil ---
  const profileNameSpan = document.getElementById('profileName');
  const profileEmailSpan = document.getElementById('profileEmail');
  const profileRoleSpan = document.getElementById('profileRole');
  const profileFichaSpan = document.getElementById('profileFicha');
  const editProfileBtn = document.getElementById('editProfileBtn');

  // --- Nuevos Elementos para Filtros ---
  const inputFicha = document.getElementById('input-ficha');
  const selectJornada = document.getElementById('select-jornada');
  const fichasCards = document.querySelectorAll('.ficha-card');

  // =============================================
  // 1. FUNCIONALIDAD BÁSICA (MENÚ, PERFIL, ETC.)
  // =============================================

  // Inicia con el menú abierto
  if (sidebar) {
    sidebar.classList.add('active');
    body.classList.remove('menu-closed');
    toggleMenuBtn.setAttribute('aria-expanded', 'true');
  }

  // Toggle del menú hamburguesa
  if (toggleMenuBtn) {
    toggleMenuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('active');
      body.classList.toggle('menu-closed');
      toggleMenuBtn.setAttribute('aria-expanded', sidebar.classList.contains('active'));
    });
  }

  // Dropdown del usuario
  if (userMenuBtn) {
    userMenuBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      userDropdown.classList.toggle('active');
    });
  }

  // Cerrar dropdown al hacer clic fuera
  document.addEventListener('click', (event) => {
    if (userDropdown && !userDropdown.contains(event.target) && !userMenuBtn.contains(event.target)) {
      userDropdown.classList.remove('active');
    }
  });

  // Cerrar sesión
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('loggedInUser');
      localStorage.removeItem('userProfile');
      window.location.href = 'login.html';
    });
  }

  // Navegación entre secciones
  const mainMenuItems = document.querySelectorAll('#menu > li[data-section]');
  mainMenuItems.forEach(item => {
    item.addEventListener('click', () => {
      mainMenuItems.forEach(li => li.classList.remove('active'));
      item.classList.add('active');
      showSection(item.dataset.section + '-section');
      
      if (window.innerWidth <= 968) {
        sidebar.classList.remove('active');
        body.classList.add('menu-closed');
      }
    });
  });

  // =============================================
  // 2. FUNCIONALIDAD DEL PERFIL
  // =============================================

  function renderProfileDetails() {
    const storedUserProfile = localStorage.getItem('userProfile');
    let userProfile = null;

    if (storedUserProfile) {
      try {
        userProfile = JSON.parse(storedUserProfile);
      } catch (e) {
        console.error('Error al parsear perfil:', e);
      }
    }

    if (userProfile) {
      if (profileNameSpan) profileNameSpan.textContent = userProfile.fullName || 'No disponible';
      if (profileEmailSpan) profileEmailSpan.textContent = userProfile.email || 'No disponible';
      if (profileRoleSpan) profileRoleSpan.textContent = userProfile.role || 'No disponible';
      if (profileFichaSpan) profileFichaSpan.textContent = userProfile.ficha || 'No disponible';
    } else {
      if (profileNameSpan) profileNameSpan.textContent = 'Usuario no logueado';
      if (profileEmailSpan) profileEmailSpan.textContent = '';
      if (profileRoleSpan) profileRoleSpan.textContent = '';
      if (profileFichaSpan) profileFichaSpan.textContent = '';
    }
  }

  if (editProfileBtn) {
    editProfileBtn.addEventListener('click', () => {
      alert('Edición de perfil en desarrollo ♥');
    });
  }

  // =============================================
  // 3. FUNCIONALIDAD DE FILTRADO DE FICHAS
  // =============================================

  function filtrarFichas() {
  const valorFicha = inputFicha.value.toLowerCase();
  const valorJornada = selectJornada.value;

  fichasCards.forEach(card => {
    const textoFicha = card.querySelector('h3').textContent.toLowerCase();
    const textoJornada = card.querySelector('p:last-child').textContent.split(': ')[1];
    
    const coincideFicha = textoFicha.includes(valorFicha);
    const coincideJornada = valorJornada === "" || textoJornada === valorJornada;

    card.style.display = (coincideFicha && coincideJornada) ? 'flex' : 'none';
  });
}

  // Eventos para los filtros
  if (inputFicha && selectJornada) {
    inputFicha.addEventListener('input', filtrarFichas);
    selectJornada.addEventListener('change', filtrarFichas);
  }

  // =============================================
  // FUNCIONES AUXILIARES
  // =============================================

  function showSection(sectionId) {
    document.querySelectorAll('.content-section').forEach(section => {
      section.classList.remove('active');
      section.style.display = 'none';
    });
    
    const activeSection = document.getElementById(sectionId);
    if (activeSection) {
      activeSection.classList.add('active');
      activeSection.style.display = 'block';
    }
  }

  // =============================================
  // INICIALIZACIÓN
  // =============================================
  renderProfileDetails();
  showSection('gestionar-asistencias-section');
  
  const gestionarAsistenciasItem = document.querySelector('li[data-section="gestionar-asistencias"]');
  if (gestionarAsistenciasItem) {
    gestionarAsistenciasItem.classList.add('active');
  }

 // ====== Funcionalidad de la tabla de asistencia ======
  const filtrosFichas = document.getElementById('filtros-fichas');
  const fichasGrid = document.getElementById('fichas-grid');
  const tablaContainer = document.getElementById('tabla-container');
    console.log("Tabla container encontrado:", !!tablaContainer); // <- Y esto

  const tablaTitulo = document.getElementById('tabla-titulo');
  const fichaSeleccionada = document.getElementById('ficha-seleccionada');
  const tablaBody = document.getElementById('tabla-body');
  const btnVolver = document.getElementById('btn-volver');

// Reemplaza todo el código de la tabla de asistencia por esto:


//DATOS SIMULADOS
const aprendicesPorFicha = {
  '2567844': Array.from({ length: 18 }, (_, i) => ({
    documento: `10${String(i+1).padStart(6, '0')}`,
    nombre: [
      'Ana López', 'Carlos Méndez', 'María Gómez', 'Juan Pérez', 
      // ... otros nombres
    ][i],
    correo: [
      'ana', 'carlos', 'maria', 'juan', 
      // ... otros correos
    ][i] + '@sena.edu.co',
    asistencias: {} // Añade esta propiedad
  })),
  // ... otras fichas
};


// Datos simulados para consultar asistencias
const datosConsulta = {
  '2567844': Array.from({ length: 18 }, (_, i) => ({
    documento: `10${String(i+1).padStart(6, '0')}`,
    nombre: [
      'Ana López', 'Carlos Méndez', 'María Gómez', 'Juan Pérez', 
      'Laura Díaz', 'Pedro Rodríguez', 'Sofía Martínez', 'Diego Hernández',
      'Valentina García', 'Jorge Sánchez', 'Camila Álvarez', 'Andrés Ramírez',
      'Isabel Castro', 'Ricardo Torres', 'Gabriela Flores', 'Fernando Ruiz',
      'Daniela Vargas', 'Luis Medina'
    ][i],
    correo: [
      'ana', 'carlos', 'maria', 'juan', 
      'laura', 'pedro', 'sofia', 'diego',
      'valentina', 'jorge', 'camila', 'andres',
      'isabel', 'ricardo', 'gabriela', 'fernando',
      'daniela', 'luis'
    ][i] + '@sena.edu.co',
    asistencias: {} // Asegúrate de que esta propiedad existe inicialmente
  })),
  // ... otras fichas
};


Object.keys(aprendicesPorFicha).forEach(ficha => {
  if (!datosConsulta[ficha]) {
    datosConsulta[ficha] = JSON.parse(JSON.stringify(aprendicesPorFicha[ficha]));
  }
});

// Por esto (más robusto):
function asignarEventosFichas() {
  const fichas = document.querySelectorAll('.ficha-card');
  if (fichas.length === 0) {
    console.error("No se encontraron fichas-card");
    return;
  }

  fichas.forEach(ficha => {
    ficha.addEventListener('click', function() {
      const titulo = this.querySelector('h3');
      if (!titulo) {
        console.error("No se encontró h3 en la ficha");
        return;
      }
      
      const numeroFicha = titulo.textContent.replace('Ficha ', '').trim();
      console.log("Ficha clickeada:", numeroFicha); // Para depuración
      mostrarTablaAsistencia(numeroFicha);
    });
  });
}

// Función para mostrar tabla
function mostrarTablaAsistencia(numeroFicha) {
  console.log("Mostrando tabla para ficha:", numeroFicha); // <- Añade esto


  // Ocultar elementos
  document.getElementById('filtros-fichas').classList.add('hidden');
  document.getElementById('fichas-grid').classList.add('hidden');
  
  // Mostrar tabla
  document.getElementById('tabla-container').classList.add('visible');
  document.getElementById('ficha-seleccionada').textContent = numeroFicha;
  
  // Configurar fecha actual por defecto
  const fechaInput = document.getElementById('fecha-asistencia');
  const hoy = new Date();
  fechaInput.valueAsDate = hoy;
  
  // Llenar tabla
  actualizarTablaAsistencia(numeroFicha, hoy);
}



function actualizarTablaAsistencia(numeroFicha, fecha) {
  const tbody = document.getElementById('tabla-body');
  tbody.innerHTML = '';
  
  const aprendices = aprendicesPorFicha[numeroFicha] || [];
  const fechaFormateada = formatearFecha(fecha);
  
  aprendices.forEach(aprendiz => {
    const fila = document.createElement('tr');
    
    fila.innerHTML = `
      <td>${aprendiz.documento}</td>
      <td>${aprendiz.nombre}</td>
      <td class="celda-correo">${aprendiz.correo}</td>
      <td><input type="checkbox" ${aprendiz.asistencias?.[fechaFormateada] ? 'checked' : ''}></td>
      <td class="celda-acciones">
        <button class="btn-modificar-correo" data-documento="${aprendiz.documento}">✏️ Modificar</button>
      </td>
    `;
    
    tbody.appendChild(fila);
  });
  
  // Configurar eventos después de crear las filas
  setupModificacionCorreos();
}

// Función para filtrar aprendices en la tabla
function filtrarAprendices() {
  const textoBusqueda = document.getElementById('filtro-nombre').value.toLowerCase();
  const filas = document.querySelectorAll('#tabla-body tr');

  filas.forEach(fila => {
    const nombre = fila.cells[1].textContent.toLowerCase();
    const documento = fila.cells[0].textContent.toLowerCase();
    const debeMostrar = nombre.includes(textoBusqueda) || documento.includes(textoBusqueda);
    
    fila.style.display = debeMostrar ? '' : 'none';
  });
}

// Elementos para consultar asistencias
const selectorFicha = document.getElementById('selector-ficha');
const modoFecha = document.getElementById('modo-fecha');
const contenedorRango = document.getElementById('contenedor-rango');
const contenedorFin = document.getElementById('contenedor-fin');
const contenedorDia = document.getElementById('contenedor-dia');
const tablaConsultaContainer = document.getElementById('tabla-consulta-container');
const tablaConsultaBody = document.getElementById('tabla-consulta-body');
const mensajeVacio = document.getElementById('mensaje-vacio');



// Evento para cambiar entre rango y día específico
modoFecha.addEventListener('change', function() {
  if (this.value === 'rango') {
    contenedorRango.style.display = 'block';
    contenedorFin.style.display = 'block';
    contenedorDia.style.display = 'none';
  } else {
    contenedorRango.style.display = 'none';
    contenedorFin.style.display = 'none';
    contenedorDia.style.display = 'block';
  }
});

// Evento para cargar datos al seleccionar ficha
selectorFicha.addEventListener('change', function() {
  const fichaSeleccionada = this.value;
  
  if (fichaSeleccionada) {
    cargarDatosConsulta(fichaSeleccionada);
    mensajeVacio.style.display = 'none';
    tablaConsultaContainer.style.display = 'block';
  } else {
    mensajeVacio.style.display = 'block';
    tablaConsultaContainer.style.display = 'none';
  }
});

function guardarAsistencias() {
  const fichaActual = document.getElementById('ficha-seleccionada').textContent;
  const fechaInput = document.getElementById('fecha-asistencia');
  
  if (!fechaInput.value) {
    alert('Por favor selecciona una fecha');
    return;
  }

  const fecha = fechaInput.valueAsDate;
  const fechaFormateada = formatearFecha(fecha);
  const aprendices = aprendicesPorFicha[fichaActual] || [];
  const filas = document.querySelectorAll('#tabla-body tr');

  filas.forEach((fila, index) => {
    const checkbox = fila.querySelector('input[type="checkbox"]');
    
    if (!aprendices[index].asistencias) {
      aprendices[index].asistencias = {};
    }
    
    // Actualizar en aprendicesPorFicha
    aprendices[index].asistencias[fechaFormateada] = checkbox.checked;
    
    // Actualizar en datosConsulta (sincronizar ambos conjuntos de datos)
    if (datosConsulta[fichaActual] && datosConsulta[fichaActual][index]) {
      if (!datosConsulta[fichaActual][index].asistencias) {
        datosConsulta[fichaActual][index].asistencias = {};
      }
      datosConsulta[fichaActual][index].asistencias[fechaFormateada] = checkbox.checked;
    }
  });

  alert(`Asistencias guardadas correctamente para ${fechaFormateada}`);
  
  // Si estamos en la sección de consulta y es la ficha actual, refrescar la tabla
  if (document.getElementById('consultar-asistencias-section').classList.contains('active-section') && 
      selectorFicha.value === fichaActual) {
    cargarDatosConsulta(fichaActual);
  }
}

function formatearFecha(fecha) {
  if (!fecha) return '';
  const dia = String(fecha.getDate()).padStart(2, '0');
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const año = fecha.getFullYear();
  return `${dia}/${mes}/${año}`;
}

function cargarDatosConsulta(ficha) {
  tablaConsultaBody.innerHTML = '';
  const aprendices = datosConsulta[ficha] || [];
  
  // Obtener todas las fechas únicas
  const todasLasFechas = [...new Set(
  aprendices.flatMap(aprendiz => Object.keys(aprendiz.asistencias || {}))
)].sort((a, b) => {
  const dateA = new Date(a.split('/').reverse().join('-'));
  const dateB = new Date(b.split('/').reverse().join('-'));
  return dateB - dateA; // Orden descendente (más reciente primero)
});
  // Actualizar headers
  const thead = document.querySelector('.tabla-consulta thead');
  thead.innerHTML = `
    <tr>
      <th>DOCUMENTO</th>
      <th>NOMBRE</th>
      <th>APELLIDOS</th>
      <th>CORREO</th>
      ${todasLasFechas.map(fecha => `<th>${fecha}</th>`).join('')}
      <th>INASISTENCIAS</th> <!-- Cambiado de "Asistencia" a "Inasistencias" -->
      <th>ACCIONES</th>
    </tr>
  `;

  // Llenar tabla
  aprendices.forEach(aprendiz => {
    const fila = document.createElement('tr');
    
    // Calcular TOTAL DE INASISTENCIAS
    const totalInasistencias = aprendiz.asistencias ? 
      Object.values(aprendiz.asistencias).filter(a => !a).length : 0;

    fila.innerHTML = `
      <td>${aprendiz.documento}</td>
      <td>${aprendiz.nombre.split(' ')[0] || ''}</td>
      <td>${aprendiz.nombre.split(' ').slice(1).join(' ') || ''}</td>
      <td>${aprendiz.correo}</td>
      ${todasLasFechas.map(fecha => `
        <td class="${aprendiz.asistencias?.[fecha] ? 'presente' : 'ausente'}">
          ${aprendiz.asistencias?.[fecha] !== undefined ? 
            (aprendiz.asistencias[fecha] ? '✅' : '❌') : '-'}
        </td>
      `).join('')}
      <td class="total-inasistencias">${totalInasistencias}</td> <!-- Nueva columna -->
      <td>
        <div class="acciones-celda">
          <button class="btn-accion-tabla btn-modificar-tabla">✏️</button>
        </div>
      </td>
    `;
    tablaConsultaBody.appendChild(fila);
  });
}

document.getElementById('fecha-asistencia')?.addEventListener('change', function() {
  const fichaActual = document.getElementById('ficha-seleccionada').textContent;
  const fecha = this.valueAsDate;
  
  if (fichaActual && fecha) {
    actualizarTablaAsistencia(fichaActual, fecha);
  }
});


function setupModificacionCorreos() {
  document.addEventListener('click', function(e) {
    if (!e.target.classList.contains('btn-modificar-correo')) return;
    
    const boton = e.target;
    const fila = boton.closest('tr');
    const celdaCorreo = fila.querySelector('.celda-correo');
    const documento = boton.dataset.documento;

    if (!boton.classList.contains('guardando')) {
      // Entrar en modo edición
      const correoActual = celdaCorreo.textContent;
      celdaCorreo.innerHTML = `<input type="email" class="input-correo" value="${correoActual}">`;
      celdaCorreo.querySelector('input').focus();
      boton.textContent = '💾 Guardar';
      boton.classList.add('guardando');
    } else {
      // Guardar cambios
      const input = celdaCorreo.querySelector('input');
      const nuevoCorreo = input.value.trim();
      
      if (!validarCorreo(nuevoCorreo)) {
        alert('Ingrese un correo válido (ej: usuario@dominio.com)');
        input.focus();
        return;
      }
      
      // Actualizar interfaz
      celdaCorreo.textContent = nuevoCorreo;
      boton.textContent = '✏️ Modificar';
      boton.classList.remove('guardando');
      
      // Actualizar datos
      actualizarCorreoEnDatos(documento, nuevoCorreo);
    }
  });
}

function validarCorreo(correo) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
}

function actualizarCorreoEnDatos(documento, nuevoCorreo) {
  const ficha = document.getElementById('ficha-seleccionada').textContent;
  const aprendiz = datosConsulta[ficha].find(a => a.documento === documento);
  if (aprendiz) {
    aprendiz.correo = nuevoCorreo;
    console.log(`Correo actualizado: ${documento} -> ${nuevoCorreo}`);
    // Aquí puedes agregar lógica para guardar en servidor si es necesario
  }
}

asignarEventosFichas();


// Botón Volver
document.getElementById('btn-volver').addEventListener('click', () => {
  document.getElementById('filtros-fichas').classList.remove('hidden');
  document.getElementById('fichas-grid').classList.remove('hidden');
  document.getElementById('tabla-container').classList.remove('visible');
});

document.getElementById('btn-guardar')?.addEventListener('click', guardarAsistencias);
document.getElementById('filtro-nombre').addEventListener('input', filtrarAprendices);


});