const fs = require('node:fs');
const path = require('node:path');

const token = process.env.TMDB_READ_ACCESS_TOKEN;

if (!token) {
    console.error('Falta el secreto TMDB_READ_ACCESS_TOKEN en GitHub Actions.');
    process.exit(1);
}

async function generarCatalogo() {
    const cantidadPaginas = 5;
    const peliculas = [];

    for (let pagina = 1; pagina <= cantidadPaginas; pagina++) {
        const parametros = new URLSearchParams({
            language: 'es-MX',
            page: String(pagina)
        });
        const respuesta = await fetch(
            'https://api.themoviedb.org/3/movie/popular?' + parametros.toString(),
            {
                headers: {
                    Authorization: 'Bearer ' + token,
                    accept: 'application/json'
                }
            }
        );

        if (!respuesta.ok) {
            throw new Error('TMDB respondió con estado HTTP ' + respuesta.status + ' en la página ' + pagina + '.');
        }

        const datos = await respuesta.json();
        if (!Array.isArray(datos.results) || datos.results.length === 0) {
            if (pagina === 1) {
                throw new Error('TMDB no devolvió películas populares.');
            }
            break;
        }

        peliculas.push(...datos.results);
        if (pagina >= datos.total_pages) break;
    }

    const catalogo = {
        source: 'tmdb',
        generatedAt: new Date().toISOString(),
        results: peliculas.map(pelicula => ({
            id: pelicula.id,
            title: pelicula.title,
            release_date: pelicula.release_date,
            vote_average: pelicula.vote_average,
            genre_ids: pelicula.genre_ids,
            overview: pelicula.overview,
            poster_path: pelicula.poster_path
        }))
    };

    const destino = path.join(__dirname, '..', 'peliculas.json');
    fs.writeFileSync(destino, JSON.stringify(catalogo, null, 2) + '\n', 'utf8');
    console.log('Catálogo guardado en peliculas.json (' + catalogo.results.length + ' películas).');
}

generarCatalogo().catch(error => {
    console.error('No se pudo generar el catálogo:', error.message);
    process.exit(1);
});
