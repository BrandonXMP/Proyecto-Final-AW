const usuarios = JSON.parse(sessionStorage.getItem('usuarios'));

const mensaje = document.getElementById("resultado");
const userData = document.getElementById("usuario");
const datosUsuario = document.getElementById("datosUsuario");
document.getElementById("formulario").addEventListener('submit', (e) => ingresar(e));

let ingresar = function(e) {
    e.preventDefault();
    
    if (usuarios) {
        const email = document.getElementById("correo").value.trim();
        const password = sha256_digest(document.getElementById("contrasenia").value.trim());

        const usuario = usuarios.find(usuario => usuario.acceso.email === email && usuario.acceso.password === password);
        if (usuario) {
            mensaje.innerText = "Acceso Correcto";
            // (quitada la línea de cerrarSesion.classList.add)
            datosUsuario.textContent = "Nombre: " + usuario.nombre;
            sessionStorage.setItem('usuarioActual', JSON.stringify(usuario));
            verificarRol();
        } else {
            mensaje.innerText = "Usuario o contraseña incorrectos.";
            // (quitada la línea de cerrarSesion.classList.remove)
        }
    } else {
        mensaje.innerText = "No hay usuarios registrados.";
    }
};

function verificarRol() {
    const usuarioActual = JSON.parse(sessionStorage.getItem('usuarioActual')).rol;
    switch (usuarioActual) {
        case 'admin':
            window.location.href = '../pages/admin.html';
            break;
        case 'soporte':
            window.location.href = '../pages/profile.html';
            break;
        case 'cliente':
        window.location.href = '../pages/catalog.html';
            break;
        default:
            mensaje.innerText = "Acceso Correcto";
    }
    console.log("Rol recibido:", usuarioActual, typeof usuarioActual);
}