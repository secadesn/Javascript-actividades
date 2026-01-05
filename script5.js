'use script'

function calcularDiametro (radio){
    return 2 * radio
}
function calcularPerimetro(radio) {
        return 2 * Math.PI * radio;
    }

    function calcularArea(radio) {
        return Math.PI * radio * radio;
    }
function calcular() {
    let radio = parseFloat(document.getElementById("radio").value);

    if (isNaN(radio) || radio <= 0) {
        alert("Introduce un radio válido");
        return;
    }

    document.getElementById("diametro").textContent =
        "Diámetro: " + calcularDiametro(radio).toFixed(2);

    document.getElementById("perimetro").textContent =
        "Perímetro: " + calcularPerimetro(radio).toFixed(2);

    document.getElementById("area").textContent =
        "Área: " + calcularArea(radio).toFixed(2);
}
