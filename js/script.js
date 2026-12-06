let usuarios = new Array();
let j = 0;

document.getElementById("formulario").addEventListener("submit", (e) => vaciarFormulario(e));
let vaciarFormulario = function(e) {
    e.preventDefault();

    let usuario = {
        nombre: '',
        acceso: {
            email: '',
            password: null
        },
        rol: ['cliente', 'admin', 'soporte']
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
    usuarios[j] = usuario;
    j++;
    console.table(usuarios);
    document.querySelectorAll("input").forEach(element => element.value = '');
    sessionStorage.setItem('usuarios', JSON.stringify(usuarios));
};

