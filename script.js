
function calcularFactorial() {
    const input = document.getElementById("numero");
    const resultado = document.getElementById("resultado");

    const valor = input.value;

    if (valor === "") {
        resultado.textContent = "Ingresa un número.";
        return;
    }

    const numero = Number(valor);

    if (!Number.isSafeInteger(numero) || numero < 0 || numero > 5000) {
        resultado.textContent =
            "NO ESTA DEFINIDO. PROFE NO ME DESAPRUEBE";
        return;
    }

    let factorial = 1n;

    for (let i = 1n; i <= BigInt(numero); i++) {
        factorial *= i;
    }

    resultado.textContent =
        numero + "! = " + factorial.toString();
}
