'use script'

function escribirParImpar() {
    const nodoInputNumero = document.querySelector('#entradaNumero')
    console.log(nodoInputNumero)
    const valorInput = Number(nodoInputNumero.value);
    console.log(valorInput)
    console.log(typeof(valorInput))

    const nodoPar = document.querySelector('#divPar')

    if (valorInput === 0) {
        nodoPar.innerHTML = 'es cer0'
    } else {
        let str_texto = 'el numero' + valorInput

        if (isPar(valorInput) === true) {
            str_texto = str_texto + 'es par';
        } else {
            str_texto = str_texto + 'es impar';
        }

        nodoPar.innerHTML = str_texto
    }

}

function isPar(numero) {
    return numero % 2 === 0;
}