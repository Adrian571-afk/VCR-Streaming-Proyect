let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

document.getElementById('formRegistro').addEventListener('submit', (e) => guardarUsuario(e));

const guardarUsuario = function(e) {
    e.preventDefault();

    const estado = document.getElementById('estado');
    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim().toLowerCase();
    const pass = document.getElementById('contrasena').value;
    const rol = document.getElementById('rol').value;

    const correoExiste = usuarios.some(u => u.acceso.correo === correo);

    if (rol === '' || correoExiste) {
        estado.style.color = 'red';
        estado.innerText = correoExiste ? 'No Guardado (El correo ya está registrado)' : 'No Guardado (Selecciona un rol)';
        return;
    }

    let nuevoUsuario = {
        nombre: nombre,
        rol: rol,
        acceso: {
            correo: correo,
            contrasenia: sha256_digest(pass)
        }
    };

    usuarios.push(nuevoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    estado.style.color = 'green';
    estado.innerText = 'Guardado';
    document.getElementById('formRegistro').reset();
};