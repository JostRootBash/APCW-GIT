"use strict";

// Clave utilizada para almacenar los estudiantes
const CLAVE_STORAGE = "estudiantes";

// Expresiones regulares para validar los datos
const regex = {
    cedula: /^\d{10}$/,
    nombres: /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+(?:[\s'-][A-Za-zÁÉÍÓÚáéíóúÑñÜü]+)*$/,
    telefono: /^09\d{8}$/,
    correo: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
};

// Obtener elementos del formulario
const formulario = document.getElementById("formEstudiante");
const tabla = document.getElementById("tablaEstudiantes");
const mensaje = document.getElementById("mensaje");

// Obtener estudiantes desde localStorage
function obtenerEstudiantes() {
    try {
        const datos = localStorage.getItem(CLAVE_STORAGE);
        return datos ? JSON.parse(datos) : [];
    } catch (error) {
        console.error("Error al leer los datos:", error);
        return [];
    }
}

// Guardar estudiantes en localStorage usando JSON
function guardarEstudiantes(estudiantes) {
    try {
        localStorage.setItem(
            CLAVE_STORAGE,
            JSON.stringify(estudiantes)
        );
        return true;
    } catch (error) {
        console.error("Error al guardar los datos:", error);
        mostrarMensaje(
            "No se pudieron guardar los datos.",
            false
        );
        return false;
    }
}

// Validar la cédula ecuatoriana
function validarCedula(cedula) {

    // Validación mediante expresión regular
    if (!regex.cedula.test(cedula)) {
        return false;
    }

    // El primer dígito debe corresponder
    // a una provincia del Ecuador
    const provincia = Number(cedula.substring(0, 2));

    if (provincia < 1 || provincia > 24) {
        return false;
    }

    // El tercer dígito debe ser menor que 6
    if (Number(cedula[2]) >= 6) {
        return false;
    }

    // Algoritmo de validación del dígito verificador
    let suma = 0;

    for (let i = 0; i < 9; i++) {

        let digito = Number(cedula[i]);

        if (i % 2 === 0) {
            digito *= 2;

            if (digito > 9) {
                digito -= 9;
            }
        }

        suma += digito;
    }

    const verificador = (10 - (suma % 10)) % 10;

    return verificador === Number(cedula[9]);
}

// Mostrar errores debajo de los campos
function mostrarError(campo, texto) {

    const input = document.getElementById(campo);
    const error = document.getElementById("error" + campo.charAt(0).toUpperCase() + campo.slice(1));

    input.classList.toggle("invalido", texto !== "");
    error.textContent = texto;
}

// Limpiar todos los errores
function limpiarErrores() {

    const errores = document.querySelectorAll(".error");
    const campos = formulario.querySelectorAll("input, select");

    errores.forEach(error => {
        error.textContent = "";
    });

    campos.forEach(campo => {
        campo.classList.remove("invalido");
    });
}

// Mostrar mensajes generales
function mostrarMensaje(texto, exitoso) {

    mensaje.textContent = texto;

    mensaje.className = exitoso
        ? "mensaje exito"
        : "mensaje error-general";
}

// Validar los datos ingresados
function validarFormulario() {

    limpiarErrores();

    let valido = true;

    const cedula = document.getElementById("cedula").value.trim();
    const apellidos = document.getElementById("apellidos").value.trim();
    const nombres = document.getElementById("nombres").value.trim();
    const direccion = document.getElementById("direccion").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const facultad = document.getElementById("facultad").value;
    const nivel = document.getElementById("nivel").value;
    const paralelo = document.getElementById("paralelo").value;

    // Validar cédula
    if (!validarCedula(cedula)) {
        mostrarError(
            "cedula",
            "Ingrese una cédula ecuatoriana válida de 10 dígitos."
        );
        valido = false;
    }

    // Validar apellidos
    if (!regex.nombres.test(apellidos)) {
        mostrarError(
            "apellidos",
            "Ingrese apellidos válidos, sin números ni símbolos."
        );
        valido = false;
    }

    // Validar nombres
    if (!regex.nombres.test(nombres)) {
        mostrarError(
            "nombres",
            "Ingrese nombres válidos, sin números ni símbolos."
        );
        valido = false;
    }

    // Validar dirección
    if (direccion.length < 5 || direccion.length > 150) {
        mostrarError(
            "direccion",
            "La dirección debe tener entre 5 y 150 caracteres."
        );
        valido = false;
    }

    // Validar teléfono ecuatoriano
    if (!regex.telefono.test(telefono)) {
        mostrarError(
            "telefono",
            "Ingrese un celular válido de Ecuador (10 dígitos)."
        );
        valido = false;
    }

    // Validar correo electrónico
    if (!regex.correo.test(correo)) {
        mostrarError(
            "correo",
            "Ingrese un correo electrónico válido."
        );
        valido = false;
    }

    // Validar facultad
    if (facultad === "") {
        mostrarError(
            "facultad",
            "Seleccione una facultad."
        );
        valido = false;
    }

    // Validar nivel
    if (nivel === "") {
        mostrarError(
            "nivel",
            "Seleccione el nivel académico."
        );
        valido = false;
    }

    // Validar paralelo
    if (paralelo === "") {
        mostrarError(
            "paralelo",
            "Seleccione un paralelo."
        );
        valido = false;
    }

    return valido;
}

// Registrar estudiante
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!validarFormulario()) {
        mostrarMensaje(
            "Por favor, corrija los errores del formulario.",
            false
        );
        return;
    }

    const estudiante = {
        cedula: document.getElementById("cedula").value.trim(),
        apellidos: document.getElementById("apellidos").value.trim(),
        nombres: document.getElementById("nombres").value.trim(),
        direccion: document.getElementById("direccion").value.trim(),
        telefono: document.getElementById("telefono").value.trim(),
        correo: document.getElementById("correo").value.trim(),
        facultad: document.getElementById("facultad").value,
        nivel: document.getElementById("nivel").value,
        paralelo: document.getElementById("paralelo").value
    };

    const estudiantes = obtenerEstudiantes();

    // Evitar registros duplicados
    const existe = estudiantes.some(
        registro => registro.cedula === estudiante.cedula
    );

    if (existe) {
        mostrarError(
            "cedula",
            "Esta cédula ya se encuentra registrada."
        );

        mostrarMensaje(
            "No se puede registrar una cédula duplicada.",
            false
        );

        return;
    }

    // Agregar el nuevo estudiante
    estudiantes.push(estudiante);

    // Guardar y actualizar la tabla
    if (guardarEstudiantes(estudiantes)) {

        mostrarMensaje(
            "¡Estudiante registrado correctamente!",
            true
        );

        formulario.reset();
        limpiarErrores();

        mostrarEstudiantes();
    }
});

