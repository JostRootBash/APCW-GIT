// ============================================================
// TALLER WEB: GESTOR DE TAREAS ACADÉMICAS
// Tecnologías: JavaScript ES6, DOM, LocalStorage, JSON y XML.
// ============================================================

// 1. Referencias a los elementos HTML que utiliza la aplicación.
const formularioTareas = document.getElementById("formulario-tareas");
const tituloTarea = document.getElementById("titulo-tarea");
const descripcionTarea = document.getElementById("descripcion-tarea");
const listaTareas = document.getElementById("lista-tareas");
const contadorTareas = document.getElementById("contador-tareas");
const estadoVacio = document.getElementById("estado-vacio");
const mensaje = document.getElementById("mensaje");
const btnExportarJson = document.getElementById("btn-exportar-json");
const btnExportarXml = document.getElementById("btn-exportar-xml");

// 2. Clave única para guardar y recuperar las tareas del navegador.
const CLAVE_ALMACENAMIENTO = "tareasGuardadas";

// 3. Recupera los datos guardados. Si el contenido no es JSON válido,
// inicia con una lista vacía para evitar que la aplicación se detenga.
function cargarTareasGuardadas() {
  try {
    const datosGuardados = localStorage.getItem(CLAVE_ALMACENAMIENTO);
    if (!datosGuardados) return [];

    const tareas = JSON.parse(datosGuardados);
    return Array.isArray(tareas) ? tareas : [];
  } catch (error) {
    console.error("No se pudieron recuperar las tareas:", error);
    return [];
  }
}

let coleccionTareas = cargarTareasGuardadas();

// 4. Guarda la colección como una cadena JSON en LocalStorage.
function actualizarAlmacenamientoLocal() {
  try {
    localStorage.setItem(
      CLAVE_ALMACENAMIENTO,
      JSON.stringify(coleccionTareas)
    );
    return true;
  } catch (error) {
    console.error("No se pudieron guardar las tareas:", error);
    mostrarMensaje("No se pudieron guardar los datos en el navegador.");
    return false;
  }
}

// 5. Muestra un mensaje de resultado en la interfaz.
function mostrarMensaje(texto) {
  mensaje.textContent = texto;
}

// 6. Construye cada tarea usando métodos del DOM y textContent.
// Así, el texto escrito por el usuario se trata como texto y no como HTML.
function redibujarInterfaz() {
  listaTareas.replaceChildren();

  coleccionTareas.forEach((tarea, indice) => {
    const elementoLista = document.createElement("li");
    elementoLista.className = "elemento-tarea";

    const contenido = document.createElement("div");
    contenido.className = "contenido-tarea";

    const titulo = document.createElement("h3");
    titulo.textContent = tarea.titulo;

    const descripcion = document.createElement("p");
    descripcion.textContent = tarea.descripcion;

    const detalle = document.createElement("small");
    detalle.className = "detalle-tarea";
    detalle.textContent = `Código: ${tarea.codigo} · Registro: ${tarea.fecha}`;

    contenido.append(titulo, descripcion, detalle);

    const botonEliminar = document.createElement("button");
    botonEliminar.type = "button";
    botonEliminar.className = "btn-eliminar";
    botonEliminar.textContent = "Eliminar";
    botonEliminar.setAttribute("aria-label", `Eliminar tarea: ${tarea.titulo}`);
    botonEliminar.addEventListener("click", () => removerTarea(indice));

    elementoLista.append(contenido, botonEliminar);
    listaTareas.appendChild(elementoLista);
  });

  const cantidad = coleccionTareas.length;
  contadorTareas.textContent = `${cantidad} ${cantidad === 1 ? "tarea" : "tareas"}`;
  estadoVacio.hidden = cantidad > 0;
}

// 7. Captura el envío del formulario y registra una tarea nueva.
formularioTareas.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const titulo = tituloTarea.value.trim();
  const descripcion = descripcionTarea.value.trim();

  if (!titulo || !descripcion) {
    mostrarMensaje("Completa el título y la descripción.");
    return;
  }

  const nuevaTarea = {
    codigo: Date.now().toString(),
    titulo,
    descripcion,
    fecha: new Date().toLocaleDateString("es-EC")
  };

  coleccionTareas.push(nuevaTarea);
  actualizarAlmacenamientoLocal();
  redibujarInterfaz();
  formularioTareas.reset();
  tituloTarea.focus();
  mostrarMensaje("Tarea agregada correctamente.");
});

// 8. Elimina una tarea mediante su posición en la colección.
function removerTarea(indice) {
  coleccionTareas.splice(indice, 1);
  actualizarAlmacenamientoLocal();
  redibujarInterfaz();
  mostrarMensaje("Tarea eliminada.");
}

// 9. Crea y descarga un archivo en el formato indicado.
function generarDescarga(contenidoTexto, nombreArchivo, tipoMime) {
  const bloqueDatos = new Blob([contenidoTexto], {
    type: `${tipoMime};charset=utf-8`
  });
  const urlDescarga = URL.createObjectURL(bloqueDatos);
  const enlaceDescarga = document.createElement("a");

  enlaceDescarga.href = urlDescarga;
  enlaceDescarga.download = nombreArchivo;
  document.body.appendChild(enlaceDescarga);
  enlaceDescarga.click();
  enlaceDescarga.remove();

  // Se revoca la URL después de iniciar la descarga.
  setTimeout(() => URL.revokeObjectURL(urlDescarga), 1000);
}

// 10. Exporta los objetos de JavaScript como un archivo JSON.
btnExportarJson.addEventListener("click", () => {
  if (coleccionTareas.length === 0) {
    mostrarMensaje("No hay tareas para exportar.");
    return;
  }

  // JSON.stringify convierte los objetos en texto JSON legible.
  const textoJson = JSON.stringify(coleccionTareas, null, 2);
  generarDescarga(textoJson, "tareas_academicas.json", "application/json");
  console.log("JSON generado:", textoJson);
  mostrarMensaje("Archivo JSON generado.");
});

// 11. Escapa los caracteres reservados para que el texto sea XML válido.
function sanitizarTextoXml(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// 12. Exporta las tareas a un documento XML con nodos anidados.
btnExportarXml.addEventListener("click", () => {
  if (coleccionTareas.length === 0) {
    mostrarMensaje("No hay tareas para exportar.");
    return;
  }

  let textoXml = '<?xml version="1.0" encoding="UTF-8"?>\n<tareas>\n';

  coleccionTareas.forEach((tarea) => {
    textoXml += `  <tarea codigo="${sanitizarTextoXml(tarea.codigo)}">\n`;
    textoXml += `    <titulo>${sanitizarTextoXml(tarea.titulo)}</titulo>\n`;
    textoXml += `    <descripcion>${sanitizarTextoXml(tarea.descripcion)}</descripcion>\n`;
    textoXml += `    <fecha>${sanitizarTextoXml(tarea.fecha)}</fecha>\n`;
    textoXml += "  </tarea>\n";
  });

  textoXml += "</tareas>";
  generarDescarga(textoXml, "tareas_academicas.xml", "application/xml");
  console.log("XML generado:", textoXml);
  mostrarMensaje("Archivo XML generado.");
});

// 13. Renderizado inicial: presenta las tareas guardadas al abrir la página.
redibujarInterfaz();