// logica.js

document.addEventListener('DOMContentLoaded', () => {
  // --- Selectores de elementos del layout principal ---
  const toggleMenuBtn = document.getElementById('toggleMenuBtn');
  const sidebar = document.querySelector('.sidebar');
  const body = document.body;
  const userMenuBtn = document.getElementById('userMenuBtn');
  const userDropdown = document.getElementById('userDropdown');
  const logoutBtn = document.getElementById('logoutBtn');

  // Inicia con el menú abierto por defecto
  if (sidebar) {
    sidebar.classList.add('active');
    body.classList.remove('menu-closed');
    toggleMenuBtn.setAttribute('aria-expanded', 'true');
  }

  // --- Manejo del menú lateral ---
  if (toggleMenuBtn) {
    toggleMenuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('active');
      body.classList.toggle('menu-closed');
      const isExpanded = sidebar.classList.contains('active');
      toggleMenuBtn.setAttribute('aria-expanded', isExpanded);
    });
  }

  // --- Manejo del menú de usuario (dropdown) ---
  if (userMenuBtn) {
    userMenuBtn.addEventListener('click', () => {
      const isExpanded = userDropdown.classList.toggle('active');
      userMenuBtn.setAttribute('aria-expanded', isExpanded);
    });
    // Cerrar dropdown si se hace clic fuera
    document.addEventListener('click', (event) => {
      if (!userMenuBtn.contains(event.target) && !userDropdown.contains(event.target)) {
        userDropdown.classList.remove('active');
        userMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // --- Funcionalidad de Cerrar Sesión ---
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('userName');
      localStorage.removeItem('userProfile'); // Limpiar datos de perfil
      window.location.href = 'login.html'; // Redirigir a la página de login
    });
  }

  // --- Navegación entre secciones (menú principal) ---
  const mainMenuItems = document.querySelectorAll('#menu > li[data-section]');
  const contentSections = document.querySelectorAll('.content-section');

  mainMenuItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetSectionId = item.dataset.section + '-section';

      // Remover 'active' de todos los ítems del menú y secciones
      mainMenuItems.forEach(li => li.classList.remove('active'));
      contentSections.forEach(section => section.classList.remove('active-section'));

      // Añadir 'active' al ítem del menú y sección clicada
      item.classList.add('active');
      const targetSection = document.getElementById(targetSectionId);
      if (targetSection) {
        targetSection.classList.add('active-section');
        // Si la sección es la de perfil, cargar los datos
        if (targetSectionId === 'perfil-section') {
          loadUserProfile();
        }
        // Si la sección es de consulta de invitados, renderizar la tabla
        if (targetSectionId === 'consultar-invitados-section') {
            renderConsultarInvitadosTable(invitadosData); // Renderiza todos los invitados al hacer clic
        }
        // Si la sección es de historial manual, renderizar la tabla
        if (targetSectionId === 'historial-manual-section') {
            renderHistorialRegistroManualTabla(registroManualData);
        }
      }
    });
  });

  // --- Datos de simulación (se reemplazarían por llamadas a una API) ---

  // Datos para Consultar Invitados
  let invitadosData = [
    { fecha: '2025-06-15', nombre: 'Carlos Ruiz', documento: '1023456789', personaVisitada: 'Juan Pérez', motivo: 'Reunión de proyecto', horaEntrada: '09:00', horaSalida: '10:30' },
    { fecha: '2025-06-15', nombre: 'Marta Díaz', documento: '1098765432', personaVisitada: 'María García', motivo: 'Entrega de documentos', horaEntrada: '11:15', horaSalida: '' },
    { fecha: '2025-06-14', nombre: 'Luis Flores', documento: '987654321', personaVisitada: 'Departamento de TI', motivo: 'Soporte técnico', horaEntrada: '14:00', horaSalida: '15:45' },
    // Más datos de ejemplo...
  ];

  // Datos para Registro Manual de Ingreso/Salida
  let registroManualData = [
    { fecha: '2025-06-16', hora: '08:05', documento: '1001001001', nombre: 'Pedro Ramírez', tipoMovimiento: 'Ingreso', motivo: 'Falla en lector de huella' },
    { fecha: '2025-06-16', hora: '17:30', documento: '1001001001', nombre: 'Pedro Ramírez', tipoMovimiento: 'Salida', motivo: 'Lector de huella no funciona' },
    { fecha: '2025-06-15', hora: '09:10', documento: '2002002002', nombre: 'Laura Vélez', tipoMovimiento: 'Ingreso', motivo: 'Problemas biométricos' },
    // Más datos de ejemplo...
  ];


  // --- Funcionalidad: Consultar Invitados ---
  const consultarInvitadosNombreInput = document.getElementById('consultarInvitadosNombre');
  const consultarInvitadosDocumentoInput = document.getElementById('consultarInvitadosDocumento');
  const consultarInvitadosFechaInput = document.getElementById('consultarInvitadosFecha');
  const consultarInvitadosAplicarFiltroBtn = document.getElementById('consultarInvitadosAplicarFiltroBtn');
  const consultarInvitadosTableBody = document.querySelector('#consultarInvitadosTabla tbody');

  function renderConsultarInvitadosTable(data) {
    if (!consultarInvitadosTableBody) return;
    consultarInvitadosTableBody.innerHTML = ''; // Limpiar tabla

    if (data.length === 0) {
      const noDataRow = document.createElement('tr');
      noDataRow.innerHTML = `<td colspan="7" class="no-data-message">No se encontraron invitados.</td>`;
      consultarInvitadosTableBody.appendChild(noDataRow);
      return;
    }

    data.forEach(item => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${item.fecha}</td>
        <td>${item.nombre}</td>
        <td>${item.documento}</td>
        <td>${item.personaVisitada}</td>
        <td>${item.motivo}</td>
        <td>${item.horaEntrada}</td>
        <td>${item.horaSalida || 'N/A'}</td>
      `;
      consultarInvitadosTableBody.appendChild(row);
    });
  }

  function filterAndRenderConsultarInvitados() {
    const nombreFilter = consultarInvitadosNombreInput.value.toLowerCase().trim();
    const documentoFilter = consultarInvitadosDocumentoInput.value.toLowerCase().trim();
    const fechaFilter = consultarInvitadosFechaInput.value; // Formato YYYY-MM-DD

    const filteredData = invitadosData.filter(item => {
      const matchesNombre = nombreFilter === '' || item.nombre.toLowerCase().includes(nombreFilter);
      const matchesDocumento = documentoFilter === '' || item.documento.toLowerCase().includes(documentoFilter);
      const matchesFecha = fechaFilter === '' || item.fecha === fechaFilter;
      return matchesNombre && matchesDocumento && matchesFecha;
    });

    renderConsultarInvitadosTable(filteredData);
  }

  if (consultarInvitadosAplicarFiltroBtn) {
    consultarInvitadosAplicarFiltroBtn.addEventListener('click', filterAndRenderConsultarInvitados);
  }
  if (consultarInvitadosNombreInput) {
    consultarInvitadosNombreInput.addEventListener('keyup', filterAndRenderConsultarInvitados);
  }
  if (consultarInvitadosDocumentoInput) {
    consultarInvitadosDocumentoInput.addEventListener('keyup', filterAndRenderConsultarInvitados);
  }
  if (consultarInvitadosFechaInput) {
    consultarInvitadosFechaInput.addEventListener('change', filterAndRenderConsultarInvitados);
  }

  // --- NUEVA LÍNEA AGREGADA: Renderizar la tabla de consulta de invitados al cargar la página ---
  // Esto asegura que la tabla se muestre incluso si la sección ya es activa por defecto en el HTML.
  renderConsultarInvitadosTable(invitadosData);


  // --- Funcionalidad: Registrar Nuevo Invitado (AJUSTADA) ---
  const formRegistro = document.getElementById('form-registro');
  const motivoSelect = document.getElementById('motivo');
  const detalleMotivoGroup = document.getElementById('detalle-motivo-group');
  const detalleMotivoTextarea = document.getElementById('detalle-motivo');

  if (motivoSelect) {
    motivoSelect.addEventListener('change', () => {
      if (motivoSelect.value === 'Otro') {
        detalleMotivoGroup.style.display = 'block';
        detalleMotivoTextarea.setAttribute('required', 'true');
      } else {
        detalleMotivoGroup.style.display = 'none';
        detalleMotivoTextarea.removeAttribute('required');
        detalleMotivoTextarea.value = ''; // Limpiar si se oculta
      }
    });
  }

  if (formRegistro) {
    formRegistro.addEventListener('submit', (e) => {
      e.preventDefault();

      const nombre = document.getElementById('nombre').value.trim();
      const tipoDocumento = document.getElementById('tipo-documento').value;
      const documento = document.getElementById('documento').value.trim();
      const fechaVisitaRaw = document.getElementById('fecha-visita').value; // datetime-local
      const motivo = motivoSelect.value;
      const detalleMotivo = (motivo === 'Otro' ? detalleMotivoTextarea.value.trim() : '');
      const observaciones = document.getElementById('observaciones').value.trim();

      // Desglosar fechaVisitaRaw en fecha y hora para el objeto de datos
      const [fecha, horaEntrada] = fechaVisitaRaw.split('T');

      // Validaciones adicionales (además del 'required' en HTML)
      if (!nombre || !tipoDocumento || !documento || !fechaVisitaRaw || !motivo || (motivo === 'Otro' && !detalleMotivo)) {
          alert('Por favor, complete todos los campos obligatorios para registrar al invitado.');
          return;
      }

      const nuevoInvitado = {
        fecha: fecha, // Solo la fecha
        nombre: nombre,
        documento: documento, // Se asume que este es el principal para la tabla de consulta
        tipoDocumento: tipoDocumento, // Nuevo campo
        personaVisitada: 'N/A', // Este campo no está en el nuevo formulario de registro, puedes añadirlo o dejarlo como N/A
        motivo: motivo + (detalleMotivo ? ` (${detalleMotivo})` : ''), // Combinar motivo y detalle si existe
        horaEntrada: horaEntrada, // Solo la hora
        horaSalida: 'N/A', // No está en este formulario, se puede añadir después si aplica
        observaciones: observaciones
      };

      invitadosData.push(nuevoInvitado); // Añadir al array de datos de simulación
      // Aquí iría la lógica para enviar al servidor/API

      alert('Invitado registrado exitosamente: ' + nuevoInvitado.nombre);
      formRegistro.reset(); // Limpiar el formulario
      detalleMotivoGroup.style.display = 'none'; // Ocultar detalle de motivo al resetear
      detalleMotivoTextarea.value = '';

      // Volver a renderizar la tabla de consulta de invitados si es visible
      if (document.getElementById('consultar-invitados-section').classList.contains('active-section')) {
        renderConsultarInvitadosTable(invitadosData);
      }
    });
  }


// --- Funcionalidad: Registro Manual de Ingreso/Salida (FORMULARIO) ---
const registroManualForm = document.getElementById('registroManualForm');
 
if (registroManualForm) {
  registroManualForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nuevoRegistro = {
      documento: document.getElementById('regManDocumento').value.trim(),
      nombre: document.getElementById('regManNombreCompleto').value.trim(),
      tipoMovimiento: document.getElementById('regManTipoMovimiento').value,
      fecha: document.getElementById('regManFecha').value,
      hora: document.getElementById('regManHora').value,
      motivo: document.getElementById('regManMotivo').value.trim()
    };

    if (nuevoRegistro.documento && nuevoRegistro.nombre && nuevoRegistro.tipoMovimiento &&
        nuevoRegistro.fecha && nuevoRegistro.hora) {
      
      // --- INICIO DE LA SIMULACIÓN DE REDIRECCIÓN A PÁGINA 500 ---
      // Opción 1: Simular 500 error en el 30% de los casos (cambia el 0.3 para más/menos probabilidad)
      if (Math.random() < 0.3) { 
        console.error('Simulando Error 500: Redirigiendo a 500.html'); // Para ver en la consola
        window.location.href = '500.html'; // <--- CAMBIO CLAVE AQUÍ
        return; // Detiene la ejecución para no procesar el registro
      }

      // Opción 2 (alternativa/adicional): Simular 500 si el motivo es "Error del Sistema" (por ejemplo)
      /*
      if (nuevoRegistro.motivo.toLowerCase().includes('error del sistema')) {
          console.error('Simulando Error 500: Redirigiendo a 500.html');
          window.location.href = '500.html'; // <--- CAMBIO CLAVE AQUÍ
          return;
      }
      */
      // --- FIN DE LA SIMULACIÓN DE REDIRECCIÓN A PÁGINA 500 ---

      registroManualData.push(nuevoRegistro); // Añadir al array de datos de simulación
      // Aquí iría la lógica para enviar al servidor/API

      alert('Registro manual guardado exitosamente para ' + nuevoRegistro.nombre);
      registroManualForm.reset(); // Limpiar el formulario
      // Si la sección de historial manual es visible, actualiza la tabla
      if (document.getElementById('historial-manual-section').classList.contains('active-section')) {
          renderHistorialRegistroManualTabla(registroManualData);
      }
    } else {
      alert('Por favor, complete todos los campos obligatorios para el registro manual.');
    }
  });
}


  // --- Funcionalidad: Historial de Registros Manuales (NUEVA SECCIÓN) ---
  const historialRegManDocumentoInput = document.getElementById('historialRegManDocumento');
  const historialRegManFechaInput = document.getElementById('historialRegManFecha');
  const historialRegManAplicarFiltroBtn = document.getElementById('historialRegManAplicarFiltroBtn');
  const historialRegistroManualTablaBody = document.querySelector('#historialRegistroManualTabla tbody');


  function renderHistorialRegistroManualTabla(data) {
    if (!historialRegistroManualTablaBody) return;
    historialRegistroManualTablaBody.innerHTML = ''; // Limpiar tabla

    if (data.length === 0) {
      const noDataRow = document.createElement('tr');
      noDataRow.innerHTML = `<td colspan="6" class="no-data-message">No hay registros manuales.</td>`;
      historialRegistroManualTablaBody.appendChild(noDataRow);
      return;
    }

    data.forEach(item => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${item.fecha}</td>
        <td>${item.hora}</td>
        <td>${item.documento}</td>
        <td>${item.nombre}</td>
        <td><span class="status-badge ${item.tipoMovimiento === 'Ingreso' ? 'status-green' : 'status-red'}">${item.tipoMovimiento}</span></td>
        <td>${item.motivo || 'N/A'}</td>
      `;
      historialRegistroManualTablaBody.appendChild(row);
    });
  }

  function filterAndRenderHistorialRegistroManual() {
    const documentoFilter = historialRegManDocumentoInput.value.toLowerCase().trim();
    const fechaFilter = historialRegManFechaInput.value; // Formato YYYY-MM-DD

    const filteredData = registroManualData.filter(item => {
      const matchesDocumento = documentoFilter === '' || item.documento.toLowerCase().includes(documentoFilter);
      const matchesFecha = fechaFilter === '' || item.fecha === fechaFilter;
      return matchesDocumento && matchesFecha;
    });

    renderHistorialRegistroManualTabla(filteredData);
  }

  if (historialRegManAplicarFiltroBtn) {
    historialRegManAplicarFiltroBtn.addEventListener('click', filterAndRenderHistorialRegistroManual);
  }
  if (historialRegManDocumentoInput) {
    historialRegManDocumentoInput.addEventListener('keyup', filterAndRenderHistorialRegistroManual);
  }
  if (historialRegManFechaInput) {
    historialRegManFechaInput.addEventListener('change', filterAndRenderHistorialRegistroManual);
  }


  // --- Funcionalidad: Mi Perfil ---
  const profileNameSpan = document.getElementById('miPerfilNombre');
  const profileEmailSpan = document.getElementById('miPerfilEmail');
  const profileRoleSpan = document.getElementById('miPerfilRol');
  const profileFichaSpan = document.getElementById('miPerfilFicha');
  const editProfileBtn = document.getElementById('miPerfilEditarBtn');

  /**
   * Carga y muestra los datos del perfil del usuario desde localStorage.
   */
  function loadUserProfile() {
    const userProfile = JSON.parse(localStorage.getItem('userProfile'));
    if (userProfile) {
      profileNameSpan.textContent = userProfile.fullName || 'N/A';
      profileEmailSpan.textContent = userProfile.email || 'N/A';
      profileRoleSpan.textContent = userProfile.role || 'N/A';
      profileFichaSpan.textContent = userProfile.ficha || 'N/A';
    } else {
      // Manejar caso donde no hay datos de perfil
      profileNameSpan.textContent = 'No disponible';
      profileEmailSpan.textContent = 'No disponible';
      profileRoleSpan.textContent = 'No disponible';
      profileFichaSpan.textContent = 'No disponible';
    }
  }

  // Event listener para el botón de editar perfil (aquí iría la lógica de edición)
  if (editProfileBtn) {
    editProfileBtn.addEventListener('click', () => {
      alert('Funcionalidad de editar perfil aún no implementada.');
      // Aquí podrías redirigir a un formulario de edición o mostrar un modal
    });
  }

  // Cargar perfil al inicio si la sección de perfil es la activa por defecto o al cambiar a ella
  // NOTA: La sección activa al inicio se maneja en el HTML con 'active-section'.
  // Si necesitas que el perfil se cargue siempre que el DOM esté listo y el usuario esté logueado,
  // puedes llamar a loadUserProfile() aquí directamente.
  if (document.getElementById('perfil-section') && document.getElementById('perfil-section').classList.contains('active-section')) {
    loadUserProfile();
  }


  // --- Inicialización: Asegurar que la primera sección activa se renderice al cargar ---
  // Este bloque ya intenta simular un clic en la sección activa al inicio.
  // Sin embargo, para la tabla de 'Consultar Invitados', hemos añadido una llamada directa.
  const initialActiveMenuItem = document.querySelector('#menu > li.active[data-section]');
  if (initialActiveMenuItem) {
    // Si la sección activa inicial es el historial manual, asegúrate de renderizarla
    if (initialActiveMenuItem.dataset.section === 'historial-manual') {
        renderHistorialRegistroManualTabla(registroManualData);
    }
    // Para otras secciones (como 'perfil'), la lógica de carga ya está en el manejador de clics o se llama directamente.
    // La simulación de clic es útil para activar los estilos de 'active' y asegurar que la lógica general de cambio de sección se ejecute.
    // initialActiveMenuItem.click(); // No es estrictamente necesario para la tabla de invitados ahora que la llamamos directamente.
  }
});