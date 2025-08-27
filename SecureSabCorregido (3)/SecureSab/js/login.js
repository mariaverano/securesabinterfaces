// login.js

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    // const roleSelect = document.getElementById('role'); // ELIMINADO: Ya no se necesita el select de rol
    const errorMessage = document.getElementById('errorMessage');

    // --- Credenciales de prueba (para simulación) ---
    // Ahora la clave de USERS es el nombre de usuario (username)
    const USERS = {
        'aprendiz': { // Cambiado 'aprendiz' de ser un rol a ser un username de ejemplo
            password: 'sena',
            role: 'aprendiz', // El rol se mantiene como propiedad del objeto de usuario
            fullName: 'Usuario Aprendiz',
            email: 'aprendiz@sena.edu.co',
            redirect: 'indexA.html' // Ruta para Aprendiz
        },
        'coordinador': { // Cambiado 'coordinador' de ser un rol a ser un username de ejemplo
            password: 'sena',
            role: 'coordinador',
            fullName: 'Usuario Coordinador',
            email: 'coordinador@sena.edu.co',
            redirect: 'indexC.html' // Ruta para Coordinador
        },
        'instructor': { // Cambiado 'instructor' de ser un rol a ser un username de ejemplo
            password: 'sena',
            role: 'instructor',
            fullName: 'Usuario Instructor',
            email: 'instructor@sena.edu.co',
            redirect: 'indexI.html' // Ruta para Instructor
        },
        'gestor de sistema': { // Cambiado 'gestor de sistema' a 'gestor' como username de ejemplo
            password: 'sena',
            role: 'gestor de sistema', // El rol real sigue siendo 'gestor de sistema'
            fullName: 'Usuario Gestor',
            email: 'gestor@sena.edu.co',
            redirect: 'indexG.html' // Ruta para Gestor de Sistema
        },
        'vigilante': { // Cambiado 'vigilante' de ser un rol a ser un username de ejemplo
            password: 'sena',
            role: 'vigilante',
            fullName: 'Usuario Vigilante',
            email: 'vigilante@sena.edu.co',
            redirect: 'indexV.html' // Ruta para Vigilante
        }
    };
    // -------------------------------------------------

    /**
     * Muestra un mensaje de error temporal en el formulario de login.
     * @param {string} message - El mensaje de error a mostrar.
     */
    function displayErrorMessage(message) {
        errorMessage.textContent = message;
        errorMessage.style.opacity = '1';
        setTimeout(() => {
            errorMessage.style.opacity = '0';
        }, 3000);
    }

    // Manejador del envío del formulario de login
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const username = usernameInput.value.trim().toLowerCase(); // Convertir a minúsculas
            const password = passwordInput.value.trim();
            // const selectedRole = roleSelect.value; // ELIMINADO: Ya no se obtiene el rol del select

            // ELIMINADO: Validación de rol seleccionado
            // if (!selectedRole) {
            //     displayErrorMessage('Por favor, selecciona tu rol.');
            //     return;
            // }

            // Ahora busca el usuario directamente por el username ingresado
            const user = USERS[username];

            // Validar si el usuario existe y la contraseña coincide
            if (user && user.password === password) { // ELIMINADO: user.role === selectedRole
                // Autenticación exitosa simulada
                localStorage.setItem('isAuthenticated', 'true');
                localStorage.setItem('username', user.fullName); // Guarda el nombre completo
                
                const userProfileData = {
                    fullName: user.fullName,
                    email: user.email,
                    role: user.role // Guarda el rol real del usuario autenticado
                };
                localStorage.setItem('userProfile', JSON.stringify(userProfileData));

                // Redirigir al usuario a la página específica de su rol
                window.location.href = user.redirect;
            } else {
                displayErrorMessage('Usuario o contraseña incorrectos.'); // Mensaje de error general
                passwordInput.value = '';
                usernameInput.focus();
            }
        });
    }

    // Verificar si ya está autenticado al cargar la página de login
    if (localStorage.getItem('isAuthenticated') === 'true') {
        const userProfile = JSON.parse(localStorage.getItem('userProfile'));
        if (userProfile && userProfile.role && USERS[userProfile.role] && USERS[userProfile.role].redirect) {
            // Si el perfil de usuario tiene un rol válido y existe en USERS
            // (se usa el rol como clave para buscar el redirect, asumiendo que los usernames de USERS ahora coinciden con los roles de redirección o se ajustan)
            // IMPORTANTE: Aquí estamos usando 'userProfile.role' como clave para USERS para la redirección.
            // Si tus usernames no coinciden directamente con los roles, necesitarás ajustar esta lógica.
            // Por ejemplo, si el username es 'admin' y el rol es 'gestor de sistema', la clave para USERS
            // en esta parte debe ser 'admin' o una forma de mapear username a redirect.
            // He ajustado la estructura de USERS para que las claves sean los usernames de ejemplo.
            // Por lo tanto, esta línea necesitará que las claves de USERS también contengan los roles para la redirección
            // o que mapees userProfile.role de nuevo a un username para la búsqueda en USERS.

            // Dado que USERS ahora está indexado por 'username', necesitamos encontrar el usuario por su rol para obtener el 'redirect'.
            // Un enfoque más robusto sería guardar el 'redirect' directamente en localStorage si se quiere evitar la búsqueda.
            // Pero si el objetivo es mantener USERS como fuente única, podemos buscar:
            let redirectPath = null;
            for (const key in USERS) {
                if (USERS[key].role === userProfile.role) {
                    redirectPath = USERS[key].redirect;
                    break;
                }
            }

            if (redirectPath) {
                 window.location.href = redirectPath;
            } else {
                window.location.href = 'indexI.html'; // Fallback a instructor si no se encuentra redirección
            }

        } else {
            // Si no se puede determinar la redirección, ir a una página por defecto (o login)
            window.location.href = 'indexI.html'; // Fallback a instructor si el perfil no es válido
        }
    }
});