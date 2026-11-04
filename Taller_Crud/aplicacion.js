/* =========================================
   1. ESTADO DE LA APLICACIÓN
   ========================================= */

// Recuperar los libros almacenados en localStorage.
// Si no existen registros, se inicializa un arreglo vacío.
let libros = JSON.parse(localStorage.getItem('listaLibros')) || [];

// Variable que indica si se está editando un libro.
let estaEditando = false;


/* =========================================
   2. CAPTURA DE ELEMENTOS DEL DOM
   ========================================= */

// Obtener los elementos HTML mediante sus IDs.
const formulario = document.getElementById('formulario-crud');
const entradaTitulo = document.getElementById('titulo');
const entradaAutor = document.getElementById('autor');
const entradaId = document.getElementById('id-elemento');

const cuerpoTabla = document.getElementById('cuerpo-tabla');

const botonGuardar = document.getElementById('boton-guardar');
const botonCancelar = document.getElementById('boton-cancelar');


/* =========================================
   3. OPERACIÓN READ: LEER Y MOSTRAR
   ========================================= */

// Mostrar los libros almacenados en la tabla.
function renderizarLibros() {

    // Limpiar la tabla antes de actualizarla.
    cuerpoTabla.innerHTML = '';

    // Verificar si no existen libros registrados.
    if (libros.length === 0) {

        const fila = document.createElement('tr');
        const celda = document.createElement('td');

        celda.colSpan = 3;
        celda.textContent = 'No hay libros registrados.';
        celda.style.textAlign = 'center';

        fila.appendChild(celda);
        cuerpoTabla.appendChild(fila);

    } else {

        // Recorrer el arreglo y crear una fila por cada libro.
        libros.forEach(libro => {

            const fila = document.createElement('tr');

            // Crear las celdas del título y autor.
            const celdaTitulo = document.createElement('td');
            const celdaAutor = document.createElement('td');
            const celdaAcciones = document.createElement('td');

            // Mostrar los datos de forma segura.
            celdaTitulo.textContent = libro.titulo;
            celdaAutor.textContent = libro.autor;

            // Crear el botón Editar.
            const botonEditar = document.createElement('button');

            botonEditar.textContent = 'Editar';
            botonEditar.className = 'btn-editar';

            botonEditar.addEventListener('click', () => {
                prepararEdicion(libro.id);
            });

            // Crear el botón Eliminar.
            const botonEliminar = document.createElement('button');

            botonEliminar.textContent = 'Eliminar';
            botonEliminar.className = 'btn-eliminar';

            botonEliminar.addEventListener('click', () => {
                eliminarLibro(libro.id);
            });

            // Agregar los botones a la celda de acciones.
            celdaAcciones.appendChild(botonEditar);
            celdaAcciones.appendChild(botonEliminar);

            // Agregar las celdas a la fila.
            fila.appendChild(celdaTitulo);
            fila.appendChild(celdaAutor);
            fila.appendChild(celdaAcciones);

            // Agregar la fila a la tabla.
            cuerpoTabla.appendChild(fila);
        });
    }

    // Guardar los datos actualizados en localStorage.
    localStorage.setItem('listaLibros', JSON.stringify(libros));
}


/* =========================================
   4. OPERACIÓN CREATE: CREAR LIBRO
   ========================================= */

// Escuchar el evento de envío del formulario.
formulario.addEventListener('submit', (evento) => {

    // Evitar que la página se recargue.
    evento.preventDefault();

    // Obtener los valores ingresados y eliminar espacios externos.
    const valorTitulo = entradaTitulo.value.trim();
    const valorAutor = entradaAutor.value.trim();

    const idActual = entradaId.value;

    // Validar que los campos no estén vacíos.
    if (valorTitulo === '' || valorAutor === '') {
        alert('Por favor, complete todos los campos.');
        return;
    }

    // Si se está editando, actualizar el libro existente.
    if (estaEditando) {

        actualizarLibro(idActual, valorTitulo, valorAutor);

    } else {

        // Crear un nuevo objeto libro.
        const nuevoLibro = {
            id: crypto.randomUUID(),
            titulo: valorTitulo,
            autor: valorAutor
        };

        // Agregar el nuevo libro al arreglo.
        libros.push(nuevoLibro);
    }

    // Limpiar el formulario y actualizar la tabla.
    reiniciarFormulario();
    renderizarLibros();
});


/* =========================================
   5. OPERACIÓN UPDATE: ACTUALIZAR LIBRO
   ========================================= */

// Modificar los datos de un libro existente.
function actualizarLibro(id, titulo, autor) {

    // Recorrer el arreglo y modificar el libro que coincida con el ID.
    libros = libros.map(libro => {

        if (libro.id === id) {

            return {
                ...libro,
                titulo: titulo,
                autor: autor
            };

        }

        return libro;
    });
}


/* =========================================
   6. PREPARAR LA EDICIÓN
   ========================================= */

// Cargar los datos del libro seleccionado en el formulario.
function prepararEdicion(id) {

    // Buscar el libro por su identificador.
    const libroEncontrado = libros.find(libro => libro.id === id);

    // Si no se encuentra, detener la función.
    if (!libroEncontrado) {
        return;
    }

    // Cargar los datos del libro en los campos.
    entradaTitulo.value = libroEncontrado.titulo;
    entradaAutor.value = libroEncontrado.autor;

    // Guardar el ID del libro que se editará.
    entradaId.value = libroEncontrado.id;

    // Activar el modo edición.
    estaEditando = true;

    // Cambiar el texto del botón principal.
    botonGuardar.textContent = 'Actualizar Libro';

    // Mostrar el botón de cancelar.
    botonCancelar.classList.remove('oculto');
}


/* =========================================
   7. OPERACIÓN DELETE: ELIMINAR LIBRO
   ========================================= */

// Eliminar un libro del arreglo.
function eliminarLibro(id) {

    // Solicitar confirmación antes de eliminar.
    if (confirm('¿Está seguro de que desea eliminar este libro?')) {

        // Crear un nuevo arreglo sin el libro seleccionado.
        libros = libros.filter(libro => libro.id !== id);

        // Si el libro eliminado estaba en edición,
        // limpiar el formulario.
        if (estaEditando && entradaId.value === id) {
            reiniciarFormulario();
        }

        // Actualizar la tabla y el almacenamiento local.
        renderizarLibros();
    }
}


/* =========================================
   8. REINICIAR FORMULARIO
   ========================================= */

// Cancelar la edición o limpiar los campos.
function reiniciarFormulario() {

    // Restablecer los campos del formulario.
    formulario.reset();

    // Limpiar el identificador oculto.
    entradaId.value = '';

    // Desactivar el modo edición.
    estaEditando = false;

    // Restaurar el texto del botón.
    botonGuardar.textContent = 'Guardar Libro';

    // Ocultar el botón cancelar.
    botonCancelar.classList.add('oculto');
}

// Escuchar el botón de cancelar edición.
botonCancelar.addEventListener('click', reiniciarFormulario);


/* =========================================
   9. INICIALIZACIÓN DE LA APLICACIÓN
   ========================================= */

// Mostrar los libros guardados al abrir la página.
renderizarLibros();
