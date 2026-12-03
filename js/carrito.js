const contenido = document.getElementById('contenidoCarrito');
let carrito = JSON.parse(sessionStorage.getItem('carrito') || '[]');

function obtenerUsuario() {
    const usuarioGuardado = sessionStorage.getItem('usuario');
    if (!usuarioGuardado) {
        window.location.replace('login.html');
        return null;
    }

    try {
        return JSON.parse(usuarioGuardado);
    } catch (error) {
        sessionStorage.removeItem('usuario');
        window.location.replace('login.html');
        return null;
    }
}

const usuarioActual = obtenerUsuario();
if (usuarioActual) {
    document.getElementById('usuario').textContent = 'Hola, ' + (usuarioActual.nombre || 'cinefilo');
}

function formatoPrecio(precio) {
    return '$' + Number(precio).toFixed(2) + ' MXN';
}

function escaparHTML(texto) {
    return String(texto || '').replace(/[&<>"']/g, caracter => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[caracter]));
}

function guardarCarrito() {
    sessionStorage.setItem('carrito', JSON.stringify(carrito));
}

function renderizarCarrito() {
    const cantidad = carrito.reduce((total, producto) => total + producto.cantidad, 0);
    const total = carrito.reduce((suma, producto) => suma + producto.precio * producto.cantidad, 0);

    document.getElementById('cantidadArticulos').textContent = '(' + cantidad + ')';
    document.getElementById('resumenCantidad').textContent = cantidad;
    document.getElementById('totalCarrito').textContent = formatoPrecio(total);

    if (carrito.length === 0) {
        contenido.innerHTML = `<div class="carrito-vacio">
            <h2>Tu carrito está vacío</h2>
            <p>Explora el catálogo y agrega una renta o compra.</p>
            <a href="tienda.html">Volver a la tienda</a>
        </div>`;
        return;
    }

    contenido.innerHTML = carrito.map((producto, indice) => `<article class="item-carrito">
        <img src="${escaparHTML(producto.poster)}" alt="Portada de ${escaparHTML(producto.title)}" onerror="this.style.visibility='hidden'">
        <div>
            <h3>${escaparHTML(producto.title)}</h3>
            <p>${formatoPrecio(producto.precio)} · ${producto.modo === 'renta' ? 'Renta por 48 horas' : 'Compra digital'}</p>
            <span class="etiqueta-tipo">${producto.modo === 'renta' ? 'RENTA' : 'COMPRA'}</span>
        </div>
        <div>
            <div class="controles-cantidad">
                <button type="button" class="disminuir" data-indice="${indice}" aria-label="Disminuir cantidad">−</button>
                <span>${producto.cantidad}</span>
                <button type="button" class="aumentar" data-indice="${indice}" aria-label="Aumentar cantidad">+</button>
            </div>
            <button type="button" class="boton-eliminar" data-indice="${indice}">Eliminar</button>
        </div>
    </article>`).join('');

    contenido.querySelectorAll('.aumentar').forEach(boton => {
        boton.addEventListener('click', () => cambiarCantidad(Number(boton.dataset.indice), 1));
    });
    contenido.querySelectorAll('.disminuir').forEach(boton => {
        boton.addEventListener('click', () => cambiarCantidad(Number(boton.dataset.indice), -1));
    });
    contenido.querySelectorAll('.boton-eliminar').forEach(boton => {
        boton.addEventListener('click', () => eliminarProducto(Number(boton.dataset.indice)));
    });
}

function cambiarCantidad(indice, cambio) {
    carrito[indice].cantidad += cambio;
    if (carrito[indice].cantidad <= 0) carrito.splice(indice, 1);
    guardarCarrito();
    renderizarCarrito();
}

function eliminarProducto(indice) {
    carrito.splice(indice, 1);
    guardarCarrito();
    renderizarCarrito();
}

document.getElementById('vaciarBtn').addEventListener('click', () => {
    carrito = [];
    guardarCarrito();
    renderizarCarrito();
});

document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (carrito.length === 0) {
        alert('Agrega una película antes de confirmar el pedido.');
        return;
    }

    alert('¡Pedido de prueba confirmado! No se realizó ningún cobro.');
    carrito = [];
    guardarCarrito();
    renderizarCarrito();
});

renderizarCarrito();
