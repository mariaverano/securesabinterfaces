// logicaC.js - Versión Modificada (Manteniendo estructura original)

// Función para cargar las asistencias de ambiente en la tabla
// ESTA FUNCIÓN TAMBIÉN DEBE ESTAR FUERA DEL DOMContentLoaded
function cargarAsistenciasAmbiente() {
    const tabla = document.getElementById('consultarAsistenciaAmbienteTabla');
    console.log("DEBUG: Iniciando cargarAsistenciasAmbiente...");
    tabla.innerHTML = '';

    datosAsistenciasAmbiente.forEach(asistencia => {
        const fila = document.createElement('tr');
        fila.innerHTML = `
            <td>${asistencia.ficha}</td>
            <td>${asistencia.programa}</td>
            <td>${asistencia.jornada}</td>
            <td>${asistencia.instructor}</td>
            <td>${asistencia.coordinacion}</td>
            <td>${asistencia.totalAprendices}</td>
            <td class="action-buttons">
                <button class="btn btn-edit" onclick="verAsistenciasAmbienteError()">
                    <i class="fas fa-eye"></i> Ver Asistencias
                </button>
            </td>
        `;
        tabla.appendChild(fila);
    });
    console.log("DEBUG: Finalizando cargarAsistenciasAmbiente. Botones generados.");
}



function eliminarHuella(documento) {
  if (confirm(`¿Estás seguro de que deseas eliminar la huella asociada al documento ${documento}?`)) {
    // Encontrar el índice del registro a eliminar
    const index = datosGestionarHuellasReal.findIndex(registro => registro.documento === documento);
    
    if (index !== -1) {
      // Eliminar el registro del array
      datosGestionarHuellasReal.splice(index, 1);
      
      // Mostrar mensaje de éxito
      showAlert('Huella eliminada correctamente', 'success');
      
      // Volver a cargar la tabla
      cargarGestionarHuellas();
    } else {
      showAlert('No se encontró la huella a eliminar', 'error');
    }
  }
}


// logicaG.js

// ... (todo tu código inicial, como cargarAsistenciasAmbiente, etc.)

// ==================== FUNCIONES DE MODAL (MOVIDAS AL SCOPE GLOBAL) ====================
function abrirModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'flex'; // Primero lo haces visible con flex
        // Pequeño retraso para que el navegador aplique 'display: flex' antes de la transición de opacidad
        setTimeout(() => {
            modal.classList.add('active'); // Añade la clase 'active' para activar la transición de opacidad
        }, 10);
    } else {
        console.error(`Error: No se encontró el modal con ID: ${modalId}`);
    }
}

function cerrarModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active'); // Quita la clase 'active' para iniciar la transición de salida
        // Espera a que termine la transición de CSS antes de ocultar completamente el modal
        modal.addEventListener('transitionend', function handler() {
            modal.style.display = 'none'; // Oculta el modal
            modal.removeEventListener('transitionend', handler); // Elimina el listener para evitar duplicados
        }, { once: true }); // El listener se ejecuta solo una vez
    } else {
        console.error(`Error: No se encontró el modal con ID: ${modalId}`);
    }
}

// Función que se llama cuando se hace clic en el botón "Modificar Huella" (MOVIDA AL SCOPE GLOBAL)
function modificarHuella(event, documento) {
    event.stopPropagation(); // Evita que el clic en el botón active también un clic en la fila
    abrirModal('modalHuellaDispositivo'); // Abre tu modal específico

    console.log(`Botón 'Modificar Huella' clicado para el documento: ${documento}. Se abrió el modal 'Coloque huella en dispositivo'.`);
    // Aquí podrías añadir lógica para cargar datos en el modal si fuera necesario,
    // pero por ahora solo lo abre estáticamente.
}


// ==================== WINDOW.ONCLICK (MOVIDO AL SCOPE GLOBAL) ====================
// Listener para cerrar el modal haciendo clic fuera de él
// NOTA: Este listener también debe estar fuera de DOMContentLoaded si los modales se abren/cierran de forma global
window.onclick = function(event) {
    const modal = document.getElementById('modalHuellaDispositivo'); // Asegúrate de que el ID es correcto
    if (modal && event.target === modal) {
        cerrarModal('modalHuellaDispositivo');
    }
    // Si tienes otros dropdowns o elementos que se cierran al hacer clic fuera, añádelos aquí.
    const userDropdown = document.getElementById('userDropdown');
    const userMenuBtn = document.getElementById('userMenuBtn');
    if (userDropdown && userDropdown.classList.contains('active') &&
        !userDropdown.contains(event.target) &&
        !userMenuBtn.contains(event.target)) {
        userDropdown.classList.remove('active');
        userMenuBtn.setAttribute('aria-expanded', 'false');
    }
};

