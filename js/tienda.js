const urlImagenesTMDB = 'https://image.tmdb.org/t/p/w500';
const carritoGuardado = JSON.parse(sessionStorage.getItem('carrito') || '[]');
let peliculas = [];

const contenedor = document.getElementById('productos');
const estadoCatalogo = document.getElementById('estadoCatalogo');
const filtro = document.getElementById('filtro');
const categoriaSelect = document.getElementById('categoriaSelect');

const catalogoDemo = [
    { id: 27205, title: 'El origen', release_date: '2010-07-15', vote_average: 8.4, genre_ids: [28, 878], overview: 'Un ladrón especializado en sueños recibe una misión casi imposible.', poster_path: '/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg' },
    { id: 693134, title: 'Duna: Parte dos', release_date: '2024-02-27', vote_average: 8.2, genre_ids: [878, 12], overview: 'Paul Atreides se une a los fremen en su viaje por Arrakis.', poster_path: '/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg' },
    { id: 569094, title: 'Spider-Man: A través del Spider-Verso', release_date: '2023-05-31', vote_average: 8.3, genre_ids: [16, 28, 12], overview: 'Miles Morales cruza universos y encuentra nuevas versiones de Spider-Man.', poster_path: '/8Vt6mWEReuyOf61Lnj5Xj704m8.jpg' },
    { id: 155, title: 'El caballero de la noche', release_date: '2008-07-16', vote_average: 8.5, genre_ids: [28, 18], overview: 'Batman enfrenta a un enemigo que pone a prueba a toda Ciudad Gótica.', poster_path: '/qJ2tW6WMUDux911r6m7haRef0WH.jpg' },
    { id: 109445, title: 'Frozen: Una aventura congelada', release_date: '2013-11-20', vote_average: 7.2, genre_ids: [16, 12, 35], overview: 'Anna emprende una aventura para encontrar a su hermana Elsa.', poster_path: '/kgwjIb2JDHRhNk13lmSXiClFjVk.jpg' },
    { id: 157336, title: 'Interestelar', release_date: '2014-11-05', vote_average: 8.4, genre_ids: [12, 18, 878], overview: 'Un grupo de exploradores viaja más allá de esta galaxia.', poster_path: '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg' },
    { id: 634649, title: 'Spider-Man: Sin camino a casa', release_date: '2021-12-15', vote_average: 8.0, genre_ids: [28, 12, 878], overview: 'Peter Parker pide ayuda para recuperar su vida normal.', poster_path: '/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg' },
    { id: 550, title: 'El club de la pelea', release_date: '1999-10-15', vote_average: 8.4, genre_ids: [18], overview: 'Un oficinista conoce a un vendedor de jabón y funda un club secreto.', poster_path: '/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg' }
];

