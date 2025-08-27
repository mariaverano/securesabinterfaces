// logicaC.js



document.addEventListener('DOMContentLoaded', function() {

   // ==================== CONFIGURACIÓN DEL MENÚ LATERAL (Limpia y Optimizada) ====================
  const toggleMenuBtn = document.getElementById('toggleMenuBtn');
  const sidebar = document.querySelector('.sidebar');
  const body = document.body;

  // Lógica para determinar el estado inicial del menú al cargar la página
  // En pantallas grandes, inicia abierto. En pantallas pequeñas (móviles), inicia cerrado.
  function initializeMenuState() {
      if (window.innerWidth > 768) { // Si es una pantalla grande
          // Asegúrate de que el sidebar tenga la clase 'active' para que se muestre
          // Y que el body NO tenga 'menu-closed' para que el main-content se desplace
          sidebar.classList.add('active');
          body.classList.remove('menu-closed');
          toggleMenuBtn.setAttribute('aria-expanded', 'true');
      } else { // Si es una pantalla pequeña (móvil)
          // Asegúrate de que el sidebar NO tenga la clase 'active' para que esté oculto
          // Y que el body SÍ tenga 'menu-closed' para que el main-content ocupe todo el ancho
          sidebar.classList.remove('active');
          body.classList.add('menu-closed');
          toggleMenuBtn.setAttribute('aria-expanded', 'false');
      }
  }

  // Llama a la función al cargar la página para establecer el estado inicial
  initializeMenuState();

  // Re-evalúa el estado del menú si se redimensiona la ventana
  // Esto es crucial para la adaptabilidad entre desktop y móvil
  window.addEventListener('resize', initializeMenuState);


  // --- Manejo del menú lateral al hacer clic en el botón de hamburguesa ---
  // Solo se añade el listener si los elementos existen para evitar errores
  if (toggleMenuBtn && sidebar && body) {
    toggleMenuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('active'); // Alterna la visibilidad del sidebar
      body.classList.toggle('menu-closed'); // Alterna la clase que mueve/ajusta el main-content
      const isExpanded = sidebar.classList.contains('active');
      toggleMenuBtn.setAttribute('aria-expanded', isExpanded.toString()); // Actualiza el atributo ARIA
    });
  }

  // --- Opcional: Cerrar el menú si se hace clic fuera de él (solo en móviles) ---
  document.addEventListener('click', (event) => {
    // Si el menú está abierto Y estamos en una pantalla pequeña (móvil)
    if (window.innerWidth <= 768 && sidebar.classList.contains('active') &&
        !sidebar.contains(event.target) &&  // El clic no fue dentro del sidebar
        !toggleMenuBtn.contains(event.target)) { // El clic no fue en el botón de toggle
      sidebar.classList.remove('active'); // Cierra el sidebar
      body.classList.add('menu-closed'); // Ajusta el contenido principal
      toggleMenuBtn.setAttribute('aria-expanded', 'false'); // Actualiza el estado del botón
    }
  });

  // ==================== FUNCIONALIDAD DE LA BARRA SUPERIOR (NAVBAR) ====================
  const userMenuBtn = document.getElementById('userMenuBtn');
  const userDropdown = document.getElementById('userDropdown');
  const logoutBtn = document.getElementById('logoutBtn'); // Selector para el botón de cerrar sesión

  // --- Manejo del menú de usuario (dropdown) ---
  if (userMenuBtn && userDropdown) {
    userMenuBtn.addEventListener('click', (event) => {
      // Detener la propagación para evitar que el clic cierre el dropdown inmediatamente
      event.stopPropagation();
      const isExpanded = userDropdown.classList.toggle('active');
      userMenuBtn.setAttribute('aria-expanded', isExpanded.toString()); // Actualiza el atributo ARIA
    });

    // Cerrar dropdown si se hace clic fuera de él
    document.addEventListener('click', (event) => {
      if (userDropdown.classList.contains('active') && !userDropdown.contains(event.target) && !userMenuBtn.contains(event.target)) {
        userDropdown.classList.remove('active');
        userMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // --- Manejo del botón de cerrar sesión ---
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      // Aquí puedes añadir la lógica para cerrar la sesión del usuario
      // Por ejemplo, limpiar localStorage, redirigir a la página de login, etc.
      console.log('Cerrar sesión clickeado. Implementa tu lógica de logout aquí.');
      localStorage.removeItem('currentUser'); // Ejemplo: limpiar usuario logeado
      window.location.href = 'login.html'; // Ejemplo: redirigir a la página de login
    });
  }

  // ==================== DATOS (Simulación de Base de Datos Local con localStorage) ====================
  // Carga los datos existentes o inicializa arrays vacíos
  let fichas = JSON.parse(localStorage.getItem('fichasSena')) || [];
  let aprendices = JSON.parse(localStorage.getItem('aprendicesSena')) || [];
  let asistencias = JSON.parse(localStorage.getItem('asistenciasSena')) || [];

  // Datos de prueba iniciales si no hay registros (Útiles para el primer arranque)
  if (fichas.length === 0) {
      fichas = [
          { numero: '3065830', programa: 'Ingenieria I', jornada: 'diurna', coordinacion: 'ADSO', instructor: 'Ana García', estado: 'Activa' },
          { numero: '3065831', programa: 'Arquitectura I', jornada: 'tarde', coordinacion: 'Contabilidad', instructor: 'Carlos Rodríguez', estado: 'Activa' },
          { numero: '3065832', programa: 'Algoritmos I', jornada: 'nocturna', coordinacion: 'ADSO', instructor: 'Pedro Lopez', estado: 'Activa' }
      ];
      localStorage.setItem('fichasSena', JSON.stringify(fichas));
  }

  if (aprendices.length === 0) {
      aprendices = [
          { documento: '1001', nombre: 'Luis Gomez', email: 'luis@email.com', telefono: '3001112233', ficha: '3065830', estado: 'Activo' },
          { documento: '1002', nombre: 'Maria Perez', email: 'maria@email.com', telefono: '3004445566', ficha: '3065831', estado: 'Activo' },
          { documento: '1003', nombre: 'Carlos Ruiz', email: 'carlos@email.com', telefono: '3007778899', ficha: '3065830', estado: 'Activo' }
      ];
      localStorage.setItem('aprendicesSena', JSON.stringify(aprendices));
  }

  if (asistencias.length === 0) {
    asistencias = [
      { documento: '1001', fecha: '2025-06-20', estado: 'Presente', tipo: 'ambiente' },
      { documento: '1002', fecha: '2025-06-20', estado: 'Ausente', tipo: 'sede' },
      { documento: '1003', fecha: '2025-06-20', estado: 'Presente', tipo: 'ambiente' },
      { documento: '1001', fecha: '2025-06-19', estado: 'Ausente', tipo: 'sede' },
      { documento: '1002', fecha: '2025-06-19', estado: 'Presente', tipo: 'ambiente' },
      { documento: '1003', fecha: '2025-06-19', estado: 'Presente', tipo: 'sede' }
    ];
    localStorage.setItem('asistenciasSena', JSON.stringify(asistencias));
  }

  // ==================== FUNCIONES DE UTILIDAD ====================

  /**
   * Muestra un mensaje de alerta personalizado en la parte superior.
   * @param {string} message - El mensaje a mostrar.
   * @param {string} type - El tipo de alerta ('success', 'error', 'info', 'warning').
   */
  function showAlert(message, type) {
    const alertBox = document.createElement('div');
    alertBox.classList.add('custom-alert', type);
    alertBox.textContent = message;
    document.body.appendChild(alertBox);

    // Animación de entrada
    setTimeout(() => alertBox.classList.add('show'), 10);

    // Animación de salida y remoción
    setTimeout(() => {
      alertBox.classList.remove('show');
      alertBox.addEventListener('transitionend', () => alertBox.remove());
    }, 3000); // Duración visible de la alerta
  }

  /**
   * Rellena un select HTML con números de ficha disponibles.
   */
  function populateFichaSelects() {
    const fichaSelects = document.querySelectorAll(
      '#aprendizFicha, #consultarFichaNumero, #consultarAprendizFicha, #asistenciaAmbienteFicha, #asistenciaSedeFicha, #reporteFicha'
    );

    fichaSelects.forEach(selectElement => {
      const currentSelectedValue = selectElement.value; // Guarda el valor seleccionado
      selectElement.innerHTML = ''; // Limpiar opciones existentes

      // Añadir opción predeterminada
      const defaultOption = document.createElement('option');
      defaultOption.value = '';
      defaultOption.textContent = '-- Seleccione una Ficha --';
      selectElement.appendChild(defaultOption);

      // Añadir opción "Todas" solo para selects de filtro
      if (selectElement.id.startsWith('consultar') || selectElement.id.startsWith('asistencia') || selectElement.id === 'reporteFicha') {
          const allOption = document.createElement('option');
          allOption.value = 'all';
          allOption.textContent = 'Todas las Fichas';
          selectElement.appendChild(allOption);
      }

      // Añadir las fichas existentes
      fichas.forEach(ficha => {
        const option = document.createElement('option');
        option.value = ficha.numero;
        option.textContent = `Ficha ${ficha.numero} - ${ficha.programa}`;
        selectElement.appendChild(option);
      });

      // Restaurar la selección si existía
      if (currentSelectedValue) {
          selectElement.value = currentSelectedValue;
      }
    });
  }

  /**
   * Actualiza los contadores en el dashboard.
   */
  function actualizarDashboard() {
    document.getElementById('totalFichas').textContent = fichas.length;
    document.getElementById('totalAprendices').textContent = aprendices.length;
  }

  /**
   * Elimina una ficha por su número.
   * @param {string} numeroFicha - El número de la ficha a eliminar.
   */
  function eliminarFicha(numeroFicha) {
      const initialLength = fichas.length;
      fichas = fichas.filter(ficha => ficha.numero !== numeroFicha);
      localStorage.setItem('fichasSena', JSON.stringify(fichas));

      if (fichas.length < initialLength) {
          showAlert(`Ficha ${numeroFicha} eliminada exitosamente.`, 'success');
          actualizarDashboard();
          renderTablaFichas(); // Volver a renderizar la tabla
          populateFichaSelects(); // Actualizar los selects por si esa ficha estaba seleccionada
      } else {
          showAlert(`Error: No se encontró la ficha ${numeroFicha} para eliminar.`, 'error');
      }
  }

  /**
   * Elimina un aprendiz por su documento.
   * @param {string} documentoAprendiz - El documento del aprendiz a eliminar.
   */
  function eliminarAprendiz(documentoAprendiz) {
      const initialLength = aprendices.length;
      aprendices = aprendices.filter(aprendiz => aprendiz.documento !== documentoAprendiz);
      localStorage.setItem('aprendicesSena', JSON.stringify(aprendices));

      if (aprendices.length < initialLength) {
          showAlert(`Aprendiz con documento ${documentoAprendiz} eliminado exitosamente.`, 'success');
          actualizarDashboard();
          renderTablaAprendices(); // Volver a renderizar la tabla
      } else {
          showAlert(`Error: No se encontró al aprendiz con documento ${documentoAprendiz} para eliminar.`, 'error');
      }
  }

  /**
   * Rellena la tabla de consultar fichas y añade botones de acción.
   */
  function renderTablaFichas() {
      const tablaFichasBody = document.getElementById('consultarFichaTabla');
      tablaFichasBody.innerHTML = ''; // Limpiar tabla antes de añadir datos

      // Aplicar filtros antes de renderizar
      const selectedFicha = document.getElementById('consultarFichaNumero').value;
      const selectedJornada = document.getElementById('consultarFichaJornada').value;

      let filteredFichas = fichas;

      if (selectedFicha !== '' && selectedFicha !== 'all') {
          filteredFichas = filteredFichas.filter(f => f.numero === selectedFicha);
      }
      if (selectedJornada !== '' && selectedJornada !== 'all') {
          filteredFichas = filteredFichas.filter(f => f.jornada === selectedJornada);
      }

      if (filteredFichas.length === 0) {
          tablaFichasBody.innerHTML = '<tr><td colspan="7" class="no-data-message">No hay fichas registradas que coincidan con los filtros.</td></tr>';
          return;
      }

      filteredFichas.forEach(ficha => {
          const row = tablaFichasBody.insertRow();
          row.insertCell().textContent = ficha.numero;
          row.insertCell().textContent = ficha.programa;
          row.insertCell().textContent = ficha.jornada;
          row.insertCell().textContent = ficha.coordinacion;
          row.insertCell().textContent = ficha.instructor;
          row.insertCell().textContent = ficha.estado;

          const accionesCell = row.insertCell();
          const deleteButton = document.createElement('button');
          deleteButton.textContent = 'Eliminar';
          deleteButton.classList.add('btn', 'danger-btn');
          deleteButton.setAttribute('data-ficha-numero', ficha.numero);
          accionesCell.appendChild(deleteButton);

          // Añadir evento al botón de eliminar
          deleteButton.addEventListener('click', function() {
              const numeroFichaToDelete = this.getAttribute('data-ficha-numero');
              if (confirm(`¿Estás seguro de que quieres eliminar la ficha ${numeroFichaToDelete}? Esta acción es irreversible y también borrará cualquier asistencia y aprendiz relacionado con esta ficha.`)) {
                  // Eliminar asistencias relacionadas a los aprendices de esta ficha
                  asistencias = asistencias.filter(a => {
                    const aprendiz = aprendices.find(ap => ap.documento === a.documento);
                    return !aprendiz || aprendiz.ficha !== numeroFichaToDelete;
                  });
                  localStorage.setItem('asistenciasSena', JSON.stringify(asistencias));

                  // Y los aprendices asociados a esa ficha
                  aprendices = aprendices.filter(ap => ap.ficha !== numeroFichaToDelete);
                  localStorage.setItem('aprendicesSena', JSON.stringify(aprendices));

                  eliminarFicha(numeroFichaToDelete); // Esta ya llama a renderTablaFichas
              }
          });
      });

      populateFichaSelects();
  }

  /**
   * Rellena la tabla de consultar aprendices y añade botones de acción.
   */
  function renderTablaAprendices() {
      const tablaAprendicesBody = document.getElementById('consultarAprendizTabla');
      tablaAprendicesBody.innerHTML = ''; // Limpiar tabla antes de añadir datos

      // Aplicar filtros antes de renderizar
      const selectedFicha = document.getElementById('consultarAprendizFicha').value;
      const searchTerm = document.getElementById('consultarAprendizDocumento').value.toLowerCase();
      const selectedJornada = document.getElementById('consultarAprendizJornada').value;

      let filteredAprendices = aprendices;

      if (selectedFicha !== '' && selectedFicha !== 'all') {
          filteredAprendices = filteredAprendices.filter(a => a.ficha === selectedFicha);
      }
      if (searchTerm) {
          filteredAprendices = filteredAprendices.filter(a =>
              a.documento.toLowerCase().includes(searchTerm) || a.nombre.toLowerCase().includes(searchTerm)
          );
      }
      if (selectedJornada !== '' && selectedJornada !== 'all') {
          // Necesitamos obtener la jornada de la ficha del aprendiz
          filteredAprendices = filteredAprendices.filter(a => {
              const fichaAsociada = fichas.find(f => f.numero === a.ficha);
              return fichaAsociada && fichaAsociada.jornada === selectedJornada;
          });
      }


      if (filteredAprendices.length === 0) {
          tablaAprendicesBody.innerHTML = '<tr><td colspan="7" class="no-data-message">No hay aprendices registrados que coincidan con los filtros.</td></tr>';
          return;
      }

      filteredAprendices.forEach(aprendiz => {
          const row = tablaAprendicesBody.insertRow();
          row.insertCell().textContent = aprendiz.documento;
          row.insertCell().textContent = aprendiz.nombre;
          row.insertCell().textContent = aprendiz.email;
          row.insertCell().textContent = aprendiz.telefono;
          row.insertCell().textContent = aprendiz.ficha;
          row.insertCell().textContent = aprendiz.estado;

          const accionesCell = row.insertCell();
          const deleteButton = document.createElement('button');
          deleteButton.textContent = 'Eliminar';
          deleteButton.classList.add('btn', 'danger-btn');
          deleteButton.setAttribute('data-aprendiz-documento', aprendiz.documento);
          accionesCell.appendChild(deleteButton);

          // Añadir evento al botón de eliminar
          deleteButton.addEventListener('click', function() {
              const documentoAprendizToDelete = this.getAttribute('data-aprendiz-documento');
              if (confirm(`¿Estás seguro de que quieres eliminar al aprendiz con documento ${documentoAprendizToDelete}? Esta acción es irreversible y borrará sus asistencias.`)) {
                  // También eliminamos las asistencias asociadas a este aprendiz
                  asistencias = asistencias.filter(asist => asist.documento !== documentoAprendizToDelete);
                  localStorage.setItem('asistenciasSena', JSON.stringify(asistencias));

                  eliminarAprendiz(documentoAprendizToDelete); // Esta ya llama a renderTablaAprendices
              }
          });
      });
      populateFichaSelects();
  }



  
  /**
   * Renderiza la tabla de asistencias según el filtro aplicado.
   * @param {string} typeFilter - 'ambiente', 'sede' o 'all'.
   */
  function renderTablaAsistencias(typeFilter = 'all') {
    const tablaAsistenciasBody = typeFilter === 'ambiente' ? document.getElementById('asistenciaAmbienteTabla') : document.getElementById('asistenciaSedeTabla');
    if (!tablaAsistenciasBody) return; // Salir si el elemento no existe

    tablaAsistenciasBody.innerHTML = '';

    let filteredAsistencias = asistencias;

    if (typeFilter !== 'all') {
      filteredAsistencias = asistencias.filter(asist => asist.tipo === typeFilter);
    }

    // Obtener los valores de los filtros para la tabla actual (ambiente o sede)
    const fichaFiltroId = typeFilter === 'ambiente' ? 'asistenciaAmbienteFicha' : 'asistenciaSedeFicha';
    const documentoFiltroId = typeFilter === 'ambiente' ? 'asistenciaAmbienteDocumento' : 'asistenciaSedeDocumento';
    const fechaInicioFiltroId = typeFilter === 'ambiente' ? 'asistenciaAmbienteFechaInicio' : 'asistenciaSedeFechaInicio';
    const fechaFinFiltroId = typeFilter === 'ambiente' ? 'asistenciaAmbienteFechaFin' : 'asistenciaSedeFechaFin';

    const fichaFiltro = document.getElementById(fichaFiltroId) ? document.getElementById(fichaFiltroId).value : 'all';
    const documentoFiltro = document.getElementById(documentoFiltroId) ? document.getElementById(documentoFiltroId).value.toLowerCase() : '';
    const fechaInicioFiltro = document.getElementById(fechaInicioFiltroId) ? document.getElementById(fechaInicioFiltroId).value : '';
    const fechaFinFiltro = document.getElementById(fechaFinFiltroId) ? document.getElementById(fechaFinFiltroId).value : '';


    const finalFilteredAsistencias = filteredAsistencias.filter(asist => {
        const aprendizAsociado = aprendices.find(a => a.documento === asist.documento);
        if (!aprendizAsociado) return false; // Si el aprendiz no existe, no mostrar la asistencia

        let match = true;

        if (fichaFiltro && fichaFiltro !== 'all' && aprendizAsociado.ficha !== fichaFiltro) {
            match = false;
        }
        if (documentoFiltro && !(asist.documento.toLowerCase().includes(documentoFiltro) || aprendizAsociado.nombre.toLowerCase().includes(documentoFiltro))) {
            match = false;
        }
        if (fechaInicioFiltro && asist.fecha < fechaInicioFiltro) {
            match = false;
        }
        if (fechaFinFiltro && asist.fecha > fechaFinFiltro) {
            match = false;
        }
        return match;
    });


    if (finalFilteredAsistencias.length === 0) {
        tablaAsistenciasBody.innerHTML = '<tr><td colspan="5" class="no-data-message">No hay asistencias registradas para estos filtros.</td></tr>';
        return;
    }

    finalFilteredAsistencias.forEach(asist => {
        const aprendizAsociado = aprendices.find(a => a.documento === asist.documento);
        const row = tablaAsistenciasBody.insertRow();
        row.insertCell().textContent = asist.documento;
        row.insertCell().textContent = aprendizAsociado ? aprendizAsociado.nombre : 'Desconocido';
        row.insertCell().textContent = aprendizAsociado ? aprendizAsociado.ficha : 'Desconocida';
        row.insertCell().textContent = asist.fecha;
        row.insertCell().textContent = asist.estado;
    });
  }

  // ==================== FORMULARIOS DE REGISTRO ====================

  // Manejo de formulario de registro de Ficha
  const formRegistroFicha = document.getElementById('form-registro-ficha');
  if (formRegistroFicha) {
    formRegistroFicha.addEventListener('submit', function(event) {
      event.preventDefault();
      const nuevaFicha = {
        numero: document.getElementById('numeroFicha').value.trim(),
        programa: document.getElementById('programaFormacion').value.trim(),
        jornada: document.getElementById('jornadaFicha').value.trim(),
        coordinacion: document.getElementById('coordinacionFicha').value.trim(),
        instructor: document.getElementById('instructorFicha').value.trim(),
        estado: 'Activa' // Estado por defecto
      };

      if (fichas.some(f => f.numero === nuevaFicha.numero)) {
        showAlert('Error: El número de ficha ya está registrado.', 'error');
        return;
      }

      fichas.push(nuevaFicha);
      localStorage.setItem('fichasSena', JSON.stringify(fichas));
      showAlert('¡Ficha registrada exitosamente!', 'success');
      actualizarDashboard();
      populateFichaSelects();
      renderTablaFichas();
      this.reset();
    });
  }

  // Manejo de formulario de registro de Aprendiz
  const formRegistroAprendiz = document.getElementById('form-registro-aprendiz');
  if (formRegistroAprendiz) {
    formRegistroAprendiz.addEventListener('submit', function(event) {
      event.preventDefault();
      const nuevoAprendiz = {
        documento: document.getElementById('aprendizDocumento').value.trim(),
        nombre: document.getElementById('aprendizNombre').value.trim(),
        email: document.getElementById('aprendizEmail').value.trim(),
        telefono: document.getElementById('aprendizTelefono').value.trim(),
        ficha: document.getElementById('aprendizFicha').value.trim(),
        estado: 'Activo'
      };

      if (aprendices.some(a => a.documento === nuevoAprendiz.documento)) {
        showAlert('Error: El documento del aprendiz ya está registrado.', 'error');
        return;
      }

      aprendices.push(nuevoAprendiz);
      localStorage.setItem('aprendicesSena', JSON.stringify(aprendices));
      showAlert('¡Aprendiz registrado exitosamente!', 'success');
      actualizarDashboard();
      renderTablaAprendices();
      this.reset();
    });
  }

  // ==================== NAVEGACIÓN ====================
  document.querySelectorAll('#menu > li[data-section]').forEach(item => {
    item.addEventListener('click', function() {
      // Ocultar todas las secciones
      document.querySelectorAll('.content-section').forEach(sec => {
        sec.classList.remove('active-section');
      });

      // Remover clase 'active' de todos los ítems del menú
      document.querySelectorAll('#menu > li').forEach(li => {
        li.classList.remove('active');
      });

      // Añadir clase 'active' al ítem del menú clickeado
      this.classList.add('active');

      // Mostrar sección seleccionada
      const sectionId = this.getAttribute('data-section') + '-section';
      document.getElementById(sectionId).classList.add('active-section');

      // Actualizar datos y renderizar tablas según la sección
      if (sectionId === 'inicio-section') {
        actualizarDashboard();
      } else if (sectionId === 'registrar-ficha-section') {
        // No se necesita renderizar tabla, solo se registrará
      } else if (sectionId === 'consultar-ficha-section') {
        renderTablaFichas(); // Renderiza la tabla de fichas
      } else if (sectionId === 'registrar-aprendiz-section') {
        populateFichaSelects(); // Rellena el select de fichas para registrar aprendiz
      } else if (sectionId === 'consultar-aprendiz-section') {
        renderTablaAprendices(); // Renderiza la tabla de aprendices
      } else if (sectionId === 'asistencia-ambiente-section') {
        populateFichaSelects(); // Rellena el select de fichas para asistencia
        renderTablaAsistencias('ambiente'); // Renderiza tabla de asistencia ambiente
      } else if (sectionId === 'asistencia-sede-section') {
        populateFichaSelects(); // Rellena el select de fichas para asistencia
        renderTablaAsistencias('sede'); // Renderiza tabla de asistencia sede
      } else if (sectionId === 'generar-reporte-section') {
        populateFichaSelects(); // Rellena el select de fichas para reportes
      }
    });
  });

  // ==================== LÓGICA DE FILTRADO PARA TABLAS DE CONSULTA ====================

  // Consultar Fichas - Filtrado
  const consultarFichaNumeroSelect = document.getElementById('consultarFichaNumero');
  const consultarFichaJornadaSelect = document.getElementById('consultarFichaJornada'); // CAMBIADO DE COORDINACION A JORNADA

  if (consultarFichaNumeroSelect) {
      consultarFichaNumeroSelect.addEventListener('change', renderTablaFichas); // Llama a la función de renderizado que ya aplica filtros
  }
  if (consultarFichaJornadaSelect) {
      consultarFichaJornadaSelect.addEventListener('change', renderTablaFichas); // Llama a la función de renderizado que ya aplica filtros
  }


  // Consultar Aprendices - Filtrado
  const consultarAprendizFichaSelect = document.getElementById('consultarAprendizFicha');
  const consultarAprendizDocumentoInput = document.getElementById('consultarAprendizDocumento');
  const consultarAprendizJornadaSelect = document.getElementById('consultarAprendizJornada'); // NUEVO FILTRO DE JORNADA

  if (consultarAprendizFichaSelect) {
      consultarAprendizFichaSelect.addEventListener('change', renderTablaAprendices);
  }
  if (consultarAprendizDocumentoInput) {
      consultarAprendizDocumentoInput.addEventListener('input', renderTablaAprendices);
  }
  if (consultarAprendizJornadaSelect) {
      consultarAprendizJornadaSelect.addEventListener('change', renderTablaAprendices);
  }


  // Asistencia Ambiente - Filtrado (Delegado a renderTablaAsistencias)
  const asistenciaAmbienteFichaSelect = document.getElementById('asistenciaAmbienteFicha');
  const asistenciaAmbienteDocumentoInput = document.getElementById('asistenciaAmbienteDocumento');
  const asistenciaAmbienteFechaInicioInput = document.getElementById('asistenciaAmbienteFechaInicio');
  const asistenciaAmbienteFechaFinInput = document.getElementById('asistenciaAmbienteFechaFin');

  if (asistenciaAmbienteFichaSelect) asistenciaAmbienteFichaSelect.addEventListener('change', () => renderTablaAsistencias('ambiente'));
  if (asistenciaAmbienteDocumentoInput) asistenciaAmbienteDocumentoInput.addEventListener('input', () => renderTablaAsistencias('ambiente'));
  if (asistenciaAmbienteFechaInicioInput) asistenciaAmbienteFechaInicioInput.addEventListener('change', () => renderTablaAsistencias('ambiente'));
  if (asistenciaAmbienteFechaFinInput) asistenciaAmbienteFechaFinInput.addEventListener('change', () => renderTablaAsistencias('ambiente'));

  // Asistencia Sede - Filtrado (Delegado a renderTablaAsistencias)
  const asistenciaSedeFichaSelect = document.getElementById('asistenciaSedeFicha');
  const asistenciaSedeDocumentoInput = document.getElementById('asistenciaSedeDocumento');
  const asistenciaSedeFechaInicioInput = document.getElementById('asistenciaSedeFechaInicio');
  const asistenciaSedeFechaFinInput = document.getElementById('asistenciaSedeFechaFin');

  if (asistenciaSedeFichaSelect) asistenciaSedeFichaSelect.addEventListener('change', () => renderTablaAsistencias('sede'));
  if (asistenciaSedeDocumentoInput) asistenciaSedeDocumentoInput.addEventListener('input', () => renderTablaAsistencias('sede'));
  if (asistenciaSedeFechaInicioInput) asistenciaSedeFechaInicioInput.addEventListener('change', () => renderTablaAsistencias('sede'));
  if (asistenciaSedeFechaFinInput) asistenciaSedeFechaFinInput.addEventListener('change', () => renderTablaAsistencias('sede'));


  // ==================== GENERACIÓN DE REPORTES ====================
  const formGenerarReporte = document.getElementById('form-generar-reporte');
  const reporteTipoSelect = document.getElementById('reporteTipo');
  const reporteFechaInicioInput = document.getElementById('reporteFechaInicio');
  const reporteFechaFinInput = document.getElementById('reporteFechaFin');
  const reporteFichaGroup = document.getElementById('reporteFichaGroup');
  const reporteFichaSelect = document.getElementById('reporteFicha');

  if (reporteTipoSelect) {
    reporteTipoSelect.addEventListener('change', function() {
      const tipo = this.value;
      if (tipo === 'asistencias' || tipo === 'asistencias-ambiente' || tipo === 'asistencias-sede') {
        reporteFechaInicioInput.parentElement.style.display = 'block';
        reporteFechaFinInput.parentElement.style.display = 'block';
      } else {
        reporteFechaInicioInput.parentElement.style.display = 'none';
        reporteFechaFinInput.parentElement.style.display = 'none';
      }

      if (tipo === 'ficha') {
        reporteFichaGroup.style.display = 'block';
      } else {
        reporteFichaGroup.style.display = 'none';
      }
    });
  }

  

  // ==================== MI PERFIL ====================
  const usuarioLogeado = {
    nombre: 'Coordinador Ejemplo',
    email: 'coordinador.ejemplo@sena.edu.co',
    rol: 'Coordinador',
    ficha: 'Todas'
  };



  function cargarDatosPerfil() {
    if (document.getElementById('miPerfilNombre')) {
      document.getElementById('miPerfilNombre').textContent = usuarioLogeado.nombre;
      document.getElementById('miPerfilEmail').textContent = usuarioLogeado.email;
      document.getElementById('miPerfilRol').textContent = usuarioLogeado.rol;
      document.getElementById('miPerfilFicha').textContent = usuarioLogeado.ficha;
    }
  }

  // ==================== INICIALIZACIÓN ====================
  actualizarDashboard();
  // No renderizamos las tablas al inicio directamente,
  // sino que la navegación se encarga de eso al hacer click
  // en el elemento del menú "Inicio".
  populateFichaSelects(); // Se llama aquí para que los selects se llenen al cargar la página
  cargarDatosPerfil();

  // Simular click en "Inicio" para cargar el dashboard y estado inicial
  const initialActiveMenuItem = document.querySelector('#menu > li[data-section="inicio"]');
  if (initialActiveMenuItem) {
      initialActiveMenuItem.click();
  } else {
      // Fallback si por alguna razón no encuentra el elemento "inicio"
      document.getElementById('inicio-section').classList.add('active-section');
      actualizarDashboard();
  }

});