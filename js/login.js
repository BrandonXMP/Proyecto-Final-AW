const alumnos = JSON.parse(sessionStorage.getItem("alumnos"));

console.table(alumnos);
const mensaje = document.getElementById("mensaje");
const userData = document.getElementById("usuario");

document.getElementById("formulario").addEventListener("submit", (e) => ingresar(e));

let ingresar = function(e) {
    e.preventDefault();
    
    if (alumnos) {
        const email = document.getElementById("email").value.trim();
        const password = sha256_digest(document.getElementById("password").value.trim());

        const usuario = alumnos.find(alumno => alumno.acceso.email === email && alumno.acceso.password === password);
        if (usuario) {
            mensaje.innerText = "¡Bienvenido, " + usuario.nombre + "!";
            document.getElementById("cerrarSesion").classList.add("mostrarBoton");
            datosUsuario.innerHTML = `
                <p><strong>Nombre:</strong> ${usuario.nombre}</p>
                <p><strong>Email:</strong> ${usuario.acceso.email}</p>
                <p><strong>Rol:</strong> ${usuario.rol}</p>
            `;
        } else {
            mensaje.innerText = "Usuario o contraseña incorrectos.";
            document.getElementById("cerrarSesion").classList.remove("mostrarBoton");
        }
    }
};