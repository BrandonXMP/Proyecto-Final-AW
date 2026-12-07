const usuarioActual = JSON.parse(sessionStorage.getItem('usuarioActual'));

if (usuarioActual) {
    document.getElementById("nombreUsuario1").textContent = usuarioActual.nombre;
    document.getElementById("correoUsuario").textContent = usuarioActual.acceso.email;
    document.getElementById("rolUsuario").textContent = usuarioActual.rol;
    console.log(usuarioActual.nombre);
    console.table(usuarioActual);
} else {
    console.log("No hay usuario actual en sesión.");
}