// ... (resto de tu código DENTRO de document.addEventListener('DOMContentLoaded', function() { ... });)
//      El código del menú, navbar, datos, showAlert, etc., sí debe estar dentro de DOMContentLoaded

document.addEventListener('DOMContentLoaded', function() {
  // ==================== CONFIGURACIÓN DEL MENÚ ====================
  // (Código original del menú lateral se mantiene igual)
  const toggleMenuBtn = document.getElementById('toggleMenuBtn');
  const sidebar = document.querySelector('.sidebar');
  const body = document.body;

  function initializeMenuState() {
    if (window.innerWidth > 768) {
      sidebar.classList.add('active');
      body.classList.remove('menu-closed');
      toggleMenuBtn.setAttribute('aria-expanded', 'true');
    } else {
      sidebar.classList.remove('active');
      body.classList.add('menu-closed');
      toggleMenuBtn.setAttribute('aria-expanded', 'false');
    }
  }
  initializeMenuState();
  window.addEventListener('resize', initializeMenuState);

  if (toggleMenuBtn && sidebar && body) {
    toggleMenuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('active');
      body.classList.toggle('menu-closed');
      const isExpanded = sidebar.classList.contains('active');
      toggleMenuBtn.setAttribute('aria-expanded', isExpanded.toString());
    });
  }

function modificarHuella(event, documento) {
    event.stopPropagation(); // Esto evita que el clic en el botón active también un clic en la fila de la tabla (si la fila tuviera un listener)

    // AHORA, LO ÚNICO QUE HACE ESTA FUNCIÓN ES ABRIR EL MODAL ESPECÍFICO
    // El ID 'modalHuellaDispositivo' es el ID que le diste al div del modal en indexG.html
    abrirModal('modalHuellaDispositivo');

    console.log(`Botón 'Modificar Huella' clicado para el documento: ${documento}. Se abrió el modal 'Coloque huella en dispositivo'.`);
    // En este punto, no necesitas el 'documento' para el modal, pero la función lo recibe.
}



  // ==================== BARRA SUPERIOR ====================
  // (Código original del navbar se mantiene igual)
  const userMenuBtn = document.getElementById('userMenuBtn');
  const userDropdown = document.getElementById('userDropdown');
  const logoutBtn = document.getElementById('logoutBtn');

  if (userMenuBtn && userDropdown) {
    userMenuBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      const isExpanded = userDropdown.classList.toggle('active');
      userMenuBtn.setAttribute('aria-expanded', isExpanded.toString());
    });

    document.addEventListener('click', (event) => {
      if (userDropdown.classList.contains('active') && 
          !userDropdown.contains(event.target) && 
          !userMenuBtn.contains(event.target)) {
        userDropdown.classList.remove('active');
        userMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('currentUser');
      window.location.href = 'login.html';
    });
  } 
  
  document.querySelector('li[data-section="consultar-asistencias-sede"]')?.addEventListener('click', () => {
  renderAsistenciasSede(); // Esta función debe ejecutarse al hacer clic
});



  // ==================== DATOS ====================
  let usuarios = JSON.parse(localStorage.getItem('usuariosSena')) || [];
  let fichas = JSON.parse(localStorage.getItem('fichasSena')) || [
    { numero: '2670767', programa: 'ADSO', jornada: 'diurna', estado: 'Activa' },
    { numero: '2670768', programa: 'Salud', jornada: 'tarde', estado: 'Activa' }
  ];


