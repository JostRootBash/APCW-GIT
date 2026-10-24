// Inicio de sesion y registro de usuarios.
function auth() {
    const formulario = document.getElementById("loginForm");

    if (!formulario) {
        return;
    }

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const correo = document.getElementById("email").value.trim().toLowerCase();
        const contrasena = document.getElementById("password").value;
        const usuarios = DB.get("usuarios", []);

        const usuarioEncontrado = usuarios.find(function (usuario) {
            return usuario.correo === correo && usuario.password === contrasena;
        });

        if (!usuarioEncontrado) {
            toast("Correo o contraseña incorrectos. Registrate o utiliza el modo demostracion.");
            return;
        }

        // Guardamos la sesion sin incluir la contraseña.
        const { password, ...datosUsuario } = usuarioEncontrado;
        DB.set("sesion", datosUsuario);

        const recordar = document.getElementById("remember");

        if (recordar && recordar.checked) {
            document.cookie = "uleam_recordar=1;max-age=604800;path=/;SameSite=Lax";
        }

        window.location.href = "pages/inicio.html";
    });

    const botonDemo = document.getElementById("demo");

    if (botonDemo) {
        botonDemo.addEventListener("click", function () {
            const usuarioDemo = {
                nombres: "Maria",
                apellidos: "Cedeño",
                correo: "maria.cedeno@uleam.edu.ec",
                facultad: "FCVT",
                area: "Tecnologia",
                vinculacion: "Administradora"
            };

            DB.set("sesion", usuarioDemo);
            window.location.href = "pages/inicio.html";
        });
    }

    const botonMostrar = document.getElementById("togglePassword");

    if (botonMostrar) {
        botonMostrar.addEventListener("click", function () {
            const campo = document.getElementById("password");
            campo.type = campo.type === "password" ? "text" : "password";
        });
    }
}

// Registro con validacion de datos y correo institucional.
function register() {
    const formulario = document.getElementById("registerForm");

    if (!formulario) {
        return;
    }

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const datos = Object.fromEntries(new FormData(formulario));
        const correo = datos.correo.trim().toLowerCase();
        const patronCorreo = /^[^\s@]+@(live\.)?uleam\.edu\.ec$/;
        const patronContrasena = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

        if (!patronCorreo.test(correo)) {
            toast("Usa un correo institucional ULEAM valido.");
            return;
        }

        if (!patronContrasena.test(datos.password)) {
            toast("La contraseña necesita 8 caracteres, mayuscula, minuscula y numero.");
            return;
        }

        if (datos.password !== datos.confirmar) {
            toast("Las contraseñas no coinciden.");
            return;
        }

        if (!datos.terminos) {
            toast("Debes aceptar los terminos.");
            return;
        }

        const usuarios = DB.get("usuarios", []);
        const existe = usuarios.some(function (usuario) {
            return usuario.correo === correo;
        });

        if (existe) {
            toast("Ese correo ya esta registrado.");
            return;
        }

        datos.correo = correo;
        delete datos.confirmar;
        delete datos.terminos;

        // Solo para fines didacticos. En produccion se necesita un servidor seguro.
        usuarios.push(datos);
        DB.set("usuarios", usuarios);

        toast("Cuenta creada. Ahora inicia sesion.");
        setTimeout(function () {
            window.location.href = "../index.html";
        }, 900);
    });
}
