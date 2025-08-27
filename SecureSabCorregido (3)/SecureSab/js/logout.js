// logout.js

document.addEventListener('DOMContentLoaded', () => {
    // Asegúrate de que este ID coincida con el ID de tu elemento de cerrar sesión en el HTML
    const logoutButton = document.getElementById('logoutBtn'); 

    if (logoutButton) {
        logoutButton.addEventListener('click', (e) => {
            e.preventDefault(); // Evita el comportamiento predeterminado si es un enlace o parte de un formulario

            // Limpiar todos los elementos de autenticación del localStorage
            localStorage.removeItem('isAuthenticated');
            localStorage.removeItem('username');
            localStorage.removeItem('userProfile');

            // Redirigir a la página de inicio de sesión
            window.location.href = 'login.html';
        });
    }
});