// Datos de ejemplo para Asistencia Sede (simulados)
let asistenciasSede = JSON.parse(localStorage.getItem('asistenciasSede')) || [
  {
    documento: "1001234567",
    nombre: "María González",
    rol: "instructor",
    fecha: "2023-11-01",
    horaIngreso: "07:58",
    horaSalida: "16:05"
  },
  {
    documento: "1007654321",
    nombre: "Carlos Rodríguez",
    rol: "aprendiz",
    fecha: "2023-11-01",
    horaIngreso: "07:45",
    horaSalida: "16:10"
  },
  {
    documento: "1012345678",
    nombre: "Ana López",
    rol: "coordinador",
    fecha: "2023-11-02",
    horaIngreso: "08:05",
    horaSalida: "15:55"
  },
  {
    documento: "1023456789",
    nombre: "Pedro Martínez",
    rol: "administrador",
    fecha: "2023-11-02",
    horaIngreso: "08:15",
    horaSalida: "16:20"
  },
  {
    documento: "1001234567",
    nombre: "María González",
    rol: "instructor",
    fecha: "2023-11-03",
    horaIngreso: "07:50",
    horaSalida: "16:00"
  },
  {
    documento: "1034567890",
    nombre: "Luisa Fernández",
    rol: "vigilante",
    fecha: "2023-11-03",
    horaIngreso: "08:30",
    horaSalida: "16:25"
  },
  {
    documento: "1007654321",
    nombre: "Carlos Rodríguez",
    rol: "aprendiz",
    fecha: "2023-11-04",
    horaIngreso: "08:00",
    horaSalida: null
  }
];

if (!localStorage.getItem('asistenciasSede')) {
  localStorage.setItem('asistenciasSede', JSON.stringify(asistenciasSede));
}


const datosAsistenciasAmbiente = [
  {
    ficha: "2567843",
    programa: "ADSO - Análisis y Desarrollo de Software",
    jornada: "Diurna",
    instructor: "Carlos Martínez",
    coordinacion: "ADSO",
    totalAprendices: 24,
    acciones: "Ver Detalle"
  },
  {
    ficha: "2456789",
    programa: "Salud Ocupacional",
    jornada: "Nocturna",
    instructor: "María González",
    coordinacion: "Salud",
    totalAprendices: 18,
    acciones: "Ver Detalle"
  },
  {
    ficha: "2678901",
    programa: "ADSO - Análisis y Desarrollo de Software",
    jornada: "Tarde",
    instructor: "Juan Pérez",
    coordinacion: "ADSO",
    totalAprendices: 22,
    acciones: "Ver Detalle"
  },
  {
    ficha: "2345678",
    programa: "Gestión Documental",
    jornada: "Diurna",
    instructor: "Laura Sánchez",
    coordinacion: "Gestión",
    totalAprendices: 15,
    acciones: "Ver Detalle"
  },
  {
    ficha: "2890123",
    programa: "ADSO - Análisis y Desarrollo de Software",
    jornada: "Nocturna",
    instructor: "Pedro Ramírez",
    coordinacion: "ADSO",
    totalAprendices: 20,
    acciones: "Ver Detalle"
  },
  {
    ficha: "2789012",
    programa: "Seguridad y Salud en el Trabajo",
    jornada: "Tarde",
    instructor: "Ana López",
    coordinacion: "Salud",
    totalAprendices: 16,
    acciones: "Ver Detalle"
  },
  {
    ficha: "2567890",
    programa: "ADSO - Análisis y Desarrollo de Software",
    jornada: "Diurna",
    instructor: "Carlos Martínez",
    coordinacion: "ADSO",
    totalAprendices: 25,
    acciones: "Ver Detalle"
  }
];

const datosGestionarHuellasReal = [ // Renombrado para no confundir con arrays previos
  { documento: '1001001001', nombreUsuario: 'Juan Pérez', fechaRegistro: '2024-01-15', estado: 'Activo' },
  { documento: '1002002002', nombreUsuario: 'María Gómez', fechaRegistro: '2024-02-20', estado: 'Inactivo' },
  { documento: '1003003003', nombreUsuario: 'Carlos Ruiz', fechaRegistro: '2024-03-10', estado: 'Activo' },
  { documento: '1004004004', nombreUsuario: 'Laura Diaz', fechaRegistro: '2024-04-05', estado: 'Activo' },
  { documento: '1005005005', nombreUsuario: 'Pedro Sánchez', fechaRegistro: '2024-05-22', estado: 'Inactivo' },
  { documento: '1006006006', nombreUsuario: 'Sofía Ramirez', fechaRegistro: '2024-06-01', estado: 'Activo' },
  { documento: '1007007007', nombreUsuario: 'Ana Torres', fechaRegistro: '2024-06-18', estado: 'Activo' },
  // Puedes añadir más datos aquí, siempre con esas 5 propiedades
];

