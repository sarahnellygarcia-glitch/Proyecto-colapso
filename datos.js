class Libro {
    constructor(id, titulo, categoria, idioma, autor, portada, contraportada, descripcion, estado){
        this.id = String(id); /*"A este libro nuevo que estoy fabricando, ponle el título que me acaban de pasar".*/
        this.titulo = titulo;
        this.categoria = categoria;
        this.idioma = idioma;
        this.autor = autor;
        this.portada = portada;
        this.contraportada = contraportada;
        this. descripcion = descripcion;
        this.estado = estado;
    }
}
class Categoria{
    constructor(nombre,libros){
        this.nombre = nombre;
        this.libros = libros;
    }
}
const catalogo = [
    new Categoria("Más recientes (Donaciones)", [
        new Libro("batman", "Batman: Year One", "Cómic, manga y novela grafica", "Español", "Frank Miller y David Mazzucchelli", "Img/Portada-Comic-Superhéroes.jpeg", "Img/Contraportada-Comic-Superhéroes.jpeg", "Relata los inicios de Bruce Wayne como Batman y el teniente James Gordon en una corrupta Gotham City.", "Usado, bien conservado."),
        new Libro("amulet", "Amulet", "Cómics, manga y novela gráfica", "Español", "Kazu Kibuishi", "Img/Portada-Comic-Fantasía.jpeg", "Img/Contraportada-Comic-Fantasía.jpeg", "Emily y Navin descubren un amuleto mágico que los lleva a un mundo subterráneo.", "Como nuevo."),
        new Libro("little-prince", "The Little Prince", "Infantil y juvenil", "Español", "Antoine de Saint-Exupéry", "Img/Portada-Cuentos-Fantástico.jpeg", "Img/Contraportada-Cuentos-Fantástico.jpeg", "Un piloto varado en el desierto conoce a un pequeño príncipe.", "Buen estado.")
    ]),
    new Categoria("Arte y diseño", []),
    new Categoria("Autoayuda y bienestar", []),
    new Categoria("Biografías y memorias", []),
    new Categoria("Ciencia y tecnología", [
        new Libro("biology", "Biology", "Ciencia y tecnología", "Español", "Autor Ejemplo", "Img/Portada-Educativos- Ciencia.jpeg", "Img/Portada-Educativos- Ciencia.jpeg", "Introducción completa a las ciencias biológicas.", "Buen estado.")
    ]),
    new Categoria("Ciencias sociales y humanidades", []),
    new Categoria("Cocina y estilo de vida", []),
    new Categoria("Deportes y actividades al aire libre", []),
    new Categoria("Economía y negocios", []),
    new Categoria("Educación e idiomas", []),
    new Categoria("Fantasía y ciencia ficción", []),
    new Categoria("Cómics, manga y novela gráfica", [
        new Libro("amulet", "Amulet", "Cómics, manga y novela gráfica", "Español", "Kazu Kibuishi", "Img/Portada-Comic-Fantasía.jpeg", "Img/Contraportada-Comic-Fantasía.jpeg", "Emily y Navin descubren un amuleto mágico.", "Como nuevo."),
        new Libro("batman", "Batman: Year One", "Cómics, manga y novela gráfica", "Español", "Frank Miller y David Mazzucchelli", "Img/Portada-Comic-Superhéroes.jpeg", "Img/Contraportada-Comic-Superhéroes.jpeg", "Relata los inicios de Bruce Wayne como Batman.", "Usado, bien conservado."),
        new Libro("dog-man", "Dog Man", "Cómics, manga y novela gráfica", "Español", "Dav Pilkey", "Img/Portada-Comic-Humor.jpeg", "Img/Portada-Comic-Humor.jpeg", "Las aventuras de un policía mitad perro y mitad humano.", "Buen estado.")
    ]),
    new Categoria("Historia", []),
    new Categoria("Infantil y juvenil", [
        new Libro("little-prince", "The Little Prince", "Infantil y juvenil", "Español", "Antoine de Saint-Exupéry", "Img/Portada-Cuentos-Fantástico.jpeg", "Img/Contraportada-Cuentos-Fantástico.jpeg", "Un piloto conoce a un pequeño príncipe.", "Buen estado."),
        new Libro("goosebumps", "Goosebumps", "Infantil y juvenil", "Español", "R.L. Stine", "Img/Portada-Cuentos-Terror.jpeg", "Img/Portada-Cuentos-Terror.jpeg", "Historias escalofriantes para jóvenes lectores.", "Buen estado."),
        new Libro("cinderella", "Cinderella", "Infantil y juvenil", "Español", "Charles Perrault", "Img/Portada-Cuentos-Infantil clásico.jpeg", "Img/Portada-Cuentos-Infantil clásico.jpeg", "El clásico cuento de hadas de Cenicienta.", "Buen estado.")
    ]),
    new Categoria("Literatura y novela (general, clásica y contemporánea)", []),
    new Categoria("Misterio, suspenso y terror", []),
    new Categoria("Romance", []),
];
function cargarDonacionesDelequipo() { /*revisa si donaron*/
    const datosGuardados = localStorage.getItem("storydrop_libros");
    if (!datosGuardados) return;/* si no donaron, regresa*/
    
    const listDonaciones = JSON.parse(datosGuardados);
    let k= 0;
    
    while (k < listDonaciones.length) {/*revisa lo que donaron*/
        let d = listDonaciones[k];

        let fotoPortada = (d.imagenes && d.imagenes.length > 0) ? d.imagenes: "Img/Portada-Comic-Fantasía.jpeg";
        let fotoContra = (d.imagenes && d.imagenes.length > 1) ? d.imagenes: fotoPortada;
        let estadoCompleto = d.estadoLibro + ". " + d.detalleEstado;

        let libroNuevo = new Libro(
            d.id, 
            d.titulo, 
            d.categoria, 
            "(" + d.idioma.toUpperCase() + ")",/*lo vueelve todo mayusculas*/
             d.autor, 
             fotoPortada, 
             fotoContra, 
             d.descripcion, 
             estadoCompleto
        );
        catalogo[0].libros.unshift(libroNuevo);/*Más recientes (Donaciones)" y con ushif lo mete al principio*/
        let m = 1;
        while (m < catalogo.length) {/*ordena los estantes*/
           if (catalogo[m].nombre === d.categoria) {/*pregunta que si la categoria es igual o no a uno de ellos*/
                catalogo[m].libros.unshift(libroNuevo);
                break;
            }
            m++;
        }
        k++;
    }
}
cargarDonacionesDelequipo();