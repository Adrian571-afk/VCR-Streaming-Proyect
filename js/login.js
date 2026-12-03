//--- Datos de acceso
let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

if (!usuarios.some(u => u.acceso.correo === 'demo@vcrstream.com')) {
    usuarios.push ({
        nombre: 'Usuario Demo',
        rol: 'Cliente',
        acceso: {
            correo: 'demo@vcrstream.com',
            contrasenia: sha256_digest('VCRstream123')
        }
    });

    localStorage.setItem('usuarios', JSON.stringify(usuarios));
}

//--- Elementos del formulario
const formulario = document.getElementById('formulario-login');
const mensaje = document.getElementById('mensaje');

//--- Validar credenciales
formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    mensaje.innerText = '';

    const correo = document.getElementById('correo').value.trim().toLowerCase();
    const contrasena = document.getElementById('contrasena').value;
    usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

    if (usuarios.length > 0) {
        const usuario = usuarios.find(
            elemento => elemento.acceso.correo === correo &&
                elemento.acceso.contrasenia === sha256_digest(contrasena)
        );

        if (usuario) {
            const sesionUsuario = {
                nombre: usuario.nombre,
                rol: usuario.rol,
                acceso: {
                    correo: usuario.acceso.correo
                }
            };
            sessionStorage.setItem('usuario', JSON.stringify(sesionUsuario));
            
            switch (usuario.rol) {
                case 'Administrador':
                    window.location.href = 'admin.html';
                    break;
                case 'Cliente':
                    window.location.href = 'index.html';
                    break;
                default:
                    window.location.href = 'soporte.html';
            }
        } else {
            mensaje.innerText = 'El correo o la contraseña no son correctos.';
        }
    } else {
        mensaje.innerText = 'No hay usuarios registrados.';
    }
});
