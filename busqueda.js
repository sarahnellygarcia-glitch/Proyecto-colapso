function buscarLibros(){
    let texto = document.getElementById("caja-busqueda").value.toLowerCase();

    let contenedor = document.getElementById("resultados-busqueda");

    let html = "";/*Es la hoja en blanco que pega las plabras que coinciden con lo escritp*/

    let idsMostrados = [];

    let i = 0; /*empieza desde el libro cero pa abajo*/

    while (i < catalogo.length){/*empieza recorrer todo desde el cero*/
        let j = 0;

        while (j < catalogo[i].libros.length){
            let libro = catalogo[i].libros[j]; /*revisa el catalogo y luego los libros*/

        let tituladoMin = libro.titulo.toLowerCase(); /*toLowerCase hace letras pequeñas por si acaso*/
        let autorMin = libro.autor.toLowerCase();
        let categoriaMin = libro.categoria.toLowerCase();
 
        /*filtro de que si es*/ 
        /*Include: "¿El título del libro (tituladoMin) incluye las letras que escribió el usuario (texto)?"*/
        if (tituladoMin.includes (texto) || autorMin.includes(texto) || categoriaMin.includes(texto)) {
            if (!idsMostrados.includes(libro.id)){/*!: NO, en pocas palabras el que pregunta si es rpetido o no*/
                idsMostrados.push(libro.id);/*lo encontro pero es nuevo asi que lo metio dentro*/

                /*es para abrir los libros*/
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