function cargarAsistenciasAmbiente() {
  const tabla = document.getElementById('consultarAsistenciaAmbienteTabla');
  // console.log("Cargando asistencias de ambiente...", datosAsistenciasAmbiente); // Opcional, para depuración

  // Limpiar tabla primero
  tabla.innerHTML = '';

  // Agregar filas con datos
  datosAsistenciasAmbiente.forEach(asistencia => {
    const fila = document.createElement('tr');

    fila.innerHTML = `
      <td>${asistencia.ficha}</td>
      <td>${asistencia.programa}</td>
      <td>${asistencia.jornada}</td>
      <td>${asistencia.instructor}</td>
      <td>${asistencia.coordinacion}</td>
      <td>${asistencia.totalAprendices}</td>
      <td class="action-buttons">
        <button class="btn btn-edit" onclick="verAsistenciasAmbienteError()"> <i class="fas fa-eye"></i> Ver Asistencias </button>
      </td>
    `;

    tabla.appendChild(fila);
  });
}

// FUNCIÓN PARA CARGAR Y FILTRAR LA TABLA DE GESTIONAR HUELLAS
// (¡AHORA SÍ, CON LAS COLUMNAS: DOCUMENTO, NOMBRE USUARIO, FECHA REGISTRO, ESTADO, ACCIONES!)
// =======================================================
function cargarGestionarHuellas() {
  const tablaBody = document.getElementById('gestionarHuellasTablaBody');
  const filtroDocumentoInput = document.getElementById('filtroDocumentoHuella');
  const valorFiltro = filtroDocumentoInput ? filtroDocumentoInput.value.toLowerCase() : '';

  tablaBody.innerHTML = '';

  const datosFiltrados = datosGestionarHuellasReal.filter(registro => {
    return registro.documento.toLowerCase().includes(valorFiltro);
  });

  if (datosFiltrados.length === 0) {
    const filaVacia = document.createElement('tr');
    filaVacia.innerHTML = `<td colspan="5" style="text-align: center; color: #888;">No se encontraron registros de huella que coincidan.</td>`;
    tablaBody.appendChild(filaVacia);
  } else {
    datosFiltrados.forEach(registro => {
       const fila = document.createElement('tr');
      fila.innerHTML = `
        <td>${registro.documento}</td>
        <td>${registro.nombreUsuario}</td>
        <td>${registro.fechaRegistro}</td>
        <td><span class="status ${registro.estado.toLowerCase()}">${registro.estado}</span></td>
        <td class="action-buttons">
            <button class="btn btn-edit" title="Editar Huella" onclick="modificarHuella(event, '${registro.documento}')">
                <i class="fas fa-edit"></i>
            </button>
            <button class="btn btn-delete" title="Eliminar Huella" onclick="eliminarHuella('${registro.documento}')">
              <i class="fas fa-trash-alt"></i>
            </button>
            <button class="btn btn-primary" title="Ver Detalles"><i class="fas fa-info-circle"></i></button>
        </td>
      `;
      tablaBody.appendChild(fila);
    });
  }
}



// NUEVA FUNCIÓN: Redirige a una URL inexistente para forzar el 404 del navegador
function verAsistenciasAmbienteError() {
  // Opcional: una alerta antes de intentar la redirección
  alert('Funcionalidad de "Ver Asistencias" no disponible. Redirigiendo a una página de error 404 del navegador.');
  
  // Esto intentará cargar una URL que probablemente no existe en tu proyecto/servidor,
  // haciendo que el navegador muestre su página de "404 Not Found".
  window.location.href = '/no-existe-esta-pagina-para-simular-404'; 
  // Puedes usar cualquier URL que estés seguro que no existe.
  // Es importante que empiece con '/' para que sea una ruta absoluta desde la raíz de tu dominio.
}



