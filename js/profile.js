const usuarioActual = JSON.parse(sessionStorage.getItem('usuarioActual'));

if (usuarioActual) {
    document.getElementById("nombreUsuario").textContent = usuarioActual.nombre;
    document.getElementById("correoUsuario").textContent = usuarioActual.acceso.email;
    document.getElementById("rolUsuario").textContent = usuarioActual.rol;
} else {
    console.log("No hay usuario actual en sesión.");
}