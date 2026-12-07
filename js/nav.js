(function () {
    const usuario = JSON.parse(sessionStorage.getItem('usuarioActual') || 'null');
    const nombre = document.getElementById('nombreUsuario');
    if (nombre) nombre.textContent = usuario?.nombre || '';

    document.getElementById('btnCerrarSesion')?.addEventListener('click', () => {
        sessionStorage.removeItem('usuarioActual');
        sessionStorage.removeItem('carrito');
        window.location.href = 'login.html';
    });
})();