let usuarioActual = JSON.parse(sessionStorage.getItem('usuarioActual'));
document.getElementById('nombreUsuario').innerText = usuarioActual ? usuarioActual.nombre : 'Invitado';