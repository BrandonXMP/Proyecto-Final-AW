let usuarioActual = JSON.parse(sessionStorage.getItem('usuarioActual'));

function mostrarDatosUsuario() {
    if (usuarioActual) {
        const datosUsuario = document.getElementById("informacionUsuario");
        const nombreUsuario = document.getElementById("nombreUsuario");
        nombreUsuario.innerText = '' + usuarioActual.nombre;
        datosUsuario.innerHTML = `
            <p><strong>Nombre:</strong> ${usuarioActual.nombre}</p>
            <p><strong>Correo:</strong> ${usuarioActual.acceso.email}</p>
            <p><strong>Rol:</strong> ${usuarioActual.rol}</p>
        `;

        console.table(usuarioActual);
    } else {
        console.log("No hay usuario actual en sesión.");
    }
}
mostrarDatosUsuario();

document.getElementById("cerrarSesion").addEventListener('click', () => {
    sessionStorage.removeItem('usuarioActual');
    window.location.href = '../index.html';
});