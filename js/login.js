//--- Datos de acceso
let usuarios = JSON.parse(sessionStorage.getItem('usuarios'));

if (!usuarios) {
    usuarios = [
        {
            acceso: {
                usuario: 'demo@vcrstream.com',
                contrasenia: sha256_digest('VCRstream123')
            }
        }
    ];

    sessionStorage.setItem('usuarios', JSON.stringify(usuarios));
}

//--- Elementos del formulario
const formulario = document.getElementById('formulario-login');
const mensaje = document.getElementById('mensaje');

//--- Validar credenciales
formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    mensaje.innerText = '';

    const correo = document.getElementById('correo').value.trim();
    const contrasena = document.getElementById('contrasena').value.trim();
    usuarios = JSON.parse(sessionStorage.getItem('usuarios'));

    if (usuarios) {
        const usuario = usuarios.find(
            elemento => elemento.acceso.usuario === correo &&
                elemento.acceso.contrasenia === sha256_digest(contrasena)
        );

        if (usuario) {
            sessionStorage.setItem('usuario', JSON.stringify(usuario));
            window.location.href = 'index.html';
        } else {
            mensaje.innerText = 'El correo o la contraseña no son correctos.';
        }
    } else {
        mensaje.innerText = 'No hay usuarios registrados.';
    }
});
