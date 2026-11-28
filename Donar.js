const CLAVE_STORAGE = "storydrop_libros";


const inputImagen = document.getElementById("imagen");
const vistaPrevia = document.getElementById("vista-previa");
const selectCategoria = document.getElementById("categoria");
const btnDonar = document.getElementById("donarLibro");
const mensajeEstado = document.getElementById("mensaje-estado");

const nombreLibro = document.getElementById("nombre-libro");
const descripcionLibro = document.getElementById("descripcion-libro");

const selectIdioma = document.getElementById("idioma");
const contenedorOtroIdioma = document.getElementById("contenedor-otro-idioma");
const otroIdioma = document.getElementById("otro-idioma");

const autorLibro = document.getElementById("autor");

const selectEstado = document.getElementById("estado");
const descripcionEstado = document.getElementById("descripcion-estado");

const listaDonaciones = document.getElementById("lista-donaciones");

let imagenesSeleccionadas = [];

selectIdioma.addEventListener("change", () => {
  if (selectIdioma.value === "otro") {
    contenedorOtroIdioma.classList.remove("oculto");
  } else {
    contenedorOtroIdioma.classList.add("oculto");
    otroIdioma.value = "";
  }
});

inputImagen.addEventListener("change", (evento) => {
  const archivos = Array.from(evento.target.files);

  if (!archivos.length) return;

  imagenesSeleccionadas = [];

  archivos.forEach((archivo) => {
    if (!archivo.type.startsWith("image/")) return;

    const lector = new FileReader();

    lector.onload = (e) => {
      imagenesSeleccionadas.push(e.target.result);
      renderizarVistaPrevia();
    };

    lector.readAsDataURL(archivo);
  });

  inputImagen.value = "";
});

function renderizarVistaPrevia() {
  if (imagenesSeleccionadas.length > 0) {
    vistaPrevia.innerHTML = `
      <img
        src="${imagenesSeleccionadas[0]}"
        alt="Vista previa"
        class="imagen-preview"
      >
    `;
  } else {
    vistaPrevia.innerHTML = `
      <ion-icon name="image"></ion-icon>
      <p>Seleccionar imágenes</p>
    `;
  }
}

btnDonar.addEventListener("click", () => {
  const titulo = nombreLibro.value.trim();
  const descripcion = descripcionLibro.value.trim();
  const categoria = selectCategoria.value;

  const idiomaFinal =
    selectIdioma.value === "otro"
      ? otroIdioma.value.trim()
      : selectIdioma.value;

  const autor = autorLibro.value.trim();
  const estadoLibro = selectEstado.value;
  const detalleEstado = descripcionEstado.value.trim();

  if (!titulo || !autor || !categoria || !idiomaFinal || !estadoLibro) {
    mostrarMensaje(
      "Completa al menos: nombre del libro, autor, categoría, idioma y estado del libro.",
      "error"
    );
    return;
  }

  const nuevaDonacion = {
    id: Date.now(),
    titulo,
    descripcion: descripcion || "Sin descripción adicional.",
    categoria,
    idioma: idiomaFinal,
    autor,
    estadoLibro,
    detalleEstado: detalleEstado || "Sin detalles extra del estado.",
    imagenes: imagenesSeleccionadas,
    fecha: new Date().toLocaleDateString("es-MX")
  };

  const librosGuardados = obtenerLibrosGuardados();

  librosGuardados.unshift(nuevaDonacion);

  guardarLibrosEnStorage(librosGuardados);

  mostrarMensaje(
    "¡Libro guardado para intercambio en StoryDrop!",
    "exito"
  );

  limpiarFormulario();
  renderizarLibrosGuardados();
});

function obtenerLibrosGuardados() {
  const datos = localStorage.getItem(CLAVE_STORAGE);
  return datos ? JSON.parse(datos) : [];
}

function guardarLibrosEnStorage(libros) {
  localStorage.setItem(CLAVE_STORAGE, JSON.stringify(libros));
}

function mostrarMensaje(texto, tipo) {
  mensajeEstado.textContent = texto;
  mensajeEstado.className = `mensaje-estado mensaje-${tipo}`;
}

function limpiarFormulario() {
  nombreLibro.value = "";
  descripcionLibro.value = "";
  selectCategoria.value = "";
  selectIdioma.value = "";
  otroIdioma.value = "";

  contenedorOtroIdioma.classList.add("oculto");

  autorLibro.value = "";
  selectEstado.value = "";
  descripcionEstado.value = "";

  imagenesSeleccionadas = [];

  vistaPrevia.innerHTML = `
    <ion-icon name="image"></ion-icon>
    <p>Seleccionar imágenes</p>
  `;
}

function renderizarLibrosGuardados() {
  const libros = obtenerLibrosGuardados();

  listaDonaciones.innerHTML = "";

  if (libros.length === 0) {
    listaDonaciones.innerHTML =
      "<p>Aún no hay libros registrados para intercambio.</p>";
    return;
  }

  libros.forEach((libro) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta-libro";

    const imagenHtml =
      libro.imagenes && libro.imagenes.length > 0
        ? `<img src="${libro.imagenes[0]}" alt="Portada de ${libro.titulo}">`
        : "";

    tarjeta.innerHTML = `
      ${imagenHtml}

      <h4>${libro.titulo}</h4>

      <p><strong>Autor:</strong> ${libro.autor}</p>

      <p><strong>Categoría:</strong> ${libro.categoria}</p>

      <p><strong>Idioma:</strong> ${libro.idioma}</p>

      <p><strong>Estado:</strong> ${libro.estadoLibro}</p>

      <p><strong>Descripción:</strong> ${libro.descripcion}</p>

      <p><strong>Detalle del estado:</strong> ${libro.detalleEstado}</p>

      <p><strong>Fecha:</strong> ${libro.fecha}</p>

      <button
        type="button"
        class="btn-eliminar-libro"
        data-id="${libro.id}">
        Eliminar
      </button>
    `;

    tarjeta
      .querySelector(".btn-eliminar-libro")
      .addEventListener("click", () => {
        const actualizados = obtenerLibrosGuardados().filter(
          (item) => item.id !== libro.id
        );

        guardarLibrosEnStorage(actualizados);
        renderizarLibrosGuardados();
      });

    listaDonaciones.appendChild(tarjeta);
  });
}

renderizarLibrosGuardados();