// Mostrar estudiantes registrados
function mostrarEstudiantes() {

    const estudiantes = obtenerEstudiantes();

    tabla.innerHTML = "";

    estudiantes.forEach(estudiante => {

        const fila = document.createElement("tr");

        // Crear celdas de forma segura
        const campos = [
            "cedula",
            "apellidos",
            "nombres",
            "direccion",
            "telefono",
            "correo",
            "facultad",
            "nivel",
            "paralelo"
        ];

        campos.forEach(campo => {

            const celda = document.createElement("td");

            celda.textContent = estudiante[campo];

            fila.appendChild(celda);
        });

        // Crear botón para eliminar
        const celdaAccion = document.createElement("td");

        const botonEliminar = document.createElement("button");

        botonEliminar.textContent = "Eliminar";
        botonEliminar.className = "btn-eliminar";

        botonEliminar.addEventListener("click", function() {
            eliminarEstudiante(estudiante.cedula);
        });

        celdaAccion.appendChild(botonEliminar);

        fila.appendChild(celdaAccion);

        tabla.appendChild(fila);
    });

    // Actualizar total de estudiantes
    document.getElementById("totalEstudiantes").textContent =
        "Total de estudiantes: " + estudiantes.length;
}

// Eliminar estudiante
function eliminarEstudiante(cedula) {

    const confirmar = confirm(
        "¿Está seguro de eliminar este estudiante?"
    );

    if (!confirmar) {
        return;
    }

    const estudiantes = obtenerEstudiantes();

    const nuevosEstudiantes = estudiantes.filter(
        estudiante => estudiante.cedula !== cedula
    );

    if (guardarEstudiantes(nuevosEstudiantes)) {

        mostrarEstudiantes();

        mostrarMensaje(
            "Estudiante eliminado correctamente.",
            true
        );
    }
}

// Limpiar mensajes al reiniciar el formulario
formulario.addEventListener("reset", function() {

    limpiarErrores();

    mensaje.textContent = "";
    mensaje.className = "mensaje";
});

// Mostrar registros guardados al cargar la página
document.addEventListener("DOMContentLoaded", function() {

    mostrarEstudiantes();

});