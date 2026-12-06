const usuarios = JSON.parse(sessionStorage.getItem('usuarios'));

console.table(usuarios);
const mensaje = document.getElementById("mensaje");
const userData = document.getElementById("usuario");

document.getElementById("formulario").addEventListener('submit', (e) => ingresar(e));

let ingresar = function(e) {
    e.preventDefault();
    
    if (usuarios) {
        const email = document.getElementById("email").value.trim();
        const password = sha256_digest(document.getElementById("password").value.trim());

        const usuario = usuarios.find(usuario => usuario.acceso.email === email && usuario.acceso.password === sha256_digest(password));
        if (usuario) {
            mensaje.innerText = "¡Bienvenido, " + usuario.nombre + "!";
            document.getElementById("cerrarSesion").classList.add("mostrarBoton");
            datosUsuario.innerHTML = `
                <p><strong>Nombre:</strong> ${usuario.nombre}</p>
                <p><strong>Email:</strong> ${usuario.acceso.email}</p>
                <p><strong>Rol:</strong> ${usuario.rol}</p>
            `;
            sessionStorage.setItem('usuarioActual', JSON.stringify(usuario));
        } else {
            mensaje.innerText = "Usuario o contraseña incorrectos.";
            document.getElementById("cerrarSesion").classList.remove("mostrarBoton");
        }
    }else {

        mensaje.innerText = "No hay usuarios registrados.";
    }
    document.getElementById("cerrarSesion").addEventListener('click', () => {
        sessionStorage.removeItem('usuarioActual');
        mensaje.innerText = "Sesión cerrada.";
        document.getElementById("cerrarSesion").classList.remove("mostrarBoton");
        datosUsuario.innerHTML = '';
    });
};