// Llamar a la función cuando se cargue la página o cuando se muestre la sección
document.addEventListener('DOMContentLoaded', function() {
  // Si la sección de asistencias ambiente está visible al cargar
  if(document.getElementById('consultar-asistencias-ambiente-section').classList.contains('active-section')) {
    cargarAsistenciasAmbiente();
  }
  
  // También puedes llamarla cuando se haga clic en el menú lateral
  document.querySelector('[data-section="consultar-asistencias-ambiente"]').addEventListener('click', cargarAsistenciasAmbiente);
});

  // ==================== FUNCIONES UTILITARIAS ====================
  function showAlert(message, type) {
    const alertBox = document.createElement('div');
    alertBox.classList.add('custom-alert', type);
    alertBox.textContent = message;
    document.body.appendChild(alertBox);

    setTimeout(() => alertBox.classList.add('show'), 10);
    setTimeout(() => {
      alertBox.classList.remove('show');
      alertBox.addEventListener('transitionend', () => alertBox.remove());
    }, 3000);
  }





  // ==================== REGISTRO DE USUARIOS ====================
  const usuarioRolSelect = document.getElementById('usuarioRol');
  const fichaGroup = document.getElementById('fichaGroup');
  const coordinacionGroup = document.getElementById('coordinacionGroup');

  // Manejar campos condicionales
  if (usuarioRolSelect) {
  usuarioRolSelect.addEventListener('change', function() {
    const rol = this.value;
    
    // Resetear los campos condicionales
    fichaGroup.style.display = 'none';
    coordinacionGroup.style.display = 'none';
    
    // Mostrar los campos según el rol seleccionado
    if (rol === 'aprendiz') {
      fichaGroup.style.display = 'block';
      populateFichaSelects();
    } else if (rol === 'coordinador') {
      coordinacionGroup.style.display = 'block';
    }
  });
}

  function populateFichaSelects() {
    const selectFicha = document.getElementById('usuarioFicha');
    if (!selectFicha) return;
    
    selectFicha.innerHTML = '<option value="">-- Seleccione Ficha --</option>';
    fichas.forEach(ficha => {
      const option = document.createElement('option');
      option.value = ficha.numero;
      option.textContent = `${ficha.numero} - ${ficha.programa}`;
      selectFicha.appendChild(option);
    });
  }

  // Manejar envío del formulario
  const formRegistroUsuario = document.getElementById('form-registro-usuario');
 if (formRegistroUsuario) {
  formRegistroUsuario.addEventListener('submit', function(event) {
    event.preventDefault();
      
      const nuevoUsuario = {
        tipoDocumento: document.getElementById('usuarioTipoDocumento').value.trim(),
        documento: document.getElementById('usuarioDocumento').value.trim(),
        nombre: document.getElementById('usuarioNombre').value.trim(),
        email: document.getElementById('usuarioEmail').value.trim(),
        telefono: document.getElementById('usuarioTelefono').value.trim(),
        jornada: document.getElementById('usuarioJornada').value.trim(), // Campo general
        rol: document.getElementById('usuarioRol').value.trim(),
        ficha: document.getElementById('usuarioRol').value === 'aprendiz' 
          ? document.getElementById('usuarioFicha').value.trim() : null,
        coordinacion: document.getElementById('usuarioRol').value === 'coordinador' 
          ? document.getElementById('usuarioCoordinacion').value.trim() : null,
        estado: 'Activo'
      };

      // Validaciones
      if (usuarios.some(u => u.documento === nuevoUsuario.documento)) {
        showAlert('Error: El documento ya está registrado.', 'error');
        return;
      }

      if (nuevoUsuario.rol === 'aprendiz' && !nuevoUsuario.ficha) {
        showAlert('Error: Los aprendices deben tener una ficha asignada.', 'error');
        return;
      }

      // Guardar usuario
      usuarios.push(nuevoUsuario);
    localStorage.setItem('usuariosSena', JSON.stringify(usuarios));
    
    showAlert('¡Usuario registrado exitosamente!', 'success');
    this.reset();
    
    // No ocultar los campos condicionales aquí
    // El cambio de rol ya manejará la visibilidad
  });
}

  // ==================== CONSULTAR USUARIOS ====================
  function renderTablaUsuarios() {
    const tablaUsuariosBody = document.getElementById('consultarUsuarioTabla');
    if (!tablaUsuariosBody) return;
    
    tablaUsuariosBody.innerHTML = '';

    const searchTerm = document.getElementById('consultarUsuarioDocumento')?.value.toLowerCase() || '';
    const rolFilter = document.getElementById('consultarUsuarioRol')?.value || 'all';

    const filteredUsuarios = usuarios.filter(usuario => {
      const matchesSearch = usuario.documento.toLowerCase().includes(searchTerm) || 
                          usuario.nombre.toLowerCase().includes(searchTerm);
      const matchesRol = rolFilter === 'all' || usuario.rol === rolFilter;
      return matchesSearch && matchesRol;
    });

    if (filteredUsuarios.length === 0) {
      tablaUsuariosBody.innerHTML = '<tr><td colspan="7" class="no-data-message">No hay usuarios registrados.</td></tr>';
      return;
    }

    filteredUsuarios.forEach(usuario => {
      const row = tablaUsuariosBody.insertRow();
      row.insertCell().textContent = usuario.tipoDocumento;
      row.insertCell().textContent = usuario.documento;
      row.insertCell().textContent = usuario.nombre;
      row.insertCell().textContent = usuario.email;
      row.insertCell().textContent = usuario.telefono;
      row.insertCell().textContent = usuario.jornada; // Mostrar jornada
      row.insertCell().textContent = usuario.rol;
      row.insertCell().textContent = usuario.ficha || 'N/A';
      row.insertCell().textContent = usuario.coordinacion || 'N/A';
      row.insertCell().textContent = usuario.estado;

      const accionesCell = row.insertCell();
      const deleteButton = document.createElement('button');
      deleteButton.textContent = 'Eliminar';
      deleteButton.classList.add('btn', 'danger-btn');
      deleteButton.addEventListener('click', () => {
        if (confirm(`¿Eliminar al usuario ${usuario.nombre}?`)) {
          usuarios = usuarios.filter(u => u.documento !== usuario.documento);
          localStorage.setItem('usuariosSena', JSON.stringify(usuarios));
          renderTablaUsuarios();
          showAlert('Usuario eliminado.', 'success');
        }
      });
      accionesCell.appendChild(deleteButton);
    });
  }

  // Eventos para filtros de consulta
  document.getElementById('consultarUsuarioDocumento')?.addEventListener('input', renderTablaUsuarios);
  document.getElementById('consultarUsuarioRol')?.addEventListener('change', renderTablaUsuarios);

