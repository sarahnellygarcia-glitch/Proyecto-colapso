function buscarLibros(){
    let texto = document.getElementById("caja-busqueda").value.toLowerCase();
    let contenedor = document.getElementById("resultados-busqueda");
    let html = "";
    let idsMostrados = [];
    let i = 0;
    while (i < catalogo.length){
        let j = 0;
        while (j < catalogo[i].libros.length){
            let libro = catalogo[i].libros[j];
        let tituladoMin = libro.titulo.toLowerCase();
        let autorMin = libro.autor.toLowerCase();
        let categoriaMin = libro.categoria.toLowerCase();
        if (tituladoMin.includes (texto) || autorMin.includes(texto) || categoriaMin.includes(texto)) {
            if (!idsMostrados.includes(libro.id)){
                idsMostrados.push(libro.id);
                html = html + `
                    <div class="Carrusel">
                            <a href="DetallesImport.html?id=${libro.id}">
                                <h4><small>Autor: </small>${libro.autor}</h4>
                                <picture><img src="${libro.portada}" alt="${libro.titulo}"></picture>
                                <h3><p>${libro.titulo}</p></h3>
                            </a>
                        </div>
                    `;
                }
            }
            j++;
        }
        i++;
    }
    if (html === ""){
        contenedor.innerHTML = "<h3 style='color: #57350e;'> No se encontraron libros con ese nombre.</h3>";}
        else{
            contenedor.innerHTML = html;
        }
    }
buscarLibros();