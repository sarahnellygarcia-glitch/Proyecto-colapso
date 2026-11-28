function dibujarCatalogo() {
    const contenedorPrincipal = document.getElementById("catalogo-principal");
    let i = 0;

    while (i < catalogo.length) {
        let seccion = catalogo[i];
        if (seccion.libros.length > 0) {
            let tarjetasHTML = "";
            let j = 0;

            while (j < seccion.libros.length) {
                let libro = seccion.libros[j];
                tarjetasHTML = tarjetasHTML + `
                <div class="Carrusel">
                    <a href="DetallesImport.html?id=${libro.id}">
                        <h4><small>Autor: </small>${libro.autor}</h4>
                        <picture><img src="${libro.portada}" alt="${libro.titulo}"></picture>
                        <h3><p>${libro.titulo}</p></h3>
                    </a>
                </div>
                `;
                j++;
            }
            contenedorPrincipal.innerHTML = contenedorPrincipal.innerHTML + `
                <div class="seccion-principal" style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="display: flex; flex-direction: row; align-items: center; gap: 10px;">
                        <h2>${seccion.nombre}</h2>
                        <button class="flecha-carrusel" onclick="moverIzquierda(${i})">&#10094;</button>
                        <button class="flecha-carrusel" onclick="moverDerecha(${i})">&#10095;</button>
                     </div>
                    <a href="categoria.html?genero=${encodeURIComponent(seccion.nombre)}" class="boton-mover">Más</a>
                </div>
                <div class="carrusel-contenedor">
                    <div class="Carrusel-track" id="carrusel-${i}">
                        ${tarjetasHTML}

                    </div>
                </div>
            `;
        }
        i++;
    }
}
function moverIzquierda(numero){
    let carrusel = document.getElementById("carrusel-" + numero);
    carrusel.scrollLeft = carrusel.scrollLeft - 270;
}

function moverDerecha(numero){
    let carrusel = document.getElementById("carrusel-" + numero);
    carrusel.scrollLeft = carrusel.scrollLeft + 270;
}
dibujarCatalogo();