// ==================== CONSULTAR ASISTENCIAS SEDE ====================
function renderAsistenciasSede() {
  const tabla = document.getElementById('consultarAsistenciaSedeTabla');
  if (!tabla) return;

  // Obtener valores de los filtros
  const filtroDoc = document.getElementById('consultarAsistenciaSedeDocumento').value.toLowerCase();
  const filtroRol = document.getElementById('consultarAsistenciaSedeRol').value;
  const fechaInicio = document.getElementById('consultarAsistenciaSedeFechaInicio').value;
  const fechaFin = document.getElementById('consultarAsistenciaSedeFechaFin').value;
  const horaInicio = document.getElementById('consultarAsistenciaSedeHoraIngreso').value;
  const horaSalida = document.getElementById('consultarAsistenciaSedeHoraSalida').value;

  const filtradas = asistenciasSede.filter(asistencia => {
    // Filtro por documento/nombre
    const cumpleDoc = asistencia.documento.toLowerCase().includes(filtroDoc) || 
                     asistencia.nombre.toLowerCase().includes(filtroDoc);
    
    // Filtro por rol
    const cumpleRol = filtroRol === 'all' || asistencia.rol === filtroRol;
    
    // Filtro por fecha
    const cumpleFecha = (!fechaInicio || asistencia.fecha >= fechaInicio) && 
                       (!fechaFin || asistencia.fecha <= fechaFin);
    
    // Filtro por hora ingreso
    const cumpleHoraIngreso = !horaInicio || asistencia.horaIngreso >= horaInicio;
    
    // Filtro por hora salida
    const cumpleHoraSalida = !horaSalida || 
                            (asistencia.horaSalida && asistencia.horaSalida <= horaSalida) || 
                            (!asistencia.horaSalida && horaSalida === '');

    return cumpleDoc && cumpleRol && cumpleFecha && cumpleHoraIngreso && cumpleHoraSalida;
  });

  tabla.innerHTML = filtradas.length > 0 
    ? filtradas.map(asistencia => `
        <tr>
          <td>${asistencia.documento}</td>
          <td>${asistencia.nombre}</td>
          <td>${asistencia.rol}</td>
          <td>${asistencia.fecha}</td>
          <td>${asistencia.horaIngreso}</td>
          <td>${asistencia.horaSalida || '--'}</td>
        </tr>
      `).join('')
    : '<tr><td colspan="6" class="no-data-message">No hay registros</td></tr>';
}

