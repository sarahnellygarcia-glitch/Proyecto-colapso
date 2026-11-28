function cargarDetalle(){
    const params = new URLSearchParams(window.location.search);
    const idBuscado = params.get("id");
    let i = 0;
    /*lo mismo cuando lepicas al libro lo registra*/

    while (i < catalogo.length){
        let j = 0;
        while (j < catalogo[i].libros.length){/*revisa libro por libro*/
            let libro = catalogo[i].libros[j];/*• Agarra el libro que tiene en la mano en ese momento.*/
            if (libro.id === idBuscado){
                document.title = libro.titulo + " - StoryDrop";
                document.getElementById("libro-titulo").textContent = libro.titulo;
                document.getElementById("libro-subtexto").textContent = libro.idioma + " De:" + libro.autor;
                document.getElementById("libro-portada").src = libro.portada;
                document.getElementById("libro-contraportada").src = libro.contraportada;
                document.getElementById("libro-descripcion").textContent = libro.descripcion;
                document.getElementById("libro-estado").textContent = libro.estado;
                return;
            }
            j++;
        }
        i++;
    }
}
cargarDetalle();