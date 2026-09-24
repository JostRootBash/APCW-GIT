// Obtener el formulario
const formulario = document.getElementById("formularioCliente");

// Obtener los campos
const cedula = document.getElementById("cedula");
const nombre = document.getElementById("nombre");
const direccion = document.getElementById("direccion");
const telefono = document.getElementById("telefono");
const correo = document.getElementById("correo");

// Obtener los mensajes de error
const errorCedula = document.getElementById("errorCedula");
const errorNombre = document.getElementById("errorNombre");
const errorDireccion = document.getElementById("errorDireccion");
const errorTelefono = document.getElementById("errorTelefono");
const errorCorreo = document.getElementById("errorCorreo");

// Mensaje de éxito
const mensajeExito = document.getElementById("mensajeExito");

// Contadores
const contadorNombre = document.getElementById("contadorNombre");
const contadorDireccion = document.getElementById("contadorDireccion");


// =====================================================
// VALIDACIÓN DE CÉDULA
// =====================================================

function validarCedula() {

    const valor = cedula.value.trim();

    // Verificar que tenga exactamente 10 dígitos
    const expresionCedula = /^\d{10}$/;

    if (valor === "") {
        errorCedula.textContent = "La cédula es obligatoria.";
        cedula.classList.add("invalido");
        cedula.classList.remove("valido");
        return false;
    }

    if (!expresionCedula.test(valor)) {
        errorCedula.textContent = "La cédula debe contener exactamente 10 dígitos.";
        cedula.classList.add("invalido");
        cedula.classList.remove("valido");
        return false;
    }

    errorCedula.textContent = "";
    cedula.classList.add("valido");
    cedula.classList.remove("invalido");

    return true;
}


// =====================================================
// VALIDACIÓN DEL NOMBRE
// =====================================================

function validarNombre() {

    const valor = nombre.value.trim();

    if (valor === "") {
        errorNombre.textContent = "El nombre es obligatorio.";
        nombre.classList.add("invalido");
        nombre.classList.remove("valido");
        return false;
    }

    if (valor.length > 30) {
        errorNombre.textContent = "El nombre no puede superar los 30 caracteres.";
        nombre.classList.add("invalido");
        nombre.classList.remove("valido");
        return false;
    }

    // Permitir letras, espacios y caracteres comunes del español
    const expresionNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/;

    if (!expresionNombre.test(valor)) {
        errorNombre.textContent = "El nombre solo debe contener letras.";
        nombre.classList.add("invalido");
        nombre.classList.remove("valido");
        return false;
    }

    errorNombre.textContent = "";
    nombre.classList.add("valido");
    nombre.classList.remove("invalido");

    return true;
}


// =====================================================
// VALIDACIÓN DE DIRECCIÓN
// =====================================================

function validarDireccion() {

    const valor = direccion.value.trim();

    if (valor === "") {
        errorDireccion.textContent = "La dirección es obligatoria.";
        direccion.classList.add("invalido");
        direccion.classList.remove("valido");
        return false;
    }

    if (valor.length > 50) {
        errorDireccion.textContent = "La dirección no puede superar los 50 caracteres.";
        direccion.classList.add("invalido");
        direccion.classList.remove("valido");
        return false;
    }

    errorDireccion.textContent = "";
    direccion.classList.add("valido");
    direccion.classList.remove("invalido");

    return true;
}


// =====================================================
// VALIDACIÓN DEL TELÉFONO
// =====================================================

function validarTelefono() {

    const valor = telefono.value.trim();

    // Exactamente 10 dígitos
    const expresionTelefono = /^\d{10}$/;

    if (valor === "") {
        errorTelefono.textContent = "El teléfono celular es obligatorio.";
        telefono.classList.add("invalido");
        telefono.classList.remove("valido");
        return false;
    }

    if (!expresionTelefono.test(valor)) {
        errorTelefono.textContent = "El teléfono debe contener exactamente 10 dígitos.";
        telefono.classList.add("invalido");
        telefono.classList.remove("valido");
        return false;
    }

    errorTelefono.textContent = "";
    telefono.classList.add("valido");
    telefono.classList.remove("invalido");

    return true;
}


// =====================================================
// VALIDACIÓN DEL CORREO
// =====================================================

function validarCorreo() {

    const valor = correo.value.trim();

    // Expresión para comprobar el formato del correo
    const expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (valor === "") {
        errorCorreo.textContent = "El correo electrónico es obligatorio.";
        correo.classList.add("invalido");
        correo.classList.remove("valido");
        return false;
    }

    if (!expresionCorreo.test(valor)) {
        errorCorreo.textContent = "Ingrese un correo electrónico válido.";
        correo.classList.add("invalido");
        correo.classList.remove("valido");
        return false;
    }

    errorCorreo.textContent = "";
    correo.classList.add("valido");
    correo.classList.remove("invalido");

    return true;
}


// =====================================================
// CONTADOR DE CARACTERES DEL NOMBRE
// =====================================================

nombre.addEventListener("input", function () {

    const cantidad = nombre.value.length;

    contadorNombre.textContent = cantidad + "/30";

});


// =====================================================
// CONTADOR DE CARACTERES DE LA DIRECCIÓN
// =====================================================

direccion.addEventListener("input", function () {

    const cantidad = direccion.value.length;

    contadorDireccion.textContent = cantidad + "/50";

});


// =====================================================
// VALIDACIONES EN TIEMPO REAL
// =====================================================

cedula.addEventListener("input", validarCedula);

nombre.addEventListener("input", validarNombre);

direccion.addEventListener("input", validarDireccion);

telefono.addEventListener("input", validarTelefono);

correo.addEventListener("input", validarCorreo);


// =====================================================
// VALIDAR FORMULARIO AL ENVIAR
// =====================================================

formulario.addEventListener("submit", function (event) {

    // Evitar que la página se recargue
    event.preventDefault();

    // Ejecutar todas las validaciones
    const cedulaValida = validarCedula();
    const nombreValido = validarNombre();
    const direccionValida = validarDireccion();
    const telefonoValido = validarTelefono();
    const correoValido = validarCorreo();

    // Comprobar si todos los campos son válidos
    if (
        cedulaValida &&
        nombreValido &&
        direccionValida &&
        telefonoValido &&
        correoValido
    ) {

        mensajeExito.textContent = "✓ Cliente registrado correctamente.";
        mensajeExito.style.display = "block";

        // Mostrar los datos en la consola
        console.log("Cliente registrado:");
        console.log("Cédula:", cedula.value);
        console.log("Nombre:", nombre.value);
        console.log("Dirección:", direccion.value);
        console.log("Teléfono:", telefono.value);
        console.log("Correo:", correo.value);

    } else {

        mensajeExito.style.display = "none";

    }

});


// =====================================================
// BOTÓN LIMPIAR
// =====================================================

const btnLimpiar = document.getElementById("btnLimpiar");

btnLimpiar.addEventListener("click", function () {

    // Limpiar mensajes
    errorCedula.textContent = "";
    errorNombre.textContent = "";
    errorDireccion.textContent = "";
    errorTelefono.textContent = "";
    errorCorreo.textContent = "";

    // Limpiar estilos de validación
    cedula.classList.remove("valido", "invalido");
    nombre.classList.remove("valido", "invalido");
    direccion.classList.remove("valido", "invalido");
    telefono.classList.remove("valido", "invalido");
    correo.classList.remove("valido", "invalido");

    // Reiniciar contadores
    contadorNombre.textContent = "0/30";
    contadorDireccion.textContent = "0/50";

    // Ocultar mensaje de éxito
    mensajeExito.style.display = "none";

});