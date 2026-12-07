let usuarios = JSON.parse(sessionStorage.getItem('usuarios')) || [];

document.getElementById("formulario")?.addEventListener("submit", (e) => vaciarFormulario(e));
let vaciarFormulario = function(e) {
    e.preventDefault();

    let usuario = {
        nombre: '',
        acceso: {
            email: '',
            password: null
        },
        rol: ''
    }
    let nombre = document.querySelector("#formulario input[type='text']");
    let email = document.querySelector("#formulario input[type='email']");
    let password = document.querySelector("#formulario input[type='password']");
    let rol = document.querySelector("#formulario select");
    usuario.nombre = nombre.value;
    usuario.acceso.email = email.value;
    usuario.acceso.password = sha256_digest(password.value);
    usuario.rol = rol.value;

    console.table(usuario);
    usuarios.push(usuario);
    console.table(usuarios);
    document.querySelectorAll("#formulario input").forEach(element => element.value = '');
    sessionStorage.setItem('usuarios', JSON.stringify(usuarios));
};
