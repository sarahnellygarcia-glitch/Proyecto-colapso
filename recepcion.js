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
                <div class="seccion-principal">
                    <h2>${seccion.nombre}</h2>
                    <a href="categoria.html?genero=${encodeURIComponent(seccion.nombre)}" class="boton-mover">Más</a>
                </div>
                <div class="carrusel-wrapper">
                    <button class="flecha-carrusel izquierda" onclick="moverCarrusel(this, -270)">&#10094;</button>
                    <div class="carrusel-contenedor">
                        <div class="Carrusel-track">
                            ${tarjetasHTML}
                        </div>
                    </div>
                    <button class="flecha-carrusel derecha" onclick="moverCarrusel(this, 270)">&#10095;</button>
                </div>
            `;
        }
        i++;
    }
}
function moverCarrusel(boton, distancia) {
    const wrapper = boton.parentElement;
    const track = wrapper.querySelector(".Carrusel-track");
    track.scrollBy({left: distancia, behavior: "smooth"});
}
dibujarCatalogo();
        