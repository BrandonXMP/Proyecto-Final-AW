const usuarios = JSON.parse(sessionStorage.getItem('usuarios'));

const mensaje = document.getElementById("resultado");
const userData = document.getElementById("usuario");
const datosUsuario = document.getElementById("datosUsuario");
document.getElementById("formulario").addEventListener('submit', (e) => ingresar(e));

document.getElementById("cerrarSesion").addEventListener('click', () => {
    sessionStorage.removeItem('usuarioActual');
    mensaje.innerText = "Sessión cerrada.";
    document.getElementById("cerrarSesion").classList.remove("mostrarBoton");
    datosUsuario.innerHTML = '';
});

let ingresar = function(e) {
    e.preventDefault();
    
    if (usuarios) {
        const email = document.getElementById("correo").value.trim();
        const password = sha256_digest(document.getElementById("contrasenia").value.trim());

        const usuario = usuarios.find(usuario => usuario.acceso.email === email && usuario.acceso.password === password);
        if (usuario) {
            mensaje.innerText = "Acceso Correcto";
            document.getElementById("cerrarSesion").classList.add("mostrarBoton");
            datosUsuario.innerHTML = `
                <p><strong>Nombre:</strong> ${usuario.nombre}</p>
            `;
            sessionStorage.setItem('usuarioActual', JSON.stringify(usuario));
            verificarRol();
        } else {
            mensaje.innerText = "Usuario o contraseña incorrectos.";
            document.getElementById("cerrarSesion").classList.remove("mostrarBoton");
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
}