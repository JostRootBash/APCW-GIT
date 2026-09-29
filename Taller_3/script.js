/*
    Funcion principal que realiza las operaciones matematicas.
    Se ejecuta cuando el usuario presiona el botón "Calcular".
*/
function realizarOperaciones() {

    // Obtener los valores ingresados por el usuario
    const numero1 = parseFloat(document.getElementById("numero1").value);
    const numero2 = parseFloat(document.getElementById("numero2").value);

    // Verificar que los dos valores hayan sido ingresados
    if (isNaN(numero1) || isNaN(numero2)) {
        document.getElementById("resultados").innerHTML =
            "<p>Por favor, ingrese los dos números.</p>";
        return;
    }

    // Variable donde se almacenaran los resultados calculados
    let resultados = "";

    /*
        Bucle de las 5 iteraciones.
        Cada iteracion realiza una operacion diferente.
    */
    for (let i = 1; i <= 5; i++) {

        // Primera iteracion: suma
        if (i === 1) {
            const resultado = numero1 + numero2;

            resultados += `
                <div class="resultado">
                    <strong>Iteracion 1 - Suma:</strong>
                    ${numero1} + ${numero2} = ${resultado}
                </div>
            `;
        }

        // Segunda iteracion: resta
        else if (i === 2) {
            const resultado = numero1 - numero2;

            resultados += `
                <div class="resultado">
                    <strong>Iteracion 2 - Resta:</strong>
                    ${numero1} - ${numero2} = ${resultado}
                </div>
            `;
        }

        // Tercera iteracion: multiplicacion
        else if (i === 3) {
            const resultado = numero1 * numero2;

            resultados += `
                <div class="resultado">
                    <strong>Iteracion 3 - Multiplicacion:</strong>
                    ${numero1} × ${numero2} = ${resultado}
                </div>
            `;
        }

        // Cuarta iteracion: division
        else if (i === 4) {

            if (numero2 === 0) {
                resultados += `
                    <div class="resultado">
                        <strong>Iteracion 4 - Division:</strong>
                        No es posible dividir entre cero.
                    </div>
                `;
            } else {
                const resultado = numero1 / numero2;

                resultados += `
                    <div class="resultado">
                        <strong>Iteracion 4 - Division:</strong>
                        ${numero1} ÷ ${numero2} = ${resultado}
                    </div>
                `;
            }
        }

        // Quinta iteracion: modulo
        else if (i === 5) {

            if (numero2 === 0) {
                resultados += `
                    <div class="resultado">
                        <strong>Iteracion 5 - Modulo (%):</strong>
                        No es posible calcular el modulo con cero.
                    </div>
                `;
            } else {
                const resultado = numero1 % numero2;

                resultados += `
                    <div class="resultado">
                        <strong>Iteracion 5 - Modulo (%):</strong>
                        ${numero1} % ${numero2} = ${resultado}
                    </div>
                `;
            }
        }
    }

    // Mostrar todos los resultados en la página
    document.getElementById("resultados").innerHTML = resultados;
}