document.addEventListener("DOMContentLoaded", () => {
  // 1. Verificar sesión y rol
  const sesion = JSON.parse(sessionStorage.getItem("usuario"));

  if (!sesion || sesion.rol !== "Administrador") {
    alert("Acceso denegado. Inicia sesión como Administrador.");
    window.location.href = "login.html";
    return;
  }

  // 2. Mostrar nombre del administrador activo (ID corregido: nombre-admin)
  document.getElementById("nombre-admin").textContent = sesion.nombre;

  // 3. Cargar y mostrar todos los usuarios registrados
  cargarUsuarios();

  // 4. Configurar cierre de sesión (ID corregido: btn-logout y clave: usuario)
  document.getElementById("btn-logout").addEventListener("click", () => {
    sessionStorage.removeItem("usuario");
    window.location.href = "login.html";
  });
});

function cargarUsuarios() {
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  // ID corregido: tabla-usuarios-body
  const tbody = document.getElementById("tabla-usuarios-body");
  tbody.innerHTML = "";

  if (usuarios.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="4" class="mensaje-tabla-vacia">No hay usuarios registrados.</td>
      </tr>
    `;
    return;
  }

  usuarios.forEach((usuario, index) => {
    const fila = document.createElement("tr");
    const correo = usuario.acceso ? usuario.acceso.correo : "Sin correo";

    fila.innerHTML = `
      <td>${index + 1}</td>
      <td>${usuario.nombre}</td>
      <td>${correo}</td>
      <td><span class="badge-rol">${usuario.rol}</span></td>
    `;
    tbody.appendChild(fila);
  });
}