// Agrega esto en tu DOMContentLoaded
document.getElementById('consultarAsistenciaSedeDocumento')?.addEventListener('input', renderAsistenciasSede);
document.getElementById('consultarAsistenciaSedeRol')?.addEventListener('change', renderAsistenciasSede);
document.getElementById('consultarAsistenciaSedeFechaInicio')?.addEventListener('change', renderAsistenciasSede);
document.getElementById('consultarAsistenciaSedeFechaFin')?.addEventListener('change', renderAsistenciasSede);
document.getElementById('consultarAsistenciaSedeHoraIngreso')?.addEventListener('change', renderAsistenciasSede);
document.getElementById('consultarAsistenciaSedeHoraSalida')?.addEventListener('change', renderAsistenciasSede);

// Y actualiza el listener del menú para que llame a renderAsistenciasSede
document.querySelector('li[data-section="consultar-asistencias-sede"]')?.addEventListener('click', () => {
  renderAsistenciasSede();
});

// ==================== NAVEGACIÓN ====================
  document.querySelectorAll('#menu > li[data-section]').forEach(item => {
    item.addEventListener('click', function() {
      // Remover clases activas de todas las secciones y elementos del menú
      document.querySelectorAll('.content-section').forEach(sec => {
        sec.classList.remove('active-section');
      });
      document.querySelectorAll('#menu > li').forEach(li => {
        li.classList.remove('active');
      });

      // Añadir clases activas al elemento actual del menú y su sección correspondiente
      this.classList.add('active');
      const sectionId = this.getAttribute('data-section') + '-section';
      document.getElementById(sectionId).classList.add('active-section');

      // Agrega estas condiciones para renderizar las secciones correspondientes
      if (sectionId === 'consultar-usuarios-section') {
        renderTablaUsuarios();
      } else if (sectionId === 'consultar-asistencias-sede-section') {
        renderAsistenciasSede();
        document.getElementById('consultarAsistenciaSedeDocumento')?.addEventListener('input', renderAsistenciasSede);
        document.getElementById('consultarAsistenciaSedeFecha')?.addEventListener('change', renderAsistenciasSede);
        document.getElementById('consultarAsistenciaSedeHoraEntrada')?.addEventListener('change', renderAsistenciasSede);
        document.getElementById('consultarAsistenciaSedeHoraSalida')?.addEventListener('change', renderAsistenciasSede);
      } else if (sectionId === 'consultar-asistencias-ambiente-section') {
        cargarAsistenciasAmbiente();
        document.getElementById('filtroFichaAmbiente')?.addEventListener('input', cargarAsistenciasAmbiente);
        document.getElementById('filtroJornadaAmbiente')?.addEventListener('change', cargarAsistenciasAmbiente);
        document.getElementById('filtroCoordinacionAmbiente')?.addEventListener('change', cargarAsistenciasAmbiente);
      } else if (sectionId === 'gestionar-huellas-section') {
  cargarGestionarHuellas();
  const filtroDocInput = document.getElementById('filtroDocumentoHuella');
  if (filtroDocInput) {
    filtroDocInput.addEventListener('input', cargarGestionarHuellas);
  }
} else if (sectionId === 'registro-actividad-section') {
        cargarRegistroActividad();
        document.getElementById('registroActividadFechaInicio')?.addEventListener('change', cargarRegistroActividad);
        document.getElementById('registroActividadFechaFin')?.addEventListener('change', cargarRegistroActividad);
      } else if (sectionId === 'perfil-section') { // ¡AHORA SÍ, LLAMADA A CARGAR PERFIL!
        cargarMiPerfil();
      }
      // Asegúrate de que tienes una sección con data-section="inicio" y su respectiva sectionId "inicio-section"
      // Si "inicio" solo muestra contenido estático, no necesita una función de carga.
    });
  });


  

  // ==================== INICIALIZACIÓN ====================
  // Simular click en "Inicio" al cargar
 document.querySelector('li[data-section="consultar-asistencias-sede"]')?.addEventListener('click', () => {
  renderAsistenciasSede();

  document.getElementById('filtroDocumentoHuella')?.addEventListener('input', cargarGestionarHuellas);


});
  
});