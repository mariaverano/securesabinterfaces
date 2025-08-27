// logica.js

  function mostrarOtrasJustificaciones() {
    const selectMotivo = document.getElementById('descripcionSolicitud');
    const otrasJustificacionesGroup = document.getElementById('otrasJustificacionesGroup');
    const otrasJustificacionesInput = document.getElementById('otrasJustificaciones');

    if (selectMotivo.value === 'Otras') {
      otrasJustificacionesGroup.style.display = 'block';
      otrasJustificacionesInput.setAttribute('required', 'true'); // Hacer el campo requerido si se selecciona "Otras"
    } else {
      otrasJustificacionesGroup.style.display = 'none';
      otrasJustificacionesInput.removeAttribute('required');
      otrasJustificacionesInput.value = ''; // Limpiar el contenido si se oculta
    }
  }


document.addEventListener('DOMContentLoaded', () => {
  // --- Selectores de elementos del layout principal ---
  const toggleMenuBtn = document.getElementById('toggleMenuBtn');
  const sidebar = document.querySelector('.sidebar');
  const body = document.body;
  const userMenuBtn = document.getElementById('userMenuBtn');
  const userDropdown = document.getElementById('userDropdown');
  const logoutBtn = document.getElementById('logoutBtn');

  // Inicia con el menú abierto
  if (sidebar) {
    sidebar.classList.add('active');
    body.classList.remove('menu-closed');
    toggleMenuBtn.setAttribute('aria-expanded', 'true');
  }


  // Inicializar Select2 en el campo de competencia para selección múltiple
if ($('#competenciaJustificacion').length) { // Asegura que el elemento existe antes de inicializar
  $('#competenciaJustificacion').select2({
    placeholder: "Seleccione una o más competencias", // Texto que se muestra antes de seleccionar
    allowClear: true // Permite deseleccionar todas las opciones
  });
}


  // --- Selectores para la sección de Consulta Asistencia ---
  const mainMenuItems = document.querySelectorAll('#menu > li[data-section]'); // Solo los ítems del menú principal
  const asistenciaSection = document.getElementById('asistencia-section');

  // --- Otros elementos del formulario de Asistencia ---
  const nombreCompetenciaInput = document.getElementById('nombreCompetencia');
  const fechaAsistenciaInput = document.getElementById('fechaAsistencia');
  const aplicarFiltroBtn = document.getElementById('aplicarFiltroBtn');
  const asistenciaTableBody = document.querySelector('#asistenciaTable tbody');

  // --- Selectores para la sección de Perfil ---
  const perfilSection = document.getElementById('perfil-section');
  const profileNameSpan = document.getElementById('profileName');
  const profileEmailSpan = document.getElementById('profileEmail');
  const profileRoleSpan = document.getElementById('profileRole');
  const profileFichaSpan = document.getElementById('profileFicha');
  const editProfileBtn = document.getElementById('editProfileBtn');

  // --- Selectores para la sección de Radicar Solicitud ---
  const radicarSolicitudSection = document.getElementById('radicar-solicitud-section');
  const solicitudForm = document.getElementById('solicitudForm');
  const documentoIdentidadInput = document.getElementById('documentoIdentidad');
  const fechaSolicitudInput = document.getElementById('fechaSolicitud'); // Input manual
  const fechaInasistenciaInput = document.getElementById('fechaInasistencia');
  const competenciaJustificacionInput = document.getElementById('competenciaJustificacion');
  const descripcionSolicitudTextarea = document.getElementById('descripcionSolicitud');
  const evidenciaInput = document.getElementById('evidencia');

  // --- Selectores para la sección de Historial de Justificaciones ---
  const historialJustificacionesSection = document.getElementById('historial-justificaciones-section');
  const historialJustificacionesTableBody = document.querySelector('#historialJustificacionesTable tbody');
  const historialCompetenciaInput = document.getElementById('historialCompetencia');
  const historialFechaInput = document.getElementById('historialFecha');
  const aplicarFiltroHistorialBtn = document.getElementById('aplicarFiltroHistorialBtn');

  // Datos de justificaciones (simulados o cargados de localStorage).
  let justificacionesData = JSON.parse(localStorage.getItem('justificaciones')) || [];

  // ELIMINADO: const tipoSolicitudSelect = document.getElementById('tipoSolicitud'); (Ya no es necesario)
  const fechaFinGroup = document.getElementById('fechaFinGroup'); // Se mantiene si se usa en otra parte, pero no para tipoSolicitud

  // --- Datos de Asistencia (MOCK DATA) ---
  const asistenciaData = [
    // Competencia: Desarrollo Frontend
  { fecha: '2025-06-03', competencia: 'Algoritmos I', instructor: 'Carlos Pérez', estado: 'presente' },
  { fecha: '2025-06-05', competencia: 'Algoritmos I', instructor: 'Carlos Pérez', estado: 'presente' },
  { fecha: '2025-06-07', competencia: 'Algoritmos I', instructor: 'Carlos Pérez', estado: 'ausente' },
  { fecha: '2025-06-10', competencia: 'Algoritmos I', instructor: 'Carlos Pérez', estado: 'presente' },
  { fecha: '2025-06-12', competencia: 'Algoritmos I', instructor: 'Carlos Pérez', estado: 'justificada' },
  { fecha: '2025-06-15', competencia: 'Algoritmos I', instructor: 'Carlos Pérez', estado: 'presente' },
  { fecha: '2025-06-17', competencia: 'Algoritmos I', instructor: 'Carlos Pérez', estado: 'presente' },
  { fecha: '2025-06-19', competencia: 'Algoritmos I', instructor: 'Carlos Pérez', estado: 'ausente' },

  // Competencia: Bases de Datos
  { fecha: '2025-06-04', competencia: 'Bases de Datos', instructor: 'Ana Martínez', estado: 'presente' },
  { fecha: '2025-06-06', competencia: 'Bases de Datos', instructor: 'Ana Martínez', estado: 'ausente' },
  { fecha: '2025-06-08', competencia: 'Bases de Datos', instructor: 'Ana Martínez', estado: 'presente' },
  { fecha: '2025-06-11', competencia: 'Bases de Datos', instructor: 'Ana Martínez', estado: 'justificada' },
  { fecha: '2025-06-13', competencia: 'Bases de Datos', instructor: 'Ana Martínez', estado: 'presente' },
  { fecha: '2025-06-16', competencia: 'Bases de Datos', instructor: 'Ana Martínez', estado: 'presente' },
  { fecha: '2025-06-18', competencia: 'Bases de Datos', instructor: 'Ana Martínez', estado: 'ausente' },
  { fecha: '2025-06-20', competencia: 'Bases de Datos', instructor: 'Ana Martínez', estado: 'presente' },

    // Competencia: Ingeniería I (antes Programación Backend)
  { fecha: '2025-06-03', competencia: 'Ingeniería I', instructor: 'Luis Ramírez', estado: 'presente' },
  { fecha: '2025-06-05', competencia: 'Ingeniería I', instructor: 'Luis Ramírez', estado: 'ausente' },
  { fecha: '2025-06-07', competencia: 'Ingeniería I', instructor: 'Luis Ramírez', estado: 'presente' },
  { fecha: '2025-06-09', competencia: 'Ingeniería I', instructor: 'Luis Ramírez', estado: 'justificada' },
  { fecha: '2025-06-11', competencia: 'Ingeniería I', instructor: 'Luis Ramírez', estado: 'presente' },
  { fecha: '2025-06-14', competencia: 'Ingeniería I', instructor: 'Luis Ramírez', estado: 'presente' },
  { fecha: '2025-06-16', competencia: 'Ingeniería I', instructor: 'Luis Ramírez', estado: 'ausente' },
  { fecha: '2025-06-18', competencia: 'Ingeniería I', instructor: 'Luis Ramírez', estado: 'presente' },

  // Competencia: Arquitectura I (antes Diseño UX/UI)
  { fecha: '2025-06-04', competencia: 'Arquitectura I', instructor: 'Laura Gómez', estado: 'presente' },
  { fecha: '2025-06-06', competencia: 'Arquitectura I', instructor: 'Laura Gómez', estado: 'ausente' },
  { fecha: '2025-06-08', competencia: 'Arquitectura I', instructor: 'Laura Gómez', estado: 'presente' },
  { fecha: '2025-06-10', competencia: 'Arquitectura I', instructor: 'Daniel Ruiz', estado: 'justificada' },
  { fecha: '2025-06-12', competencia: 'Arquitectura I', instructor: 'Daniel Ruiz', estado: 'presente' },
  { fecha: '2025-06-14', competencia: 'Arquitectura I', instructor: 'Daniel Ruiz', estado: 'presente' },
  { fecha: '2025-06-17', competencia: 'Arquitectura I', instructor: 'Mario Páez', estado: 'ausente' },
  { fecha: '2025-06-19', competencia: 'Arquitectura I', instructor: 'Mario Páez', estado: 'presente' }
  ];


// FUNCION DE JUSTIFICACIÓN MUESTRA CUADRO PARA INSERTAR TEXTO//



  /**
   * Renderiza la tabla de asistencia con los datos proporcionados.
   * @param {Array<Object>} data - Array de objetos de asistencia.
   */
  function renderAsistenciaTable(data) {
    if (!asistenciaTableBody) return;

    asistenciaTableBody.innerHTML = ''; // Limpiar la tabla

    if (data.length === 0) {
      const noDataRow = document.createElement('tr');
      const noDataCell = document.createElement('td');
      noDataCell.colSpan = 4;
      noDataCell.textContent = 'No hay datos de asistencia para mostrar.';
      noDataCell.style.textAlign = 'center';
      noDataCell.style.padding = '20px';
      noDataRow.appendChild(noDataCell);
      asistenciaTableBody.appendChild(noDataRow);
      return;
    }

    data.forEach(item => {
      const row = document.createElement('tr');

      const fechaCell = document.createElement('td');
      fechaCell.textContent = item.fecha;
      row.appendChild(fechaCell);

      const competenciaCell = document.createElement('td');
      competenciaCell.textContent = item.competencia;
      row.appendChild(competenciaCell);

      // Nueva columna: Instructor
      const instructorCell = document.createElement('td');
      instructorCell.textContent = item.instructor || 'N/A';
      row.appendChild(instructorCell);

      const estadoCell = document.createElement('td');
      const estadoSpan = document.createElement('span');
      estadoSpan.classList.add('estado-asistencia', item.estado); // Añade clase según el estado

      let iconClass = '';
      let textContent = '';
      switch (item.estado) {
        case 'presente':
          iconClass = 'fa-check-circle';
          textContent = 'Presente';
          break;
        case 'ausente':
          iconClass = 'fa-times-circle';
          textContent = 'Ausente';
          break;
        case 'justificada':
          iconClass = 'fa-info-circle';
          textContent = 'Justificada';
          break;
        default:
          iconClass = 'fa-question-circle'; // Icono por defecto si el estado no coincide
          textContent = 'Desconocido';
      }

      const icon = document.createElement('i');
      icon.classList.add('fas', iconClass);
      icon.setAttribute('aria-hidden', 'true'); // Para accesibilidad

      estadoSpan.appendChild(icon);
      estadoSpan.appendChild(document.createTextNode(` ${textContent}`)); // Espacio antes del texto
      estadoCell.appendChild(estadoSpan);
      row.appendChild(estadoCell);

      asistenciaTableBody.appendChild(row);
    });
  }

  /**
   * Filtra los datos de asistencia basados en los valores de los inputs de filtro
   * y luego renderiza la tabla con los resultados filtrados.
   */
  function filterAndRenderAsistenciaTable() {
    const nombreCompetenciaFilter = nombreCompetenciaInput.value.toLowerCase().trim();
    const fechaAsistenciaFilter = fechaAsistenciaInput.value; // Formato YYYY-MM-DD

    const filteredData = asistenciaData.filter(item => {
      const matchesCompetencia = nombreCompetenciaFilter === '' || item.competencia.toLowerCase().includes(nombreCompetenciaFilter);
      const matchesFecha = fechaAsistenciaFilter === '' || item.fecha === fechaAsistenciaFilter;
      return matchesCompetencia && matchesFecha;
    });

    renderAsistenciaTable(filteredData);
  }

  // Event listener para el botón "Aplicar Filtro"
  if (aplicarFiltroBtn) {
    aplicarFiltroBtn.addEventListener('click', filterAndRenderAsistenciaTable);
  }

  // Opcional: Filtrar mientras se escribe o cambia la fecha (para una experiencia más dinámica)
  if (nombreCompetenciaInput) {
    nombreCompetenciaInput.addEventListener('keyup', filterAndRenderAsistenciaTable);
  }
  if (fechaAsistenciaInput) {
    fechaAsistenciaInput.addEventListener('change', filterAndRenderAsistenciaTable);
  }

  // Renderizar la tabla de asistencia al cargar la página
  renderAsistenciaTable(asistenciaData);

  /**
   * Rellena los campos de la sección de perfil con los datos del usuario logueado.
   */
  function renderProfileDetails() {
    const storedUserProfile = localStorage.getItem('userProfile');
    let userProfile = null;

    if (storedUserProfile) {
      try {
        userProfile = JSON.parse(storedUserProfile); // Convierte la cadena JSON de vuelta a objeto
      } catch (e) {
        console.error('Error parsing user profile from localStorage:', e);
        userProfile = null; // En caso de error de parseo, tratamos como si no hubiera datos
      }
    }

    if (userProfile) {
      if (profileNameSpan) {
        profileNameSpan.textContent = userProfile.fullName || 'No disponible';
      }
      if (profileEmailSpan) {
        profileEmailSpan.textContent = userProfile.email || 'No disponible';
      }
      if (profileRoleSpan) {
        profileRoleSpan.textContent = userProfile.role || 'No disponible';
      }
      if (profileFichaSpan) {
        profileFichaSpan.textContent = userProfile.ficha || 'No disponible';
      }
    } else {
      // Si no hay datos de perfil válidos en localStorage, mostrar un mensaje o dejar en blanco
      if (profileNameSpan) { profileNameSpan.textContent = 'Usuario no logueado'; }
      if (profileEmailSpan) { profileEmailSpan.textContent = ''; }
      if (profileRoleSpan) { profileRoleSpan.textContent = ''; }
      if (profileFichaSpan) { profileFichaSpan.textContent = ''; }

      
      console.warn('No se encontraron datos de perfil válidos en localStorage.');
    }
  }

  // Event Listener para el botón "Editar Perfil" (ejemplo, puedes expandirlo)
  if (editProfileBtn) {
    editProfileBtn.addEventListener('click', () => {
      alert('Funcionalidad de edición de perfil en desarrollo.');
      // Aquí podrías redirigir a un formulario de edición o mostrar un modal
    });
  }

  // Llama a la función para renderizar los detalles del perfil al cargar la página
  renderProfileDetails();

  // --- Manejo de la navegación entre secciones ---
  // Función para mostrar la sección activa y ocultar las demás
  function showSection(sectionId) {
    document.querySelectorAll('.content-section').forEach(section => {
      section.classList.remove('active');
      section.style.display = 'none'; // Asegura que esté oculto
    });
    const activeSection = document.getElementById(sectionId);
    if (activeSection) {
      activeSection.classList.add('active');
      activeSection.style.display = 'block'; // O 'flex' si tu diseño lo requiere

      // Asegurarse de que la tabla de historial se renderice cuando su sección sea visible
      if (sectionId === 'historial-justificaciones-section') {
        renderHistorialJustificacionesTable(justificacionesData);
      }
    }
  }

  // Asignar event listeners a los ítems del menú lateral
  mainMenuItems.forEach(item => {
    item.addEventListener('click', () => {
      // Eliminar 'active' de todos los ítems del menú
      mainMenuItems.forEach(li => li.classList.remove('active'));
      // Añadir 'active' al ítem clickeado
      item.classList.add('active');
      // Mostrar la sección correspondiente
      const sectionId = item.dataset.section + '-section';
      showSection(sectionId);
      // Cerrar el menú lateral en móviles después de seleccionar una opción
      if (window.innerWidth <= 968) { // Ejemplo de breakpoint para móvil
        sidebar.classList.remove('active');
        body.classList.add('menu-closed');
      }
    });
  });

  // Configuración del botón de toggle del menú
  if (toggleMenuBtn) {
    toggleMenuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('active');
      body.classList.toggle('menu-closed');
      // Actualiza el atributo aria-expanded para accesibilidad
      toggleMenuBtn.setAttribute('aria-expanded', sidebar.classList.contains('active'));
    });
  }

  // Menú de usuario (dropdown)
  if (userMenuBtn) {
    userMenuBtn.addEventListener('click', (event) => {
      event.stopPropagation(); // Evita que el clic se propague al documento y cierre el menú inmediatamente
      userDropdown.classList.toggle('active');
    });
  }

  // Cerrar el dropdown del usuario si se hace clic fuera
  document.addEventListener('click', (event) => {
    if (userDropdown && !userDropdown.contains(event.target) && !userMenuBtn.contains(event.target)) {
      userDropdown.classList.remove('active');
    }
  });

  // Lógica de cerrar sesión
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('loggedInUser');
      localStorage.removeItem('userProfile'); // Limpiar también el perfil
      window.location.href = 'login.html'; // Redirigir a la página de login
    });
  }

  // Al cargar la página, asegura que la sección de asistencia esté visible y el menú activo
  showSection('asistencia-section');
  const asistenciaMenuItem = document.querySelector('li[data-section="asistencia"]');
  if (asistenciaMenuItem) {
      asistenciaMenuItem.classList.add('active');
  }

  // --- Lógica para la sección de Radicar Solicitud (solicitudForm) ---
  if (solicitudForm) {
    solicitudForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita el envío predeterminado del formulario

        // Recoger los valores del formulario que son comunes a todas las justificaciones
        const documentoIdentidad = documentoIdentidadInput.value;
        const fechaSolicitud = fechaSolicitudInput.value; // ¡Se lee del input (manual)!
        const fechaInasistencia = fechaInasistenciaInput.value;
        const descripcionSolicitud = descripcionSolicitudTextarea.value.trim(); // Asegúrate de limpiar espacios
        const evidenciaFile = evidenciaInput.files[0] ? evidenciaInput.files[0].name : 'N/A'; // Guarda solo el nombre del archivo

        // ***** CAMBIO CLAVE 1: Obtener las competencias seleccionadas de Select2 como un array *****
        // Usamos jQuery para Select2, y .val() devuelve un array si el select es multiple
        const competenciasSeleccionadas = $('#competenciaJustificacion').val();

        // ***** CAMBIO CLAVE 2: Validar campos obligatorios, incluyendo al menos una competencia *****
        if (!documentoIdentidad || !fechaSolicitud || !fechaInasistencia || competenciasSeleccionadas.length === 0 || !descripcionSolicitud) {
            alert('Por favor, complete todos los campos obligatorios: Documento, Fecha Solicitud, Fecha Inasistencia, Competencia(s) y Descripción del Motivo.');
            return; // Detiene la ejecución si falta algún campo
        }

         if (evidenciaInput.files.length === 0) {
                alert('Por favor, adjunte un archivo de evidencia para su solicitud.');
                return; // Detiene el proceso si no hay archivo
            }
            

        // ***** CAMBIO CLAVE 3: Iterar sobre cada competencia seleccionada para crear una justificación individual *****
        competenciasSeleccionadas.forEach(competenciaIndividual => {
            // Crear un objeto con la justificación para CADA competencia
            const nuevaJustificacion = {
                id: Date.now() + Math.random(), // Generar un ID único para cada entrada
                documentoIdentidad: documentoIdentidad,
                fechaSolicitud: fechaSolicitud,
                fechaInasistencia: fechaInasistencia,
                competencia: competenciaIndividual, // Asignamos la competencia ÚNICA de esta iteración
                motivo: descripcionSolicitud,
                estado: "Pendiente", // Estado inicial de la justificación
                evidencia: evidenciaFile // Nombre del archivo o 'N/A'
            };

            // Añadir esta nueva justificación (individual) a los datos y guardar en localStorage
            justificacionesData.push(nuevaJustificacion);
        });

        // ***** CAMBIO CLAVE 4: Guardar los datos ACTUALIZADOS en localStorage una sola vez después del bucle *****
        localStorage.setItem('justificacionesData', JSON.stringify(justificacionesData)); // Usar justificacionesData

        // Limpiar el formulario después del envío
        solicitudForm.reset();
        // ***** CAMBIO CLAVE 5: Limpiar el campo de Select2 *****
        $('#competenciaJustificacion').val(null).trigger('change'); // Deselecciona todo y actualiza la visualización

        alert('¡Solicitud(es) radicada(s) con éxito! Revisa el historial de justificaciones para ver su estado.');

        // Actualizar la tabla del historial con los nuevos datos (si está visible)
        renderHistorialJustificacionesTable(justificacionesData); // Asegúrate de que esta función tome justificacionesData
    });
}

  /**
   * Renderiza la tabla de historial de justificaciones con los datos proporcionados.
   * @param {Array<Object>} data - Array de objetos de justificación.
   */
  function renderHistorialJustificacionesTable(data) {
      if (!historialJustificacionesTableBody) return; // Salir si el cuerpo de la tabla no existe

      historialJustificacionesTableBody.innerHTML = ''; // Limpiar la tabla

      if (data.length === 0) {
          const noDataRow = document.createElement('tr');
          const noDataCell = document.createElement('td');
          noDataCell.colSpan = 6;
          noDataCell.textContent = 'No hay justificaciones registradas.';
          noDataCell.style.textAlign = 'center';
          noDataCell.style.padding = '20px';
          noDataRow.appendChild(noDataCell);
          historialJustificacionesTableBody.appendChild(noDataRow);
          return;
      }

      data.forEach(justificacion => {
          const row = document.createElement('tr');

          const fechaSolicitudCell = document.createElement('td');
          fechaSolicitudCell.textContent = justificacion.fechaSolicitud;
          row.appendChild(fechaSolicitudCell);

          const fechaInasistenciaCell = document.createElement('td');
          fechaInasistenciaCell.textContent = justificacion.fechaInasistencia;
          row.appendChild(fechaInasistenciaCell);

          const competenciaCell = document.createElement('td');
          competenciaCell.textContent = justificacion.competencia;
          row.appendChild(competenciaCell);

          const motivoCell = document.createElement('td');
          motivoCell.textContent = justificacion.motivo;
          row.appendChild(motivoCell);

          const estadoCell = document.createElement('td');
          estadoCell.textContent = justificacion.estado;
          estadoCell.className = `estado-${justificacion.estado.toLowerCase()}`;
          row.appendChild(estadoCell);

          const evidenciaCell = document.createElement('td');
          if (justificacion.evidencia && justificacion.evidencia !== 'N/A') {
              evidenciaCell.textContent = justificacion.evidencia;
          } else {
              evidenciaCell.textContent = 'N/A';
          }
          row.appendChild(evidenciaCell);

          historialJustificacionesTableBody.appendChild(row);
      });
  }

  /**
   * Filtra los datos del historial de justificaciones y los renderiza en la tabla.
   */
  function filterAndRenderHistorialJustificaciones() {
      const competenciaFilter = historialCompetenciaInput.value.toLowerCase().trim();
      const fechaFilter = historialFechaInput.value; // Formato YYYY-MM-DD

      const filteredData = justificacionesData.filter(item => {
          const matchesCompetencia = competenciaFilter === '' || item.competencia.toLowerCase().includes(competenciaFilter);
          const matchesFecha = fechaFilter === '' || item.fechaSolicitud === fechaFilter || item.fechaInasistencia === fechaFilter;
          return matchesCompetencia && matchesFecha;
      });

      renderHistorialJustificacionesTable(filteredData);
  }

  // Event listeners para filtros de historial
  if (aplicarFiltroHistorialBtn) {
      aplicarFiltroHistorialBtn.addEventListener('click', filterAndRenderHistorialJustificaciones);
  }
  if (historialCompetenciaInput) {
      historialCompetenciaInput.addEventListener('keyup', filterAndRenderHistorialJustificaciones);
  }
  if (historialFechaInput) {
      historialFechaInput.addEventListener('change', filterAndRenderHistorialJustificaciones);
  }

  // Renderizar el historial al cargar la página (se llama también al cambiar de sección)
  renderHistorialJustificacionesTable(justificacionesData);
});