function escaparHTML(texto) {
    return String(texto || '').replace(/[&<>"']/g, caracter => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[caracter]));
}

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

function actualizarContador() {
    const cantidad = carritoGuardado.reduce((total, producto) => total + producto.cantidad, 0);
    document.getElementById('contadorCarrito').textContent = cantidad;
}

function obtenerNombreGenero(ids) {
    const nombres = { 28: 'Acción', 12: 'Aventura', 16: 'Animación', 35: 'Comedia', 18: 'Drama', 878: 'Ciencia ficción', 27: 'Terror' };
    const id = (ids || []).find(genero => nombres[genero]);
    return nombres[id] || 'Película';
}

function mostrarPeliculas(lista) {
    const texto = filtro.value.trim().toLocaleLowerCase('es');
    const genero = categoriaSelect.value;
    const filtradas = lista.filter(pelicula => {
        const coincideTexto = (pelicula.title || '').toLocaleLowerCase('es').includes(texto);
        const coincideGenero = genero === 'todos' || (pelicula.genre_ids || []).includes(Number(genero));
        return coincideTexto && coincideGenero;
    });

    if (filtradas.length === 0) {
        contenedor.innerHTML = '<p class="estado-catalogo">No encontramos películas con esos filtros.</p>';
        return;
    }

    contenedor.innerHTML = filtradas.map(pelicula => {
        const datos = escaparHTML(JSON.stringify({
            id: pelicula.id,
            title: pelicula.title,
            poster: pelicula.poster_path ? urlImagenesTMDB + pelicula.poster_path : '',
            year: (pelicula.release_date || '').slice(0, 4),
            rating: pelicula.vote_average || 0
        }));
        const imagen = pelicula.poster_path ? urlImagenesTMDB + pelicula.poster_path : '';
        const titulo = escaparHTML(pelicula.title || 'Película');
        const descripcion = escaparHTML(pelicula.overview || 'Una película para disfrutar en VCRStream.');

        return `<article class="tarjeta-pelicula">
            <div class="poster-contenedor">
                ${imagen ? `<img class="poster" src="${escaparHTML(imagen)}" alt="Portada de ${titulo}" loading="lazy" onerror="this.style.display='none'">` : ''}            </div>
            <div class="datos-pelicula">
                <h3>${titulo}</h3>
                <p class="meta-pelicula">${escaparHTML((pelicula.release_date || '').slice(0, 4))} · ${obtenerNombreGenero(pelicula.genre_ids)} · ★ ${Number(pelicula.vote_average || 0).toFixed(1)}</p>
                <p class="descripcion-pelicula">${descripcion}</p>
                <div class="acciones-pelicula">
                    <button class="boton boton-rentar" type="button" data-modo="renta" data-pelicula='${datos}'>Rentar · $49</button>
                    <button class="boton boton-comprar" type="button" data-modo="compra" data-pelicula='${datos}'>Comprar · $149</button>
                </div>
            </div>
        </article>`;
    }).join('');

    contenedor.querySelectorAll('[data-pelicula]').forEach(boton => {
        boton.addEventListener('click', () => {
            const pelicula = JSON.parse(boton.dataset.pelicula);
            agregarAlCarrito(pelicula, boton.dataset.modo);
        });
    });
}

function agregarAlCarrito(pelicula, modo) {
    const idCarrito = pelicula.id + '-' + modo;
    const existente = carritoGuardado.find(producto => producto.idCarrito === idCarrito);

    if (existente) {
        existente.cantidad += 1;
    } else {
        carritoGuardado.push({
            idCarrito: idCarrito,
            id: pelicula.id,
            title: pelicula.title,
            poster: pelicula.poster,
            year: pelicula.year,
            modo: modo,
            precio: modo === 'renta' ? 49 : 149,
            cantidad: 1
        });
    }

    sessionStorage.setItem('carrito', JSON.stringify(carritoGuardado));
    actualizarContador();
    estadoCatalogo.textContent = 'Agregada al carrito: ' + pelicula.title + ' (' + (modo === 'renta' ? 'renta' : 'compra') + ').';
}

async function cargarPeliculas() {
    estadoCatalogo.textContent = 'Cargando catálogo...';
    try {
        const respuesta = await fetch('peliculas.json', { cache: 'no-store' });
        if (!respuesta.ok) throw new Error('Respuesta HTTP ' + respuesta.status);
        const datos = await respuesta.json();
        if (!Array.isArray(datos.results) || datos.results.length === 0) {
            throw new Error('El archivo de catálogo no contiene películas.');
        }
        peliculas = datos.results;
        estadoCatalogo.textContent = datos.source === 'tmdb'
            ? 'Catálogo TMDB actualizado el ' + new Date(datos.generatedAt).toLocaleDateString('es-MX') + '.'
            : 'Catálogo de demostración. Actualiza peliculas.json desde GitHub Actions para cargar películas de TMDB.';
        mostrarPeliculas(peliculas);
    } catch (error) {
        peliculas = catalogoDemo;
        estadoCatalogo.textContent = 'No se pudo leer peliculas.json. Mostramos el catálogo de demostración.';
        mostrarPeliculas(peliculas);
    }
}

actualizarContador();
filtro.addEventListener('input', () => mostrarPeliculas(peliculas));
categoriaSelect.addEventListener('change', () => mostrarPeliculas(peliculas));
cargarPeliculas();
