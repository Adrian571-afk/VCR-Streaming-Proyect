const usuarioGuardado = sessionStorage.getItem('usuario');

if (!usuarioGuardado) {
    window.location.replace('login.html');
} else {
    try {
        const usuario = JSON.parse(usuarioGuardado);

        document.getElementById('nombreUsuario').textContent =
            usuario.nombre || 'No disponible';

        document.getElementById('correoUsuario').textContent =
            usuario.acceso?.correo || 'No disponible';

        document.getElementById('rolUsuario').textContent =
            usuario.rol || 'No disponible';
        
        const rolNormalizado = String(usuario.rol || '').toLowerCase().trim();
        const btnIrTienda = document.getElementById('btnIrTienda');

        if (rolNormalizado === 'soporte' && btnIrTienda) {
            btnIrTienda.remove();
        }

    } catch (error) {
        sessionStorage.removeItem('usuario');
        window.location.replace('login.html');
    }
}

document.getElementById('btnCerrarSesion').addEventListener('click', () => {
    sessionStorage.removeItem('usuario');
    window.location.replace('login.html');
});