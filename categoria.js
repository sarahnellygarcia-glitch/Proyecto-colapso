function mostrarLibrosCategoria() {
    const params = new URLSearchParams(window.location.search);
    const genero = params.get('genero');
    let i = 0;
 while (i < catalogo.length) {
    if (catalogo[i].nombre === genero){
        document.getElementById("titulo-categoria").textContent = catalogo[i].nombre;
        let html = "";
        let j = 0;
        while (j < catalogo[i].libros.length){
            let libro = catalogo[i].libros[j];
            html = html + `
                <div class="Carrusel">
                    <a href="DetallesImport.html?id=${libro.id}">
                        <h4><small>Autor:</small> ${libro.autor}</h4>
                        <picture><img src="${libro.portada}" alt="${libro.titulo}"></picture>
                        <h3><p>${libro.titulo}</p></h3>
                    </a>
                </div>
                `;
                j++;
            }
            document.getElementById("cuadricula-libros").innerHTML = html;
            break;
        }
        i++;
    }
}
mostrarLibrosCategoria();
